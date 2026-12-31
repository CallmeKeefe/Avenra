# Project State

> **Authoritative current snapshot (31 December 2026):** [docs/CURRENT_STATUS.md](docs/CURRENT_STATUS.md). PRs #65, #66, and #67 are merged; no open pull requests remain. The merged winner benchmark, reusable research skill, bilingual AI/privacy disclosures, and post-merge release notes are on GitHub main. Vercel production deployment `dpl_2Vr1xNRbWpPRfizFUfZuBB28hR7G` is READY for the latest main snapshot (commit `237fdada9bb36ebb241bd3d8e4a6d33d316372c7`) and aliases include [avenra-learn.vercel.app](https://avenra-learn.vercel.app). The post-merge documentation CI is still completing its GitHub push run; PR CI for #65, #66, and #67 passed. The updated English/Indonesian local Companion disclosure is live. Issue [#37](https://github.com/CallmeKeefe/Avenra/issues/37) remains open for model discovery and real-device model/speech verification. Entries below are historical progress records; consult CURRENT_STATUS.md before relying on older status claims.

## Current release summary — 2026-12-31

- **Repository:** PRs #65, #66, and #67 are merged; there are no open PRs. The benchmark, reusable research skill, bilingual privacy/AI copy corrections, regression test, and durable release-status documentation are in main.
- **Verification:** PR CI #1005, #1006, and #1008 passed full npm audit, lint, TypeScript, Jest, production build, Chromium installation, and responsive browser smoke tests. PR Portfolio Audit runs #323, #324, and #325 completed without automated blockers. A post-merge GitHub CI run is in progress for the latest status-only commit.
- **Production:** Vercel deployment `dpl_2Vr1xNRbWpPRfizFUfZuBB28hR7G` is READY for main commit `237fdada9bb36ebb241bd3d8e4a6d33d316372c7`; production aliases include [avenra-learn.vercel.app](https://avenra-learn.vercel.app).
- **Live verification:** `/`, `/preferences`, `/about`, and `/privacy` returned HTTP 200 after deployment. Preferences/About/Privacy visibly describe browser-local Companion inference, model/runtime download hosts, and optional user-installed Ollama/LM Studio; the retired Gateway/HTTP 403 wording is absent.
- V1 remains guest-first. Learning sessions persist in browser IndexedDB on the current device, with export and clear/delete controls. No account, server database, cloud backup, or cross-device sync is enabled.
- The main Companion uses a supported browser-local ONNX text-generation model in a Web Worker. The hosted `/api/companion` endpoint returns HTTP 410 and is not a fallback.
- Local Model Hub contains curated browser-compatible text models and optional connections to runtimes the learner installs separately. It is not a universal Hugging Face installer.
- Speech Studio has separate browser-local STT/TTS paths; real microphone/speaker quality remains subject to device acceptance.
- Live camera, microphone, and screen surfaces are browser capture/preview only; no connected real-time multimodal AI model is shipped in V1.
- PRs #59 and #60 (Firebase/Auth V2) were closed unmerged and their branches preserved; they are not included in V1.
- An isolated browser audit displayed Local Model Hub and Speech Studio worker-startup errors. Deployed assets returned HTTP 200, the interactive console trace timed out, and the cause remains unknown. Do not claim fully verified model/speech inference until issue #37 is reproduced and closed with real-device evidence.
- Competition risks still requiring owner work: specific local school/community evidence, prior-work eligibility confirmation, consent-aware usability, model/speech device results, and final demo/submission review.



## Historical project baseline — 2026-12-24

The Field Journal redesign and learning-area expansion are now integrated into `main` through [PR #11](https://github.com/CallmeKeefe/Avenra/pull/11), squash commit `2b8eff029db91f178cde00cea7f09381eee55388` (2026-12-24). PR #8 is closed as superseded; its original branch is preserved. The app includes the seven-stage learning surfaces, Companion, Live capture, Model Library, Knowledge Library, Settings, Privacy and Terms. Learning sessions persist in browser IndexedDB on the current device; Companion threads remain tab-memory-only, and explicit preferences live in browser localStorage.

## Status update — 2026-12-29

- PR #40 merged into `main`; it improves Companion provider status/error disclosure but does not restore the provider.
- D-006 is accepted for browser-local IndexedDB session persistence only. No server database, account, cloud backup, or cross-device sync is approved.
- PR #41 merged into `main` as `df04eda73ed50a0ac003704080b89bcd62e29884`; local IndexedDB persistence, JSON export/clear controls, privacy-copy updates, and the browser reload-persistence test are now in `main`. Pre-merge CI, responsive browser smoke tests, and the PR risk audit passed; post-merge CI also passed.
- Production Companion generation remains unverified after the Gateway HTTP 403. Companion requests still involve external provider processing when sent.
- The Vercel daily deployment quota is currently blocking preview deployment. CI/browser smoke tests do not substitute for production deployment verification.
- Avenra is not certified or load-tested for one million DAU. Real student usability, accessibility, device, and capacity tests remain required.

## Security hardening update — 2026-12-29

- PR #41 merged into `main` as `df04eda73ed50a0ac003704080b89bcd62e29884`. Guest learning sessions now persist in browser IndexedDB on the current device, with JSON export and clear/delete controls. The PR's exact head passed npm audit, lint, TypeScript, unit tests, production build, responsive browser smoke tests including reload persistence, and automated PR risk audit.
- PR #42 merged into `main` as `ef69f8ec41de57ebd26c2f88f174251edc6c4533`; browser-origin checks and provider-error log redaction passed pre-merge CI and the PR risk audit. Post-merge CI passed.
- Production Companion generation remains unavailable/unverified after the Gateway HTTP 403. Global rate limiting, actual multimodal Live AI, real-device local runtime tests, manual accessibility/student evaluation, and production capacity tests remain open.
- Vercel's daily deployment quota continues to block preview deployments; merged code has not been verified on a new production deployment.

## Current verified status — 2026-12-30 WIB

- Current `main` at this snapshot: `e5b2e3b779438cbb240dc493c5148f04b8701572`. PR #43 is merged; its post-merge main CI passed.
- PR #41 provides device-local IndexedDB session persistence, export, and clear/delete controls. This is local-only; Companion threads remain tab-memory-only. D-006 is Accepted for this narrow scope; D-018 cloud accounts/database/sync remains Proposed.
- PR #42 adds Origin/Fetch Metadata checks and provider-error log redaction. PR #44 merged as `bd8fa2feae893fd9df395236366f6d59c10033b1`; it rejects same-site cross-origin Fetch Metadata when Origin is absent. Exact-head CI and risk audit passed; post-merge CI is running.
- Direct deployment of current `main` was rejected by Vercel with HTTP 402 `api-deployments-free-per-day` after more than 100 deployment API requests. Vercel reports retry after 24 hours. No billing or plan changes were made. The production alias remains on commit `c2b503c038c4ee1ed0e47c39ebc4cdf9f157e600`.
- Production Companion generation remains blocked/unverified after the Gateway HTTP 403; the logged response requires a Vercel AI Gateway billing configuration. No provider or billing changes are authorised by this status update.
- No global rate limit, actual AI-powered Live multimodal pipeline, real-device local runtime validation, manual accessibility audit, supervised student evaluation, or production capacity/load test has been completed. No one-million-DAU or measured learning-outcome claim is supported.

**Historical note:** entries below this current-status section record decisions and implementation states at the dates shown. Where they conflict with the current snapshot above, the later dated update takes precedence.

## Current verified status — 2026-12-30 WIB (latest main snapshot)

- Current main: a09e73cf3e6f17d6196174ae269d031ea56b9db0. PR #48 has merged the baseline CSP policy; its exact-head CI and automated risk audit passed. Post-merge main CI is running.
- PR #46 merged as ea9ab42ca3334efb02a47208c6b5036bed4ec33b: browser E2E now verifies IndexedDB persistence across reload, JSON export containing the saved inquiry, and clear-all deletion; a unit test covers the export payload.
- PR #48 merged as a09e73cf3e6f17d6196174ae269d031ea56b9db0: baseline CSP is configured in next.config.js; it restricts script sources to same-origin, blocks inline event-handler attributes and plugin objects, limits connections to the GitHub API and loopback local-model endpoints, and restricts framing. It retains unsafe-inline for Next.js static rendering and is not a strict nonce CSP.
- Latest verified production deployment is dpl_7y6tHU2i3aJE1LLxRqqZZL7Y5xbk, commit ea9ab42ca3334efb02a47208c6b5036bed4ec33b. The homepage and Preferences route returned HTTP 200. Their response headers did not contain CSP, so PR #48's CSP is not live yet.
- A direct deployment request for the newer main commit was rejected by Vercel with HTTP 402 api-deployments-free-per-day (more than 100 requests; retry after 24 hours). No billing or plan change was made. No production deployment for a09e73cf has been found in the latest deployment history.
- Companion generation remains blocked/unverified after the AI Gateway HTTP 403. Global rate limiting, genuine AI-powered Live, real-device local runtime verification, manual accessibility and student evaluation, and production load/soak testing remain outstanding. No one-million-DAU or measured learning-outcome claim is supported.

**Historical note:** entries below this current-status section record decisions and implementation states at the dates shown. Where they conflict with the current snapshot above, the later dated update takes precedence.

## V1 runtime boundary — 2026-12-25

- **Guest-first:** account creation, sign-in and account sessions are disabled. `/account` is a labelled design prototype; `/sign-in` and `/sign-up` redirect to it. The auth API returns HTTP 410 and active routes do not initialise Better Auth or a database connection.
- **Memory:** `/memory` is a labelled architecture preview using illustrative examples only. All memory collection, mutation, link and export API routes return HTTP 410. Companion has no authenticated-user resolver or database memory loader; its memory panel links to the preview and does not expose saved records.
- **Removed implementation drafts:** unapproved Better Auth, Drizzle/Postgres, account-form and database-memory repository modules were removed from this branch. The related package-lock dependencies may remain unused pending a deliberate dependency cleanup; no runtime route imports or initialises them.
- **Decisions:** D-019 approves the conceptual memory architecture only. D-006 (persistence/local-first implementation) and D-018 (accounts/database/sync) remain Proposed. No storage provider is selected. Guest sessions remain in browser memory and are lost on reload/close.
- **Companion:** the server-side Vercel AI Gateway route remains available without accounts or persistent memory. Learner messages, trimmed chat history, explicitly attached inquiry context, and explicit preferences are sent to the configured remote provider when a learner uses Companion. The live Gateway request previously returned a billing-related 403; successful live generation is not verified. Provider terms and retention require review before public use by students.
- **Privacy:** D-013 remains in force (no analytics, advertising or third-party tracking). Legal pages are starter copy and need qualified review before public launch.

## Owner approval — D-019 memory architecture (2026-12-24)

- The owner approved the **personal memory architecture proposal (D-019)** via chat. `DECISIONS.md` records D-019 as **Accepted**. The approved design covers opt-in source-linked memory layers, the record schema (provenance, timestamps, validity, confidence, scope, permission, expiry, relationships, correction history), learner controls (inspect, correct, exclude, expire, pause, review conflicts, export, delete), approval-gated compaction, Companion context rules (only explicitly permitted active records; abstain when memory is missing) and required LongMemEval-referenced evaluation before reliability claims.
- **No code, schema or storage changed.** D-018 (accounts/database/sync), D-006 (local-first persistence) and D-020 (connectors) remain **Proposed**, no storage provider has been selected, and `/memory` remains a labelled prototype.
- **Next gate:** choose a storage/persistence direction for memory (for example Neon + Better Auth under D-018, or browser-local under D-006) before implementing memory storage.

## Phase 1 product evolution (2026-12-24; included in PR #8)

- **Docs (Phase 0):** `docs/PRODUCT_AUDIT.md`, `docs/PRODUCT_RESEARCH.md`, `docs/PRODUCT_ROADMAP.md`, `docs/MEMORY_ARCHITECTURE.md`, `docs/CONNECTOR_CAPABILITIES.md`, `docs/PRIVACY_DATA_FLOW.md`, `docs/PHASE_1_QA.md`. Decisions D-018 (accounts/database/sync), D-019 (memory/knowledge graph) and D-020 (connector OAuth/retention) were recorded as **Proposed**, not accepted; D-019 was subsequently approved by the owner on 2026-12-24 (see the approval note above). D-018 and D-020 remain Proposed.
- **Opinion Arena (`/arena`):** 10 curated questions with cited readings (real DOIs / no invented URLs), 4 modes (Independent First, Steelman Challenge, Social Pressure Simulator, FOMO Decision Lab), 6-step flow gated on the learner writing a position first, all four outcomes including "suspend judgement", and a Belief Revision panel that appends notes without rewriting earlier text. Writes into the existing `LearningSession` model (`origin: 'opinion-arena'`, `caseId`) so the Thinking Ledger shows it; never calls Companion.
- **Media Detective (`/detective`):** four case files built from real publications (chocolate hoax; a real meta-analysis passage pulled out of context; "Is the Internet Becoming Artificial?" treating Dead Internet Theory as a hypothesis; popular opinion), source trail, evidence cards with four-state labels, timelines, technique practice with feedback; a text-only claim workbench with deterministic claim spotting and explicit "no browsing/video/audio/detector" boundaries; 14-technique library; 8 synthetic-media notes; 8 constructed "spot the technique" examples including credible/unclear items. Saved investigations write into the session model (`origin: 'media-detective'`).
- **Teach Avenra How You Think (`/personalise`):** explicit goals, 9 allowlisted preference groups, optional 280-char own-words note, profile summary, reset, and a transparent preview of the instructions added to Companion. Stored only in `localStorage` (`avenra-companion-profile`). Companion (`/companion`) gained a temporary per-chat style selector, settings send-through, and an applied-style badge; `parseCompanionRequest` re-validates/sanitises preferences and mode on the server; `buildCompanionInstructions` appends the settings block after inquiry context, with temporary mode taking priority over conflicting saved preferences (never over accuracy rules).
- **Personal Dashboard (`/dashboard`):** derives active inquiries, written open questions, recent Arena/Detective investigations, real thinking counts (sessions, recorded thinking, stages, assumptions, four position outcomes), personalisation and memory status from actual sessions + explicit profile. No scores, streaks or invented data.
- **Labelled prototypes (design only):** `/memory` (layers, illustrative record, required controls, compaction workflow, evaluation plan; every control marked not implemented), `/connectors` (capability registry for 11 providers, disabled buttons, WhatsApp/WeChat marked unavailable for personal history), `/account` (11 preview screens with disabled fields). No memory, OAuth, accounts or imports exist.
- **Session/Ledger extensions:** optional `origin`, `caseId`, `ResearchNote.label` (shown as "label: note" in the Ledger), `ReflectStage.revisits` (shown as "Revisited later"), fourth `PositionShift` value `suspended` (Reflect form + Ledger + Companion labels + en/id copy). Navigation adds Arena/Detective to Learn, a Personal group (Dashboard, Personalisation, Memory, Connectors) and Account under System; command menu and Think/Investigate pages link to the new practice areas.
- **Preserved V1 boundary:** no active database, authentication, OAuth, sync, analytics, local-first persistence or memory storage; Gateway allowlist and context whitelist kept; curated cases are labelled as written and reviewed by Avenra (not live AI); Indonesian feature copy is AI-drafted pending review (D-010). The account/memory implementation drafts were subsequently disabled at the route boundary during the 2026-12-25 release-gate remediation.
- **VERIFICATION (local, 2026-12-24, Phase 1):** `npx tsc --noEmit` passes; `npm run lint` passes (0 warnings); `npx jest --ci` passes (10 suites, 146 tests); `npm run build` passes (27 static pages). Sandbox browser QA covered the full Arena→Ledger flow (recorded video with .qa.json), belief revision, Media Detective case/workbench/practice, Teach Avenra → Companion style selector + provider-unavailable reply with style badge, Dashboard with real data + empty state, all three prototypes, Indonesian locale, keyboard tab order/focus rings, and 1366×900, 749×549 dark and 390×844 layouts with no horizontal overflow. Details and limits are in `docs/PHASE_1_QA.md`. Live Companion generation remains unverified (Gateway billing → 502 `provider_unavailable`).

**VERIFICATION (local, 2026-12-23):** `npx tsc --noEmit` passes, `npm run lint` passes with zero warnings, `npm test -- --ci` passes (4 suites, 44 tests), `npm run build` passes (Next.js 15 production build). Browser checks in the sandbox browser covered Overview, workspace creation and Encounter, Knowledge Library, Companion (message, agent-state preview with Allow, dialog focus), Model Library (filters, search, detail sheet), Live (capture permission/unavailable states), the voice panel, Settings (theme switching light/dark/system, tabs), Privacy, command menu (⌘K), the mobile drawer and viewports 390×844, 749×549 and 1366×900 with no console errors or horizontal overflow. Remote CI status for this branch has not been re-checked from here.

**VERIFICATION (local, 2026-12-24, Companion provider pass):** `npx tsc --noEmit`, `npm run lint` (zero warnings), `npm test -- --ci` (4 suites, 64 tests) and `npm run build` pass. The real `POST /api/companion` rejects invalid input with 400 and maps the current Gateway billing failure to a safe 502 `provider_unavailable` response (no provider detail leaked). In the sandbox browser: model switching, thread sheet, error + retry, stop generation, attached-inquiry context payload, light/dark themes and 390×844 layout were checked. Because the live model call is blocked by billing, the successful streaming path was exercised in the browser with a stubbed NDJSON response and separately in unit tests; it has not yet been confirmed against a billed Gateway call.

## Thinking Ledger implementation notes (2026-12-24; subsequently included in PR #8)

- Added a **Thinking Ledger** derived from the existing seven-stage session model (`src/lib/ledger.ts`, `src/components/ledger/ThinkingLedger.tsx`, `LedgerProgress.tsx`). It arranges the learner's own words as **My thinking before → What I discovered → My thinking now**, with a compact seven-stage progress strip, confidence comparison, side-by-side assumptions, one optional transfer question, and a clearly separated AI-coaching card that links to Companion.
- Extended optional session fields rather than adding a parallel system: encounter `understanding`, `assumptions` and optional `confidence`; reflect `positionShift` (changed / refined / retained) and optional `transferResponse`. The Thinking Ledger is read-only toward learner text and copies notes verbatim; AI never rewrites or replaces them.
- Integrated without new top-level navigation: a `Stage` / `Ledger` switch in the workspace header (keyboard-operable `aria-pressed` buttons, live recorded-stage count), a `#ledger` workspace hash, stage links that return to the matching stage, and the Reflect page now uses the Ledger in place of its older two-column comparison. `/reflect` and the workspace reuse the same component.
- Updated Encounter (new optional prompts) and Reflect (position-shift radios and optional transfer answer) stages; extended `getStageCompletion` for the new fields. The Ledger counts only thinking actually recorded in Encounter (understanding, assumptions, confidence), not merely naming the inquiry.
- Companion: extended the allowlisted attached-inquiry context with the new ledger fields (understanding, assumptions, position shift, decisive evidence, key insights, assumptions changed; still excludes sources/notes/session metadata) and refined the server coaching prompt — independent attempt first, progressive hints, at most one useful question, no interrogation, assumption naming, counterarguments, evidence/interpretation/speculation, source reliability, reconsideration, complete explanations on request, never rewriting learner notes.
- English and Indonesian copy added for the Ledger and new stage fields. Indonesian strings are AI-drafted and await human review (D-010).
- No new decision was made: D-006 (persistence) remains unresolved, sessions stay in memory; D-012 local AI deferred; D-013 no analytics; D-014/D-015/D-016 preserved. No commit was created, per the task's instruction.

**VERIFICATION (local, 2026-12-24, Thinking Ledger):** `npx tsc --noEmit` passes, `npm run lint` passes with zero warnings, `npx jest --ci` passes (5 suites, 78 tests: 10 new ledger tests and 4 new Companion context/prompt tests), and `npm run build` passes (Next.js 15.5.31). Sandbox browser checks at 1366×900, 749×549 and 390×844 covered: full and partial ledger (all seven stages), empty ledger state, stage↔ledger switching, `Edit in …` stage navigation, transfer prompt switching from claim to topic, radio-group keyboard arrow selection, view-switch keyboard activation, light and dark themes, no horizontal overflow at 390px, and the Reflect page with the integrated Ledger and reflection form. Companion was checked with an attached inquiry: the request still fails closed with the visible provider-unavailable error and `Try again`; `POST /api/companion` with the new context fields returns 502 `provider_unavailable` because Gateway billing is still not enabled, so a live coached reply has not been verified.

## Companion AI provider connection (2026-12-24)

- Connected Companion to Vercel AI Gateway with the Vercel AI SDK (`ai` 7.1.20, server-side only). `src/app/api/companion/route.ts` delegates to `src/lib/companion-route.ts`, which validates requests, applies a best-effort per-instance rate limit, and streams newline-delimited `delta` events ending in `done` or `error`.
- Allowlisted models (`src/lib/companion.ts`): Claude Haiku 5.5 (default), Claude Sonnet 5.5 and GPT 5.4 Mini. The model sheet lists the real provider and models; each assistant message is labelled with the model that answered.
- A learning-coach system prompt (`src/lib/companion-ai.ts`) keeps replies Socratic, marks uncertainty, forbids invented citations or claims of browsing/tools, and wraps attached inquiry data as escaped JSON reference data. Only the whitelisted inquiry fields (`buildCompanionContext`) are sent; sources, notes and session metadata are never included.
- The Companion UI now streams real replies with safe Markdown rendering (`react-markdown` + `remark-gfm`, no raw HTML), Stop, Try again, in-tab threads, attachment status and a live "How this reply runs" panel replacing the old scripted agent preview. English and Indonesian copy were updated; Indonesian strings are AI-drafted and await human review (D-010).
- D-017 records the provider choice. OQ-1 is resolved for the prototype; D-006 (storage) and D-012 (local AI) are unchanged, and threads remain in memory only.
- **Blocker:** Vercel AI Gateway rejects model requests from this workspace's Vercel team with HTTP 403: "To use free AI Gateway credit, add a credit card in the Vercel dashboard." The app fails closed and no generated reply is available until billing is enabled on the Vercel team (or a funded Gateway credential is supplied by the deployment).

**HONEST BOUNDARIES:** Companion now streams replies from allowlisted models through Vercel AI Gateway (AI SDK 7), but live generation is blocked in this workspace: Gateway returns HTTP 403 asking the Vercel team to add a credit card before AI Gateway credit can be used, so the UI shows a labelled provider-unavailable error with retry. Companion has no web search, source reading or tools; its attachment panel lists exactly what is shared (thread messages plus the attached inquiry's title, stage and written notes). Threads remain in-tab memory only and clear on reload. Live capture is real browser capture (camera/mic/screen), with no model interpreting it, no recording and no upload; transcription is labelled not connected. The Model Library is a design preview — local AI remains deferred (D-012), downloads are disabled and there is no fake progress. Knowledge Library shows only real in-memory session data. Legal pages are starter documents pending human/legal review.

## Design and product-area pass (2026-12-23)

- Brand mark "The Rising Question" (SVG assets in `public/brand/`, favicon, manifest).
- Dark theme tokens in `src/app/globals.css` plus `src/lib/preferences.tsx` (System/Light/Dark, manual reduced motion, pre-paint boot script).
- New shared primitives: `Dialog`, `Tabs`, `Switch`, `Notice`, `Skeleton`, `CommandMenu`, page skeletons + `loading.tsx` routes.
- Reference research and accessibility notes: `docs/REFERENCE_ANALYSIS.md`; future iOS spec: `docs/iOS_DESIGN_SPEC.md`; system: `DESIGN_SYSTEM.md`.
- No accepted decision changed: D-006 remains Proposed (in-memory sessions only), D-012 local AI still deferred, D-013 no analytics/trackers, D-008 no accounts.

**VERIFICATION**: The initial GitHub Actions run failed TypeScript checking because Jest globals were excluded from `tsconfig.json`. The compiler configuration has been corrected to include Jest types. A fresh CI run is pending; do not claim the current branch passes until that run completes.

**ARCHITECTURE**: Persistent storage is not implemented. The provisional Dexie.js/IndexedDB code was removed so D-006 remains unresolved without silently choosing a technology. The current in-memory adapter is temporary and loses sessions on reload or page close.

Foundation specification work and documentation reconciliation completed on 2026-12-21: `docs/PRODUCT_SPEC_V1.md`, `docs/RESEARCH_BASIS.md`, and `docs/MVP_SCOPE.md` were created; existing briefs, architecture, decisions, state, tasks, and AI usage were reconciled to the seven-stage conceptual workflow, explicit evidence classification, and privacy-first V1 principles.

## Confirmed direction

- Product: Avenra.
- Tagline: Think independently. Learn deeply.
- Primary coding environment: Claude Code.
- Visual identity: Editorial Intelligence.
- Deployment target: Vercel.
- Initial product: responsive web application.
- MVP: Independent Thinking Mode.
- Core principle: develop student reasoning and metacognition rather than replace them.
- Privacy: strictly no analytics, advertising, or third-party trackers in V1 (D-013, Accepted).
- No account required for core use (D-008, Accepted for MVP).
- Learning workflow: Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer (seven-stage conceptual model).
- Interaction model: hybrid guided journey + flexible research notebook (D-015, Accepted).
- Success measurement: three dimensions — independent reasoning, evidence literacy, retention and transfer (D-016, Accepted).

## Current known limitations

- Sessions remain in memory only: Opinion Arena, Media Detective, belief-revision notes and Dashboard data are lost on reload (D-006 unresolved). Companion's explicit profile is browser-only (`localStorage`).
- Curated Arena/Detective case content and long-form technique/library copy are English-only; Indonesian interface chrome on the new pages is AI-drafted and awaits review. A notice appears when the UI is Indonesian.
- Media Detective cannot analyse screenshots, audio, video or links and does not use AI detectors; the claim workbench is a text-only reading aid. Practice and "missing context" posts are constructed teaching examples, labelled as such.
- Memory, Connectors and Account are labelled design prototypes: no memory storage, OAuth, imports, authentication or accounts exist.
- D-018/D-020 are proposed and unapproved; D-019 (memory architecture) is accepted (2026-12-24) but not implemented. No persistence provider has been selected.
- Companion uses Vercel AI Gateway (D-017), but the Vercel team currently has no AI Gateway credit: model calls return HTTP 403 ("add a credit card") and the UI shows a provider-unavailable error until billing is enabled. Local AI remains deferred (D-012).
- The Gateway rate limit on `/api/companion` is per server instance (in-memory), not a global quota; provider spend caps should also be configured in Vercel before public launch.
- No evidence retrieval provider selected (deferred to post-MVP).
- Vercel GitHub integration provides PR preview deployments; production domain/alias and production deployment status have not been independently verified.
- ESLint currently applies core rules to JavaScript configuration files; TypeScript/TSX are typechecked with tsc, but TypeScript-aware ESLint rules are not configured. Confirm the latest CI run passes all configured checks.
- No user research or outcome evaluation yet.

## Next action ✅

- [ ] Owner review of the Phase 1 pass: Opinion Arena, Media Detective, Teach Avenra, Dashboard, prototypes, the fourth position outcome and Ledger labelled notes/revisits.
- [ ] Enable AI Gateway billing and confirm one live Companion reply that follows saved preferences and a temporary mode (currently 502 `provider_unavailable`).
- [ ] Human review of AI-drafted Indonesian strings for the new screens (D-010).
- [x] D-019 memory architecture approved by the owner (2026-12-24); recorded as Accepted in `DECISIONS.md`.
- [ ] Choose the storage/persistence direction for memory (D-018 or D-006) before implementing the approved D-019 architecture.
- [ ] Decide D-018 (accounts/database/sync) and D-020 (connectors) — still Proposed; nothing persistent may be implemented before approval.
- [x] CI workflow includes lint, type-check, test, and build steps.
- [x] Added a small unit-test file for stage order and evidence-label constants; coverage of actual persistence and UI flows is still missing.
- [x] Corrected Jest type inclusion and several workflow-state defects during PR audit.
- [ ] Obtain an explicit D-006 storage decision before implementing any persistent session adapter.
- [ ] Complete persistence, source validation, reflection comparison, localization controls, accessibility, and responsive acceptance checks.
- [ ] Prepare demo recording for Devpost submission.
- [ ] Verify Devpost division, links, credits, and submission requirements.

Decisions requiring a choice are tracked in `docs/PRODUCT_SPEC_V1.md` §7. Note: D-006 (Local-first initial persistence) remains Proposed; no storage technology is approved. The provisional Dexie/IndexedDB implementation was removed; no storage technology is approved. OQ-4 remains unresolved.

## Decision Status Summary

| Decision | Status | Notes |
|----------|--------|-------|
| D-006 Local-first initial persistence | Proposed | Storage technology, retention, export, and deletion behavior unresolved; current prototype is memory-only |
| D-008 No account required | Accepted for MVP | Guest mode functioning correctly |
| D-012 Local AI deferred | Accepted for V1 | Offline inference/model downloads phased to post-MVP |
| D-013 No analytics/trackers | Accepted | Privacy-first default |
| D-014 Seven-stage model | Accepted | Canonical workflow |
| D-015 Hybrid interaction | Accepted | Guided + flexible notebook |
| D-017 Vercel AI Gateway for Companion | Accepted for prototype | Server-side AI SDK 7 streaming with allowlisted models; live generation awaits Gateway billing |
| D-016 Three-dimensional success | Accepted | Independent reasoning, evidence literacy, retention/transfer |
| D-018 Account, database and sync architecture | **Proposed** | `/account` is a prototype only; no auth/database/sync exists |
| D-019 Personal memory and knowledge graph | **Accepted (architecture; not implemented)** | Owner approved 2026-12-24; `/memory` is still a design prototype and nothing is stored or retrieved; a storage decision (D-018/D-006) is required before implementation |
| D-020 Connector OAuth and imported-data retention | **Proposed** | `/connectors` is a capability registry/prototype; nothing connects |

**Unresolved Canonical Questions:**

- **Architecture:** AI provider (OQ-1), persistence technology and retention/export behavior (OQ-4), sensitive input handling (OQ-9).
- **Product/Evaluation:** Localization review process (OQ-6), UI/UX for expert disagreement (OQ-10), transfer metric definition (OQ-11), scope of pilot evaluation data collection (OQ-12).

## Update protocol

After each meaningful work session, record what changed, the commit, tests actually run and results, known defects, and the next concrete task.


## Repository engineering setup — 2026-12-25

- Added a repository dev-container configuration for Node.js 22, locked dependency installation, VS Code recommendations, and port 3000 forwarding.
- Added development and repository-structure documentation, EditorConfig, and standard npm verification scripts.
- Updated CI triggers so pull requests targeting non-main branches also receive checks.
- **Verification:** PR #11 CI passed on its exact commit (ESLint, TypeScript, 168 Jest tests across 11 suites, and Next.js production build). The Vercel preview reached READY and critical route smoke checks passed. A Codespace has not yet been created or tested. No manual production promotion occurred.
- PR #11 is merged to main. Account and database-backed memory implementation drafts were removed from the active source tree; D-018/D-006 remain Proposed and must not be enabled by environment configuration alone.


## Release-gate remediation — 2026-12-25

- Replaced the account and memory pages with explicit prototypes; disabled sign-in/sign-up and auth/memory APIs (HTTP 410).
- Removed authentication and memory repository wiring from the active Companion page and route. No active application route resolves a user session or reads/writes persistent memory.
- Reconciled privacy and contributor documentation; removed the [v0] runtime log prefix. The historical AI-use disclosure remains truthful and is not removed.
- **Verification after remediation:** completed on PR #11. CI passed (lint, TypeScript, 168 tests / 11 suites, production build); Vercel preview reached READY. Smoke checks confirmed home, workspace, Think, Arena, Detective, Reflect, Dashboard, Companion, Live, Models, Library, Preferences, Account and Memory routes return HTTP 200; auth/memory API GET checks return HTTP 410; sign-in/sign-up issue redirects to /account. These checks verify routing and build behavior, not every interactive flow.
- **Remaining release work:** review the actual student/community problem evidence, human-review Indonesian strings, qualified review of Privacy/Terms and remote-provider disclosures, and end-to-end accessibility/browser testing. A green build does not certify those items.


## Merge and deployment record — 2026-12-24

- PR #11 was squash-merged into main as `2b8eff029db91f178cde00cea7f09381eee55388`.
- The merge commit author is Steven Keefe (`CallmeKeefe`); no v0-authored commit was carried into main's history. Original v0-generated work remains truthfully disclosed in AI_USAGE.md and preserved in the closed PR #8 history.
- Vercel automatically queued production deployments for both connected projects after the main merge. Both in-progress production builds were canceled; no production promotion was performed. The verified preview remains available separately.


## Backend foundation update — 2026-12-25

- Started a guest-first backend hardening branch from main.
- Removed inactive identity-resolution and memory-loading extension points from the Companion route. Client-supplied `memoryIds` are not used to build model context.
- Companion now rejects requests that are not sent as `application/json` before attempting to parse the body or invoke the provider.
- Added regression tests for the guest-only memory boundary and content-type rejection.
- Added `docs/BACKEND_FOUNDATION.md` and reconciled architecture/repository documentation with the actual runtime.
- No database, authentication, persistent memory, sync, analytics, provider credentials, or deployment settings were introduced or changed.
- GitHub Actions CI passed on PR #13 head `f67c4d4a55ed1d7b72a1a2ad3059f17d65892d84`: ESLint, TypeScript, 167 Jest tests across 11 suites, and Next.js production build. The PR was marked ready after review and squash-merged into main as `b72711fa27e87cf2639169aa0ae16e7f465a1eab` (owner-authored). The automated PR audit returned REVIEW with no blockers. Vercel preview/production statuses were blocked by the free-plan build-rate limit; no production deployment was promoted.


## Dependency automation — PR #14 (2026-12-25)

- Added Dependabot weekly npm and GitHub Actions update schedules using Asia/Jakarta time.
- Grouped npm patch/minor updates by production and development dependency type; major upgrades remain separate for focused review.
- Added `docs/DEPENDENCY_MAINTENANCE.md` with lockfile-safe review expectations.
- No package versions or lockfile entries were changed. GitHub Actions CI passed (lint, typecheck, Jest, production build), and the Portfolio PR Audit returned REVIEW with no blockers. PR #14 was squash-merged as `be59c05b7820712a9386aa10e66ce77eb92c70a6`; no local install was run.
- Dependabot PR #15 (setup-node v7), #16 (checkout v7), and #21 (ESLint 10) were also merged after CI passed. PR #17 (Playwright) remains open pending branch refresh; #18 (TypeScript 7) is blocked by the ts-jest peer range; #19 (Node types 26) is held to keep types aligned with the Node 22 runtime; #20 (Next.js 16) is held pending a preview and browser smoke review.


## Bounded rate-limit hardening — 2026-12-25

- Found that the existing `maxKeys` option did not actually cap the in-memory Map.
- Added a fixed bucket capacity with one reserved shared overflow bucket for new client identifiers.
- Added configuration validation and tests for overflow sharing and expiry pruning.
- No new storage provider or infrastructure was added; the limiter remains per-process.
- GitHub Actions CI passed on final PR #22 head `f713af752524a5ef5c9470e2690bc0f4704bc2b1`: ESLint, TypeScript, 169 Jest tests across 11 suites, and Next.js production build. The Portfolio PR Audit returned REVIEW with no blockers. PR #22 was squash-merged into main as `57d3388e7a18b8e00b8e2adb09f92fc36980990c`; no local tests or production deployment were performed.


## Trusted Companion client identity — 2026-12-25

- Production rate-limit keys now use only Vercel's injected `x-vercel-forwarded-for` address.
- Generic `x-forwarded-for` and `x-real-ip` fallbacks are restricted to non-production development.
- Added regression tests for trusted-header precedence, production fallback behavior, local proxy support, and the Companion `Retry-After` response.
- No infrastructure, provider, or persistent storage changes were introduced.
- GitHub Actions CI passed on PR head `c01e0457d780291c3162b5e1c2e9b161ff3450d3`: ESLint, TypeScript, 173 Jest tests across 11 suites, and Next.js production build. The advisory PR audit is pending; no local tests or production deployment were performed.


## Trusted Companion client identity — PR #23 merged

- Production rate-limit keys use only Vercel's injected `x-vercel-forwarded-for` header; generic `x-forwarded-for` and `x-real-ip` are used only outside production.
- Added tests for trusted-header precedence, production fallback behavior, local development, and the Companion `Retry-After` response.
- GitHub Actions CI passed: ESLint, TypeScript, 173 Jest tests across 11 suites, and Next.js production build. The Portfolio PR Audit returned REVIEW with no blockers.
- PR #23 was squash-merged into main as `4a245d2bc7c85c2f43950ed7500be11f0c8a7eda`.


## Production and competition readiness audit — 2026-12-29

- An independent audit was added at [docs/RELEASE_READINESS_AUDIT.md](docs/RELEASE_READINESS_AUDIT.md). It distinguishes implemented, unverified, preview, and deferred capabilities and records the minimum release test matrix.
- README now links to the deployed application at https://avenra-learn.vercel.app and discloses current limits: Companion live provider response unverified; Live is browser capture/preview, not Gemini Live; Firebase auth/sync not active in the audited main branch; PR #30 local AI/connectors remain draft and require live runtime/security verification.
- The app's metadata declares the production origin as `metadataBase`; no root-level canonical is forced onto every route.
- This documentation pass does not make the application production-ready. No Gemini Live or Firebase runtime was implemented or tested in this pass. The exact production deployment still requires end-to-end browser QA and deployment-SHA verification.
- AI-assisted audit/documentation work is recorded in `AI_USAGE.md`.

- Competition checklist cross-checked against the current official organiser/Devpost pages on 2026-12-29. Removed the stale fixed 24-point workshop-bonus maximum; current official page lists 7 confirmed workshops and 3 points per team per qualifying workshop. Prior-work disclosure and the ineligible substantially-identical prior-hackathon rule are now explicit.


## Dare to Start — prompt implementation on current main baseline

- Ported the accepted D-021 action-first behavior into the server-side Companion instructions.
- Added regression assertions for preparation-trap recognition, one small ethical next action, learning from mistakes, balanced feedback assessment, and avoiding time-on-site pressure.
- Added the full product/model behavior contract at `docs/DARE_TO_START.md` and linked it from the README, product brief, product specification, and MVP scope.
- The UI action bridge and optional post-attempt reflection are still not implemented; TASKS.md keeps them open. This prompt update does not establish measurable learning transfer or prove that live Companion provider generation works.


## Dare to Start — Reflect and Transfer UI

- The existing Reflect form now frames its transfer response as one optional, concrete next step outside Avenra, with general context guidance and no need to enter names or private details.
- Added optional safety/respect check, post-attempt outcome, and one-adjustment fields to the existing `ReflectStage` model. These are displayed in the read-only Thinking Ledger and counted as learner-authored reflection records.
- Added English and Indonesian copy and ledger regression coverage. All fields remain optional; learners can skip an action or choose a smaller step. No proof, public performance, check-in, or streak is required.
- This data remains in the current in-memory session adapter and is lost on reload/close. No persistence, account sync, or analytics were added.
- Code and automated tests are in PR #32. Browser/device usability and Indonesian human review remain outstanding; implementation is not evidence of actual student transfer or measured learning outcomes.


## Local AI, connector and MCP integration — reconciled into main (2026-12-29)

- PR #38 is merged at `9171b8f8123b36187c64fe2dd3ea25925303ec20`; live model discovery and Ollama stream-integrity checks are integrated.
- PR #33 was merged into `main` as `40ed282bf3a91553f30e55b083e7e4449858302a`. The Local Model Hub route remains `/models/local`; the separate Ollama/LM Studio playground is moved to `/models/local/runtime`.
- Added loopback-only local runtime adapters, explicit model-download confirmation, bounded user-selected text context, read-only public GitHub metadata/README lookup, first-party learning skills and static plugin manifests, and the fixed Hugging Face `model_search` MCP bridge delegated to LM Studio.
- These integrations remain Preview. Real local-runtime, browser CORS/local-network permission, model download, LM Studio MCP, mobile/device, and accessibility checks have not been completed.
- No generic MCP host, arbitrary server/tool execution, OAuth, private GitHub access, database, authentication, analytics, cloud fallback, or paid infrastructure was introduced.
- Post-merge CI passed on `40ed282bf3a91553f30e55b083e7e4449858302a`: zero npm audit findings, ESLint, TypeScript, 20 Jest suites / 254 tests, Next.js production build, and 28 Playwright route/viewport checks (14 routes at 390px and 1440px).
