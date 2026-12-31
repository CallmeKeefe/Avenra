## 2026-12-31 — Browser model and speech worker reliability

- Confirmed the Local Model Hub worker parse failure: the system prompt contained an apostrophe inside a single-quoted string.
- Confirmed the Speech Studio worker's static jsDelivr module import was blocked by the production browser's CSP/module-worker path.
- Fixed the prompt using a template literal and changed both workers to lazy dynamic import under the existing CSP; no CSP weakening or new runtime dependency was introduced.
- Added a no-model-weight-download runtime preflight for both workers, a Jest worker-source contract test, and Chromium E2E checks that start the real worker files and import Transformers.js.
- Merged PR #70 as `3c358f7540892c1b9aa892d998136aa19db7e6fe`. Post-merge GitHub CI run #52967306836 passed.
- **Production not yet updated:** Vercel rejected the latest main deployment with HTTP 402 `api-deployments-free-per-day` (retry after 24 hours). The last confirmed production READY source remains `237fdada`. Model-weight download/inference and actual speech/audio quality remain unverified.

## 2026-12-31 — Bandung/West Java problem evidence and workshop audit

- Added a source-linked memo on student digital/media-literacy evidence in Bandung and West Java, including methodological limits and counterevidence.
- Refined the Cosmo impact narrative to distinguish published regional context from school-specific observation and from any Avenra learning-impact claim.
- Added an evidence-aware demo inquiry and task-based, consent-aware formative validation plan.
- Corrected the workshop table to match the seven sessions on the official event schedule: added IMC FRC 4191, removed ProtoFlow and Doriax Engine as unconfirmed workshop entries, and calculated the current 21-point maximum bonus.
- Attendance/recording-takeaway evidence is not present in the repository and must be checked against organiser records before claiming any bonus.

## 2026-12-31 — Production deployment and live disclosure verification

- Vercel production deployment `dpl_2Vr1xNRbWpPRfizFUfZuBB28hR7G` reached READY for main commit `237fdada9bb36ebb241bd3d8e4a6d33d316372c7`.
- Live production routes `/`, `/preferences`, `/about`, and `/privacy` returned HTTP 200; the updated browser-local Companion and user-installed Ollama/LM Studio data disclosures are visible, without the old Gateway/HTTP 403 wording.
- Model/speech real-device acceptance remains open under issue #37.

## 2026-12-31 — Post-merge status record

- PR #66 corrects the project-state, README, task backlog, and current-status pages to distinguish merged GitHub main from the last confirmed Vercel production deployment.
- PRs #65 and #66 are merged; no open pull requests remain. Post-merge CI and responsive browser smoke tests passed for both changes.
- Vercel remains rate-limited by the free-plan daily deployment cap; production has not yet moved beyond the last confirmed READY build at SHA `69d688b`.


## 2026-12-31 — Multi-year hackathon research and repository polish

- Added a source-linked benchmark containing 61 curated project/award records from 2024–2026, with award levels, event/publication dates, repository-inspection status, and caveats.
- Added a reusable hackathon-winner research skill for future projects, covering rules verification, representative sampling, repository inspection, AI disclosure, PR audit, and demo preparation.
- Refreshed README, current status, project state, task backlog, product specification, decision log, judging/competition plans, documentation index, privacy data flow, legal copy, release audit, dependency notes, and AI disclosure.
- Corrected English/Indonesian Preferences, About, Think, and Ledger copy for the browser-local Companion boundary; added a regression test for the disclosure and model-catalogue distinctions.
- Recorded the exact main CI run and matching Vercel READY deployment; kept local model and speech device verification explicitly open.
- Closed Firebase/Auth PRs #59 and #60 unmerged after audit; preserved branches. Issue #37 remains open for model/runtime acceptance.

## 2026-12-29 — Live model discovery and Ollama stream integrity (PR #38)

- Added live Hugging Face Hub model metadata discovery with upstream cursor pagination.
- Added partial Ollama Library search and a separate official Ollama Cloud API catalogue, with explicit completeness/runtime limitations.
- Added a supported Transformers.js browser text-generation path and explicit Ollama local-pull handoff.
- Hardened Ollama pull/chat stream completion checks and added regression tests.
- Remediated the 18 moderate npm audit findings with scoped Jest/Glob/Minimatch overrides; the current audit reports zero vulnerabilities.

## 2026-12-29 — Local AI, public GitHub connector and restricted MCP Preview

- Added loopback-only Ollama and LM Studio discovery, user-approved model downloads, and streaming text inference in a separate Local AI Preview route.
- Added a read-only public GitHub repository metadata and README connector.
- Added five first-party learning skills, two statically registered plugin bundles, and a restricted Hugging Face `model_search` MCP bridge delegated to LM Studio.
- Added Playwright Chromium route smoke coverage at mobile and desktop widths.
- Preserved the existing Local Model Hub at `/models/local`; the separate playground is available at `/models/local/runtime`.
- Real external-runtime and device verification remains outstanding; all such integrations are labelled Preview.

## 2026-12-29 — Dare to Start action-first Companion guidance

- Added the accepted D-021 action-first coaching principles to the server-side Companion prompt.
- Added regression assertions for preparation-trap recognition, proportionate real-world action, learning from mistakes, feedback discernment, and avoiding time-on-site pressure.
- Added the product behavior contract and reconciled the README, product brief, V1 specification, MVP scope, decision log, task backlog, state, and AI-use disclosure.
- Implemented the optional Reflect and Transfer action bridge using existing session fields, with a safety/respect check and optional outcome/adjustment reflection; all fields remain in-memory and pressure-free.

# Changelog

## 2026-12-25 — Guest-first backend foundation

- Removed inactive account identity and persistent-memory loading hooks from the Companion API path.
- Added an explicit JSON content-type requirement before request parsing/provider invocation.
- Replaced unbounded `request.text()` buffering with a 64 KB streaming byte limit; declared oversized Content-Length values are rejected before reading.
- Added regression coverage for guest-only Companion context, unsupported content types, and oversized request bodies.
- Verified ESLint, TypeScript, 167 Jest tests across 11 suites, and the Next.js production build in GitHub Actions.
- Documented the current ephemeral session adapter, process-local rate limiter, and persistence decision gates.
- No database, authentication, durable storage, analytics, or deployment configuration was added.
- Merged into `main` via PR #13 after GitHub Actions CI and the advisory PR audit passed; Vercel deployment checks remained rate-limited.

## 2026-12-25 — Dependency maintenance automation (PR #14)

- Added weekly Dependabot updates for npm and GitHub Actions.
- Added a dependency maintenance guide covering advisory review and lockfile-safe remediation.
- No package versions or lockfile entries were changed.

## 2026-12-25 — Bounded Companion rate limiter (PR #22 merged)

- Enforced the configured in-memory rate-limit bucket capacity.
- Added a shared overflow bucket for new client identifiers after capacity is reached.
- Added configuration validation and regression tests.
- GitHub Actions CI passed: ESLint, TypeScript, 169 Jest tests across 11 suites, and Next.js production build. The advisory Portfolio PR Audit returned REVIEW with no blockers; merged into `main` via PR #22 as `57d3388e7a18b8e00b8e2adb09f92fc36980990c`. Global/distributed rate limiting remains deferred.

## 2026-12-25 — Trusted Companion client identity (PR #23 merged)

- Restrict production rate-limit identity to Vercel's injected forwarding header.
- Keep generic proxy-header fallback limited to local development.
- Add tests for spoofed forwarding headers and the Companion `Retry-After` response.
- CI passed (ESLint, TypeScript, 173 Jest tests across 11 suites, Next.js build); advisory audit returned REVIEW with no blockers.
- Merged into `main` via PR #23 as `4a245d2bc7c85c2f43950ed7500be11f0c8a7eda`.
- GitHub Actions CI passed: ESLint, TypeScript, 173 Jest tests across 11 suites, and Next.js production build.

All notable project changes are recorded here.

## [Unreleased]

### Guest-first V1 release-gate remediation

- Disabled account registration, sign-in/session resolution, and persistent-memory APIs; disabled endpoints return HTTP 410 without initialising auth or database clients. Removed the unused Better Auth, Drizzle/Postgres, account-form and memory-repository source modules from the active branch.
- Replaced Account and Memory runtime pages with labelled design/architecture prototypes and redirected sign-in/sign-up to the Account preview.
- Removed account and persistent-memory wiring from Companion; its memory panel now links to the static architecture preview.
- Added an explicit Memory architecture preview and corrected privacy/data-flow, development, README and project-state documentation.
- Preserved historical AI-use disclosure and commit authorship; removed the [v0] runtime log prefix without altering Git history.
- Post-remediation CI passed (ESLint, TypeScript, 168 Jest tests across 11 suites, production build); Vercel preview reached READY and critical route smoke checks passed. PR #11 was squash-merged into main. Vercel's automatically queued production builds were canceled; no production promotion was performed.

### Repository engineering

- Added a Node.js 22 dev-container configuration for GitHub Codespaces, shared VS Code extension recommendations, and EditorConfig defaults.
- Documented local setup, Codespaces startup, environment boundaries, source-tree responsibilities, and code organization conventions.
- Added `npm run typecheck` and `npm run check` for a consistent local verification workflow.
- Updated CI to use Node.js 22 and run on pull requests regardless of target branch, including maintenance branches.
- Updated the README to reflect the current PR #8 review state and unresolved release gates. No runtime application code or product architecture was changed.

### Memory search implementation draft (2026-12-24; inactive in V1)

- A search/filter interaction was implemented in the database-backed memory draft. That draft is now disabled at the route boundary; `/memory` is a static architecture preview in V1 and no saved records can be searched or retrieved.
- The pure `memoryMatchesQuery` helper and its unit tests remain in the repository as dormant domain work; they do not imply that persistent memory is enabled.

### Historical account and memory implementation draft — disabled 2026-12-25

- **Unapproved account draft (not V1):** the branch briefly contained Better Auth email/password and Neon/Postgres integration code. This did not accept D-018. The auth API and session resolution were disabled on 2026-12-25; `/sign-in` and `/sign-up` now redirect to the Account prototype. No account session or database connection is active.
- **Unapproved persistent-memory draft (not V1):** the branch briefly contained memory CRUD, permissions, correction history, links and export code. D-019 approved the architecture only; D-006/D-018 remain Proposed. All memory API routes were disabled on 2026-12-25 and `/memory` is again a static architecture preview.
- **API state after remediation:** auth and memory endpoints return HTTP 410 and do not initialise Better Auth, a database client, or a memory repository. Their earlier functional behavior is historical and must not be treated as deployed capability.
- **Companion boundary after remediation:** Companion has no authenticated identity resolver or database memory loader. Its memory panel links to the static architecture preview and cannot load or send saved records.
- **Historical tests:** `src/__tests__/memory.test.ts` covers the pure memory-domain rules and earlier draft route behavior. These tests do not verify the disabled V1 routes; post-remediation CI is recorded separately.

### Owner approval — D-019 memory architecture (2026-12-24)

- Owner approved the personal memory architecture proposal (D-019) via chat. `DECISIONS.md` records D-019 as **Accepted**: opt-in source-linked memory layers, provenance/permission record schema, learner controls, approval-gated compaction, scoped Companion context, and LongMemEval-referenced evaluation.
- Documentation reconciled in `docs/MEMORY_ARCHITECTURE.md`, `docs/PRODUCT_ROADMAP.md`, `docs/PRIVACY_DATA_FLOW.md`, `docs/PRODUCT_AUDIT.md`, `STATE.md`, `TASKS.md` and `AI_USAGE.md`.
- No code, schema, dependency or storage change. D-018 (accounts/database/sync), D-006 (local-first persistence) and D-020 (connectors) remain Proposed; no storage provider has been selected. `/memory` is still a labelled prototype and nothing is stored or sent to Companion as memory.

### Phase 1 — Opinion Arena, Media Detective, Teach Avenra, Dashboard, prototypes (2026-12-24; included in PR #8)

- **Phase 0 docs:** added `docs/PRODUCT_AUDIT.md`, `PRODUCT_RESEARCH.md`, `PRODUCT_ROADMAP.md`, `MEMORY_ARCHITECTURE.md`, `CONNECTOR_CAPABILITIES.md`, `PRIVACY_DATA_FLOW.md`, `PHASE_1_QA.md`; recorded D-018/D-019/D-020 as **Proposed** in `DECISIONS.md` (not accepted).
- **Opinion Arena (`/arena`):** 10 curated questions (4 modes: Independent First, Steelman Challenge, Social Pressure Simulator, FOMO Decision Lab), 20 checked readings with real DOIs where verified, a six-step flow gated on the learner writing a position first, four outcomes (retain / refine / change / suspend judgement), a recorded summary linking to the Thinking Ledger, and a Belief Revision panel. Uses the existing in-memory session store (`origin: 'opinion-arena'`) and never calls Companion.
- **Media Detective (`/detective`):** four case files (The Viral Claim; The Missing Context; Is the Internet Becoming Artificial?; The Popular Opinion) with real sources, source trail, evidence cards using the four-state labels, timelines, technique feedback and established/uncertain/unsupported summaries; text-only claim workbench with deterministic claim spotting, checklist, label and plain-text export; 14 manipulation techniques; 8 synthetic-media notes; 8 constructed practice examples including credible/unclear items. No browsing, video/audio analysis, AI verdicts or detector claims.
- **Teach Avenra (`/personalise`) + Companion:** explicit goals, 9 allowlisted preference groups and an optional own-words note stored in `localStorage`; profile summary, reset and a local preview of the instructions added to Companion. Companion gained a temporary per-chat style selector, applied-style badges, and server-validated `preferences` + `mode` in `parseCompanionRequest`; `buildCompanionInstructions` appends a settings block and temporary-mode priority (never overriding accuracy rules). No inference or profiling.
- **Personal Dashboard (`/dashboard`):** real session/profile derivations — active inquiries, written open questions, recent investigations, thinking counts, four position outcomes, personalisation and memory status — with honest empty states. No scores, streaks or invented numbers.
- **Prototypes (design only):** `/memory`, `/connectors`, `/account` clearly labelled with disabled controls and no storage/OAuth/authentication; connector registry covers 11 providers and marks WhatsApp Business/WeChat unavailable for personal chat history.
- **Session/Ledger model:** optional `origin`, `caseId`, `ResearchNote.label`, `ReflectStage.revisits`; fourth `PositionShift` value `suspended`; Ledger shows labelled notes, revisits and the new outcome; Reflect form grid adjusted; Companion shift labels extended. Navigation adds Arena/Detective (Learn), Dashboard/Personalisation/Memory/Connectors (Personal), Account (System); command menu and Think/Investigate cross-links updated. Bilingual UI copy added (Indonesian AI-drafted, pending review).
- **Tests:** 68 new unit tests across 5 suites (146 total). `npx tsc --noEmit`, `npm run lint`, `npx jest --ci` and `npm run build` pass locally. Browser QA recorded in `docs/PHASE_1_QA.md`; QA video at `/vercel/share/artifacts/phase-1/opinion-arena-to-ledger.mp4` with `.qa.json`.
- **Original Phase 1 boundary at the time:** no database, auth, OAuth, sync, analytics or long-term memory; no new dependencies; AI Gateway billing blocker unchanged. Account/memory code was added in a later draft and was subsequently disabled by the 2026-12-25 guest-first remediation. Live Companion reply remains unverified.

### Thinking Ledger (2026-12-24; included in PR #8)

- Added the Thinking Ledger (`src/lib/ledger.ts`, `src/components/ledger/`): the learner's own words arranged as **My thinking before → What I discovered → My thinking now**, with a compact seven-stage progress strip, confidence comparison, side-by-side assumptions, one optional transfer question with a context-sensitive prompt, and a clearly separated AI-coaching card linking to Companion. Learner notes are rendered verbatim and never rewritten.
- Extended optional session fields: Encounter `understanding`, `assumptions`, optional `confidence`; Reflect `positionShift` (`changed` / `refined` / `retained`) and optional `transferResponse`. `getStageCompletion` now recognises the new fields.
- Integrated without new navigation: a keyboard-operable `Stage` / `Ledger` switch in the workspace header with a recorded-stage count, `#ledger` hash support, stage links that return to the matching stage, and the Reflect page now uses the Ledger in place of its older two-column comparison.
- Updated Encounter and Reflect stages with the new optional prompts and controls; added English and Indonesian Ledger copy (Indonesian is AI-drafted and awaits human review, D-010).
- Companion: attached-inquiry context now carries the new ledger fields (still whitelisted; sources/notes/session metadata excluded) and the coaching prompt now covers independent attempts, progressive hints, at most one useful question, no interrogation, assumption naming, counterarguments, evidence/interpretation/speculation, source reliability, reconsideration and complete explanations on request.
- Added `src/__tests__/ledger.test.ts` (10 tests) and 4 Companion context/prompt tests; updated session-utils coverage. No persistence, analytics, accounts or new evidence labels were added; D-006 remains unresolved.
- Known blocker unchanged: Vercel AI Gateway calls still return HTTP 403 until billing is enabled, so live AI coaching has not been verified; the API fails closed with `provider_unavailable`.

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


## 2026-12-31

### Documentation and repository presentation

- Reworked the README as a project landing page with the Avenra brand mark, clear problem framing, seven-stage method, product boundaries, architecture summary, local setup, verification commands, repository map, documentation links, and AI-use disclosure.
- Added a documentation index and reconciled the architecture, backend, development, repository-structure, and V1 capability-boundary documents with the browser-local V1 implementation.
- Added cross-platform Git line-ending rules and a question issue template.
