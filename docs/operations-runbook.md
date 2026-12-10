# Operations runbook
## Local operation
Start Docker and local Supabase, apply pending migrations, configure .env.local from .env.example, then npm run dev. Use npm ci for reproducible dependency installation when needed.

## Release gates
Run lint, TypeScript, unit tests, browser tests and production build. Review secrets, dependency advisories, RLS and accessibility. Coordinate PR and peer review before merging. Verify remote migration history and backup before applying migrations; never reset production. Migration numbering differs from earlier media branch history, so reconcile remote history before applying changes.

Configure Vercel environment variables without exposing secrets. Verify approved listings, filters, details, inquiry, sponsor redirect, impression recording, admin dashboard and safe voice fallback. Record actual deployment and release URLs after verification. Tag v1.0.0 only after release approval.

## Recovery
For database errors, check connectivity and configuration; do not bypass RLS. For 401/403 verify authentication and trusted admin assignment. For missing sponsor, check campaign eligibility. For voice failure use safe simulation/fallback. Roll back application deployment to last verified version if needed; assess database compatibility separately. Do not blindly reverse migrations or delete records.
