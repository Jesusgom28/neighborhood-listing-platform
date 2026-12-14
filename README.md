# Neighborhood Listing Platform
CIS 3610 — Capstone | Team C — Circuit

A Next.js and TypeScript application for approved property listings, local sponsor placements, inquiries, voice tools and protected analytics.

## Deployment

Live application: https://neighborhood-listing-platform-delta.vercel.app

Repository: https://github.com/Jesusgom28/neighborhood-listing-platform

Final capstone pull request: https://github.com/Jesusgom28/neighborhood-listing-platform/pull/21

The integrated capstone has been merged into main and successfully deployed to Vercel.

Production verification was conducted on December 14, 2026. The v1.0.0 release is pending.

## Implemented Features

- Responsive property listings and search filters.
- Property details and inquiry forms.
- Supabase PostgreSQL database with 14 migration files.
- Authentication and row-level security.
- Neighborhood-based sponsor selection and disclosure.
- Sponsor impression and click tracking.
- AI-assisted marketing content with approval controls.
- Voice tools and telephony webhook integration.
- Protected administrator analytics dashboard.
- HTTP security headers.
- Automated GitHub Actions CI testing.

## Local Setup

Prerequisites: compatible Node.js (development used Node 24), npm, Docker and Supabase CLI.

```sh
npm ci
npx supabase start
npx supabase migration up
```

Copy `.env.example` to `.env.local` and configure the local Supabase URL, anonymous key and server-only service role key.

Configure voice secrets only when testing those integrations. Use fictional test accounts and records. Never commit credentials.

```sh
npm run dev
npm run lint
npm test
npx tsc --noEmit
npm run build
```

Open http://localhost:3000.

Sign in at `/login`. The `/realtor-dashboard` route requires an administrator profile assigned by a trusted operator. Do not grant administrator status to ordinary users.

## Testing and Verification

### Local Verification

- 45 unit tests passed.
- 3 Playwright tests passed.
- ESLint validation passed.
- TypeScript validation passed.
- Production build succeeded.
- Dependency audit reported zero vulnerabilities.

### Production Verification

December 14, 2026:

- GitHub pull request #21 merged successfully.
- All four pull request checks passed.
- Vercel production deployment succeeded.
- Supabase database connectivity verified.
- Property listings and search filters verified.
- Property details and inquiry form visibility verified.
- User authentication verified.
- Administrator access restrictions verified.
- Administrator analytics dashboard verified.
- Production database permission fix recorded in migration 014.

### Production Security Headers

Verified through an HTTP 200 response:

- X-Content-Type-Options: nosniff
- X-Frame-Options: SAMEORIGIN
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: camera=(), microphone=(), geolocation=()
- Strict-Transport-Security enabled.
- X-Powered-By header absent.

## Documentation

- [Architecture](docs/architecture.md)
- [Data Dictionary](docs/data-dictionary.md)
- [Security Audit](docs/security-audit.md)
- [Privacy Impact Note](docs/privacy-impact-note.md)
- [Accessibility Audit](docs/accessibility-audit.md)
- [User Acceptance Testing](docs/uat-report.md)
- [Voice Runbook](docs/voice-runbook.md)
- [Operations Runbook](docs/operations-runbook.md)
- [Test Report](docs/test-report.md)
- [AI Engineering Log](docs/ai-log.md)
- [Release Notes](docs/release-notes.md)

## Known Limitations

- Homepage sponsorship is an explicitly fictional demonstration.
- Property detail sponsorship uses eligibility rules.
- Voice simulation and webhook fixtures are supported, but live provider calls remain unverified.
- Dashboard metrics represent aggregate events rather than unique visitors or completed calls.
- Production sponsor click tracking and authenticated inquiry submission require further verification.
- Full manual accessibility testing, empirical user acceptance testing and production migration reconciliation remain outstanding.

## Course Information

California State University, Los Angeles

CIS 3610 — Web Design and Development

Fall 2026

Team C — Circuit
