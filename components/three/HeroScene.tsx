"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { AtomScroll } from "./AtomCanvas";
import { ErrorBoundary } from "./ErrorBoundary";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// WebGL only runs in the browser
const AtomCanvas = dynamic(() => import("./AtomCanvas"), { ssr: false });

/**
 * Fixed layer behind the hero. One scrubbed ScrollTrigger on #top drives the atom
 * (scale, 180° turn, drift to the top right, rings spreading) and then fades the layer out.
 */
export function HeroScene() {
  const layer = useRef<HTMLDivElement>(null);
  const scroll = useRef<AtomScroll>({ scale: 1, rotY: 0, shiftX: 0, shiftY: 0, spread: 0 }).current;
  const [active, setActive] = useState(true);

  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: 1 },
      // Use the smoothed timeline progress, so rendering stops only once the fade has finished
      onUpdate() {
        const done = tl.progress() >= 0.999;
        setActive((a) => (a === !done ? a : !done));
      },
    });
    tl.to(scroll, { scale: 0.45, rotY: Math.PI, shiftX: 1, shiftY: 1, spread: 1, duration: 1 }, 0).to(
      layer.current,
      { autoAlpha: 0, duration: 0.3 },
      0.7,
    );
  });

  return (
    <div ref={layer} className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      {/* Soft periwinkle bloom behind the atom */}
      <div className="absolute right-[-10%] top-1/2 h-[70vmin] w-[70vmin] -translate-y-1/2 rounded-full bg-brand/40 blur-3xl md:right-[8%]" />
      <ErrorBoundary>
        <AtomCanvas scroll={scroll} active={active} />
      </ErrorBoundary>
    </div>
  );
}
