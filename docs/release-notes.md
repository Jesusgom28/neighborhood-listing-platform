# Neighborhood Listing Platform v1.0.0

CIS 3610 — Final Capstone
Team C — Circuit
December 14, 2026

## Implemented Features

- Responsive property listings and search filters.
- Supabase database with 14 migration files.
- Authentication and row-level security.
- Property inquiries.
- Neighborhood-based sponsor selection and tracking.
- AI-assisted marketing content.
- Voice tools and telephony webhook integration.
- Protected administrator analytics dashboard.
- HTTP security headers.

## Verification Results

- 45 local unit tests passed.
- 3 local Playwright tests passed.
- ESLint and TypeScript validation passed.
- Production build succeeded during local testing.
- Dependency audit reported zero vulnerabilities.
- GitHub pull request #21 merged with all four checks passing.
- Production property search and details verified.
- Production authentication and administrator dashboard verified.
- Production HTTP security headers verified.
- Dashboard database permissions corrected in migration 014.

## Deployment

Live website:
https://neighborhood-listing-platform-delta.vercel.app

Repository:
https://github.com/Jesusgom28/neighborhood-listing-platform

## Known Limitations

- Homepage sponsor is a fictional demonstration.
- Live telephony calls remain unverified.
- Analytics represent aggregate events, not unique visitors.
- Production sponsor clicks and inquiry submission require further verification.
- Full manual accessibility testing, empirical UAT and production migration reconciliation remain outstanding.

See docs/operations-runbook.md for recovery guidance.
