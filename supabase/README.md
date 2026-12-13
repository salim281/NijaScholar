# Supabase setup and security — NijaScholar

NijaScholar is a static Vite/React app backed by Supabase Postgres and Auth. Browser code uses only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`; never put a Supabase service-role or secret key in frontend code, Vercel browser variables, Git, or chat. Database RLS is the authorization boundary. The optional opportunity image field accepts HTTPS URLs; Storage uploads are not enabled.

## Migration and live verification

Migration `migrations/20261212000100_opportunities_admin.sql` has been applied to the NijaScholar Supabase project. The existing 37 opportunity records and their IDs/source links were preserved. Verification confirmed `public.opportunities` and `public.admin_users` exist with RLS enabled, the database contains 37 opportunity rows and one active admin allowlist row, and the authorization function/policies are present. Rollback-only authorization tests passed for the allowlisted administrator; anonymous writes were denied; authenticated non-admin authorization returned false and write operations were denied/affected zero rows. Test rows were not persisted. Existing RLS policies were preserved; do not disable or loosen RLS to satisfy UI tests.

The seed’s cycle labels are editorial assessments (4 open, 5 upcoming, 21 closed, 7 unconfirmed), distinct from publication status. Closed and historical opportunities remain visible when the existing public RLS predicate permits them. Recheck provider sources before treating any cycle as current. Seed conflict handling preserves later edits on rerun.

## Administrator setup and sign-up setting

The administrator account has been created in Supabase Auth and its UUID is present in `public.admin_users` with `is_active = true`. Only this allowlisted account should pass `is_nijascholar_admin()` and perform administrative operations. Revoke access by setting `is_active = false` or removing the allowlist row. The website does not expose public sign-up.

**Owner verification still required:** Supabase Auth’s project-level public-registration setting was not accessible through the available checks. In Supabase Dashboard, open **Authentication → Settings** and verify **Allow new users to sign up** is disabled. Do not enable public registration.

## Public feed behavior

When Supabase is configured, the public feed starts in a loading state and renders only rows returned by the RLS-protected query. If the request fails it clears records, shows an error and retry action, and does not fall back to static records. If Supabase is unconfigured, a sample fallback is allowed only in local development; production without configuration fails closed with an error state.

## Vercel Production configuration

Vercel project `nijascholar` was inspected without decrypting environment values. The Production environment-variable listing was empty (`envs: []`, `hiddenProductionEnvCount: 0`), so the required variables are not verified as configured and currently appear absent. **Before deployment**, add the following under Vercel Project Settings → Environment Variables, scoped to **Production**:

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (anon/public) key |

Use only the publishable key in browser-facing configuration, retain the existing `VITE_GA4_MEASUREMENT_ID`, then verify the Production settings before a future deployment. No deployment occurred during this work.

## Local checks and limitations

The page-level UI tests mock Supabase/auth and exercise visible React flows without writing to production. They cover admin login/access, non-admin denial, create/edit, publish/unpublish, archive/restore, confirmed deletion, sign-out, loading/error, and unauthorized/session-expiry handling. These tests do not substitute for the separate rollback-only live authorization checks above. TypeScript, complete Vitest suite, and production static build are the regression checks for this project.

The CV builder currently keeps fields in React/session state and does not persist CV data to `localStorage`; its privacy notice says the details are not saved. This task did not change that behavior. See `TODO.md` for current acceptance and owner actions.
