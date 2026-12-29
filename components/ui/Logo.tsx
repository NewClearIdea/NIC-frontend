import { SiteLink } from "./SiteLink";

// Atom mark: a nod to "new clear" / nuclear
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <g className="orbit">
        <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="currentColor" strokeWidth="1.4" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="14" ry="5.5" stroke="currentColor" strokeWidth="1.4" transform="rotate(120 16 16)" />
      </g>
      <circle cx="16" cy="16" r="3.2" fill="var(--color-accent)" />
    </svg>
  );
}

export function Logo({ className = "text-fg" }: { className?: string }) {
  return (
    <SiteLink href="/#top" className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-lg tracking-tight">
        New Clear <span className="text-accent">Idea</span>
      </span>
    </SiteLink>
  );
}
