# Accessibility audit
Local evidence: light theme, visible focus styling, labelled main navigation, readable desktop property cards and details, sponsor disclosure and inquiry form. Earlier media audit recorded a 390×768 mobile layout; this predates final UI changes. Existing axe/Playwright tests are in tests/accessibility.spec.ts.

Final verification checklist (pending unless separately evidenced):
- Keyboard Tab/Shift+Tab, visible focus, Enter activation and no traps.
- Homepage, details, login and dashboard at mobile, tablet and desktop widths.
- Heading order, accessible names, form labels, validation feedback and image alternatives.
- Contrast measurement and axe test results.
- Empty, loading, database failure and authorization states.

Record actual browser, viewport, result and any fixes. No full WCAG conformance claim is made. See media-performance-audit.md for earlier observations.
