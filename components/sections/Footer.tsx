import { contact, nav } from "@/lib/content";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import { SiteLink } from "../ui/SiteLink";

export function Cta() {
  return (
    <section id="contact" data-bg="ink" data-reveal className="relative overflow-hidden px-5 pt-28 pb-56 text-center text-white">
      <div className="pointer-events-none absolute -bottom-[230px] left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#ff9b6e] to-[#ff6a35] opacity-90" />
      <h2 data-split className="relative mx-auto max-w-3xl font-display text-4xl tracking-tight md:text-6xl">
        Have the budget but not the idea? Start here.
      </h2>
      <p className="relative mx-auto mt-5 max-w-xl text-white/70">
        Book a free first call. Tell us where you are and what you can invest, and we will tell you
        what we would build.
      </p>
      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        <Button href={contact.whatsapp}>Chat on WhatsApp</Button>
        <Button href={`mailto:${contact.email}`} variant="light">
          {contact.email}
        </Button>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-12 text-sm text-white/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo className="text-white" />
          <p className="mt-3 max-w-xs">Business ideas and the tech to run them. Nationwide.</p>
        </div>
        <nav className="grid grid-cols-2 gap-x-10 gap-y-2">
          {nav.map((l) => (
            <SiteLink key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </SiteLink>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs">
        © {new Date().getFullYear()} New Clear Idea. All rights reserved.
      </p>
    </footer>
  );
}
