# Featured AI Engineering Case Studies

**Student:** Jesus Gomez Vasquez

Historical prompts are preserved where available. Proposed revised prompts below are retrospective improvements, not claims of additional historical AI interactions.

## 1. Application Architecture and Scaffolding

**Problem:** Establish a maintainable application shell.

**Initial prompt:** [Original application-shell prompt](prompts/week-01-app-shell.md)

**AI response:** ChatGPT recommended a minimal Next.js structure. Gemini proposed a more extensive architecture and additional dependencies.

**Critique:** Gemini's proposal exceeded the initial assignment requirements.

**Proposed revised prompt:** Limit the architecture to the application shell and justify every additional dependency.

**Final result:** Next.js App Router, TypeScript, Tailwind CSS and semantic HTML.

**Verification:** Local environment checks, linting and application build.

**GitHub evidence:** [Commit 55644f5](https://github.com/Jesusgom28/neighborhood-listing-platform/commit/55644f5)

**Lesson:** Select an architecture based on project requirements rather than the quantity of AI-generated features.

## 2. Components and Accessibility

**Problem:** Create accessible property cards, sponsor banners and search filters.

**Initial prompt:** See the Lab 2 accessibility review in [the AI log](ai-interaction-log.md).

**AI response:** Semantic elements, explicit labels, alternative text, responsive layouts and visible focus indicators.

**Critique:** AI recommendations alone could not establish accessibility compliance.

**Proposed revised prompt:** Identify specific accessibility barriers and provide reproducible browser tests.

**Final result:** Accessible components and improved foreground/background contrast.

**Verification:** Historical Lighthouse accessibility score improved from 96 to 100. Keyboard navigation and responsive layouts were manually tested during Lab 2.

**GitHub evidence:** [Accessibility improvement](https://github.com/Jesusgom28/neighborhood-listing-platform/commit/d1148b0)

**Lesson:** Automated accessibility scores are useful but do not replace manual testing.

## 3. Structured JSON Output

**Problem:** Prevent malformed property records from entering the application.

**Initial prompt:** [Retrospective JSON Schema prompt](prompts/week-03-json-schema.md)

**AI-assisted approach:** Define required fields, numeric constraints, ZIP code patterns and permitted properties.

**Critique:** Syntactically valid JSON does not necessarily contain valid property information.

**Proposed revised prompt:** Reject unexpected fields and include deliberately invalid records for testing.

**Final result:** JSON Schema with AJV validation.

**Verification:** Five valid and four invalid records were tested during Lab 3.

**GitHub evidence:** [Property schema](../schema/property.schema.json)

**Lesson:** Structured AI output requires independent validation.

## 4. Database and Row-Level Security

**Problem:** Protect property records and prevent unauthorized changes.

**Initial prompt:** [Retrospective database prompt](prompts/week-05-database-rls.md)

**AI-assisted approach:** PostgreSQL migrations, Supabase authentication and role-based access policies.

**Critique:** Authentication alone does not establish authorization. RLS must also be supported by appropriate database privileges.

**Proposed revised prompt:** Test anonymous, owner, other-user and administrator access separately, including protected columns.

**Final result:** Default-deny access, approved public listings and restricted owner operations.

**Verification:** Thirteen local database role and privilege checks passed during final capstone verification.

**GitHub evidence:** [Database pull request](https://github.com/Jesusgom28/neighborhood-listing-platform/pull/14)

**Lesson:** Security must be enforced at the database level, not only in the interface.

## 5. Function Calling and Voice-Agent Design

**Problem:** Provide property and sponsor information without allowing AI to invent facts.

**Initial prompt:** [Versioned voice system instructions](prompts/week-10-voice-persona.md)

**AI-assisted approach:** Restricted property and sponsor lookup functions, structured arguments, automated-assistant disclosure and safe fallback responses.

**Critique:** A language model should not independently determine property availability, prices or business facts.

**Proposed revised prompt:** Return only verified tool results. If a lookup fails, disclose the limitation and offer human assistance.

**Final result:** Validated voice tools, simulator and webhook handling.

**Verification:** Local tool validation, signature rejection, duplicate-event handling and controlled outage fallback were exercised.

**GitHub evidence:** [Voice integration pull request](https://github.com/Jesusgom28/neighborhood-listing-platform/pull/19)

**Limitation:** Live provider calls remain unverified.

**Lesson:** AI should communicate verified information rather than act as the source of truth.

## 6. Security Audit and Red-Team Testing

**Problem:** Identify authorization weaknesses, excessive permissions and vulnerable dependencies.

**Initial prompt:** [Retrospective security prompt](prompts/week-15-security-audit.md)

**AI-assisted approach:** Review database grants, credential handling, dependencies, API authorization and security headers.

**Critique:** RLS alone does not protect against every database operation. Excessive table privileges must also be removed.

**Proposed revised prompt:** Inspect actual grants and demonstrate that restricted operations fail without disabling existing security controls.

**Final result:** Hardened analytics permissions, updated dependencies and production HTTP security headers.

**Verification:** Thirteen local database checks passed. Dependency auditing reported zero known vulnerabilities after remediation. Production HTTP headers were inspected.

**GitHub evidence:** [Capstone integration pull request](https://github.com/Jesusgom28/neighborhood-listing-platform/pull/21) and [Security audit](../docs/security-audit.md).

**Limitation:** Secret scanning was limited in scope. Comprehensive penetration testing was not performed.

**Lesson:** Security recommendations require reproducible evidence and regression testing.