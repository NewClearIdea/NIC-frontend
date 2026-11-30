import { faq } from "@/lib/content";
import { Eyebrow } from "../ui/Button";

export function Faq() {
  return (
    <section id="faq" data-bg="white" data-reveal className="px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.6fr]">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 data-split className="font-display text-4xl tracking-tight md:text-5xl">Questions we get.</h2>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg">
                {f.q}
                <span className="text-2xl leading-none text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-xl text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
