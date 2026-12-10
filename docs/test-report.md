# Test report — December 9, 2026
| Verification | Recorded result |
|---|---|
| Integrated media/telephony unit suite | 45/45 passed before dashboard changes |
| ESLint and TypeScript | Passed after dashboard and UI changes |
| Dashboard auth | Local 401 anonymous, 403 nonadmin, successful admin view |
| Sponsor redirect | HTTP 302; two same-minute requests produced one click record |
| Impression deduplication | First recorded:true, repeat recorded:false |
| Security migration 013 | Applied locally; restricted table grant query returned zero rows |
| Post-hardening impression | HTTP 200 recorded:true |
| RLS and protected columns | Nine tables enabled; two protected UPDATE privileges false |

Earlier voice tests included valid/invalid signatures, duplicate webhook idempotency, unknown results and database outage recovery. Existing browser tests cover accessibility and inquiry flow. See the final local verification results below.


## Final local verification - December 9, 2026

| Verification | Result |
|---|---|
| Integrated unit tests after dependency fixes | 45/45 passed |
| ESLint and TypeScript after form changes | Passed |
| Production build - Next.js 16.4.6 | Passed |
| Production Playwright tests | 3/3 passed in 2.8 seconds |
| Database role and privilege checks | 13/13 passed |
| npm audit | Zero reported vulnerabilities |
| Responsive homepage | 390, 768 and 1440 pixel widths verified |

Initial browser failures were resolved after stopping the existing Node server and allowing Playwright to launch the production server. Form hydration safeguards were retained in commit 21fef50. No test assertions were weakened.

Pending: deployed production smoke test, full UAT, final post-hydration unit regression and remote CI verification.