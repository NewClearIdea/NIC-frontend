import { ideas } from "@/lib/content";
import { Button, Eyebrow } from "../ui/Button";

export function Ideas() {
  const half = Math.ceil(ideas.length / 2);
  const rows = [ideas.slice(0, half), ideas.slice(half)];

  return (
    <section id="ideas" data-bg="white" data-reveal className="py-24">
      <div className="mx-auto mb-12 max-w-6xl px-5">
        <Eyebrow>Sample ideas</Eyebrow>
        <h2 data-split className="max-w-2xl font-display text-4xl tracking-tight md:text-5xl">
          Ideas built for the market you are in.
        </h2>
        <p className="mt-4 max-w-xl text-mute">
          A few of the kinds of ideas we work on. Yours will be matched to your state and budget.
        </p>
      </div>

      <div className="fade-edges space-y-4 overflow-hidden">
        {rows.map((row, r) => (
          // pr-4 matches the gap so half the row is exactly one copy and the loop has no jump
          <div key={r} className={`marquee gap-4 pr-4 ${r === 1 ? "reverse" : ""}`}>
            {[...row, ...row].map((idea, i) => (
              <article
                data-card
                key={i}
                className="w-72 shrink-0 rounded-2xl border border-line bg-surface p-5"
                aria-hidden={i >= row.length}
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  {idea.sector}
                </span>
                <p className="mt-3 text-lg font-semibold leading-snug">{idea.title}</p>
              </article>
            ))}
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-5">
        <Button href="/ideas" variant="ghost">
          Browse all ideas
        </Button>
      </div>
    </section>
  );
}
