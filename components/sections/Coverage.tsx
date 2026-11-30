"use client";
import { useEffect, useState } from "react";
import { states } from "@/lib/content";
import { Eyebrow } from "../ui/Button";

export function Coverage() {
  const [lit, setLit] = useState<number[]>([]);

  // Light a few random states at a time
  useEffect(() => {
    const id = setInterval(() => {
      setLit(Array.from({ length: 5 }, () => Math.floor(Math.random() * states.length)));
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="coverage" data-bg="white" data-reveal className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>Coverage</Eyebrow>
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-end">
          <h2 data-split className="font-display text-4xl tracking-tight md:text-5xl">
            36 states and the FCT.
          </h2>
          <p className="text-mute">
            Good ideas depend on where you are. A business that works in Ikeja may fail in Jos. We
            test every idea against the state you plan to open in, and work with you online wherever
            you are.
          </p>
        </div>

        <ul className="mt-12 flex flex-wrap gap-2">
          {states.map((s, i) => (
            <li
              key={s}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-700 ${
                lit.includes(i) ? "border-accent bg-accent/10 text-fg" : "border-line text-mute"
              }`}
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
