# ToDo

## Scholarship directory and matching filters
- [x] Browse a curated directory of scholarship opportunities with key details and links to official providers. Use starter listings as examples/reference, not as a claim that a scholarship is currently open.
- [x] Filter listings by study level, country, and funding type.
- [x] Clearly remind users to verify eligibility, deadlines, and funding with the provider.

## Editable CV builder
- [x] Create and edit a structured CV from a student’s details, skills, education, and experience.
- [x] Make it easy to copy or print the CV.
- [x] Add a “Load CV Example” action that fills a clearly labelled Amira Yusuf sample CV; if the form contains any user-entered details, require an explicit replace choice before loading the example.
- [x] Offer ten named, visibly distinct CV templates; selecting any template updates the live preview and applies to printing.

## Responsive student experience
- [x] Use a responsive, student-friendly layout that works on mobile and desktop.

## Expanded, source-verified scholarship directory
- [x] List at least 30 distinct scholarship, fellowship, or grant opportunities relevant to Nigerian applicants, with each record linking directly to an official provider source.
- [x] Show a source-verified deadline or cycle status for every listed opportunity and a concise one-line eligibility summary; do not invent dates or imply an opportunity is open when the official source does not support that status.
- [x] Include meaningful coverage of Nigerian undergraduate awards, postgraduate study abroad, no-IELTS/English-test alternatives where officially documented (including the caveat that Chevening applicants may still need to meet their chosen university’s English requirements), women in STEM, Northern Nigeria-specific opportunities, and fellowships or grants.
- [x] Show a “No application fee” badge only when an official source explicitly verifies that no fee is charged; otherwise omit the badge.

## Opportunity-to-CV handoff
- [x] Give each opportunity card a clear action that opens the CV builder and pre-fills that opportunity's name as the application target, without changing or uploading the student's other CV details.

## Three-step CV builder
- [x] Organize CV creation into three clear steps with a visible progress indicator, working next/back navigation, and a final review step before copy or print.
- [x] Preserve the editable live preview, privacy wording, copy and print/save-PDF actions, ten named templates, and the Amira Yusuf example with its replace-confirmation behavior and illustrative label.
- [x] Keep the existing naijascholar brand and ensure the three-step flow and opportunity handoff remain usable on mobile and desktop.
- [x] Keep existing CV fields in browser-session state only; inspection confirms there is no CV-specific `localStorage` persistence, and the existing privacy notice says CV details are not saved. Do not introduce or claim persistent CV storage in this Admin Dashboard task.

## Private administrator dashboard and Supabase
- [x] Provide a responsive `/admin` workspace with an overview, opportunity management, drafts, pending verification, archived records, and settings; keep the existing green-and-cream NijaScholar design.
- [x] Allow invited administrators to authenticate, deny dashboard data to non-allowlisted users through Postgres RLS, and provide no public registration UI. Supabase's project-level public sign-up setting still requires owner-side verification.
- [x] Support scholarships, internships, fellowships, grants, competitions, training programmes, and student exchange programmes in a shared opportunities model.
- [x] Let administrators create and edit records with name, provider, type, description, eligibility, education level, funding type, location, opening date, deadline/date notes, application URL, verification source, manual last-verified date, workflow status, and optional HTTPS image URL.
- [x] Keep editorial status (draft, pending verification, published, archived) separate from cycle status (upcoming, open, closed, withdrawn, unknown); calculate cycle status from verified structured dates, allow explicit overrides including an unconfirmed state for mixed/uncertain notes, never delete a record when its deadline passes, and allow confirmed incorrect/duplicate records to be permanently deleted only after explicit confirmation. Per-record database actions are serialized to prevent conflicting status requests.
- [x] Public RLS reads only published opportunities that have valid HTTPS application/verification sources and a manual verification date; public writes are denied. Database constraints also require a source for any no-application-fee claim.
- [x] Preserve all 37 existing scholarship records, stable IDs, source/application links, original deadline prose, and mapped legacy fields in the migration. Seed assessment distribution: 4 open, 5 upcoming, 21 closed, and 7 status unconfirmed; historical/closed records remain visible with accurate status labels.
- [x] Keep service-role/secret credentials out of browser code and Git; the browser client is intended to use only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
- [x] Apply the migration to live Supabase project `NijaScholar` (`gjztbsqzhwkqfzzhnzzn`); verified both public tables exist with RLS enabled, 37 opportunity rows remain, and one active administrator allowlist row exists.
- [x] Previous rollback-only live authorization tests passed: allowlisted administrator authorization/create/edit/delete allowed; anonymous writes denied; authenticated non-admin authorization false and insert denied, with update/delete affecting zero rows. No test rows persisted.

## Acceptance work — current task
- [x] **Public feed:** Configured Supabase starts loading and only successfully returned rows render; query failure clears rows and shows retry; missing production configuration fails closed. Static sample fallback is development-only.
- [x] **Admin UI tests:** Mocked component tests cover administrator sign-in/access, non-admin denial, create/edit, publish/unpublish, archive/restore, explicitly confirmed deletion, sign-out, loading/error, and expired/unauthorized session handling. These tests do not write to live Supabase. Anonymous `/admin` browser smoke check shows only the sign-in gate and no registration UI.
- [ ] **Supabase Auth:** Public sign-up setting could not be inspected with available authorized access. Owner must open Supabase Dashboard → Authentication → Settings and verify **Allow new users to sign up** is disabled.
- [x] **Frontend security scan:** Scanned browser source and built assets for service-role/secret markers. No service-role/secret-key credential or credential-shaped token was found; expected browser configuration uses only the URL and publishable-key variables. Keyword scan contained a `sb_secret_` marker substring only, not a credential-shaped value.
- [ ] **Vercel Production configuration:** Read-only listing for project `nijascholar` returned no environment variables (`envs: []`, `hiddenProductionEnvCount: 0`). Before deployment, owner must add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in Vercel Project Settings → Environment Variables, scoped to Production; do not use a service-role/secret key.
- [x] **Documentation/regression:** Updated `supabase/README.md` and this checklist. Full test suite: 30/30 passed across 6 files; TypeScript check passed; static production build passed with the existing platform-config script and >500 kB chunk warnings; `/manus-routes.json` returned JSON for `/` and `/admin`; `/`, `/admin`, and `git diff --check` passed local HTTP/diff validation.
- [x] **Release control:** No deployment or production-data changes occurred. Changes are checkpointed to GitHub `main`; Webdev auto-publish is disabled, so the checkpoint did not publish the site.

## Security and data-preservation notes
- The migration is applied and the authorization tests described above ran in rollback-only transactions. Preserve all existing opportunity rows, IDs, and source links; UI tests use mocked Supabase and made no production writes.
- Public sign-up status remains unverified. The Vercel Production variable listing was directly checked and is empty; both required browser variables must be configured by the owner before deployment.
- CV discrepancy: CV values are session-only and not saved to `localStorage`; the privacy notice says they are not saved. This task did not change that behavior.
