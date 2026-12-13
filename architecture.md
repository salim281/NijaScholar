# NijaScholar Architecture

## Approved direction

Keep the existing React 19 + TypeScript + Vite + Wouter frontend and static Vercel deployment (`pnpm build:static` → `dist/public`). Supabase is the separate data/auth service; the current Express/tRPC/MySQL scaffold is not active in the static deployment and will not be expanded for this feature. No new hosted backend is required.

The browser uses only the Supabase project URL and publishable client key (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`). The publishable key is safe for a browser when all tables and Storage objects are protected by explicit Postgres RLS policies. Never place a service-role/secret key in Vite variables, source, repository, or browser code. The Webdev secrets configured for preview are separate from Vercel build settings; Vercel must receive the two Vite variables independently for production builds.

## Data and access

- `supabase/migrations/` is the source of truth for the shared opportunities schema, constraints, indexes, admin allowlist, access-check function, public-read and administrator-write policies, and the migration of all 37 existing records.
- Supabase Auth is invite-only. The UI offers sign-in only; the project owner must disable new-user signups in Supabase Auth settings and add the intended administrator account. A UUID allowlist in `admin_users` controls dashboard access. The browser checks the signed-in identity through an RLS-compatible access function; an authenticated session alone is not administrator access.
- Public visitors can browse without signing in. RLS returns only verified, published opportunities; no anonymous insert, update, or delete is granted. Admin writes go directly to Postgres through Supabase and are authorized by RLS, not by client-side route hiding.
- The existing static scholarship array remains intact as the public-list fallback when Supabase is unavailable or unconfigured. No deadline dates are inferred from legacy prose. Legacy deadline notes and stable IDs/source links are preserved.
- Publication workflow (`draft`, `pending_verification`, `published`, `archived`) is separate from application-cycle status (`upcoming`, `open`, `closed`, `withdrawn`, `unknown`). Structured opening/deadline dates drive cycle status; a nullable explicit override handles provider-confirmed changes and deliberately marks mixed or unconfirmed states as `unknown` rather than implying that applications are open. Public cards label closed cycles `Closed` and uncertain cycles `Status unconfirmed`; either may remain published for historical discovery. Legacy records retain their deadline prose and stable source links. Passing a deadline never deletes a row.
- Optional opportunity artwork is represented by a validated HTTPS image URL in this release; file uploads and a Storage bucket are out of scope, so no public Storage writes are introduced.

## Project structure and responsibilities

- `client/src/data/scholarships.ts`: preserved legacy fallback data and types.
- `client/src/lib/supabase.ts`: browser client initialization, fail-closed when public configuration is absent.
- `client/src/lib/opportunities.ts`: shared record mapping, cycle-status logic, and public/admin repository calls.
- `client/src/pages/Admin.tsx` plus small admin components: sign-in, overview, opportunity management, drafts/pending verification, archived items, and settings.
- `client/src/App.tsx`: `/admin` route; `client/public/manus-routes.json` lists all client routes.
- `supabase/migrations/`: schema, policy, and seed/backfill SQL; `supabase/tests/`: policy and schema assertions.
- Existing CV builder, templates, opportunity-to-CV handoff, GA4 initialization, static build and brand styling remain unchanged.

## Visual design and interaction

Reuse the established NijaScholar green-and-cream design rather than redesigning the product. The dashboard is an editorial operations workspace: cream page surfaces, deep green navigation and primary actions, restrained gold/earth accents, clear status chips, compact but readable tables/cards, and the existing typography/spacing conventions. On mobile, tables collapse into stacked opportunity cards and action controls remain touch-friendly. Forms use explicit labels, inline validation, confirmation for archive/status actions, and clear saved/error/empty states. Admin access errors fail closed and explain that the account is not authorized.

## Deployment and cost notes

The directory remains a static Vite/Vercel app; Supabase supplies Auth and Postgres. Supabase Free is $0 but pauses projects after one week of inactivity; Pro starts at $25/month. Vercel Hobby is listed at $0. Before production, apply the migration, disable public signups, seed the administrator UUID, configure the two `VITE_SUPABASE_*` variables in Vercel, and verify RLS using separate anonymous/admin sessions. Official references: [Supabase pricing](https://supabase.com/pricing), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Supabase Auth configuration](https://supabase.com/docs/guides/auth/general-configuration), [Vercel pricing](https://vercel.com/pricing).
