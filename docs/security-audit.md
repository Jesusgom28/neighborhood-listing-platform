# Security audit — December 9, 2026
Scope: local integrated capstone, through commit 21fef50.

| Check | Evidence/result |
|---|---|
| RLS | pg_tables returned true for all nine public tables |
| Admin self-promotion | authenticated UPDATE privilege on profiles.is_admin = false |
| Property self-approval | authenticated UPDATE privilege on properties.is_approved = false |
| Analytics access | 14 excessive sponsor_impressions grants discovered; migration 013 removed them; repeat grant query returned zero rows for four restricted tables |
| Regression | POST /api/properties/2/impression returned HTTP 200 and recorded:true after migration 013 |
| Dashboard authorization | Earlier local checks: anonymous 401, nonadmin 403, administrator displayed aggregates |
| Secrets | .env and .env.local ignored; only .env.example tracked; server-only Supabase admin helper inspected |
| Webhook | Earlier signature rejection and duplicate CallSid tests passed; outage fallback exercised |

Migration 013 removes table and sequence privileges from PUBLIC, anon and authenticated, retaining required service-role access. RLS alone does not protect TRUNCATE.

## Additional security verification - December 9, 2026

- Thirteen local database role and privilege checks passed.
- Anonymous users cannot read pending properties.
- Owners can read and update their own pending properties.
- Other users cannot read or update those pending properties.
- Owners cannot update approved properties.
- Protected approval, ownership and administrator fields cannot be modified by authenticated users.
- Authenticated users lack property DELETE privileges.
- Service-role access to pending properties was verified.
- Root environment filename history scan returned no matches.
- Current tracked-file credential pattern scan returned no matches.
- Dependency vulnerabilities resolved in commit cf51c0b; npm audit reported zero vulnerabilities.

Pending: production permissions, environment verification, dashboard refresh after migration 013, admin approval endpoint verification and confirmation of exposed credential rotation. Secret scanning was limited in scope. No claim of complete security or penetration testing is made.
