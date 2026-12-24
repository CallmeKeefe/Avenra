# Changelog

All notable project changes are recorded here.

## [Unreleased]

### Companion connected to Vercel AI Gateway (2026-12-24, `feature/warm-editorial-redesign`)

- Added `POST /api/companion` using the Vercel AI SDK and Vercel AI Gateway: server-side allowlisted models (Claude Haiku 5.5 default, Claude Sonnet 5.5, GPT 5.4 Mini), a learning-coach system prompt, strict request validation, a best-effort in-memory per-client rate limit, streamed newline-delimited responses and safe error mapping (no provider detail leaked).
- Rebuilt the Companion conversation surface around real streaming replies: Stop, Try again, in-tab threads, model picker with provider status, safe Markdown rendering (`react-markdown` + `remark-gfm`, no raw HTML), per-message model labels and attached-inquiry context limited to whitelisted fields.
- Replaced the scripted agent preview with a live "How this reply runs" panel that reports the real request state and an honest list of capabilities: no web search, no source reading, no persistence after reload.
- Updated English and Indonesian Companion copy (AI-drafted Indonesian awaits human review), documentation (`STATE.md`, `TASKS.md`, `DECISIONS.md` D-017, `CHANGELOG.md`, `AI_USAGE.md`, `docs/PRODUCT_SPEC_V1.md` OQ-1) and tests (64 tests, including request validation, prompt/context framing, rate limiting and streaming route behaviour).
- Known blocker: AI Gateway calls from this workspace return HTTP 403 asking the Vercel team to add a credit card for AI Gateway credit. The API fails closed with `provider_unavailable`; live replies require enabling Gateway billing.

### Master redesign — Field Journal v2/v3 and product areas (2026-12-23, `feature/warm-editorial-redesign`, PR #8)

- Rebuilt the interface on the "Field Journal" (Warm Interactive Editorial v2) system — warm ivory paper, aubergine ink instruments, muted violet/teal/sand, DM Serif Display + Inter — across Overview, the seven-stage workspace, Investigate, Reflect, Library, Preferences, About, error/not-found states and both dictionaries.
- Added the Avenra "Rising Question" brand mark (inline vector component plus `public/brand/` SVG assets: monochrome, light, accent, app icon, lockup, wordmark), `src/app/icon.svg` favicon and a web manifest.
- Added a dark theme (aubergine canvas, tested contrast) with System/Light/Dark preference, a pre-paint boot script, hydration-safe application, quick theme toggle in the shell, and a manual reduced-motion preference beside `prefers-reduced-motion`.
- Added shared primitives: `Dialog` (panel / sheet / centered, focus trap, focus restore), `Tabs` (roving focus), `Switch`, `Notice`, `Skeleton` primitives, page-shaped route loading skeletons, and the ⌘K / Ctrl+K `CommandMenu`.
- Added the AI Companion workspace (`/companion`): in-tab threads, context attachment, model selector showing no connected model, scripted agent-state preview with tool rows and a permission decision, honest non-AI system reply, IME-safe composer.
- Added Live multimodal learning (`/live`): real same-origin microphone, camera and screen capture with explicit per-channel permission, ink session board, live level meter, camera/screen previews, mute vs stop, designed denied/unavailable/busy/insecure/unsupported/ended states, privacy checklist; nothing recorded or uploaded.
- Added the Model Library design preview (`/models`): reference catalog of 11 open-weight models from `ollama.com/library` (snapshot checked 2026-12-23), search and capability/size filters, detail sheet with variants and labelled metadata, browser-reported hardware estimates, rough fit estimates, disabled downloads with a documented planned lifecycle.
- Expanded the Knowledge Library (`/library`): search, type tabs with counts, a unified ledger of sessions, reflections, notes and sources derived only from in-memory session data, and a planned Collections card (D-006).
- Expanded Settings (`/preferences`) into seven tabs: Appearance, Language, Accessibility, Companion & voice (planned, disabled), Models, Privacy & data (inventory, JSON export, clear sessions), Legal.
- Added bilingual Privacy Policy (`/privacy`) and Terms of Service (`/terms`) starter documents that describe the current prototype accurately.
- Added the floating voice control and voice panel (microphone level via Web Audio, designed transcript surface, permission and error states).
- Updated `Permissions-Policy` to allow same-origin camera, microphone and display capture while keeping geolocation denied.
- Added documentation: `docs/REFERENCE_ANALYSIS.md`, `docs/iOS_DESIGN_SPEC.md`, and updated `DESIGN_SYSTEM.md`.
- Added unit tests for the model catalog, library aggregation, companion lifecycle and media error mapping (44 tests total).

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
- Custom domain (avenra.vercel.app already in use; using avenra-teal.vercel.app).

### Deployment

- Vercel PR preview deployments are connected through the GitHub integration.
- Production domain/alias and production deployment status remain unverified; do not treat the preview URL as the production site.
