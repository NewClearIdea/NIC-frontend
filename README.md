# New Clear Idea website

Landing page for New Clear Idea. Built with Next.js 15, Tailwind CSS 4 and GSAP ScrollTrigger.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in /out
```

## Deploy

Push to GitHub, import the repo on Vercel, and deploy. No settings needed.
The build is a static export (`output: "export"`), so `/out` also works on Netlify, Cloudflare Pages or any static host.

## Where things are

```
app/
  layout.tsx          page title, meta description and account state
  page.tsx            section order
  globals.css         colors, fonts, marquee and small animations
  (site)/             catalogue, accounts, checkout and dashboard pages
lib/
  services/           typed calls for auth, ideas, orders and payments (mock and real)
  content.ts          all text: services, process, ideas, states, FAQ, contact
components/
  sections/           Nav, Hero, Walkthrough, Services, Process, Ideas, Coverage, Faq, Footer
  walkthrough/        the four animated visuals and the useTicker hook
  ui/                 Logo, Button, Eyebrow
```

## Mock data and the real API

Settings are in `.env`. Override them in your host's settings.

- `NEXT_PUBLIC_USE_MOCKS=true` uses sample ideas and a test checkout. Accounts and orders live only in that browser.
- Any other value sends requests to `NEXT_PUBLIC_API_URL`. See `docs/api-contract.md`.

Both are read at build time. The build asks the service for the list of ideas and makes one page for each, so
the API must be running during a real build, and new ideas need a new build.

With mocks on:

- Log in as `demo@example.com` with any password, or register. `wrong-password` shows the login error.
- Choose paid, failed or pending at checkout. Buying again after pending lets you change the result.
- Open `/reset-password?token=test-token` to test a password reset.
- Run `localStorage.setItem("nci-mock-fail", "1")` in the console to see error states. Remove it to recover.
- Run `localStorage.removeItem("nci-mock-db")` to start again.

Mock mode is not secure. Do not put real pack content in `lib/services/mock`.

## Before you share it

1. Set `NEXT_PUBLIC_USE_MOCKS=false` before you take real customers.
1. Have `/terms` and `/privacy` written and reviewed. They are placeholders.
1. Replace `contact.email` and `contact.whatsapp` in `lib/content.ts` with real details.
2. Read the copy in `lib/content.ts` and adjust anything that does not match how you will work.
3. The TrimTime card in the walkthrough is labelled as an example. Swap it for real client work when you have some.

## Changing the look

Colors and fonts are tokens in `app/globals.css` under `@theme`. Brand colors: `--color-brand` #99A6F9, `--color-accent` #FE885C, white surfaces.

## How the scroll walkthrough works

`components/sections/Walkthrough.tsx` pins the section with ScrollTrigger for four screens of scrolling.
Scroll progress (0 to 1) is split into four steps. The active step's visual gets `active={true}`, and
`useTicker` counts up while it is active to drive the checklist, progress bars and log lines.
To add a step, add an entry to the `steps` array and a matching visual in `Visuals.tsx`.

## Font

The design uses Satoshi Variable (free from fontshare.com/fonts/satoshi).
Download it, copy `Satoshi-Variable.woff2` into `public/fonts/`, and it loads automatically.
Until then the site falls back to Plus Jakarta Sans.
