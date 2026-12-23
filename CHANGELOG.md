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

### Not yet implemented

- AI provider integration (server-side adapter).
- Automated evidence retrieval (manual source path only for MVP).
- Advanced analytics (none in V1 per D-013).
- Account system and sync (guest mode is first-class).
- Automated tests and Playwright e2e tests.
- Deployment.
