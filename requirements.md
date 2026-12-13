# NijaScholar Product Requirements

## Existing public student experience

- Keep the NijaScholar public directory, search and filters, opportunity cards, provider/source links, trust language, responsive behavior, branding, and existing visual design.
- Preserve all 37 scholarship records, their stable IDs, original source/application URLs, eligibility text, and deadline prose. Do not fabricate structured dates from prose or remove records because an application deadline passes.
- When Supabase is configured, keep the public feed in a loading state until its query succeeds and render only rows returned by Supabase and permitted by RLS. On read failure, do not show static scholarships; show a clear error and retry action. A static fallback may be used only in local development when Supabase is unconfigured (`import.meta.env.DEV`); it must never activate in production, including when production configuration is missing.
- Preserve the three-step CV flow, its ten named templates, the Amira Yusuf sample CV and replacement confirmation, print/save-PDF and copy actions, and opportunity-to-CV handoff. Existing inspection found no CV-specific `localStorage` persistence; do not claim that CV data is persisted locally or alter CV data behavior as part of this admin work.
- Preserve GA4 initialization and avoid collecting CV names, contact details, or other personal CV content in analytics.

## Private administration

- Provide a responsive `/admin` workspace for authorized administrators only. It includes an overview, opportunity management, draft and pending-verification queues, archived opportunities, and settings.
- Support scholarships, internships, fellowships, grants, competitions, training programmes, and student exchange programmes through a shared opportunity model.
- Opportunity records include a stable identifier; name; provider; type; description; eligibility; education level; funding type; location; optional opening date and deadline date; preserved deadline notes; official application URL; verification source URL; manual last-verified date; editorial publication status; cycle-status override; and optional HTTPS logo/image URL.
- Administrators can create, edit, verify, publish, archive, restore, and update opportunities. They may permanently delete only records confirmed incorrect or duplicate, after explicit confirmation. No record is deleted merely because it is closed or its deadline passes. No public visitor can write records.
- Only opportunities in the published editorial state with a verification source and last-verified date can be read publicly. Draft, pending-verification, and archived records are not returned to anonymous visitors.
- Application-cycle status is computed from explicit opening/deadline dates. A deliberate override supports provider-confirmed extensions or withdrawals; clearing it restores date-based calculation. Legacy date prose is kept verbatim and remains available until dates are source-verified.

## Authentication, security, and data access

- Use Supabase Auth with sign-in only in the site. Do not add public registration or a service-role key to the frontend.
- Disable Supabase public signups in project settings. Add the intended administrator through Supabase Auth and explicitly allowlist that user's Auth UUID. A logged-in but unallowlisted user receives no admin access.
- Enforce authorization in Postgres RLS: anonymous role receives read-only access to verified/published opportunities; authenticated admin role receives only the writes needed for the dashboard; all other writes are denied.
- Keep browser configuration limited to the Supabase URL and publishable key. Never expose or commit a service-role/secret key. Use the configured project secret input for development and configure the matching Vite variables separately in the external Vercel project.
- The initial optional image feature accepts HTTPS image URLs only; file upload and object storage are not included in this release.

## Acceptance and validation

- Database migrations and seeds are repeatable and preserve all 37 legacy records with IDs, links, and deadline text.
- Automated tests cover cycle-status transitions, record mapping, public eligibility, and RLS policy expectations. Run repository tests, TypeScript diagnostics, and the production static build.
- Validate `/admin` and `/` route-manifest coverage. Verify that the admin route fails closed for anonymous/unauthorized users and that the public directory shows only successful RLS results when configured, with loading/error/retry states and no production static fallback.
- Test the actual Admin UI for administrator sign-in/access, non-admin denial, create/edit, publish/unpublish, archive/restore, confirmed permanent deletion, sign-out, session expiry/unauthorized requests, and loading/error states. Use browser-based tests where possible, without relying exclusively on database checks. Avoid modifying existing production records; use mocked UI tests or an isolated environment where available.
- The NijaScholar Supabase migration has already been applied, tables and RLS were verified, the administrator allowlist was seeded, and rollback-only live authorization checks passed without leaving test rows. Do not repeat production mutations unnecessarily.
- Before deployment, confirm Supabase public sign-ups are disabled and Vercel has both `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` scoped to Production. Verify names/scopes without printing credential values. Do not deploy unless separately requested.
