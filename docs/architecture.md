# System architecture
Status: integrated local implementation, December 9, 2026.

```mermaid
flowchart TD
 U[Visitor or signed-in user] --> W[Next.js pages and components]
 W --> A[Next.js API routes]
 W --> D[Supabase approved listing reads]
 A --> D
 A --> R[Supabase Auth and RLS]
 R --> D[(PostgreSQL)]
 V[Voice simulator or provider] --> T[Voice tools and signed webhook]
 T --> A
 T --> D
 W --> B[Protected realtor dashboard]
 B --> A
```

Public pages show approved listings and search filters. Property details include an inquiry form and eligible sponsor placement. Authenticated owners use validated property APIs; approval requires trusted administrator authorization. Public Supabase keys are distinct from server-only service credentials. Browser authentication uses the public client; privileged operations execute on the server.

Sponsor selection filters approval, active status, ZIP, placement and campaign dates; ranking uses tier, priority and sponsor ID. Approved marketing copy is read separately. Impression and click records are deduplicated by minute. Dashboard requests verify the user and administrator flag before returning aggregates.

Voice tools validate inputs and restrict supported operations; webhook signatures and CallSid idempotency protect event handling. See existing voice prompt and telephony sequence documents. Live telephony is not verified.

Migrations are in `supabase/migrations/` (001–013). CI is in `.github/workflows/ci.yml`. Deployment target is Vercel; final deployment pending.
