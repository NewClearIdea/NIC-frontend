"use client";
import { services } from "@/lib/services";
import { useAsync } from "@/lib/useAsync";
import { IdeaCard } from "../ideas/IdeaCard";
import { Button } from "../ui/Button";
import { EmptyState, ErrorState, Loading } from "../ui/States";

const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

export function MyIdeas() {
  const ideas = useAsync("owned", () => services.ideas.listOwned());

  if (ideas.status === "loading") return <Loading label="Loading your ideas" className={grid} />;
  if (ideas.status === "error") return <ErrorState error={ideas.error} onRetry={() => ideas.reload()} />;
  if (!ideas.data.length) {
    return (
      <EmptyState title="You have no packs yet" action={<Button href="/ideas">Browse all ideas</Button>}>
        Packs you buy will appear here.
      </EmptyState>
    );
  }
  return (
    <div className={grid}>
      {ideas.data.map((idea) => (
        <IdeaCard key={idea.id} idea={idea} owned href={`/dashboard/ideas/${idea.slug}`} />
      ))}
    </div>
  );
}
