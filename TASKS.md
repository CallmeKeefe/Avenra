## Current competition release gates — 2026-12-31

Authoritative status: [docs/CURRENT_STATUS.md](docs/CURRENT_STATUS.md). PRs #65–#70 are merged; no open pull requests remain. Latest main is `3c358f7540892c1b9aa892d998136aa19db7e6fe`. Post-merge CI [run #52967306836](https://github.com/CallmeKeefe/Avenra/actions/runs/52967306836) passed the complete security, lint, typecheck, Jest, build, and Chromium smoke pipeline. Issue [#37](https://github.com/CallmeKeefe/Avenra/issues/37) remains open for broader local-model and speech acceptance.

**Production caveat:** [avenra-learn.vercel.app](https://avenra-learn.vercel.app) still serves last confirmed READY deployment `dpl_2Vr1xNRbWpPRfizFUfZuBB28hR7G` on SHA `237fdada`; Vercel rejected the redeploy with HTTP 402 `api-deployments-free-per-day` and a 24-hour retry window. The worker fix is in GitHub main and CI-tested, but is not yet confirmed live on the production alias.

- [x] V1 guest-first IndexedDB persistence, JSON export, and clear/delete controls.
- [x] Merge PR #65: curated 2024–2026 hackathon benchmark, reusable research skill, bilingual privacy/disclosure copy, and regression test.
- [x] Merge PR #66 and #67: accurate, durable post-merge project/production status documentation.
- [x] PR CI passed full npm audit, lint, typecheck, Jest, production build, and responsive Chromium smoke tests.
- [x] Earlier merged main snapshot deployed to production as `dpl_2Vr1xNRbWpPRfizFUfZuBB28hR7G`; live routes/copy were checked.
- [ ] Deploy latest main SHA `3c358f7` after Vercel's daily deployment quota resets; do not claim the worker fix is live before verifying the production alias.
- [x] Close V2 Firebase/Auth PRs #59 and #60 unmerged after source/CI review; preserve their branches.
- [x] Reproduce and fix both worker-startup defects: text-worker prompt syntax error and speech-worker static CDN import failure; PR #70 adds Jest contracts and Chromium preflight.
- [ ] After the latest main deployment reaches production, verify model download, load, inference, cache reload, cancellation, and recovery on a normal desktop and low-memory CPU-only device.
- [ ] Verify STT/TTS model download/load, real microphone/speaker capture and playback, and English/Indonesian samples.
- [x] Research and document published Bandung/West Java student information-literacy context, including counterevidence and source limitations in `docs/hackathon/LOCAL_PROBLEM_EVIDENCE.md`.
- [ ] Add one genuine founder observation from the intended school/community if available; do not invent an endorsement or survey.
- [ ] Conduct any student usability check only through an adult/school-approved route with informed consent and minimal non-identifying data; do not claim learning gains from a small formative test.
- [ ] Verify which of the seven official workshops have qualifying attendance/accepted takeaways; submit all applicable forms/takeaways by the deadline for up to 21 bonus points.
- [ ] Resolve the prior-work / StudyProof-Groundwork eligibility question with the organiser before submission.
- [ ] Re-run public rules and final demo/submission checklist near the deadline.

Historical backlog entries below are retained. Items that conflict with this dated release snapshot are historical work notes, not live blockers.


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
- [x] P0 — Accept D-006 for device-local IndexedDB persistence, privacy messaging, JSON export, and clear/delete controls. Verified in V1 code and browser smoke coverage; cloud backup and cross-device sync remain out of scope.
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
- [x] P0 — Keep hosted Companion inference disabled for competition V1; the hosted route returns HTTP 410 and there is no cloud fallback. Live hosted-provider generation is not a V1 acceptance dependency.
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
- [ ] P0 — Reproduce and verify the browser-local Companion model on a normal desktop browser and CPU-only/low-memory device; record model revision, cold/warm load, first-token/total latency, output quality, cancellation, and failure recovery.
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
- [x] P0 — Hosted AI Gateway path is disabled for guest-first V1; no external-provider fallback is active.
- [x] P0 — D-019 memory architecture approved by the owner (2026-12-24); recorded as Accepted in `DECISIONS.md`.
- [x] P0 — Choose D-006 device-local IndexedDB for V1 session persistence. D-018 cloud accounts/database/sync and durable memory remain Proposed and must not be implemented without separate approval.
- [x] P0 — Keep D-018 account/cloud persistence and D-020 external connectors outside V1; obtain separate approvals before such implementation.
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


## Local AI / connector Preview — post-merge verification

- [x] Reconcile the connector/local-AI implementation with the current Local Model Hub without overwriting `/models/local`.
- [x] Keep local runtime endpoints loopback-only and require explicit model-download consent.
- [x] Keep GitHub access read-only and public-repository-only.
- [x] Keep Hugging Face MCP fixed to the public `model_search` tool through LM Studio; no generic MCP host.
- [x] Add Chromium route smoke checks to CI.
- [ ] Verify Ollama and LM Studio discovery, pull/download, cancellation, streaming inference and failure recovery against installed runtimes.
- [ ] Verify LM Studio 0.4+ Hugging Face MCP execution and per-request consent on a real installation.
- [ ] Verify browser local-network/CORS permission behavior and the supported browser matrix.
- [ ] Complete keyboard, screen-reader, responsive, mobile-memory and accessibility review for the Preview routes.
- [x] Recheck Vercel production and exact main SHA. On 2026-12-31 deployment dpl_4bKHn46sytpkHn7RQDHPyY5eUZcS reached READY for main SHA 69d688b7088b0734288c760654bf15f8d60c7fff.
- [ ] Keep all unverified external integrations labelled Preview until the corresponding tests pass.
