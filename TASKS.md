## Dare to Start — action and transfer

- [x] P0 — Add action-first coaching rules to the server-side Companion prompt and regression tests.
- [x] P0 — Implement the optional Reflect and Transfer action bridge in the existing session and Thinking Ledger model; no parallel journal.
- [x] P0 — Let learners record one specific, safe, ethical action, a context, and a proportionate first step; preserve learner agency and allow skipping.
- [x] P0 — Add optional, minimal post-attempt reflection without requiring private details or proof.
- [ ] P1 — Run a first-time-student usability pilot; evaluate understanding and transfer, not time-on-site or streaks.
- [ ] P1 — Human-review Indonesian action-transfer copy.

# Avenra Task Backlog

Priorities: P0 = required for MVP, P1 = important if time permits, P2 = defer.

## Foundation

- [x] P0 — Inspect repository and confirm default branch.
- [x] P0 — Select and document Next.js version and package manager.
- [x] P0 — Scaffold minimal Next.js App Router + TypeScript project.
- [x] P0 — Configure linting, formatting, and type checking.
- [x] P0 — Add CI checks for lint, typecheck, and tests.
- [x] P0 — Establish design tokens and typography (Tailwind CSS configured).
- [x] P0 — Build responsive application shell (workspace/layout implemented).

## Specification and documentation

- [x] P0 — Create `docs/PRODUCT_SPEC_V1.md` (goals/non-goals, users/age considerations, 7-stage journey, requirements and acceptance criteria, privacy/data ownership, architecture and open choices, exclusions, testing/evaluation, risks).
- [x] P0 — Create `docs/RESEARCH_BASIS.md` (established findings vs. hypotheses vs. assumptions, with source titles/links and verification notes).
- [x] P0 — Create `docs/MVP_SCOPE.md` (prioritized MVP 1–9, exclusions, acceptance contract, non-claims).
- [x] P0 — Reconcile `PRODUCT_BRIEF.md` and `ARCHITECTURE.md` to the seven-stage conceptual model without overwriting accepted decisions.
- [x] P0 — Record decisions in `DECISIONS.md`: stage model, AI/evidence provider independence, persistence, accounts/sync, i18n strategy, local-AI phase.
- [x] P0 — Update `AI_USAGE.md` with this documentation work (AI-assisted) and complete the submission disclosure block.
- [x] P0 — Reconcile accepted decisions D-013/D-015/D-016 and privacy-first V1 statements across PRODUCT_BRIEF.md, ARCHITECTURE.md, STATE.md, MVP_SCOPE.md, SECURITY.md, README.md, CHANGELOG.md, and AI_USAGE.md (this session).
- [ ] P1 — Define evaluation plan: metrics, baseline, pilot design, consent/data handling, and inter-rater process for reasoning rubrics.
- [ ] P1 — Define three-dimensional evaluation metrics per D-016: independent reasoning, evidence literacy, retention and transfer; engagement/time-spent are not learning-outcome metrics.
- [ ] P1 — Define data-retention and export/delete requirements for guest and (later) account data.
- [ ] P2 — Research local-AI feasibility and hardware-aware model recommendations (no downloads in V1).

## Independent Thinking Mode

- [x] P0 — Define typed learning-session model (initial/final reasoning, confidence 0–100, sources, evidence labels, reflection).
- [x] P0 — Build session creation and topic input.
- [x] P0 — Capture initial position, rationale, and confidence.
- [x] P0 — Implement stage-aware questioning (all seven conceptual stages).
- [ ] P0 — Add graduated hint ladder and explicit explanation-on-request behavior. (Deferred to Phase 3 - AI questioning)
- [x] P0 — Add student investigation notes with source management.
- [ ] P0 — Complete source/evidence review with provenance and the four-state label: Supported, Contradicted, Mixed / Contested (one label), Insufficient Evidence. Basic manual source entry exists; provenance and review behavior are incomplete.
- [x] P0 — Add counterargument and alternative-explanation step; do not manufacture false balance.
- [x] P0 — Capture final position, rationale, and confidence in Reflect; compare with the initial position. (Reflect fields plus the Thinking Ledger comparison, 2026-12-24.)
- [x] P0 — Build and test reflection comparison (changes, continuities, reasons — no change/unchanged score). (Thinking Ledger: before → discovered → now, confidence, assumptions, position shift, reasons, remaining uncertainty and optional transfer; unit tests added 2026-12-24.)
- [ ] P0 — Approve a persistence design under D-006/OQ-4, then implement persistence, privacy messaging, and verified delete/export behavior.
- [ ] P1 — Add age-appropriate content safeguards and a pause/leave path for minors.
- [ ] P1 — Human-review Indonesian localization of core strings; basic dictionaries and an i18n hook exist, but language selection and review are incomplete.

## AI and evidence

- [ ] P0 — Decide whether a remote AI provider is required for V1 and select one based on cost, availability, privacy, and reliability. D-012 defers local AI only; it does not decide the remote provider.
- [ ] P0 — Implement a server-side AI adapter behind a provider-independent interface, if retained in the approved V1 scope.
- [ ] P0 — Validate model output with schemas and treat output and retrieved content as untrusted.
- [ ] P0 — Add timeout and error handling; preserve student input on failure.
- [x] P0 — Decide whether reliable source retrieval fits MVP scope; manual-source path is acceptable. (Decision made: manual-source path acceptable for MVP)
- [x] P0 — Never render fabricated citations or unsupported evidence labels. (Design principle documented)
- [ ] P1 — Implement retrieval provenance (URL, publisher, date, retrieval time, excerpt, relevance, limitations) and duplicate handling.
- [ ] P1 — Test evidence edge cases: invalid URLs, extraction failure, empty pages, duplicates, stale pages, conflicting evidence, missing dates, timeouts, quota exhaustion.

## Quality and submission

- [ ] P0 — Configure and verify ESLint for the selected Next.js version; CI lint step must pass independently.
- [x] P0 — Add CI workflow for type check, test, and build verification.
- [ ] P0 — Add meaningful unit tests for persistence, stage transitions, validation, and error states. Current tests cover only a small subset of static workflow constants.
- [ ] P0 — Test mobile and desktop layouts at 360/390/768/1024/1280/1440.
- [ ] P0 — Audit keyboard accessibility, screen-reader labels, visible focus, and reduced motion.
- [ ] P0 — Verify no horizontal scroll and no clipped essential content on the critical path at 360px.
- [x] P0 — Review privacy and exposed secrets.
- [ ] P0 — Define evaluation metrics and baseline before any pilot; record that pilot results are feasibility evidence, not proof of learning gains.
- [ ] P0 — Review data ownership, deletion, and (if added later) account/guest-migration behavior against privacy principles.
- [x] P0 — Update AI_USAGE.md with actual contributions.
- [x] P0 — Prepare accurate README screenshots and feature status.
- [ ] P0 — Record 2–3 minute demo and state Middle/High School at the beginning.
- [ ] P0 — Verify Devpost division, links, credits, and submission requirements.

## Design and product-area pass (2026-12-23, PR #8 branch)

- [x] P1 — Rebuild learning surfaces on the Field Journal design system with dark theme, brand mark, loading skeletons and shared primitives.
- [x] P1 — Add clearly labelled preview surfaces: Companion, Live capture, Model Library, Knowledge Library upgrade, Settings, Privacy & Terms.
- [x] P1 — Add reference analysis, design-system v3 and a future iOS design specification.
- [ ] P1 — Owner review of the redesign, brand mark and legal starter copy (legal review by a qualified adult before public release).
- [x] P1 — Connect an approved AI provider (OQ-1) behind the transparent Companion states (2026-12-24: Vercel AI Gateway via AI SDK 7 with allowlisted models; no tools or fake states).
- [ ] P0 — Enable AI Gateway billing on the Vercel team (or provide a funded Gateway credential) and confirm one live streamed reply end-to-end; calls currently return HTTP 403 "add a credit card".
- [ ] P1 — Owner review of the Companion provider copy, model allowlist and Indonesian strings.
- [ ] P1 — Re-check the current Apple HIG against `docs/iOS_DESIGN_SPEC.md` before any native work begins.
- [ ] P2 — Decide storage (D-006); then persistent collections and session continuity.

## Thinking Ledger (2026-12-24, `feature/warm-editorial-redesign`, uncommitted)

- [x] P0 — Build the Thinking Ledger on the existing seven-stage session model: before → discovered → now columns, compact seven-stage progress, confidence comparison, assumptions side by side, optional transfer question, empty/partial/completed states.
- [x] P0 — Integrate the Ledger into the workspace (Stage / Ledger switch, `#ledger`, stage return links) and Reflect page without adding top-level navigation; keep learner notes verbatim and read-only.
- [x] P0 — Add optional Encounter (understanding, assumptions, confidence) and Reflect (position shift, transfer answer) fields without making any new reflection field mandatory.
- [x] P0 — Refine Companion's coaching prompt and allowlisted ledger context (progressive hints, at most one question, assumption naming, counterarguments, evidence vs interpretation, source reliability, reconsideration, never rewriting notes).
- [x] P0 — Add focused ledger and Companion tests; run tsc, ESLint, Jest (78 tests) and production build locally; verify light/dark, 1366/749/390 layouts and keyboard controls in the sandbox browser.
- [ ] P1 — Human review of the new English and Indonesian Thinking Ledger copy (Indonesian is AI-drafted; D-010).
- [ ] P0 — Confirm Companion's new coaching prompt and ledger context against a live Gateway reply once AI Gateway billing is enabled; generation still fails closed with 502 `provider_unavailable`.
- [ ] P1 — Owner acceptance of this pass; no persistence or new decision was introduced (D-006 remains unresolved).

## Phase 1 product evolution (2026-12-24, `feature/warm-editorial-redesign`, uncommitted)

- [x] P0 — Audit the existing product and write `docs/PRODUCT_AUDIT.md`, `docs/PRODUCT_RESEARCH.md`, `docs/PRODUCT_ROADMAP.md`, `docs/MEMORY_ARCHITECTURE.md`, `docs/CONNECTOR_CAPABILITIES.md`, `docs/PRIVACY_DATA_FLOW.md`, `docs/PHASE_1_QA.md`.
- [x] P0 — Build Opinion Arena: 10 curated questions, cited readings, 4 modes, 6-step gated flow, all four outcomes, belief revision; writes into the existing LearningSession model and Thinking Ledger; no AI calls.
- [x] P0 — Build Media Detective: 4 investigation case files from real sources, source trail, evidence labels, timelines, technique feedback; text-only claim workbench with deterministic claim spotting; 14-technique library, synthetic-media guide, 8 constructed practice examples.
- [x] P0 — Implement Teach Avenra (`/personalise`) with explicit goals/preferences/note in browser storage, summary, reset and transparent instruction preview; wire validated preferences + temporary mode through Companion's request, prompt and UI (style badge).
- [x] P0 — Extend the Thinking Ledger integration: labelled working notes, "Revisited later" revisits, fourth position outcome `suspended`; Reflect form, Ledger and Companion labels updated.
- [x] P0 — Build Personal Dashboard from real sessions + explicit profile with honest empty states; add labelled prototypes for Memory, Connectors and Account.
- [x] P0 — Extend navigation (Learn: Arena/Detective; Personal: Dashboard/Personalisation/Memory/Connectors; System: Account), command menu, and Think/Investigate cross-links.
- [x] P0 — Add 68 new tests (146 total); run `tsc --noEmit`, `npm run lint`, `npx jest --ci`, `npm run build`; perform browser QA (desktop/tablet-dark/mobile, light/dark, Indonesian locale, keyboard), record a QA video and screenshots.
- [ ] P1 — Owner review and acceptance of the Phase 1 experience, copy, curated sources and design prototypes.
- [ ] P1 — Human review of AI-drafted Indonesian copy for the new screens (D-010).
- [ ] P0 — Enable AI Gateway billing and verify a live Companion reply that follows saved preferences and a temporary mode (currently fails closed with 502 `provider_unavailable`).
- [x] P0 — D-019 memory architecture approved by the owner (2026-12-24); recorded as Accepted in `DECISIONS.md`.
- [ ] P0 — Choose the storage/persistence direction for the approved memory architecture (D-018 server/database, D-006 browser-local, or another documented option) and obtain the matching decision approval before implementing memory storage.
- [ ] P0 — Decide D-018 and D-020 before any account, connector or sync implementation.
- [ ] P2 — Consider Indonesian translations of the curated cases (currently English-only with a notice) and full accessibility/screen-reader testing of the new surfaces.

## Deferred

- [ ] P2 — Native mobile applications (design spec exists in `docs/iOS_DESIGN_SPEC.md`; no native target).
- [ ] P2 — Voice interaction beyond the in-browser capture preview (transcription and assistant voice are not connected).
- [ ] P2 — Floating desktop assistant.
- [ ] P2 — Social features.
- [ ] P2 — Model marketplace (the Model Library is a design preview only; local AI remains deferred under D-012).


## Guest-first V1 release gate — 2026-12-25

- [x] Disable unapproved account registration, session resolution and auth API routes (HTTP 410); retain the Account screen as a labelled prototype.
- [x] Disable persistent-memory collection, mutation, links and export APIs (HTTP 410); retain Memory as a static architecture preview.
- [x] Remove auth and database-memory wiring from Companion; do not load or send stored memory.
- [x] Reconcile README, STATE, DEVELOPMENT and PRIVACY_DATA_FLOW with the actual guest-first runtime.
- [x] Preserve truthful AI-use disclosure and historical commit authorship; remove the [v0] runtime log prefix without rewriting history.
- [x] Verify post-remediation GitHub Actions (lint, typecheck, Jest, production build) on PR #11.
- [x] Verify the Vercel preview is READY and smoke-test home, workspace, Think, Arena, Detective, Reflect, Dashboard, Companion, Live, Models, Library, Preferences, Memory and Account; auth/memory API GET checks return HTTP 410.
- [ ] Complete human review of English/Indonesian privacy copy, provider age/retention/region terms, and qualified legal/privacy review before public student use.
- [ ] Complete screen-reader, contrast, reduced-motion and automated accessibility checks.
- [ ] Review and remediate the 21 npm audit findings reported during dependency installation (19 moderate, 2 high); inspect dependency paths and update lockfiles without blind or force upgrades.

## Repository engineering and contributor experience

- [x] Add a Node.js 22 dev-container configuration for GitHub Codespaces.
- [x] Add shared VS Code extension recommendations and EditorConfig.
- [x] Document local development, Codespaces startup, source-tree responsibilities, and naming conventions.
- [x] Add `npm run typecheck` and `npm run check` scripts.
- [x] Configure CI to run on pull requests targeting any branch and use Node.js 22.
- [ ] Verify the new CI run on the repository-professionalization branch.
- [ ] Create a Codespace and verify dependency installation, port forwarding, and the development server.
- [x] Complete the guest-first code release gate before merge to `main` via PR #11. Remaining public-launch privacy/provider, accessibility, localization and local-problem validation tasks stay open above.


## Backend foundation — guest-first hardening (2026-12-25)

- [x] P0 — Remove inactive account-identity and memory-loading hooks from the Companion request path; keep D-019 architecture separate from runtime behavior.
- [x] P0 — Reject non-JSON Companion requests before parsing or provider invocation.
- [x] P0 — Add regression coverage for ignored client-supplied memory IDs and unsupported content types.
- [x] P0 — Document the actual backend boundary, including the process-local session Map and process-local rate limiter.
- [x] P0 — Verify and merge guest-first backend hardening via PR #13 (ESLint, TypeScript, 167 Jest tests across 11 suites, Next.js production build; merge `b72711fa27e87cf2639169aa0ae16e7f465a1eab`).
- [ ] P0 — Review the 21 outstanding npm audit findings and remove unused auth/database packages only with a lockfile-safe, tested dependency update.
- [ ] P1 — Define and test a global AI request quota / abuse-control design before public use; current rate limiting is per process.
- [ ] P0 — Obtain an explicit D-006 decision for session persistence or D-018 decision for accounts/database/sync before implementing durable storage.
- [ ] P0 — Complete student-data threat modelling, retention/export/deletion design, consent review and provider terms review before collecting or retaining learner data.


## Repository maintenance — dependency automation

- [x] Add weekly Dependabot updates for npm and GitHub Actions.
- [x] Group routine npm patch/minor updates separately from major updates.
- [x] Document dependency advisory review and lockfile integrity policy.
- [x] Verify PR #14 CI and automated audit; squash-merged as `be59c05b7820712a9386aa10e66ce77eb92c70a6`.
- [ ] Refresh the npm audit report and remediate each confirmed finding with tested, lockfile-safe updates.
- [x] Merge Dependabot PR #15 (setup-node v7), #16 (checkout v7), and #21 (ESLint 10) after CI verification.
- [ ] Refresh and review Dependabot PR #17 (Playwright) on current main.
- [ ] Resolve the TypeScript 7 / ts-jest peer dependency blocker in PR #18.
- [ ] Keep PR #19 Node 26 types aligned with the Node 22 runtime; do not merge until runtime compatibility is established.
- [ ] Review PR #20 Next.js 16 only after a deployable preview and browser smoke test are available.


## Bounded rate-limit storage

- [x] P0 — Enforce the configured maximum number of in-memory rate-limit buckets.
- [x] P0 — Route new client identifiers into a shared overflow bucket when dedicated-key capacity is reached.
- [x] P0 — Validate positive limiter configuration and add capacity/expiry regression tests.
- [x] P0 — Verify CI for the bounded rate-limit change (ESLint, TypeScript, 169 Jest tests across 11 suites, Next.js production build on implementation head `932306001f3d569bede507c85284e772078465ce`).
- [x] P0 — Complete advisory PR audit for the bounded rate-limit change; PR #22 merged as `57d3388e7a18b8e00b8e2adb09f92fc36980990c`.
- [ ] P1 — Replace per-instance best-effort limiting with a shared global quota only after choosing an approved infrastructure provider and reviewing cost/privacy implications.


## Trusted client identity and rate-limit contract

- [x] P0 — Use only the platform-injected Vercel forwarding address for production rate-limit identity.
- [x] P0 — Restrict generic forwarding-header fallback to local development.
- [x] P0 — Add tests for spoofed-header resistance and the `Retry-After` API contract.
- [x] P0 — Verify CI for trusted client identity hardening (ESLint, TypeScript, 173 Jest tests across 11 suites, Next.js production build on PR head `c01e0457d780291c3162b5e1c2e9b161ff3450d3`).
- [x] P0 — Complete advisory PR audit for trusted client identity hardening; PR #23 merged as `4a245d2bc7c85c2f43950ed7500be11f0c8a7eda`.


## Local AI, connectors and MCP

- [x] Port the loopback-only Ollama and LM Studio adapters, local inference playground, explicit model downloads, bounded selected-text context, public read-only GitHub lookup, five first-party skills, two static first-party plugins, and restricted Hugging Face model-search MCP bridge onto current main.
- [x] P0 — Pass CI and portfolio audit on the current-main integration branch before merge.
- [ ] P0 — Verify Ollama and LM Studio model discovery, streaming inference, cancellation, and explicit model downloads against real installed runtimes.
- [ ] P0 — Verify browser CORS and local-network permission behavior for loopback endpoints on supported desktop browsers and mobile.
- [ ] P0 — Verify Hugging Face `model_search` through LM Studio 0.4.0+ with per-request consent, storage disabled, and no local file/session data in the MCP request.
- [ ] P0 — Complete security review of local endpoint validation, file-context bounds, downloads, and provider error handling.
- [ ] P1 — Keep generic MCP hosting proposed until SDK compatibility, per-tool consent, credential handling, revocation, and prompt-injection defenses are implemented and tested.
- [ ] P1 — Do not add Gmail, Drive, Discord, or other OAuth connectors until app credentials, scopes, data minimization, revocation, and privacy review are approved.


## External provider and deployment readiness

- [ ] P0 — Obtain the correct Firebase Web App configuration for project `avenra-ai` and authenticated Firebase project access; do not substitute the Android App ID or place service-account credentials in browser code.
- [ ] P0 — Implement optional Firebase Auth/Firestore only after project inspection, rules review, and explicit consent/data-retention design; guest learning must remain fully usable.
- [ ] P0 — Obtain a project-owned Gemini API key through an eligible account, confirm the selected Live API model's current terms and pricing, and keep the key server-side. No paid billing or upgrade without explicit approval.
- [ ] P0 — Implement and test a real Gemini Live session: short-lived session credentials, bidirectional audio, explicit media consent, visible mute/end controls, interruption/reconnect/error handling, and bounded data flow.
- [ ] P0 — Review the 33 Vercel environment-variable entries: identify which legacy database/auth/object-storage values are still required, then remove/rotate only with owner approval and a tested rollback plan. Values were not decrypted during the inventory.
- [ ] P0 — Retry production deployment after the Vercel deployment API rate limit resets, or have the owner deploy the linked repository using the Vercel CLI. Verify the deployed commit SHA matches main before claiming the production site is updated.
- [ ] P0 — Complete real browser/device QA for the deployed build, including guest session completion, mobile layouts, accessibility, Companion provider success, and error states.


## Gemini Live compliance gate

- [ ] P0 — Do not integrate or enable Gemini Live in the current minor-facing Avenra product unless Google provides written authorization or an applicable contractual exception. Current Gemini API terms require API users to be 18+ and prohibit use in applications directed to or likely to be accessed by under-18s; Google Cloud Generative AI service terms contain a corresponding end-user age restriction.
- [ ] P0 — If real-time multimodal AI remains in scope, complete a provider terms, age-eligibility, privacy/retention, regional, and pricing review before selecting an alternative. Do not assume parental consent or paid billing overrides provider terms.
- [x] Keep the existing Live capture/preview feature accurately labelled; do not claim Gemini Live, AI transcription, or media understanding.


- **Production deployment note (2026-12-29):** the Vercel production alias currently points to a deployment four commits behind GitHub `main`. The latest main commit passed GitHub CI, but Vercel's deployment check failed due to an account build-rate limit. The live URL is reachable but is not yet verified as the latest source. See [release readiness audit](docs/RELEASE_READINESS_AUDIT.md).

- [ ] P0 — Resolve the Vercel production build-rate-limit through the normal account quota process; do not bypass limits or upgrade billing without owner approval.
- [ ] P0 — Deploy the exact current GitHub main SHA `8e1796397da6bda1cf4e110c13ee291fadc05fcb` to production, verify the deployment commit, then repeat route and browser end-to-end smoke tests.
- [ ] P0 — Retrieve the correct Firebase Web App config through the authorized project owner/MCP path and implement optional auth only after confirming current project configuration, rules, and guest-first acceptance tests.

- [x] Add Playwright Chromium route smoke coverage for 11 app routes at 390px and 1440px (22 route/viewport checks); GitHub CI passed on PR #33 head `823e80d9f723a165a21c7323fb32e2cf0837d635`.
- [ ] P0 — Expand browser tests from route smoke checks to full guest learning workflow, form persistence across stages, navigation, error/empty/loading states, keyboard accessibility, and real media permission interactions.
- [ ] P0 — Complete live Ollama/LM Studio model discovery, inference, downloads, and LM Studio Hugging Face MCP execution against real runtimes; unit tests do not replace these tests.
