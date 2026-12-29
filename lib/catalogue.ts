import { states } from "./content";
import type { IdeaQuery, IdeaSort } from "./services";

export const categories = [
  "Agro", "Logistics", "Food", "Retail", "Services", "Education", "Health", "Energy", "Property", "Fashion",
];

const naira = (n: number) => n * 100;

export const budgets: { value: string; label: string; min?: number; max?: number }[] = [
  { value: "under-500k", label: "Under ₦500,000", max: naira(500_000) - 1 },
  { value: "500k-2m", label: "₦500,000 to ₦2 million", min: naira(500_000), max: naira(2_000_000) },
  { value: "2m-5m", label: "₦2 million to ₦5 million", min: naira(2_000_000), max: naira(5_000_000) },
  { value: "over-5m", label: "Over ₦5 million", min: naira(5_000_000) + 1 },
];

export const sorts: { value: IdeaSort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

/** Reads filters from the URL and ignores values we do not know. */
export function readFilters(params: { get(name: string): string | null }) {
  const pick = (name: string, allowed: string[]) => {
    const value = params.get(name) ?? "";
    return allowed.includes(value) ? value : "";
  };
  return {
    q: (params.get("q") ?? "").slice(0, 100),
    category: pick("category", categories),
    budget: pick("budget", budgets.map((b) => b.value)),
    state: pick("state", states),
    sort: (pick("sort", sorts.map((s) => s.value)) || "newest") as IdeaSort,
  };
}

export function toQuery(filters: ReturnType<typeof readFilters>): IdeaQuery {
  const budget = budgets.find((b) => b.value === filters.budget);
  return {
    search: filters.q || undefined,
    category: filters.category || undefined,
    state: filters.state || undefined,
    budgetMinKobo: budget?.min,
    budgetMaxKobo: budget?.max,
    sort: filters.sort,
  };
}

export const describeStates = (covered: string[]) =>
  covered.length === states.length ? "All 36 states and the FCT" : covered.join(", ");
