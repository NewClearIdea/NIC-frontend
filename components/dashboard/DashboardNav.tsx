"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { accountLinks } from "../auth/AccountMenu";

export function DashboardNav() {
  const path = usePathname();
  return (
    <nav aria-label="Account" className="mb-8 flex flex-wrap gap-2">
      {accountLinks.map((l) => {
        const current = path === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={current ? "page" : undefined}
            className={`rounded-full border px-4 py-2 text-sm ${
              current ? "border-accent bg-accent/10 text-fg" : "border-line text-mute hover:text-fg"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
