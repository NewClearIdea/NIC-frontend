export type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  state: string;
};

export type IdeaPreview = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  problem: string;
  suitedTo: string[];
  budgetMinKobo: number;
  budgetMaxKobo: number;
  priceKobo: number;
  states: string[];
  /** ISO 8601 date */
  lastCheckedAt: string;
  sectionTitles: string[];
  /** Packs sold per state, or null for no limit */
  slotsPerState: number | null;
};

export type PackSections = {
  overview: string[];
  startupCosts: { item: string; lowKobo: number; highKobo: number; note: string }[];
  suppliers: { type: string; whereToLook: string; whatToAsk: string }[];
  pricing: { offer: string; priceKobo: number; note: string }[];
  first90Days: { period: string; tasks: string[] }[];
  risks: { risk: string; response: string }[];
};

export type IdeaPack = IdeaPreview & { sections: PackSections };

export type OrderStatus = "pending" | "paid" | "failed" | "refunded";

export type Order = {
  id: string;
  reference: string;
  ideaId: string;
  state: string | null;
  amountKobo: number;
  status: OrderStatus;
  /** ISO 8601 date and time */
  createdAt: string;
};

export type IdeaSort = "newest" | "price-asc" | "price-desc";

export type IdeaQuery = {
  ids?: string[];
  search?: string;
  category?: string;
  state?: string;
  /** Matches ideas whose budget range overlaps this one */
  budgetMinKobo?: number;
  budgetMaxKobo?: number;
  sort?: IdeaSort;
};

export type RegisterInput = Omit<User, "id"> & { password: string; acceptedTerms: boolean };
export type ProfileInput = Pick<User, "fullName" | "phone" | "state">;

export interface AuthService {
  /** The signed in user, or null when logged out */
  getSession(): Promise<User | null>;
  login(input: { email: string; password: string }): Promise<User>;
  register(input: RegisterInput): Promise<User>;
  logout(): Promise<void>;
  /** Resolves the same way whether or not the email exists */
  requestPasswordReset(email: string): Promise<void>;
  resetPassword(input: { token: string; password: string }): Promise<void>;
  updateProfile(input: ProfileInput): Promise<User>;
  changePassword(input: { currentPassword: string; newPassword: string }): Promise<void>;
}

export interface IdeasService {
  list(query?: IdeaQuery): Promise<IdeaPreview[]>;
  getPreview(slug: string): Promise<IdeaPreview>;
  getSlotsLeft(slug: string, state: string): Promise<number>;
  /** Ideas the signed in user has paid for */
  listOwned(): Promise<IdeaPreview[]>;
  /** The only call that returns locked content */
  getPurchasedPack(slug: string): Promise<IdeaPack>;
}

export interface OrdersService {
  /** Returns the open order if the user already has a pending one for this idea and state */
  create(input: { ideaId: string; state: string | null }): Promise<Order>;
  list(): Promise<Order[]>;
  getByReference(reference: string): Promise<Order>;
}

export type TestOutcome = "paid" | "failed" | "pending";

export interface PaymentsService {
  /** True when no real payment is taken and the tester picks the result */
  testMode: boolean;
  /** Returns the page to send the buyer to */
  start(input: { reference: string; testOutcome?: TestOutcome }): Promise<{ redirectUrl: string }>;
}

export interface Services {
  /** True when ideas are sample content, so pages can say so */
  sampleData: boolean;
  auth: AuthService;
  ideas: IdeasService;
  orders: OrdersService;
  payments: PaymentsService;
}

export type ErrorCode =
  | "UNAUTHENTICATED"
  | "INVALID_CREDENTIALS"
  | "EMAIL_TAKEN"
  | "INVALID_TOKEN"
  | "VALIDATION"
  | "NOT_PURCHASED"
  | "NOT_FOUND"
  | "ALREADY_OWNED"
  | "SOLD_OUT"
  | "RATE_LIMITED"
  | "NETWORK"
  | "SERVER";

const messages: Record<ErrorCode, string> = {
  UNAUTHENTICATED: "Please log in to continue.",
  INVALID_CREDENTIALS: "That email and password do not match.",
  EMAIL_TAKEN: "An account with this email already exists.",
  INVALID_TOKEN: "This reset link is not valid or has expired.",
  VALIDATION: "Please check the details and try again.",
  NOT_PURCHASED: "You have not bought this pack.",
  NOT_FOUND: "We could not find that.",
  ALREADY_OWNED: "You already own this pack.",
  SOLD_OUT: "There are no slots left in that state.",
  RATE_LIMITED: "Too many attempts. Please wait a few minutes and try again.",
  NETWORK: "We could not connect. Check your internet and try again.",
  SERVER: "Something went wrong on our side. Please try again.",
};

export class ServiceError extends Error {
  constructor(
    public code: ErrorCode,
    /** Messages keyed by form field name */
    public fields: Record<string, string> = {},
  ) {
    super(messages[code]);
    this.name = "ServiceError";
  }
}

export const isErrorCode = (v: unknown): v is ErrorCode => typeof v === "string" && Object.hasOwn(messages, v);

export const toServiceError = (e: unknown) => (e instanceof ServiceError ? e : new ServiceError("SERVER"));
