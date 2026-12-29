"use client";
import { useState } from "react";
import { describeStates } from "@/lib/catalogue";
import { formatDate } from "@/lib/dates";
import { formatNaira, formatNairaRange } from "@/lib/money";
import { services, type IdeaPreview } from "@/lib/services";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "../auth/AuthProvider";
import { Button, buttonClass, Eyebrow } from "../ui/Button";
import { PageTitle } from "../ui/Page";
import { ErrorState, Loading } from "../ui/States";
import { IdeaNotFound } from "./IdeaNotFound";
import { PackNotice } from "./PackNotice";
import { SampleNotice } from "./SampleNotice";
import { StateSlots, useSlots } from "./StateSlots";
import { useOwned } from "./useOwned";

export function IdeaDetail({ slug }: { slug: string }) {
  const idea = useAsync(slug, () => services.ideas.getPreview(slug));

  if (idea.status === "loading") return <Loading label="Loading idea" />;
  if (idea.status === "error") {
    return idea.error.code === "NOT_FOUND" ? <IdeaNotFound /> : <ErrorState error={idea.error} onRetry={() => idea.reload()} />;
  }
  return <Detail idea={idea.data} />;
}

function Detail({ idea }: { idea: IdeaPreview }) {
  return (
    <>
      <Eyebrow>{idea.category}</Eyebrow>
      <PageTitle title={idea.title}>{idea.summary}</PageTitle>
      <SampleNotice />
      <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <Block title="The problem">
            <p>{idea.problem}</p>
          </Block>
          <Block title="Who it suits">
            <ul className="list-disc space-y-1 pl-5">
              {idea.suitedTo.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Block>
          <Block title="Start-up budget">
            <p>{formatNairaRange(idea.budgetMinKobo, idea.budgetMaxKobo)}</p>
          </Block>
          <Block title="States covered">
            <p>{describeStates(idea.states)}</p>
          </Block>
          <Block title="Figures last checked">
            <p>
              <time dateTime={idea.lastCheckedAt}>{formatDate(idea.lastCheckedAt)}</time>
            </p>
          </Block>
          <Block title="What the pack contains">
            <ul className="space-y-2">
              {idea.sectionTitles.map((title) => (
                <li key={title} className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-4 py-3">
                  <span>{title}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-mute">
                    <LockIcon /> Locked
                  </span>
                </li>
              ))}
            </ul>
          </Block>
        </div>
        <BuyBox idea={idea} />
      </div>
    </>
  );
}

function BuyBox({ idea }: { idea: IdeaPreview }) {
  const [state, setState] = useState("");
  const { status } = useAuth();
  const owned = useOwned();
  const view = useSlots(idea, state);

  const checkout = `/checkout/${idea.slug}${view.limited ? `?state=${encodeURIComponent(state)}` : ""}`;
  const href = status === "out" ? `/login?next=${encodeURIComponent(checkout)}` : checkout;

  return (
    <aside aria-label="Buy this pack" className="space-y-5 rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-24">
      <p className="text-3xl font-semibold">{formatNaira(idea.priceKobo)}</p>
      {!owned.ready ? (
        <p role="status" className="py-3 text-sm text-mute">
          Checking your account…
        </p>
      ) : owned.has(idea.id) ? (
        <>
          <p>You own this pack.</p>
          <Button href={`/dashboard/ideas/${idea.slug}`}>Open pack</Button>
        </>
      ) : (
        <>
          {view.limited && <StateSlots idea={idea} state={state} onChange={setState} view={view} />}
          {view.ok ? (
            <Button href={href}>Buy this pack</Button>
          ) : (
            <button type="button" disabled className={`${buttonClass()} cursor-not-allowed opacity-50`}>
              Buy this pack
            </button>
          )}
        </>
      )}
      <PackNotice />
    </aside>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-semibold">{title}</h2>
      <div className="text-fg/80">{children}</div>
    </section>
  );
}

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}
