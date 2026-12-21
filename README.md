# One Valenzuela

An independent, citizen-led civic portal for Valenzuela City. **Not an official City Government of Valenzuela website.** By Miguel Lawrence.

Built with Next.js (App Router), TypeScript and Tailwind CSS. Deploys to Vercel with zero configuration.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Landing page — centered spotlight search + asymmetric bento hub |
| `/workspace` | Digital City Workspace dashboard (light-sidebar app shell) |
| `/services` | Searchable, filterable civic service guides with official links |
| `/barangays` | All 33 barangays by district (24 + 9) with PSGC codes |
| `/emergency` | Verified hotlines with one-tap `tel:` links + Tullahan flood preparedness |
| `/discover` | Photo guide to Valenzuela landmarks |
| `/open-data` | Public data sources + JSON endpoints (`/api/barangays`, `/api/hotlines`, `/api/photos`) |
| `/about` | Disclosure, data policy and photo credits |

## Data policy

No fabricated data. Every figure traces to a public source:

- Population **725,173** — [PSA 2024 Census of Population](https://psa.gov.ph/content/2024-census-population-popcen-population-counts-declared-official-president)
- **33 barangays** and district grouping — [valenzuela.gov.ph/barangays](https://valenzuela.gov.ph/barangays/), cross-checked with the PSA PSGC
- Hotlines — [valenzuela.gov.ph/emergency-hotlines](https://valenzuela.gov.ph/emergency-hotlines/)
- Landmark photos — Wikimedia Commons (CC BY-SA), credited in `src/data/attributions.ts` and on `/about`

## Development

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run typecheck
npm run build
npm run verify:ui    # Playwright checks against a running server (BASE_URL, default http://localhost:3000)
```

## Bilingual

The `EN | FIL` toggle is stored in `localStorage` (`ov-lang`). UI strings live in `src/lib/i18n/dictionary.ts`; content strings are `{ en, fil }` pairs in `src/data/*`.
