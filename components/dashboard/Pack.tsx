"use client";
import { describeStates } from "@/lib/catalogue";
import { bookingHref } from "@/lib/content";
import { formatDate } from "@/lib/dates";
import { formatNaira, formatNairaRange } from "@/lib/money";
import { services, type IdeaPack, type PackSections } from "@/lib/services";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "../auth/AuthProvider";
import { IdeaNotFound } from "../ideas/IdeaNotFound";
import { SampleNotice } from "../ideas/SampleNotice";
import { Button } from "../ui/Button";
import { PageTitle } from "../ui/Page";
import { EmptyState, ErrorState, Loading } from "../ui/States";

const parts: { id: string; key: keyof PackSections; title: string }[] = [
  { id: "overview", key: "overview", title: "Overview" },
  { id: "costs", key: "startupCosts", title: "Start-up costs" },
  { id: "suppliers", key: "suppliers", title: "Suppliers" },
  { id: "pricing", key: "pricing", title: "Pricing" },
  { id: "plan", key: "first90Days", title: "First 90 days" },
  { id: "risks", key: "risks", title: "Risks" },
];

export function Pack({ slug }: { slug: string }) {
  const { user } = useAuth();
  const pack = useAsync(`${user?.id}:${slug}`, () => services.ideas.getPurchasedPack(slug));

  if (pack.status === "loading") return <Loading label="Loading your pack" />;
  if (pack.status === "error") {
    if (pack.error.code === "NOT_FOUND") return <IdeaNotFound />;
    if (pack.error.code === "NOT_PURCHASED") {
      return (
        <EmptyState
          level="h1"
          title="You do not own this pack"
          action={<Button href={`/ideas/${slug}`}>View the preview</Button>}
        >
          Buy the pack to read the full content.
        </EmptyState>
      );
    }
    return <ErrorState error={pack.error} onRetry={() => pack.reload()} />;
  }
  return <PackContent pack={pack.data} email={user?.email ?? ""} />;
}

function PackContent({ pack, email }: { pack: IdeaPack; email: string }) {
  const ready = parts.filter((p) => pack.sections[p.key].length > 0);

  return (
    <article>
      <PageTitle title={pack.title}>
        <p>{pack.summary}</p>
        <p className="mt-3 text-xs">
          Bought by <span className="break-all">{email}</span>. Figures last checked {formatDate(pack.lastCheckedAt)}.
          States covered: {describeStates(pack.states)}.
        </p>
      </PageTitle>

      {ready.length === 0 ? (
        <EmptyState title="This pack is not ready yet">The full content is still being written.</EmptyState>
      ) : (
        <>
          <SampleNotice />
          <div className="lg:grid lg:grid-cols-[200px_1fr] lg:items-start lg:gap-10">
            <nav
              aria-label="Pack sections"
              className="sticky top-16 z-10 -mx-5 mb-8 overflow-x-auto border-b border-line bg-base px-5 py-3 lg:top-24 lg:mx-0 lg:border-0 lg:p-0"
            >
              <ul className="flex gap-2 lg:flex-col">
                {ready.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#${p.id}`}
                      className="block whitespace-nowrap rounded-full border border-line px-4 py-2 text-sm text-mute -outline-offset-2 hover:border-accent hover:text-fg"
                    >
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="min-w-0 space-y-12">
              {ready.map((p) => (
                <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="scroll-mt-36 lg:scroll-mt-24">
                  <h2 id={`${p.id}-title`} className="mb-4 text-2xl font-semibold">
                    {p.title}
                  </h2>
                  <SectionBody part={p.key} pack={pack} />
                </section>
              ))}
            </div>
          </div>
        </>
      )}

      <section className="mt-14 rounded-2xl border border-line bg-surface p-6 md:p-8">
        <h2 className="text-lg font-semibold">Want help with the tech?</h2>
        <p className="mb-6 mt-2 text-mute">We can build the website, app or system this business needs.</p>
        <Button href={bookingHref}>Build this with us</Button>
      </section>
    </article>
  );
}

const card = "rounded-2xl border border-line bg-surface p-5";

function SectionBody({ part, pack }: { part: keyof PackSections; pack: IdeaPack }) {
  const s = pack.sections;
  switch (part) {
    case "overview":
      return (
        <div className="max-w-2xl space-y-4">
          {s.overview.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      );
    case "startupCosts":
      return <CostTable costs={s.startupCosts} />;
    case "suppliers":
      return (
        <ul className="grid gap-4 md:grid-cols-2">
          {s.suppliers.map((x) => (
            <li key={x.type} className={card}>
              <h3 className="font-semibold">{x.type}</h3>
              <p className="mt-2 text-sm">{x.whereToLook}</p>
              <p className="mt-2 text-sm text-mute">{x.whatToAsk}</p>
            </li>
          ))}
        </ul>
      );
    case "pricing":
      return (
        <ul className="grid gap-4 md:grid-cols-3">
          {s.pricing.map((x) => (
            <li key={x.offer} className={card}>
              <h3 className="text-sm text-mute">{x.offer}</h3>
              <p className="mt-1 text-xl font-semibold">{formatNaira(x.priceKobo)}</p>
              <p className="mt-2 text-sm text-mute">{x.note}</p>
            </li>
          ))}
        </ul>
      );
    case "first90Days":
      return (
        <ol className="space-y-4">
          {s.first90Days.map((x) => (
            <li key={x.period} className={card}>
              <h3 className="font-semibold">{x.period}</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
                {x.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      );
    case "risks":
      return (
        <ul className="space-y-4">
          {s.risks.map((x) => (
            <li key={x.risk} className={card}>
              <h3 className="font-semibold">{x.risk}</h3>
              <p className="mt-2 text-sm text-mute">{x.response}</p>
            </li>
          ))}
        </ul>
      );
  }
}

function CostTable({ costs }: { costs: PackSections["startupCosts"] }) {
  const sum = (key: "lowKobo" | "highKobo") => costs.reduce((total, c) => total + c[key], 0);
  return (
    <div className="rounded-2xl border border-line bg-surface px-4 md:px-5">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Start-up costs, low and high estimates</caption>
        <thead className="text-mute">
          <tr>
            <th scope="col" className="py-3 pr-3 font-medium">Item</th>
            <th scope="col" className="py-3 pl-3 text-right font-medium">Estimate</th>
          </tr>
        </thead>
        <tbody>
          {costs.map((c) => (
            <tr key={c.item} className="border-t border-line align-top">
              <th scope="row" className="py-3 pr-3 font-normal">
                {c.item}
                <span className="mt-0.5 block text-xs text-mute">{c.note}</span>
              </th>
              <td className="py-3 pl-3 text-right">{formatNairaRange(c.lowKobo, c.highKobo)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-line align-top font-semibold">
            <th scope="row" className="py-3 pr-3">Total</th>
            <td className="py-3 pl-3 text-right">{formatNairaRange(sum("lowKobo"), sum("highKobo"))}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
