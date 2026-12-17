# ADR 0001 — Application stack and the domain-engine seam

- Status: Accepted
- Date: 2026-12-17
- Context ticket: [#4 Foundation](https://github.com/kunalagarwal0210/Customer-Feedback-360/issues/4) (parent spec #3)
- Design: `docs/superpowers/specs/2026-12-17-foundation-stack-design.md`

## Context

Feedback Pulse needs a stack for all of P1. P1 genuinely needs a server side:
the AI key must stay server-side, email invitations/reminders are sent, the
respondent link lifecycle is enforced, and a programme-settings/data store is
read. The repository already ships a CSS-token-first design system with an
optional Tailwind preset (Manrope, violet accent, `lg: 56rem`). Spec #3 fixes a
single testing seam: a pure, framework-free domain rules engine, with the UI as
a thin renderer.

## Decision

- **Framework:** Next.js (App Router) + React + TypeScript (strict). One
  full-stack app; server routes/actions hold server-only secrets and side
  effects. AGENTS.md already anticipates Next.js.
- **Styling:** Tailwind v4, CSS-first. `app/globals.css` imports
  `design/tokens.css` and adds an `@theme` block registering Manrope and the
  overridden `--breakpoint-lg: 56rem`. Colour comes only from tokens.
- **Domain engine:** a pure, framework-free module under `src/engine/`. It
  imports no framework, DB, `process.env`, or `fetch` — only plain records and
  pure functions — so it is unit-testable in isolation.
- **Test harness:** Vitest (`npm run test`), Node environment for the engine.
- **Database:** PostgreSQL is the chosen durable store, with **Drizzle ORM**
  as the intended TypeScript-first access layer.
- **Persistence rollout (Option A, confirmed with the user 2026-12-17):**
  Postgres is documented now but **not wired in Foundation**. #4 runs against a
  storage-agnostic repository port (`src/store/`) with an in-memory, fixture-
  seeded implementation. Real Postgres schema + migrations + Drizzle wiring land
  with the first slice that needs durable storage (first candidate #8 or #9).
- **Lint/format:** ESLint (`next/core-web-vitals`) + Prettier.

### Resolved versions at adoption

Next 15.5.31 · React 19.3.1 · TypeScript 5.9.3 · Tailwind CSS 4.3.5 ·
Vitest 3.2.7 · Node 24 (`.nvmrc`). Consult `node_modules/next/dist/docs/` for
framework conventions matching the installed version before relying on them.

## Consequences

- One build/deploy target; server-only concerns co-located; the design system
  maps directly through Tailwind v4.
- The engine stays portable and fully testable; the UI cannot smuggle business
  rules past the seam.
- Choosing Postgres but deferring the wiring keeps Foundation minimal and the
  database swappable; the trade-off is that no durable storage exists until a
  later ticket adds it (the in-memory store is explicitly non-persistent).
- Alternatives rejected: a Vite SPA + separate Node API (two targets, extra
  boundary for no pilot-scale benefit) and Remix/React Router (comparable reach,
  smaller footprint here, not anticipated by AGENTS.md).
