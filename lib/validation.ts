import { states } from "./content";

export type Errors = Record<string, string>;

export const PASSWORD_MIN = 8;

const checks: Record<string, (value: string) => string | false> = {
  fullName: (v) => v.length < 2 && "Enter your full name.",
  email: (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && "Enter a valid email address.",
  phone: (v) => !normalisePhone(v) && "Enter a Nigerian mobile number, such as 0801 234 5678.",
  state: (v) => !states.includes(v) && "Choose your state.",
  password: (v) => v.length < PASSWORD_MIN && `Use at least ${PASSWORD_MIN} characters.`,
};

export function validate(values: Record<string, string>): Errors {
  const errors: Errors = {};
  for (const [name, value] of Object.entries(values)) {
    const error = checks[name]?.(name === "password" ? value : value.trim());
    if (error) errors[name] = error;
  }
  return errors;
}

/** Returns +234 format, or null when it is not a Nigerian mobile number. */
export function normalisePhone(value: string) {
  const match = value.replace(/[\s()-]/g, "").match(/^(?:\+?234|0)([789]\d{9})$/);
  return match ? `+234${match[1]}` : null;
}

/** Only allows paths on this site, so a login link cannot send people elsewhere. */
export function safeNext(value: string | null, fallback = "/dashboard") {
  if (!value?.startsWith("/")) return fallback;
  try {
    const base = "https://site.invalid";
    const url = new URL(value, base);
    const path = url.pathname + url.search + url.hash;
    // "/.//other.site" parses to a path of "//other.site", which browsers treat as a new host
    return url.origin === base && !path.startsWith("//") ? path : fallback;
  } catch {
    return fallback;
  }
}
