"use client";
import { useTicker } from "./useTicker";

const chip = "rounded-xl border px-3 py-2.5 text-sm transition-all duration-300";

// I. Ideas shuffle, then one is picked
const pool = [
  "Cold room sharing",
  "Campus parcel runs",
  "Office lunch plans",
  "Salon booking app",
  "Solar cleaning",
  "Short-let manager",
];
const PICK = 3;

export function SparkVisual({ active }: { active: boolean }) {
  const t = useTicker(active, 9, 260);
  const done = t >= 9;
  const lit = done ? PICK : t % pool.length;

  return (
    <div>
      <Status text={done ? "Idea picked" : `Matching ideas… ${t}/9`} ok={done} />
      <div className="grid grid-cols-2 gap-2.5">
        {pool.map((p, i) => (
          <div
            key={p}
            className={`${chip} ${
              i === lit
                ? "border-accent bg-accent/10 text-fg"
                : "border-line text-mute"
            } ${done && i !== PICK ? "opacity-40" : ""}`}
          >
            {p}
            {done && i === PICK && <span className="ml-2 text-accent">✓</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// II. Market checks tick through
const checks = [
  ["Demand in the area", "142 salons within 5 km"],
  ["Start-up cost", "Fits the stated budget"],
  ["Competitors", "2 apps, neither local"],
  ["Revenue model", "Monthly plan per salon"],
];

export function TestVisual({ active }: { active: boolean }) {
  const t = useTicker(active, checks.length, 600);

  return (
    <div>
      <Status text={t >= checks.length ? "All checks passed" : "Testing the market…"} ok={t >= checks.length} />
      <ul className="space-y-2.5">
        {checks.map(([label, note], i) => {
          const passed = i < t;
          const running = i === t;
          return (
            <li key={label} className={`${chip} flex items-center justify-between border-line`}>
              <span className={passed ? "text-fg" : "text-mute"}>{label}</span>
              <span className="font-mono text-xs">
                {passed ? (
                  <span className="text-ok">{note}</span>
                ) : running ? (
                  <span className="text-accent">checking…</span>
                ) : (
                  <span className="text-mute">waiting</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// III. Build bars fill one by one
const parts = ["Website", "Booking app", "Payments", "Admin dashboard"];

export function BuildVisual({ active }: { active: boolean }) {
  const t = useTicker(active, parts.length, 700);

  return (
    <div>
      <Status text={t >= parts.length ? "Build complete" : `Building ${parts[t]}…`} ok={t >= parts.length} />
      <ul className="space-y-3.5">
        {parts.map((p, i) => (
          <li key={p}>
            <div className="mb-1.5 flex justify-between text-sm">
              <span className={i <= t ? "text-fg" : "text-mute"}>{p}</span>
              <span className="font-mono text-xs text-mute">{i < t ? "100%" : i === t ? "…" : "0%"}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out"
                style={{ width: i < t ? "100%" : i === t ? "55%" : "0%" }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// IV. Launch log lines appear
const log = [
  "Domain connected",
  "Site live on mobile and desktop",
  "First booking received",
  "Owner trained on dashboard",
];

export function LaunchVisual({ active }: { active: boolean }) {
  const t = useTicker(active, log.length, 550);

  return (
    <div>
      <Status text="Open for business" ok />
      <div className="mb-4 overflow-hidden rounded-xl border border-line">
        <div className="flex items-center gap-1.5 border-b border-line bg-base px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-3 font-mono text-[11px] text-mute">trimtime.ng</span>
        </div>
        <div className="p-4">
          <p className="text-lg font-semibold">TrimTime</p>
          <p className="text-xs text-mute">Book a barber near you</p>
          <div className="mt-3 inline-block rounded-full bg-accent px-3 py-1 text-xs text-white">Book now</div>
        </div>
      </div>
      <ul className="space-y-1.5 font-mono text-xs">
        {log.slice(0, t).map((l) => (
          <li key={l} className="rise text-mute">
            <span className="text-ok">●</span> {l}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[11px] text-mute/70">Example project for illustration.</p>
    </div>
  );
}

function Status({ text, ok }: { text: string; ok?: boolean }) {
  return (
    <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
      <span className={`h-1.5 w-1.5 rounded-full ${ok ? "bg-ok" : "animate-pulse bg-accent"}`} />
      <span className={ok ? "text-ok" : "text-accent"}>{text}</span>
    </p>
  );
}
