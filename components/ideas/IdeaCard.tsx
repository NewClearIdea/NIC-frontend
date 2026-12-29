import Link from "next/link";
import { describeStates } from "@/lib/catalogue";
import { formatNaira, formatNairaRange } from "@/lib/money";
import type { IdeaPreview } from "@/lib/services";

export function IdeaCard({ idea, owned, href }: { idea: IdeaPreview; owned?: boolean; href?: string }) {
  return (
    <article className="relative flex flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/60">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-wider text-accent">{idea.category}</span>
        {owned && <span className="rounded-full border border-ok px-2.5 py-0.5 text-xs font-medium">Owned</span>}
      </div>
      <h2 className="mt-3 text-lg font-semibold leading-snug">
        {/* The link covers the whole card */}
        <Link href={href ?? `/ideas/${idea.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {idea.title}
        </Link>
      </h2>
      <p className="mt-2 text-sm text-mute">{idea.summary}</p>
      <dl className="mt-5 space-y-2 text-sm">
        <div>
          <dt className="text-mute">Start-up budget</dt>
          <dd>{formatNairaRange(idea.budgetMinKobo, idea.budgetMaxKobo)}</dd>
        </div>
        <div>
          <dt className="text-mute">States covered</dt>
          <dd>{describeStates(idea.states)}</dd>
        </div>
      </dl>
      <p className="mt-auto border-t border-line pt-4 text-lg font-semibold [dl+&]:mt-5">
        <span className="sr-only">Pack price </span>
        {formatNaira(idea.priceKobo)}
      </p>
    </article>
  );
}
