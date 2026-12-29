import { ServiceError, type IdeaPreview, type Order, type Services } from "../types";
import { ideas } from "./data/ideas";
import { currentUser, newId, readDb, respond, updateDb } from "./store";

// Passwords are never stored, so any password works except this one, which tests the error.
const WRONG_PASSWORD = "wrong-password";
const RESET_TOKEN = "test-token";

const sameEmail = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

function findIdea(match: (i: IdeaPreview) => boolean) {
  const idea = ideas.find(match);
  if (!idea) throw new ServiceError("NOT_FOUND");
  return idea;
}

const toOrder = ({ id, reference, ideaId, state, amountKobo, status, createdAt }: Order): Order => ({
  id,
  reference,
  ideaId,
  state,
  amountKobo,
  status,
  createdAt,
});

/** Paid orders use a slot, and so do other buyers' pending ones. */
function slotsLeft(idea: IdeaPreview, state: string) {
  const { orders, sessionUserId } = readDb();
  const used = orders.filter(
    (o) =>
      o.ideaId === idea.id &&
      o.state === state &&
      (o.status === "paid" || (o.status === "pending" && o.userId !== sessionUserId)),
  ).length;
  return Math.max(0, (idea.slotsPerState ?? 0) - used);
}

function ownedIds() {
  const db = readDb();
  const user = currentUser(db);
  return new Set(db.orders.filter((o) => o.userId === user.id && o.status === "paid").map((o) => o.ideaId));
}

export const mockServices: Services = {
  sampleData: true,
  auth: {
    async getSession() {
      await respond();
      const db = readDb();
      return db.users.find((u) => u.id === db.sessionUserId) ?? null;
    },
    async login({ email, password }) {
      await respond();
      return updateDb((db) => {
        const user = db.users.find((u) => sameEmail(u.email, email));
        if (!user || password === WRONG_PASSWORD) throw new ServiceError("INVALID_CREDENTIALS");
        db.sessionUserId = user.id;
        return user;
      });
    },
    async register({ fullName, email, phone, state }) {
      await respond();
      return updateDb((db) => {
        if (db.users.some((u) => sameEmail(u.email, email))) throw new ServiceError("EMAIL_TAKEN");
        const user = { id: newId("user"), fullName, email, phone, state };
        db.users.push(user);
        db.sessionUserId = user.id;
        return user;
      });
    },
    async logout() {
      await respond();
      updateDb((db) => {
        db.sessionUserId = null;
      });
    },
    async requestPasswordReset() {
      await respond();
    },
    async resetPassword({ token }) {
      await respond();
      if (token !== RESET_TOKEN) throw new ServiceError("INVALID_TOKEN");
    },
    async updateProfile({ fullName, phone, state }) {
      await respond();
      return updateDb((db) => Object.assign(currentUser(db), { fullName, phone, state }));
    },
    async changePassword({ currentPassword }) {
      await respond();
      currentUser();
      if (currentPassword === WRONG_PASSWORD) throw new ServiceError("INVALID_CREDENTIALS");
    },
  },

  ideas: {
    async list(query = {}) {
      await respond();
      const search = query.search?.trim().toLowerCase();
      const found = ideas.filter(
        (i) =>
          (!query.ids || query.ids.includes(i.id)) &&
          (!query.category || i.category === query.category) &&
          (!query.state || i.states.includes(query.state)) &&
          (query.budgetMinKobo === undefined || i.budgetMaxKobo >= query.budgetMinKobo) &&
          (query.budgetMaxKobo === undefined || i.budgetMinKobo <= query.budgetMaxKobo) &&
          (!search || `${i.title} ${i.summary} ${i.category}`.toLowerCase().includes(search)),
      );
      // The data file is ordered newest first
      if (query.sort === "price-asc") found.sort((a, b) => a.priceKobo - b.priceKobo);
      if (query.sort === "price-desc") found.sort((a, b) => b.priceKobo - a.priceKobo);
      return found;
    },
    async getPreview(slug) {
      await respond();
      return findIdea((i) => i.slug === slug);
    },
    async getSlotsLeft(slug, state) {
      await respond();
      return slotsLeft(findIdea((i) => i.slug === slug), state);
    },
    async listOwned() {
      await respond();
      const owned = ownedIds();
      return ideas.filter((i) => owned.has(i.id));
    },
    async getPurchasedPack(slug) {
      await respond();
      const owned = ownedIds();
      const idea = findIdea((i) => i.slug === slug);
      if (!owned.has(idea.id)) throw new ServiceError("NOT_PURCHASED");
      // Loaded only after the purchase check, so locked content stays out of the other bundles
      // The check lets real API builds leave the sample file out
      if (process.env.NEXT_PUBLIC_USE_MOCKS === "true") {
        const { packs, emptySections } = await import("./data/packs");
        return { ...idea, sections: packs[slug] ?? emptySections };
      }
      throw new ServiceError("SERVER");
    },
  },

  orders: {
    async create({ ideaId, state }) {
      await respond();
      const user = currentUser();
      const idea = findIdea((i) => i.id === ideaId);
      if (ownedIds().has(idea.id)) throw new ServiceError("ALREADY_OWNED");
      const orderState = idea.slotsPerState === null ? null : state;
      if (idea.slotsPerState !== null) {
        if (!orderState || !idea.states.includes(orderState)) {
          throw new ServiceError("VALIDATION", { state: "Choose a state." });
        }
        if (slotsLeft(idea, orderState) < 1) throw new ServiceError("SOLD_OUT");
      }
      return updateDb((db) => {
        const open = db.orders.find(
          (o) => o.userId === user.id && o.ideaId === idea.id && o.state === orderState && o.status === "pending",
        );
        if (open) return toOrder(open);
        const order = {
          id: newId("order"),
          reference: newId("NCI").toUpperCase(),
          ideaId: idea.id,
          state: orderState,
          amountKobo: idea.priceKobo,
          status: "pending" as const,
          createdAt: new Date().toISOString(),
          userId: user.id,
        };
        db.orders.unshift(order);
        return toOrder(order);
      });
    },
    async list() {
      await respond();
      const db = readDb();
      const user = currentUser(db);
      return db.orders.filter((o) => o.userId === user.id).map(toOrder);
    },
    async getByReference(reference) {
      await respond();
      const db = readDb();
      const user = currentUser(db);
      const order = db.orders.find((o) => o.reference === reference && o.userId === user.id);
      if (!order) throw new ServiceError("NOT_FOUND");
      return toOrder(order);
    },
  },

  payments: {
    testMode: true,
    async start({ reference, testOutcome = "paid" }) {
      await respond();
      return updateDb((db) => {
        const user = currentUser(db);
        const order = db.orders.find((o) => o.reference === reference && o.userId === user.id);
        if (!order) throw new ServiceError("NOT_FOUND");
        if (order.status === "pending") order.status = testOutcome;
        return { redirectUrl: `/checkout/callback?reference=${encodeURIComponent(reference)}` };
      });
    },
  },
};
