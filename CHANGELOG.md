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
- Privacy-first V1 statements reconciled: no analytics/trackers; no account required for core use; D-006 storage technology and retention/export behavior remain unresolved.
- Verification of cross-document consistency for OQ numbering (OQ-1 to OQ-12).

### Prototype Scaffold (PR #7 — Pending Review)

- Created Next.js 15 App Router project with TypeScript and Tailwind CSS.
- Built seven-stage Independent Thinking Mode workflow (Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect).
- Added session creation at `/workspace/new` with a temporary in-memory adapter. Sessions are lost on reload or page close; persistent storage remains blocked on D-006/OQ-4.
- Created reusable UI components: Button, Input, Textarea, ConfidenceSelector.
- Implemented full English and Indonesian localization with `useTranslation` hook.
- Added workspace navigation with stage header and progress indicator.
- Added some accessibility primitives (skip link, focus styles, reduced-motion CSS); no formal WCAG 2.2 AA audit has been completed.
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
- Added ESLint 9 core rules for JavaScript configuration files. TypeScript/TSX are typechecked separately; full TypeScript-aware ESLint rules remain a follow-up. CI verification is pending.
- The first remote CI run failed TypeScript checking. Jest type configuration was corrected; verification on the latest branch is pending.
- Added a small Jest test file (13 test cases focused mainly on stage order and evidence-label constants); remote execution and broader workflow coverage remain pending.
- Updated AI_USAGE.md with accurate commit tracking; added documentation reconciliation entry.

### Documentation Reconciliation

- Removed the unapproved Dexie dependency and adapter; updated STATE.md to preserve D-006 as Proposed and document the memory-only prototype.
- Updated TASKS.md: corrected AI provider task reference from D-006 to D-012 (Local AI deferred out of V1).
- Added a repository audit document; its initial local/remote state notes were stale and require replacement with the current PR audit.

### Not yet implemented

- AI provider integration (server-side adapter) - deferred to Phase 3.
- Automated evidence retrieval (manual source path only for MVP).
- Advanced analytics (none in V1 per D-013).
- Account system and sync (guest mode is first-class).
- Playwright e2e tests (critical path verification).
- Custom domain (avenra.vercel.app already in use; using avenra-learn.vercel.app).

### Deployment

- Vercel production deployment at `https://avenra-learn.vercel.app` (Deployment ID: `dpl_AaLMJ2bskyo4b5hbkfG3fuWodMZ2`)
- Build output configured as standalone for SSR compatibility
- Security headers verified: HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
| 2026-12-27 | Verified build passes: ESLint ✓, Jest 17/17 ✓, Next.js build ✓ (7 pages). Production deployment verified: HTTP 200, proper metadata, SSR working. |