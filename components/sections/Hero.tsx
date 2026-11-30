import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section id="top" data-bg="hero" className="relative -mt-16 flex min-h-svh items-center px-5 pt-16">
      <div className="relative mx-auto w-full max-w-6xl py-24">
        <p className="mb-5 text-sm text-fg/60">Business ideas and the tech to run them</p>

        <h1 data-split="load" className="max-w-2xl font-display text-5xl leading-[1.02] md:text-7xl">
          Every business starts with a clear idea.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-fg/70">
          We find the idea, test it against a real market, then build the website, app and systems
          it runs on. For founders in every state.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="#contact">Get an idea</Button>
          <Button href="#how" variant="ghost">
            See how it works
          </Button>
        </div>

        <div className="mt-16 flex flex-wrap gap-3 text-sm">
          {["Idea packs", "Market checks", "Websites", "Web apps", "Business systems"].map((t) => (
            <span key={t} className="rounded-full bg-surface/70 px-4 py-2 text-fg/80 backdrop-blur">
              {t}
            </span>
          ))}
        </div>
      </div>

      <a
        href="#how"
        className="nudge absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-fg/60"
      >
        Scroll to follow an idea ↓
      </a>
    </section>
  );
}
