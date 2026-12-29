"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthProvider";

export const accountLinks = [
  { label: "My ideas", href: "/dashboard" },
  { label: "Orders", href: "/dashboard/orders" },
  { label: "Settings", href: "/dashboard/settings" },
];

export function LogoutButton({ className }: { className: string }) {
  const { logout } = useAuth();
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");
  return (
    <button
      type="button"
      className={className}
      aria-disabled={state === "busy"}
      onClick={() => {
        if (state === "busy") return;
        setState("busy");
        logout().catch(() => setState("failed"));
      }}
    >
      <span aria-live="polite">
        {state === "busy" ? "Logging out…" : state === "failed" ? "Log out failed. Try again" : "Log out"}
      </span>
    </button>
  );
}

export function AccountMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item = "block w-full rounded-lg px-3 py-2.5 text-left text-sm text-fg hover:bg-accent/10";

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="account-menu"
        onClick={() => setOpen((o) => !o)}
        className="rounded-full border border-line px-4 py-2 text-sm font-medium text-fg hover:border-accent hover:text-accent"
      >
        Account
      </button>
      <div
        id="account-menu"
        hidden={!open}
        className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-line bg-surface p-2 shadow-lg"
      >
        {accountLinks.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={item}>
            {l.label}
          </Link>
        ))}
        <LogoutButton className={item} />
      </div>
    </div>
  );
}
