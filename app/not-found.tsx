import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageTitle, SiteShell } from "@/components/ui/Page";

export const metadata: Metadata = { title: "Page not found | New Clear Idea" };

export default function NotFound() {
  return (
    <SiteShell>
      <PageTitle title="We could not find that page">
        The link may be wrong, or the idea may no longer be in the catalogue.
      </PageTitle>
      <Button href="/ideas">Browse all ideas</Button>
    </SiteShell>
  );
}
