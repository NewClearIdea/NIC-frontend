import type { ReactNode } from "react";
import { Footer } from "../sections/Footer";
import { Nav } from "../sections/Nav";

/** Header, main area and footer for every page except the landing page. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-base">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-accent px-5 py-3 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 outline-none md:py-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="font-display text-4xl md:text-5xl">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-mute">{children}</div>}
    </header>
  );
}
