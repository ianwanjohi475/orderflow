# PayChase

PayChase is an **AI accounts-receivable chasing platform** for SMEs.
Businesses sync or upload their invoices; PayChase detects overdue ones and
runs a polite, timed escalation ladder of reminders — Day 1 friendly WhatsApp
nudge → Day 7 firmer email → Day 14 follow-up + call reminder → Day 30 final
notice — all sent **in the client's name**, and **every message requires
human approval** before sending. When a payment is detected the ladder stops
instantly and PayChase records the recovery. Pricing is performance-based
(a % of money recovered) or a flat monthly plan.

Positioning: PayChase is *accounts receivable automation*, *not* a debt
collector. Tone everywhere is professional, polite, firm — never
threatening. Escalation to legal or collections is always the client's own
decision.

## Tech stack

- **Next.js 14 (App Router)** + **TypeScript** (strict) + **Tailwind CSS**
- **Prisma** ORM — SQLite locally (zero setup), schema written to be
  PostgreSQL-compatible for production
- **NextAuth** (email/password, Google-ready)
- Design system (colors, blobs, cards, typography) from
  [`design-reference/`](./design-reference) — the brand look carries over
  from the previous product

## Getting started

```bash
npm install          # install dependencies
npm run db:reset     # create + seed the local SQLite database
npm run dev          # start the dev server on http://localhost:3000
```

No external services required.

### Signing in

The app lives under `/app` and is protected by NextAuth:

- **Email:** `demo@paychase.io`
- **Password:** `demo1234`

The demo account belongs to *Atlas Building Supplies Ltd*, seeded with
15 debtors, 45 invoices across every aging bucket and status, active
escalation ladders, 12 reminders waiting in the approval inbox,
€68k of recorded recoveries, and kept/broken promises-to-pay.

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
| `npm run db:seed`  | (Re)seed demo data — idempotent                 |
| `npm run db:reset` | Recreate the DB from scratch and re-seed        |

## Data model

`prisma/schema.prisma`: **Client** (the business using PayChase) →
**Debtor** (their customer who owes money) → **Invoice** (status:
pending / overdue / promised / partially_paid / paid / disputed /
written_off) → **Ladder** (escalation state machine per invoice) →
**Message** (drafts, approvals, sends, replies per step/channel), plus
**PromiseToPay**, **Recovery** (amount + success fee), **ActivityLog**
(full audit trail), **User** (auth), and marketing-form tables.

## Services layer

Business logic lives behind interfaces in `src/lib/services/` with mock
implementations, so real integrations swap in without UI changes:

- `fees.ts` — fee calculator (success-fee % or flat plan)
- `ladder-templates.ts` — the default 4-step escalation ladder and
  polite message templates per step × tone (friendly / professional /
  firm), with `{debtor_name}`-style variables
- (coming with the app phases) drafting, sending, payment-detection, and
  scheduler services

## Project structure

```
design-reference/        Approved HTML designs (visual source of truth)
prisma/                  Prisma schema + seed (rich PayChase demo data)
src/
  app/
    (marketing)/         Marketing site routes
    (auth)/              /login, /signup, /forgot-password
    app/                 The product (protected; navy sidebar shell)
  components/            marketing/, app/, auth/ components
  lib/
    services/            Business logic behind interfaces (mocks for now)
    actions/             Server actions
tailwind.config.ts       Design tokens (brand colors, shadows, fonts)
```

## Pivot status (OrderFlow → PayChase)

1. **Rebrand + data model + seed** ✅ (current)
2. App: Dashboard, Invoices, Invoice detail, Approvals inbox
3. App: Chasing/ladders, Debtors, Reports, Settings, Onboarding
4. Marketing site rewrite (all pages for the new product)
5. Polish: states, responsiveness, README demo walkthrough

Until phases 2–4 land, app screens and deep marketing copy still show the
previous product's content under the PayChase brand.
