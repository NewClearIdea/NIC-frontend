import { SiteLink } from "./SiteLink";

type Variant = "solid" | "ghost" | "light";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
};

export function buttonClass(variant: Variant = "solid") {
  const base =
    "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors";
  const styles = {
    solid: "bg-accent text-white hover:bg-accent-soft",
    ghost: "border border-fg/15 bg-surface/60 text-fg hover:border-accent hover:text-accent",
    light: "border border-white/25 text-white hover:border-accent hover:text-accent",
  }[variant];
  return `${base} ${styles}`;
}

export function Button({ href, children, variant = "solid" }: Props) {
  return (
    <SiteLink href={href} className={buttonClass(variant)}>
      {children}
    </SiteLink>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 font-mono text-sm uppercase tracking-wider text-accent">{children}</p>
  );
}
