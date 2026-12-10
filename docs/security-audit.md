# Security audit — December 9, 2026
Scope: local integrated capstone, through commit 1ef80d7.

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

Pending: comprehensive anon/owner/other/admin role tests, Git history secret scan, dependency advisory review, dashboard refresh after migration 013, production permissions and environment checks. No claim of complete security or penetration testing. Rotate any previously exposed active credential before release.
