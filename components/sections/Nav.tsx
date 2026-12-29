"use client";
import { useState } from "react";
import { bookingHref, nav } from "@/lib/content";
import { AccountMenu, accountLinks, LogoutButton } from "../auth/AccountMenu";
import { useAuth } from "../auth/AuthProvider";
import { Logo } from "../ui/Logo";
import { SiteLink } from "../ui/SiteLink";
import { ThemeToggle } from "../ui/ThemeToggle";

export function Nav() {
  const [open, setOpen] = useState(false);
  const { status } = useAuth();
  const loggedIn = status === "in";

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-base/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />

        <nav aria-label="Main" className="hidden gap-7 text-sm text-mute lg:flex">
          {nav.map((l) => (
            <SiteLink key={l.href} href={l.href} className="hover:text-fg">
              {l.label}
            </SiteLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="hidden items-center gap-3 lg:flex">
            {loggedIn ? (
              <AccountMenu />
            ) : (
              <SiteLink
                href="/login"
                className={`px-2 py-2 text-sm font-medium text-fg hover:text-accent ${status === "loading" ? "invisible" : ""}`}
              >
                Log in
              </SiteLink>
            )}
            <a
              href={bookingHref}
              className="inline-flex rounded-full bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-soft"
            >
              Book a call
            </a>
          </div>

          <button
            type="button"
            className="py-2 text-sm text-fg lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="flex max-h-[calc(100svh-4rem)] flex-col gap-4 overflow-y-auto border-t border-line bg-base px-5 py-5 lg:hidden"
        >
          {[
            ...nav,
            { label: "Book a call", href: bookingHref },
            ...(loggedIn ? accountLinks : [{ label: "Log in", href: "/login" }]),
          ].map((l) => (
            <SiteLink key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-fg">
              {l.label}
            </SiteLink>
          ))}
          {loggedIn && <LogoutButton className="text-left text-fg" />}
        </nav>
      )}
    </header>
  );
}
