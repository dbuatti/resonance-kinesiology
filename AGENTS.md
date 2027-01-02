# kinesiology.danielebuatti.com: agent guide

Public site for Resonance Kinesiology, Daniele Buatti's one-to-one FNH kinesiology practice. It is not the choir (resonance.danielebuatti.com) and not the practice CRM (the separate `kinesiology-app` repo). Never mix them in copy.

`AI_RULES.md` has the stack rules. This file has what you cannot guess from the code.

## Before you finish

- Run `pnpm run verify` (typecheck, lint, build). It is clean. Keep it clean.
- `main` is the production branch on Vercel. Treat a push to `main` as a live release, and only push when Daniele asks.
- No em dashes in anything. Australian English. Warm, calm, no hype, no medical claims or promised outcomes.
- Never invent prices, hours, dates or links. Check the live source or ask.

## Where things live

| Change | Edit |
| --- | --- |
| Routes | `src/App.tsx` (every page except home is lazy loaded) |
| Page title, description, canonical, robots | `src/components/RouteMeta.tsx` |
| FAQs | `src/content/faqs.ts` |
| Session guide copy | `src/content/kinesiology-guide.ts` |
| Booking links | `src/config/integrations.ts` |
| Structured data | `src/utils/structured-data.ts` and the static block in `index.html` |

## Keep in step

- Adding a page means: the route, a `RouteMeta` entry, and `public/sitemap.xml`. A route with no entry is treated as unknown and gets `noindex`.
- The home entry in `RouteMeta.tsx` must match the static tags in `index.html`.
- `/guide` is `null` in `RouteMeta.tsx` on purpose, because `Guide.tsx` sets its own head.
- FAQ items are `{ question, answer }`. The FAQ schema reads the same array as the page, so a renamed field silently empties the schema.
- A price, address or opening hours change touches the page copy, `index.html` and the structured data.

## Booking

- Cal.com is the booking system. Popups use the snippet in `index.html` plus `data-cal-link`.
- Acuity remains only for `/schedule?type=free-access`. Do not use it for anything new, and do not remove it until Daniele confirms it is retired.
- Cal.com, Acuity and Maps embeds may be blocked in a sandbox. If you could not load them, say so rather than reporting them as working.

## Gotchas

- Tailwind opacity modifiers are whole numbers: `bg-black/75`, not `bg-black/0.75`. The invalid form produces no CSS and no error.
- Google Analytics loads only when `VITE_GA4_MEASUREMENT_ID` is set. `VITE_` values are public and baked in at build time, so never put a secret in one, and redeploy after changing it.
- There is no privacy policy or terms page on this site. Do not link to `/privacy` or `/terms` until they exist. Do not write or publish legal text without Daniele's approval.
- Phone photos can carry GPS coordinates. This repo is public, so strip EXIF before committing, and keep the ICC profile or iPhone colours shift.
- Resize photos to the size they are shown at, and prefer WebP.
- ESLint skips `supabase/functions` (Deno). Check those by hand.
- On a phone the home page has a fixed booking bar. Anything else fixed to the bottom must clear it.
- Headless preview may need `pnpm exec vite preview --host 127.0.0.1`.

## Open loops

To-dos for Daniele go in the central store with `act add` (`~/Projects/executive-hub/actionables/`, project `Apps`). Run `act list` first to avoid duplicates. Do not keep a private list here. If `act` is not available, as in a cloud session, hand over ready-to-run `act add` lines. The Notion database called "Actionables" is a different, shared list. Never write to it.
