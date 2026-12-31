# Avenra — Production and Competition Readiness Audit

> **Current status:** this document preserves an earlier capability audit. The authoritative 2026-12-31 status and remaining release gates are in [docs/CURRENT_STATUS.md](CURRENT_STATUS.md). Main is now `3c358f7540892c1b9aa892d998136aa19db7e6fe`; GitHub post-merge CI passed. PR #70 fixed confirmed worker-startup defects and added Chromium runtime preflight. The latest main SHA is not yet deployed: Vercel returned HTTP 402 `api-deployments-free-per-day`, and production remains on the older READY SHA `237fdada`. PRs #59 and #60 were closed unmerged; issue #37 remains open for model weight download/inference, Ollama, real speech, and device verification.

**Historical audit date:** 2026-12-30 (WIB)  
**Repository:** https://github.com/CallmeKeefe/Avenra  
**Production URL:** https://avenra-learn.vercel.app  
**Historical audited baseline:** `main` at `e5b2e3b779438cbb240dc493c5148f04b8701572` (superseded)  
**Purpose:** identify what is actually implemented, what is only a preview/proposal, and what remains a release blocker for Cosmo Hacks 2026.

## Executive finding

**Avenra is not yet verified production-ready or submission-ready.** The repository contains substantial learning-workflow UI and automated tests, but several critical experiences are incomplete or externally blocked. A successful build or green CI run is not evidence that the live product works end to end.

This audit intentionally separates:
- **Implemented in the audited `main` tree** — code exists; live behavior may still need testing.
- **Implemented but externally unverified** — integration code exists, but a required provider, permission, runtime, or real account is unavailable for verification.
- **Preview / proposed / deferred** — visible design or documentation exists, but the capability is not operational.
- **Release blocker** — must be resolved, tested, or clearly excluded from the submitted feature claims.

## Product mission and problem

Avenra is a student learning environment designed to help middle- and high-school students practice independent reasoning, evidence literacy, media literacy, and metacognitive reflection. It addresses two related problems:

1. Students encounter claims, arguments, and online media without always having a repeatable process for checking sources, assumptions, context, and uncertainty.
2. Answer-first AI can short-circuit the learner's own reasoning when it supplies conclusions before the learner has attempted the task.

The product must therefore coach the learner's thinking rather than replace it. Its seven-stage model is:

**Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer.**

The seven stages are a flexible learning framework, not a requirement to force every learner through a rigid linear flow. The key outcomes are independent reasoning, evidence literacy, and retention/transfer without AI. Time spent, streaks, and engagement are not learning outcomes.

## Capability status at the audited baseline

| Capability | Status in audited `main` | Evidence / limitation |
|---|---|---|
| Guest-first learning workspace | Implemented; device-local persistence | Learning sessions persist in browser IndexedDB in the current browser profile on this device, with JSON export and clear/delete controls. No account, cloud backup, or cross-device sync is included. |
| Seven-stage learning journey | Implemented in UI and session model | End-to-end usability and completion semantics still need current production browser QA. |
| Thinking Ledger | Implemented | Derived from learner-authored session fields; optional action, safety/respect check, and post-attempt reflection are included in PR #32. Verify partial, revisited, and completed states in browser. |
| Opinion Arena | Implemented | Curated practice flow; confirm all cases and citations are reviewed and available in the deployed build. |
| Media Detective | Implemented | Text-first media-literacy exercises; it is not a live media detector and must not be described as one. |
| Dashboard | Implemented from actual in-memory sessions | Empty state is honest; data disappears with the in-memory session lifecycle. |
| Personalisation / Teach Avenra | Implemented with explicit browser-local preferences | Not a durable account or psychological profile. |
| Companion | Server route and streaming client implemented; live provider unverified | Vercel AI Gateway previously returned billing-related 403, mapped to safe provider-unavailable behavior. A successful live production reply has not been verified. |
| Avenra Live microphone | Browser capture implemented | Captures a local media stream and displays level/status; no verified Gemini Live audio session or AI transcription/reply pipeline. |
| Avenra Live camera | Browser capture and local preview implemented | No verified vision-model connection or frame transmission to an AI provider. |
| Avenra Live screen share | Browser capture and local preview implemented | No verified screen understanding or AI session. Do not call this Gemini Live or functional screen-aware AI. |
| Gemini Live / real-time multimodal AI | **Not implemented in audited `main`** | No verified Gemini Live API session, ephemeral-token endpoint, bidirectional audio, transcription, interruption handling, or multimodal inference path. |
| Firebase authentication and sync | **Not implemented in audited `main`** | Owner has a Firebase project and requested optional auth/persistence; implementation/configuration and live rules verification are pending. Guest mode must remain fully usable. |
| Memory | Preview / architecture only | D-019 approves the concept, not storage. Memory APIs return HTTP 410. |
| Connectors | Preview in audited `main` | D-020 remains proposed. PR #30 adds a limited GitHub public-read connector, but is still draft and not merged. |
| Ollama / LM Studio local inference | Not in audited `main`; proposed in PR #30 | PR #30 reports browser-direct local text inference and downloads, but actual runtime/CORS/device tests are outstanding. |
| Hugging Face MCP | Not in audited `main`; restricted bridge in draft PR #30 | Delegated to LM Studio 0.4.0+, fixed to Hugging Face's public model-search tool; not a generic MCP host. Real execution remains unverified. |
| Skills and plugins | Not a general runtime ecosystem in audited `main` | PR #30 adds five first-party learning skills and two static first-party plugin bundles; no third-party marketplace/loader. |
| External OAuth connectors | Not implemented | Gmail, Drive, and Discord remain planned; no OAuth routes, scopes, token storage, revocation, or import pipeline. |
| Persistent learning sessions | Implemented under D-006 (local-only) | Browser IndexedDB on this device; JSON export and clear/delete controls. Companion chat threads remain tab-memory-only. No cloud backup or sync. |
| Analytics / tracking | Deliberately absent | D-013 prohibits analytics, advertising, and third-party tracking in V1. |

## Critical release blockers

### P0 — Functional product path
- Reflect and Transfer now supports an optional next action, general context, safety/respect check, and optional outcome/adjustment notes in PR #32. These fields are in-memory only; browser/device QA and real student usability testing remain outstanding.
- Test a fresh guest's complete learning session on the current production deployment, including initial reasoning, evidence notes, counterargument, verification, reflection, and Ledger comparison.
- Verify every primary navigation item and every visible control. Remove or label controls that do not perform their advertised action.
- Fix any stage-state inconsistencies, lost inputs, dead links, false completion states, or broken error/empty/loading states found in browser testing.
- Verify Companion with a real successful provider response. Until then, show a clear unavailable state and do not claim live AI works.
- Decide the competition feature scope. Do not make Gemini Live a submission claim unless a real end-to-end Gemini Live implementation is completed and tested.

### P0 — Gemini Live, if retained as a claimed feature
A genuine implementation requires a supported Gemini Live API integration, secure server-side credential handling (prefer short-lived/ephemeral session credentials where supported), browser WebSocket/WebRTC session lifecycle, explicit microphone/camera/screen consent, bidirectional audio, visible connection/mute/end controls, interruption/reconnect handling, bounded context, and a clear indication of what media is transmitted. It must be tested against the real API with production-safe configuration. Browser capture alone is not Gemini Live.

### P0 — Privacy and minors
- Keep guest use first-class. Do not gate the learning journey behind Firebase login.
- If Firebase is enabled, save only learner-selected data after explicit consent; define guest-to-account migration, ownership, deletion, export, retention, and account deletion.
- Do not send camera, microphone, screen, or files to a provider without a separate explicit action and visible active-state indicator.
- Verify provider age eligibility, retention, training settings, processing regions, subprocessors, and relevant consent requirements before public student use.
- Obtain qualified adult/legal/privacy review for public minor-facing use. Existing Privacy/Terms text is starter copy, not legal approval.
- Preserve D-013: no analytics, advertising, or third-party tracking unless a new decision explicitly changes scope.

### P0 — Production security and reliability
- Replace or explicitly bound the per-process rate limiter before broad public exposure; it is not a global quota.
- Verify request origin, forwarded client identity, request size, timeouts, provider failures, and error redaction in deployed conditions.
- Review npm advisories and dependency PRs individually. Do not merge major framework/Tailwind updates solely because Dependabot opened them.
- Verify environment configuration without exposing credentials. Never put Firebase service-account keys or Gemini API keys in browser code, Git history, issue comments, or public logs.
- Run production smoke tests against the exact deployment and record deployment SHA.

### P0 — Competition evidence
- Validate a concrete local student/community problem with evidence and a small, ethically conducted user test. Do not claim measured learning gains without a suitable study.
- Record a 2–3 minute demo. Say **“Middle/High School”** at the beginning, explain the product, and show one complete workflow rather than a feature montage.
- Provide English captions if needed; verify the Devpost division, country, links, credits, and AI disclosure.
- Keep `AI_USAGE.md` accurate, including ChatGPT/GPT-6, Claude Code, other coding agents, AI-generated copy/code, human decisions, review, and what was actually tested.
- Keep the GitHub repository public and include the live product URL.

## Pull-request integration status — 2026-12-29

The previously open PRs relevant to this audit were reconciled and merged:
- PR #38 (live model discovery and Ollama stream integrity) merged as `9171b8f8123b36187c64fe2dd3ea25925303ec20`.
- PR #33 (local AI, public GitHub lookup, skills/plugin bundles, restricted Hugging Face MCP bridge) merged as `40ed282bf3a91553f30e55b083e7e4449858302a`.
- No open PRs remained after that merge pass. Local AI/MCP functionality remains Preview pending real runtime/device verification.

The latest documentation-only main commit is `8ad72495c3963e544e83fdb663ec1eb4a332474d`; GitHub Actions CI run 52541776638 completed successfully. CI verifies configured automated checks, not live provider availability, physical-device behavior, accessibility, or production capacity.


## Verification evidence and limitations

A production HTTP smoke check was performed on 2026-12-29 against `https://avenra-learn.vercel.app`: `/`, `/live`, `/companion`, `/workspace/new`, `/arena`, `/detective`, and `/account` returned HTTP 200. A GET to `/api/companion` returned HTTP 405, consistent with the route being POST-only; this did not exercise a real provider request. `/api/auth` returned 404 at the tested base path, which does not establish the status of every nested auth route. These checks verify HTTP reachability only, not client-side hydration, interaction correctness, authentication, provider success, or the complete learning workflow.

At the time of this audit, GitHub Actions showed successful CI and Portfolio PR Audit runs for PR #30 head `63a9f4e26aa4d884657bab0bf98e21fa039dde4c`. This verifies that the reported CI workflow completed for that branch head; it does **not** verify:
- the exact production deployment,
- successful live Companion generation,
- Gemini Live,
- Firebase auth or Firestore rules,
- camera/screen-to-model transmission,
- real local model downloads/inference,
- OAuth connectors,
- cross-device persistence,
- screen-reader usability or all responsive breakpoints,
- learning outcomes with students.

A full production browser/device pass and exact deployment-SHA comparison remain outstanding. Do not convert these unknowns into pass claims.

## Required test matrix before submission

| Area | Minimum verification |
|---|---|
| Guest workflow | Fresh browser, complete seven stages, reload/close behavior disclosed, no account prompt required |
| Learning integrity | Initial reasoning preserved; evidence labels constrained to four states; no fabricated sources; uncertainty allowed; no reward for changing beliefs alone |
| Companion | Real successful reply; provider failure; timeout; rate limit; stop/cancel; malformed input; no secret or learner content in logs |
| Live | Permission granted/denied; unsupported device; device busy; track ended; mute; stop; camera switch; screen-share stop; no media sent unless an AI connection is explicitly enabled |
| Gemini Live | Only if implemented: real session, bidirectional audio, transcript, interruption, reconnect, media consent, model failure, session expiry, usage limits |
| Firebase | Only if enabled: optional sign-up/login/logout/reset/verification; guest path; ownership rules; cross-user denial; deletion/export; no privileged key in client |
| Connectors | Explicit provider, scope, selected records, provenance, error and revoke paths; no placeholder success |
| Local AI / MCP | Real Ollama and LM Studio versions; model discovery/download/inference; stop; CORS/local-network permissions; offline and unavailable states; MCP consent and exact tool restriction |
| Responsive/accessibility | 360, 390, 768, 1024, 1280, 1440 px; keyboard; screen reader; contrast; reduced motion; zoom; no horizontal overflow |
| Security | Dependency audit, headers/CSP, rate limit, input bounds, secrets, origin checks, file/context limits, provider data flow |
| Deployment | Production URL, deployment SHA, smoke test, console/network review, environment variable presence without revealing values |
| Submission | Public repo, demo video, opening division statement, English captions as needed, AI disclosure, external credits, Devpost fields |

## Release decision

**Current decision: NOT READY for a production-ready or fully-featured claim.** The existing implementation is a substantial competition prototype with honest guest-first foundations. The submission can still be strong if the demonstrated path is reliable and the feature claims are narrow and evidence-backed. Prioritise one complete, real learning experience over adding multiple unverified integrations.

The release gate is passed only when the critical user journey and exact deployed build have been tested, all advertised controls are real, known limitations are visible, and competition materials match the implementation.


## PR integration update — 2026-12-29

- PR #38 was merged into `main` as `9171b8f8123b36187c64fe2dd3ea25925303ec20`. Its exact pre-merge head passed npm audit (zero findings), ESLint, TypeScript, 16 Jest suites / 199 tests, and the Next.js production build. Vercel deployment checks were blocked by the account's daily deployment quota.
- PR #33 was merged into `main` as `40ed282bf3a91553f30e55b083e7e4449858302a`. The current Local Model Hub route remains `/models/local`; the distinct playground is `/models/local/runtime`.
- Local Ollama/LM Studio, public GitHub repository lookup, first-party learning skills, static plugin bundles, and the fixed Hugging Face `model_search` MCP bridge are Preview integrations. Mocked unit tests and route smoke checks do not establish real runtime or device compatibility.
- No universal model compatibility, generic MCP host, OAuth connector suite, private GitHub access, persistent storage, or production-scale capacity is claimed.
- Post-merge CI passed on `40ed282bf3a91553f30e55b083e7e4449858302a`: zero npm audit findings, ESLint, TypeScript, 20 Jest suites / 254 tests, Next.js production build, and 28 Playwright route/viewport checks. Real-device, browser permission, accessibility, and deployment verification remain outstanding before any production-ready claim.

## Latest implementation and live-deployment update — 2026-12-30 WIB

- PR #44 merged same-site Fetch Metadata rejection (bd8fa2feae893fd9df395236366f6d59c10033b1).
- PR #45 synchronized the release audit, roadmap and state snapshot (3e0190a7ab5eb5218bfcceff265baa244b2445fa).
- PR #46 merged the actual-browser export and clear-all checks plus a unit test for the local session export payload (ea9ab42ca3334efb02a47208c6b5036bed4ec33b). Post-merge CI passed.
- PR #48 merged a baseline CSP and corresponding browser/unit checks (a09e73cf3e6f17d6196174ae269d031ea56b9db0). Exact-head CI and the automated PR risk audit passed; post-merge CI is running.
- Production currently serves commit ea9ab42ca3334efb02a47208c6b5036bed4ec33b from deployment dpl_7y6tHU2i3aJE1LLxRqqZZL7Y5xbk. The homepage and Preferences route return HTTP 200, but the live response does not yet include the CSP merged in PR #48.
- A deployment request for the newer main commit was rejected with HTTP 402 api-deployments-free-per-day (daily limit exceeded; 24-hour retry). No billing change was made. The new CSP is therefore not yet verified on production.

## One-million-DAU target — additional gate

Avenra is not currently provisioned or tested for one million DAU. Device-local IndexedDB is not a distributed session service; the per-instance Companion limiter, unverified live provider, and absence of production load/soak testing remain hard blockers for that claim. See [Scale Readiness: One Million DAU](SCALE_READINESS_1M_DAU.md). No paid infrastructure or new data processor is approved by that plan.


## Post-audit implementation update — 2026-12-29

- PR #40 merged provider availability/error copy improvements. It does not repair the Gateway HTTP 403.
- PR #41 merged as `df04eda73ed50a0ac003704080b89bcd62e29884`: guest learning sessions now use browser IndexedDB on the current device, with JSON export and clear/delete controls. Exact PR-head CI passed npm audit (zero findings), lint, TypeScript, unit tests, production build, responsive browser smoke tests including reload persistence, and automated risk audit. Post-merge CI passed.
- PR #42 merged as `ef69f8ec41de57ebd26c2f88f174251edc6c4533`: browser Companion requests are checked against Origin/Fetch Metadata, and raw provider error messages are redacted from server logs. Exact PR-head CI and automated risk audit passed; post-merge CI passed.
- PR #43 merged as `e5b2e3b779438cbb240dc493c5148f04b8701572`: English/Indonesian privacy and Companion availability copy and release documentation were corrected. Post-merge main CI passed.
- PR #44 merged as `bd8fa2feae893fd9df395236366f6d59c10033b1`: Fetch Metadata `same-site` is rejected when Origin is absent, closing a same-site-but-cross-origin gap. Exact-head CI and automated risk audit passed; post-merge CI is running.
- The production Companion provider still returns HTTP 403; no provider configuration, billing, or replacement data processor was changed. The per-instance rate limiter remains best-effort and is not a global quota.
- Learning sessions are device-local, not backed up or synchronized. Companion threads remain tab-memory-only. Explicitly attached inquiry context and Companion messages are sent to the configured external provider when the learner submits a Companion request.
- Live remains browser capture/preview, not verified AI-powered audio/video. Local Ollama/LM Studio and MCP integrations remain Preview pending real-device tests.
- Vercel rejected a deployment request for the current `main` SHA with HTTP 402: `api-deployments-free-per-day` (more than 100 requests; retry after 24 hours). No billing or plan change was made. The production alias remains on `c2b503c038c4ee1ed0e47c39ebc4cdf9f157e600`, not the current `main` SHA. Accessibility and real-student usability testing remain incomplete.

**Current release decision remains NOT READY for a production-ready or one-million-DAU claim.** No production load/soak test, global rate-limit service, verified AI provider, real-device integration test, manual accessibility review, or measured student learning-outcome study has been completed. The hackathon demo should focus on the verified seven-stage learning workflow and disclose unavailable Companion features honestly.
