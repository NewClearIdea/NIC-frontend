import { services } from "@/lib/services";

/** The static export builds one page per idea, so new ideas need a new build. */
export async function ideaParams() {
  return (await services.ideas.list()).map(({ slug }) => ({ slug }));
}
