"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BuildVisual, LaunchVisual, SparkVisual, TestVisual } from "../walkthrough/Visuals";
import { Eyebrow } from "../ui/Button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  {
    n: "I",
    title: "We find the idea",
    body: "Tell us your budget, state and skills. We return a short list of ideas that fit, and you pick one.",
    Visual: SparkVisual,
  },
  {
    n: "II",
    title: "We test it first",
    body: "Before you spend, we check demand, cost and competition where you plan to operate.",
    Visual: TestVisual,
  },
  {
    n: "III",
    title: "We build the tech",
    body: "Website, app, payments and the admin tools you need to run it. Built for how your customers use their phones.",
    Visual: BuildVisual,
  },
  {
    n: "IV",
    title: "You open the doors",
    body: "You launch with a working system and a plan. We stay on for support if you want us.",
    Visual: LaunchVisual,
  },
];

export function Walkthrough() {
  const stage = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  // Pin the stage; scroll progress picks the step
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: stage.current,
      // Below the sticky nav; on short screens align to the bottom so the visual is not cut off while pinned
      start: () => (stage.current!.offsetHeight > window.innerHeight - 64 ? "bottom bottom" : "top 64px"),
      invalidateOnRefresh: true,
      end: `+=${steps.length * 90}%`,
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        setProgress(self.progress);
        setStep(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)));
      },
    });
  });

  return (
    <section id="how" data-bg="soft" data-reveal>
      <div ref={stage} className="flex min-h-[calc(100svh-4rem)] items-center">
        <div className="mx-auto grid w-full max-w-6xl gap-5 px-5 py-6 md:grid-cols-2 md:gap-16 md:py-16">
          <div>
            <div className="hidden md:block"><Eyebrow>How it works</Eyebrow></div>
            <h2 data-split className="mb-4 font-display text-3xl tracking-tight md:mb-8 md:text-5xl">
              From a spark to a running business.
            </h2>

            <ol className="space-y-1 md:space-y-2">
              {steps.map((s, i) => (
                <li
                  key={s.n}
                  className={`rounded-xl border px-4 py-2.5 transition-all md:p-4 duration-300 ${
                    i === step ? "border-accent/50 bg-surface shadow-sm" : "border-transparent opacity-50"
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="w-6 font-mono text-accent">{s.n}</span>
                    <h3 className="font-medium">{s.title}</h3>
                    <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-mute">
                      {i < step ? "done" : i === step ? "now" : "next"}
                    </span>
                  </div>
                  {i === step && <p className="rise mt-2 pl-7 text-sm text-mute">{s.body}</p>}
                </li>
              ))}
            </ol>

            <div className="mt-6 hidden h-0.5 bg-line md:block">
              <div className="h-full bg-accent" style={{ width: `${progress * 100}%` }} />
            </div>
          </div>

          <div className="relative min-h-[300px] rounded-2xl border border-line bg-surface p-5 shadow-[0_20px_60px_-25px_rgba(60,70,160,0.35)] md:min-h-[360px] md:p-6 md:self-center">
            {steps.map(({ n, Visual }, i) => (
              <div
                key={n}
                className={`transition-opacity duration-300 ${
                  i === step ? "opacity-100" : "pointer-events-none absolute inset-6 opacity-0"
                }`}
              >
                <Visual active={i === step} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
