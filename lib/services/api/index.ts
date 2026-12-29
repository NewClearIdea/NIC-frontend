import { isErrorCode, ServiceError, type ErrorCode, type IdeaQuery, type Services, type User } from "../types";

const BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

const codeForStatus: Record<number, ErrorCode> = {
  400: "VALIDATION",
  401: "UNAUTHENTICATED",
  403: "NOT_PURCHASED",
  404: "NOT_FOUND",
  422: "VALIDATION",
  429: "RATE_LIMITED",
};

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      credentials: "include", // the session is an HttpOnly cookie
      headers: { Accept: "application/json", ...(body === undefined ? {} : { "Content-Type": "application/json" }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ServiceError("NETWORK");
  }
  if (!res.ok) {
    const error = (await res.json().catch(() => null))?.error;
    throw new ServiceError(
      isErrorCode(error?.code) ? error.code : (codeForStatus[res.status] ?? "SERVER"),
      error?.fields ?? {},
    );
  }
  if (res.status === 204) return undefined as T;
  try {
    return await res.json();
  } catch {
    throw new ServiceError("SERVER");
  }
}

function ideaParams(query: IdeaQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const text = params.toString();
  return text ? `?${text}` : "";
}

const seg = encodeURIComponent;

export const apiServices: Services = {
  sampleData: false,
  auth: {
    async getSession() {
      try {
        return await request<User>("GET", "/auth/session");
      } catch (e) {
        if (e instanceof ServiceError && e.code === "UNAUTHENTICATED") return null;
        throw e;
      }
    },
    login: (input) => request("POST", "/auth/login", input),
    register: (input) => request("POST", "/auth/register", input),
    logout: () => request("POST", "/auth/logout"),
    requestPasswordReset: (email) => request("POST", "/auth/password-reset/request", { email }),
    resetPassword: (input) => request("POST", "/auth/password-reset/confirm", input),
    updateProfile: (input) => request("PATCH", "/me", input),
    changePassword: (input) => request("POST", "/me/password", input),
  },
  ideas: {
    async list(query = {}) {
      if (query.ids?.length === 0) return [];
      return request("GET", `/ideas${ideaParams(query)}`);
    },
    getPreview: (slug) => request("GET", `/ideas/${seg(slug)}`),
    getSlotsLeft: async (slug, state) =>
      (await request<{ slotsLeft: number }>("GET", `/ideas/${seg(slug)}/slots?state=${seg(state)}`)).slotsLeft,
    listOwned: () => request("GET", "/me/ideas"),
    getPurchasedPack: (slug) => request("GET", `/me/ideas/${seg(slug)}/pack`),
  },
  orders: {
    create: (input) => request("POST", "/orders", input),
    list: () => request("GET", "/orders"),
    getByReference: (reference) => request("GET", `/orders/${seg(reference)}`),
  },
  payments: {
    testMode: false,
    start: ({ reference }) => request("POST", "/payments", { reference }),
  },
};
