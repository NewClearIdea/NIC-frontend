"use client";
import { useState } from "react";
import { nav } from "@/lib/content";
import { Logo } from "../ui/Logo";
import { ThemeToggle } from "../ui/ThemeToggle";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-base/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />

        <nav className="hidden gap-7 text-sm text-mute md:flex">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-fg">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
        <ThemeToggle />
        <a
          href="#contact"
          className="hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-soft md:inline-flex"
        >
          Book a call
        </a>

        <button
          className="text-sm text-fg md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-line px-5 py-5 md:hidden">
          {[...nav, { label: "Book a call", href: "#contact" }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-fg">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
