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

Earlier voice tests included valid/invalid signatures, duplicate webhook idempotency, unknown results and database outage recovery. Existing browser tests cover accessibility and inquiry flow. Final integrated unit/browser suite, build, production smoke test, comprehensive role tests and UAT are pending. Record actual outputs before marking them passed.
