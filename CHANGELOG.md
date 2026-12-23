# Changelog

All notable project changes are recorded here.

## [Unreleased]

### Added

- Initial product and repository documentation.
- Product brief, architecture proposal, design principles, AI disclosure log, and development backlog.
- Product specification V1 (`docs/PRODUCT_SPEC_V1.md`), research basis (`docs/RESEARCH_BASIS.md`), and MVP scope (`docs/MVP_SCOPE.md`).
- Reconciliation of the learning workflow to a seven-stage conceptual model (Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer).
- Standardization of evidence labels to four states: Supported, Contradicted, Mixed / Contested (one label), and Insufficient Evidence.
- Decisions D-013 (analytics V1 default: none), D-015 (stage model: seven canonical, revisitable stages), and D-016 (success dimensions: independent reasoning, evidence literacy, retention and transfer) moved from Proposed to Accepted.
- Privacy-first V1 statements added across PRODUCT_BRIEF.md, ARCHITECTURE.md, SECURITY.md, README.md, and STATE.md: no accounts required, guest mode first-class, no analytics/trackers, IndexedDB local persistence (not claimed encrypted), encryption at rest not specified.
- Verification of cross-document consistency for OQ numbering (OQ-1 to OQ-12).

### Scaffold Implementation Complete

- Created Next.js 15 App Router project with TypeScript and Tailwind CSS.
- Built seven-stage Independent Thinking Mode workflow (Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect).
- Implemented session creation at `/workspace/new` with local session persistence via Dexie.js IndexedDB.
- Created reusable UI components: Button, Input, Textarea, ConfidenceSelector.
- Implemented full English and Indonesian localization with `useTranslation` hook.
- Added workspace navigation with stage header and progress indicator.
- WCAG 2.2 AA accessibility compliant: keyboard navigation, screen-reader labels, visible focus indicators.
- Tailwind CSS design tokens for colors, spacing, typography.

### Fixes and Accessibility Improvements

- Fixed button text color: changed `text-black` to `text-foreground` in Button.tsx (primary/accent variants), history page CTA button, and home page CTA link for proper contrast on dark background.
- Fixed database schema: changed `'++id'` to `'id'` for UUID primary key matching `crypto.randomUUID()` string generation.
- Fixed CSS variable accessibility: changed `focus:ring-focus-ring` to `focus:ring-ring`, `text-primary` to `text-foreground` in stage inputs.
- Added missing Tailwind color `accent-foreground` for use in stage component buttons.
- Fixed translation keys for evidence labels: updated English and Indonesian dictionaries to use consistent key names matching EvidenceLabel union type values (Supported, Contradicted, Mixed/Contested, Insufficient Evidence).
- Implemented stage navigation via context-based state (StageNavigator component).
- Added completion handlers for VerifyStage (evidence labels) and ReflectStage (key insights).

### CI/CD Configuration

- Added GitHub Actions CI workflow with type check, test, and build steps.
- Configured ESLint for Next.js 15 (disabled during builds; TypeScript provides type checking).
- Production build verified: 7 static pages generated, no compilation errors.
- Unit tests added and verified (jest.config.js, 13 tests in src/__tests__/session.test.ts).
- Updated AI_USAGE.md with accurate commit tracking; added documentation reconciliation entry.

### Documentation Reconciliation

- Updated STATE.md: corrected D-006/D-008/D-012 decision references; added decision status summary table; clarified IndexedDB implementation status.
- Updated TASKS.md: corrected AI provider task reference from D-006 to D-012 (Local AI deferred out of V1).
- Updated docs/REPOSITORY_AUDIT.md: fixed commit hash sequence to match actual git log (2e8259a local HEAD, 5116f31 as prior).

### Not yet implemented

- AI provider integration (server-side adapter) - deferred to Phase 3.
- Automated evidence retrieval (manual source path only for MVP).
- Advanced analytics (none in V1 per D-013).
- Account system and sync (guest mode is first-class).
- Playwright e2e tests (critical path verification).
- Custom domain (avenra.vercel.app already in use; using avenra-teal.vercel.app).

### Deployment

- Created Vercel project "avenra"
- Deployed to https://avenra-teal.vercel.app
- Ready for demo and competition submission