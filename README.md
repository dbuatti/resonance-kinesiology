# kinesiology.danielebuatti.com

Resonance Kinesiology, Daniele Buatti's FNH kinesiology practice in Toorak, Melbourne.
React 18 + Vite + TypeScript + Tailwind, deployed on Vercel. Bookings run through Cal.com.

## Develop

```bash
pnpm install
pnpm run dev        # Vite dev server on :8080
```

## Verify

```bash
pnpm run verify     # typecheck, lint and production build
```

Agents: read `AGENTS.md` first.

## Structure

- `src/pages/` one file per route; routes live in `src/App.tsx`
- `src/components/RouteMeta.tsx` per-route title, description, canonical and robots.
  The home entry mirrors the static tags in `index.html`; `/guide` sets its own
- `src/content/` page copy: the session guide and the shared FAQs
- `src/config/integrations.ts` booking links
- `public/sitemap.xml` update when a page is added
- `supabase/functions/calcom-webhook/` Cal.com booking webhook (Deno)

## Environment

See `.env.example`. Google Analytics only loads when `VITE_GA4_MEASUREMENT_ID` is set.
