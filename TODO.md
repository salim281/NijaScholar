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

## Private administrator dashboard and Supabase
- [x] Provide a responsive `/admin` workspace with an overview, opportunity management, drafts, pending verification, archived records, and settings; keep the existing green-and-cream NijaScholar design.
- [x] Allow invited administrators to authenticate, deny dashboard data to non-allowlisted users through Postgres RLS, and provide no public registration UI. Supabase's project-level public sign-up setting still requires owner setup below.
- [x] Support scholarships, internships, fellowships, grants, competitions, training programmes, and student exchange programmes in a shared opportunities model.
- [x] Let administrators create and edit records with name, provider, type, description, eligibility, education level, funding type, location, opening date, deadline/date notes, application URL, verification source, manual last-verified date, workflow status, and optional HTTPS image URL.
- [x] Keep editorial status (draft, pending verification, published, archived) separate from cycle status (upcoming, open, closed, withdrawn, unknown); calculate cycle status from verified structured dates, allow explicit provider-confirmed overrides, never delete a record when its deadline passes, and allow confirmed incorrect/duplicate records to be permanently deleted only after explicit confirmation. Per-record database actions are serialized to prevent conflicting status requests.
- [x] Publish to anonymous visitors only records with published status, valid HTTPS application/verification sources, and a manual verification date; retain no-registration public browsing and deny public writes. Database constraints also require a source for any no-application-fee claim.
- [x] Preserve all 37 existing scholarship records, stable IDs, source/application links, original deadline prose, and all mapped legacy fields in the migration; do not infer structured dates or remove the labelled static-list fallback.
- [x] Keep CV behavior, templates, opportunity handoff, privacy, GA4, the current design, and responsive public directory behavior unchanged; do not claim nonexistent CV-specific local persistence.
- [x] Keep service-role/secret credentials out of browser code and Git; use only the Supabase publishable key in the client and document separate Vercel environment variables.
- [x] Add tests for cycle-status behavior, record mapping, backfill preservation, and RLS expectations; run tests, TypeScript diagnostics, production static build, route-manifest HTTP checks, and offline PostgreSQL migration parsing (31 statements accepted). Vercel JSON and Netlify TOML rewrite configs parse successfully.
- [ ] Apply the migration to the owner’s Supabase project, disable Supabase public sign-ups, invite/create the Auth user and seed its UUID in `admin_users`, configure Vercel environment variables, then complete live anonymous/admin RLS and CRUD checks. The migration was not applied, the administrator UUID was not seeded, and production deployment was not changed during this session.
