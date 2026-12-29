import { ServiceError, type Order, type User } from "../types";

// Stands in for the backend database and session cookie. It never holds passwords or tokens.
const KEY = "nci-mock-db";

type StoredOrder = Order & { userId: string };
type Db = { users: User[]; orders: StoredOrder[]; sessionUserId: string | null };

const demoUser: User = {
  id: "user-demo",
  fullName: "Demo User",
  email: "demo@example.com",
  phone: "+2348000000000",
  state: "Lagos",
};

export function readDb(): Db {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return { users: [demoUser], orders: [], sessionUserId: null };
}

export function updateDb<T>(change: (db: Db) => T): T {
  const db = readDb();
  const result = change(db);
  localStorage.setItem(KEY, JSON.stringify(db));
  return result;
}

export function currentUser(db = readDb()): User {
  const user = db.users.find((u) => u.id === db.sessionUserId);
  if (!user) throw new ServiceError("UNAUTHENTICATED");
  return user;
}

/** Fake latency. Set localStorage "nci-mock-fail" to "1" to see error states. */
export async function respond() {
  if (typeof window === "undefined") return;
  await new Promise((r) => setTimeout(r, 300));
  if (localStorage.getItem("nci-mock-fail") === "1") throw new ServiceError("NETWORK");
}

export const newId = (prefix: string) =>
  `${prefix}-${Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => b.toString(16).padStart(2, "0")).join("")}`;
