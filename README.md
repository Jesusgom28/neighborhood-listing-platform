# Neighborhood Listing Platform
CIS 3610 — Capstone | Team C — Circuit

A Next.js and TypeScript application for approved property listings, local sponsor placements, inquiries, voice tools and protected analytics.

## Deployment
Existing deployment: https://neighborhood-listing-platform-delta.vercel.app

Repository: https://github.com/Jesusgom28/neighborhood-listing-platform

The integrated capstone branch is `feature/capstone-final`. Production verification and v1.0.0 release are pending.

## Local setup
Prerequisites: compatible Node.js (development used Node 24), npm, Docker and Supabase CLI.

```sh
npm ci
npx supabase start
npx supabase migration up
```
Copy `.env.example` to `.env.local` and configure the local Supabase URL, anonymous key and server-only service role key. Configure voice secrets only when testing those integrations. Use fictional test accounts and records. Never commit credentials.

```sh
npm run dev
npm run lint
npm test
npx tsc --noEmit
npm run build
```
Open http://localhost:3000. Sign in at `/login`; `/realtor-dashboard` requires an administrator profile assigned by a trusted operator. Do not grant administrator status to ordinary users.

## Documentation
See [architecture](docs/architecture.md), [data dictionary](docs/data-dictionary.md), [security](docs/security-audit.md), [privacy](docs/privacy-impact-note.md), [accessibility](docs/accessibility-audit.md), [UAT](docs/uat-report.md), [voice](docs/voice-runbook.md), [operations](docs/operations-runbook.md), [tests](docs/test-report.md), [AI log](docs/ai-log.md) and [release notes](docs/release-notes.md).

## Known limitations
Homepage sponsor is an explicitly fictional demonstration; property detail sponsorship uses eligibility rules. Voice simulation and webhook fixtures are supported; live provider calls are not verified. Dashboard metrics are aggregate request/event counts, not unique visitors or completed calls. Final production, accessibility and UAT checks remain pending.
