"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** Resolve a section colour token (--sec-hero, --sec-white …) to a real colour GSAP can interpolate. */
function sectionColor(key: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(`--sec-${key}`).trim();
}

/**
 * Page-wide scroll effects. Sections opt in with attributes:
 *   data-bg="hero|soft|white|brand|ink"  page colour while that section is in view
 *   data-reveal                           clip-path card-to-full-width reveal
 *   data-split                            heading revealed line by line
 *   data-card                             card that rises in with its siblings
 * Mounted last in the page so the walkthrough pin already exists when these triggers are created.
 */
export function ScrollFX() {
  // Smooth scrolling, driven by the GSAP ticker so ScrollTrigger and Lenis share one clock
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false, anchors: { offset: -64 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Opening /#faq: the browser jumps before the walkthrough pin adds its scroll distance, so jump again.
    // Reloads and back/forward keep the position the browser restores.
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const target = nav?.type === "navigate" && document.getElementById(window.location.hash.slice(1));
    const jump = () => target && lenis.scrollTo(target, { offset: -64, immediate: true });
    if (document.readyState === "complete") jump();
    else window.addEventListener("load", jump, { once: true });

    return () => {
      window.removeEventListener("load", jump);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useGSAP(() => {
    const body = document.body;
    let current = "hero";
    const setBg = (key: string, instant = false) => {
      current = key;
      const color = sectionColor(key);
      if (instant) gsap.set(body, { "--page-bg": color, overwrite: true });
      else gsap.to(body, { "--page-bg": color, duration: 0.6, ease: "power2.out", overwrite: true });
    };
    setBg("hero", true);

    // Page colour follows whichever section holds the upper part of the screen
    gsap.utils.toArray<HTMLElement>("[data-bg]").forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 30%",
        end: "bottom 30%",
        onToggle: (self) => self.isActive && setBg(sec.dataset.bg!),
      });
    });

    // Re-resolve the colour when the theme flips
    const onTheme = () => setBg(current, true);
    window.addEventListener("themechange", onTheme);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", onTheme);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Sections grow from a rounded card to full width
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((sec) => {
        gsap.fromTo(
          sec,
          { clipPath: "inset(12% 6% round 32px)" },
          {
            clipPath: "inset(0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: sec, start: "top bottom", end: "clamp(top 25%)", scrub: true },
          },
        );
      });

      // Headings slide up line by line from masked rows
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const onLoad = el.dataset.split === "load";
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true, // re-split after fonts load and on resize
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.08,
              ease: "expo.out",
              delay: onLoad ? 0.15 : 0,
              scrollTrigger: onLoad ? undefined : { trigger: el, start: "top 85%", once: true },
            }),
        });
      });

      // Cards rise and fade in, staggered per batch
      gsap.set("[data-card]", { autoAlpha: 0, y: 40 });
      ScrollTrigger.batch("[data-card]", {
        start: "top 85%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", overwrite: true }),
      });
    });

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("themechange", onTheme);
      mq.removeEventListener("change", onTheme);
      mm.revert();
      // Other pages use their own background
      gsap.killTweensOf(body);
      body.style.removeProperty("--page-bg");
    };
  });

  return null;
}
