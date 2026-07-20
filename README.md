# OrderFlow

OrderFlow is a B2B SaaS **Email-to-ERP Order Desk** for distributors and
manufacturers. It reads incoming purchase orders (email, PDF, Excel), extracts
line items with AI, matches them against a product catalog and pricing rules,
validates them, and pushes draft orders to an ERP. Low-confidence orders go to
a human Exception Inbox for review.

## Tech stack

- **Next.js 14 (App Router)** + **TypeScript** (strict) + **Tailwind CSS**
- **Prisma** ORM — SQLite locally (zero setup), schema written to be
  PostgreSQL-compatible for production
- Design tokens and shared components extracted from the approved HTML designs
  in [`design-reference/`](./design-reference)

## Getting started

```bash
npm install          # install dependencies
npm run db:push      # create the local SQLite database (prisma/dev.db)
npm run db:seed      # seed demo data (incl. a demo login)
npm run dev          # start the dev server on http://localhost:3000
```

That's it — no external services required. The demo-booking form
(`/contact`) and the connector-request form (`/integrations`) write to the
local SQLite database.

### Signing in to the app

The app lives under `/app` (navy sidebar shell) and is protected by
NextAuth. Use the seeded demo account, or create your own via `/signup`:

- **Email:** `demo@orderflow.io`
- **Password:** `demo1234`

"Continue with Google" activates automatically when you add
`GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` to `.env`.

### Useful scripts

| Script             | What it does                                    |
| ------------------ | ----------------------------------------------- |
| `npm run dev`      | Start the dev server                            |
| `npm run build`    | Production build                                |
| `npm run start`    | Serve the production build                      |
| `npm run lint`     | Lint                                            |
| `npm run db:push`  | Sync the Prisma schema to the local SQLite DB   |
| `npm run db:seed`  | Seed demo data (arrives with the app phases)    |
| `npm run db:reset` | Recreate the DB from scratch and re-seed        |

## Project structure

```
design-reference/        Approved HTML designs (source of truth for look & feel)
prisma/                  Prisma schema + local SQLite database
src/
  app/
    (marketing)/         Marketing site routes (/, /product, /features, …)
    globals.css          Tailwind + shared keyframes
    layout.tsx           Root layout (Poppins + DM Sans via next/font)
    not-found.tsx        404 page
  components/
    marketing/           Shared marketing components (header, footer, CTA
                         banner, accordion, forms, blob shapes, …)
  lib/
    actions/             Server actions (form submissions)
    blog.ts              Blog content data
    db.ts                Prisma client singleton
tailwind.config.ts       Design tokens (brand colors, shadows, fonts)
```

## Design tokens

Extracted from `design-reference` into `tailwind.config.ts`:

- **Brand colors:** blue `#1B4DB1`, teal `#16A085`, orange `#F5731E`,
  navy `#12284B`
- **Typography:** Poppins (display/headings), DM Sans (body)
- Card shadows, blob border-radius shapes, and keyframes
  (`blobFloat`, `flowPulse`) shared across pages

## Build phases

1. **Phase 1 — Marketing site** ✅: all marketing routes, shared
   header/footer, mobile nav, pricing estimator, demo-booking form (saves to
   DB), fully responsive
2. **Phase 2 — App shell + auth** ✅ (current): NextAuth
   (email/password + Google), login/signup/forgot-password, protected
   `/app` routes, navy sidebar + topbar shell, mobile drawer
3. Phase 3 — Core app screens (dashboard, orders, order review, exceptions)
4. Phase 4 — Supporting app screens (customers, catalog, pricing rules,
   integrations, analytics, settings)
5. Phase 5 — Onboarding wizard

Business logic will live in `/src/lib` services (extraction, matching,
validation, erp-connector) behind interfaces with mock implementations, so the
real AI pipeline and ERP connectors can be swapped in without touching the UI.
