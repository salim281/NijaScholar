# Supabase setup for NijaScholar

The app is a static Vite site; Supabase provides Postgres and Auth. The frontend uses only the project URL and publishable client key with Postgres RLS. **Never add a Supabase service-role/secret key to Vite, Vercel browser variables, this repository, or chat.** The optional opportunity image field accepts HTTPS image URLs; file uploads and Storage are not enabled.

## 1. Apply the database migration

In the Supabase Dashboard for the project, open **SQL Editor**, paste the complete contents of `migrations/20261212000100_opportunities_admin.sql`, and run it once. The migration creates the shared opportunity table, manual administrator allowlist, access-check function, RLS policies and indexes, then copies all 37 existing records. It retains stable IDs, source URLs, fee/eligibility notes and deadline text verbatim. Existing rows have no inferred `opening_date` or `deadline_date`; those fields stay blank until checked against an official source. The seed uses `ON CONFLICT (id) DO NOTHING` so reruns do not overwrite later editorial changes.

This repository includes the migration but this development session has not applied it to your live database. The browser URL/key do not grant schema-migration privileges. Do not run tests that write fixtures against the production project.

## 2. Disable public sign-ups and add the first administrator

In Supabase Dashboard → **Authentication** settings, disable **Allow new users to sign up**. Then use the Dashboard's Auth Users screen to invite/create your administrator account; do not expose a sign-up form on the website. After the user exists, copy that Auth user's UUID and run this owner-only SQL in the SQL Editor:

```sql
insert into public.admin_users (user_id, is_active)
values ('PASTE_AUTH_USER_UUID_HERE'::uuid, true)
on conflict (user_id) do update set is_active = true;
```

Only that allowlisted UUID can pass the `is_nijascholar_admin()` check. To revoke access, set its `is_active` value to `false` or remove the allowlist row. The app itself cannot grant admin access.

## 3. Configure the external Vercel build

The secure values added to the Manus/Webdev project configure its preview/build environment; Vercel has a separate environment-variable store. Add these two variables under the Vercel project settings for the environments you use, then redeploy:

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Your Supabase Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Your Supabase publishable (anon/public) key |

Both are public browser configuration values; security depends on the policies in the migration. Keep the existing `VITE_GA4_MEASUREMENT_ID` unchanged. A Vercel build without the Supabase values continues to display the legacy static directory and keeps `/admin` closed.

The repository's `vercel.json` and `netlify.toml` include a rewrite for `/admin` to the SPA entry point, so direct navigation and refresh work on those hosts. Other static hosts need an equivalent rewrite from `/admin` to `/`.

## 4. Verify RLS before relying on production data

Use a signed-out/incognito browser to confirm that public browsing works, published rows with a verification date and source are visible, and draft, pending-verification and archived rows are not returned. Confirm anonymous insert/update/delete attempts fail. Then sign in using the allowlisted Auth user and verify that the dashboard can read all editorial states and perform the authorized CRUD/status actions. Try a separate authenticated but unallowlisted account, if one exists, and confirm it is denied. Do not use the service-role key for these checks.

The repository's `pnpm test` suite checks date transitions, legacy mapping and migration/RLS policy contracts. It does not replace a live authenticated/anonymous RLS check; the latter must be completed after you apply the migration and bootstrap the administrator.

## Cost notes

The pricing pages reviewed on 2026-12-12 listed Supabase Free at $0, with projects pausing after a week of inactivity, and Pro starting at $25/month. Vercel Hobby was listed at $0/month. Confirm current limits and prices before choosing a production plan. References: [Supabase pricing](https://supabase.com/pricing), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Supabase Auth configuration](https://supabase.com/docs/guides/auth/general-configuration), [Vercel pricing](https://vercel.com/pricing).
