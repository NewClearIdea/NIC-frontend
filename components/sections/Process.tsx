import { process } from "@/lib/content";

export function Process() {
  return (
    <section data-bg="brand" data-reveal className="relative overflow-hidden px-5 py-24 text-fg">
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-accent/90" aria-hidden />
      <div className="relative mx-auto max-w-6xl">
        <p className="mb-4 font-mono text-sm uppercase tracking-wider text-fg/60">The process</p>
        <h2 data-split className="max-w-2xl font-display text-4xl md:text-5xl">
          Five stops from first call to launch.
        </h2>

        <ol className="mt-14 grid gap-3 md:grid-cols-5">
          {process.map((p) => (
            <li data-card key={p.n} className="rounded-2xl bg-surface/85 p-6 backdrop-blur">
              <span className="font-mono text-sm text-accent">{p.n}</span>
              <h3 className="mt-6 mb-2 text-lg font-semibold">{p.title}</h3>
              <p className="text-sm leading-relaxed text-fg/70">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
