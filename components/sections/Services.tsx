import { services } from "@/lib/content";
import { Eyebrow } from "../ui/Button";

export function Services() {
  return (
    <section id="services" data-bg="white" data-reveal className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Services</Eyebrow>
        <h2 data-split className="max-w-2xl font-display text-4xl tracking-tight md:text-5xl">
          Two halves of one job: the idea and the tech.
        </h2>

        <Group label="The idea" items={services.ideas} cols="md:grid-cols-3" />
        <Group label="The tech" items={services.tech} cols="md:grid-cols-4" />
      </div>
    </section>
  );
}

function Group({
  label,
  items,
  cols,
}: {
  label: string;
  items: { title: string; body: string }[];
  cols: string;
}) {
  return (
    <div className="mt-14">
      <p className="mb-5 text-sm text-mute">{label}</p>
      <div className={`grid gap-4 ${cols}`}>
        {items.map((s) => (
          <article
            data-card
            key={s.title}
            className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/60"
          >
            <span className="mb-6 block h-2 w-2 rounded-full bg-accent transition-transform group-hover:scale-150" />
            <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
            <p className="text-sm leading-relaxed text-mute">{s.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
