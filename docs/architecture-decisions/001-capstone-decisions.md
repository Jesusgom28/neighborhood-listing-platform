# Architecture decisions
- Next.js App Router with Supabase: retain existing course stack and integrated branches.
- RLS plus server-side authorization: defense in depth; service-role access never in browser code.
- Deterministic sponsor ranking: ZIP, approval, dates and placement eligibility; tier/priority/ID tie-breaking.
- Human-reviewed marketing copy: separate approval metadata from generated text; no unapproved copy displayed.
- Minute-based analytics deduplication: reduce repeated requests; not a unique-visitor measurement.
- Admin-only aggregate dashboard: minimize data exposure; no raw inquiry messages or caller identifiers in dashboard response.
- Voice simulator and signed webhook fixtures: reproducible safe failure tests without requiring live calls.
- Forward-only security migration 013: preserve applied migration history and existing records.

These summarize implementation decisions, not a claim of unanimous team approval.
