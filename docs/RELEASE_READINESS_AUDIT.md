# Avenra — Production and Competition Readiness Audit

**Audit date:** 2026-12-29 (WIB)  
**Repository:** https://github.com/CallmeKeefe/Avenra  
**Production URL:** https://avenra-learn.vercel.app  
**Audited baseline:** `main` at `8ee100115e70750ab4643739753e9113a406339a`  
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
| Guest-first learning workspace | Implemented; persistence is ephemeral | Sessions are held in an in-process Map and are lost on reload/close. No account is required. |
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
| Persistent sessions / chat history | Not implemented | D-006 remains Proposed. |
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

## Open pull requests and integration risks

- **PR #30** — draft local AI/connectors foundation. Reported CI passed at its head (ESLint, TypeScript, 225 Jest tests, production build); live Ollama/LM Studio inference, downloads, MCP execution, browser local-network/CORS behavior, device performance, and security review remain unverified. Do not merge based on unit tests alone.
- **PR #26** — Dare to Start action-first learning. Its PR description states the latest documentation-only head has no returned GitHub Actions test run; prompt assertions have not been executed in that environment. Verify CI and preview before merge.
- **PR #25** — repository/toolkit documentation branch. Reconcile its current diff and mergeability against main; do not merge a stale or overlapping branch blindly.
- **PRs #27 and #28** — dependency updates. Review separately; PR #28 is a Tailwind major-version change and requires a full visual/build regression pass.

## Verification evidence and limitations

The current-main connector integration branch passed GitHub CI and Portfolio PR Audit on head `823e80d9f723a165a21c7323fb32e2cf0837d635`. CI includes ESLint, TypeScript, Jest, a Next.js production build, and Playwright Chromium browser smoke checks: 11 application routes at 390px and 1440px (22 route/viewport combinations). All 22 checks passed for HTTP 200, non-empty body content, no horizontal overflow, and no uncaught page errors. This is a route/render smoke test, not full interaction or accessibility certification. Other breakpoints, complete learning workflows, media permission flows, and real Ollama/LM Studio/MCP runtime behavior remain unverified.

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


## External configuration and deployment status — 2026-12-29

- **Firebase:** The owner has a Firebase project, but the correct Web App configuration is not available in this workspace. The previously shared Android App ID cannot configure the Next.js Web SDK. No Firebase project-admin/MCP connector is available in this session. Authentication and sync remain unimplemented on main.
- **Gemini Live:** No `GEMINI_API_KEY` or `GOOGLE_API_KEY` exists in the inspected Vercel environment inventory (decryption disabled). No real Gemini Live session is implemented or verified. A paid-tier integration must not be enabled without explicit approval.
- **Vercel production:** The current production deployment is `dpl_2sBYtKuC8PvUDcu6UxtRU44BZHP6`, commit `2790628c759f4ec69d9f33ad03f9a9f46a6dcb41`, while main is `8e1796397da6bda1cf4e110c13ee291fadc05fcb`. Deployment creation for main was blocked by Vercel's HTTP 402 deployment API limit (>100 deployments/day; retry after 24 hours). No billing change was made and no CLI sandbox was available. The production URL therefore still serves the older commit.
- **Environment hygiene:** 33 Vercel environment-variable entries were inspected with decryption disabled. No Gemini or Firebase configuration keys were present. Legacy database, auth, and object-storage entries remain; repository searches found no direct code references to those variable names. They require owner review before removal or rotation; values were not accessed.
- **Release implication:** The merged documentation and action-transfer code are on main but are not yet in the production deployment. Do not record a production release until the deployment SHA is verified and a post-deploy smoke test is completed.


## Gemini Live policy and age-eligibility gate — 2026-12-29

**Decision: do not integrate or enable Gemini Live in Avenra for its current intended audience unless Google provides explicit written authorization or a contract that permits this use.** Gemini Live is part of Google's Gemini API/Google AI developer services. The current Gemini API Additional Terms (effective March 23, 2026) require API users to be at least 18 and prohibit use as part of an application directed toward or likely to be accessed by people under 18. Avenra is intentionally designed for middle- and high-school students, including minors. The Google Cloud Service Specific Terms also prohibit end-user use of Generative AI Services in applications directed toward or likely to be accessed by under-18s. This is a direct product/terms conflict, not merely a missing API key.

- Do not add a Gemini API key, token-minting route, Live SDK, WebSocket/WebRTC client, or Gemini model selector to this minor-facing product under the current terms.
- Do not assume that an adult developer account, paid billing, parent/guardian consent, or a UI age toggle overrides the API Client age restriction. Obtain written confirmation from Google or an appropriate contractual exception before reconsidering.
- Do not send student audio, video, screen content, prompts, or account data to Gemini API/AI Studio or Vertex AI as part of Avenra unless the relevant provider terms explicitly allow the intended minor-facing use.
- Keep the existing Live page clearly described as browser media capture/preview only. It must not be represented as Gemini Live or AI-powered media understanding.
- If real-time multimodal assistance remains a product requirement, evaluate another provider only after reviewing its current developer terms, end-user age restrictions, privacy/retention settings, supported regions, and pricing. Do not assume any provider is suitable by default.

Sources checked on 2026-12-29:
- Gemini API Additional Terms: https://ai.google.dev/gemini-api/terms (Age Requirements and Use Restrictions)
- Google Cloud Service Specific Terms: https://cloud.google.com/terms/service-terms (Generative AI Services, Age Restrictions)

This is a product compliance gate, not legal advice. Obtain qualified legal/privacy review for public student deployment.


## Production deployment and environment verification — 2026-12-29

- GitHub `main` is `8e1796397da6bda1cf4e110c13ee291fadc05fcb` after PR #31 and PR #32. Vercel's latest production deployment is READY but was built from `2790628c759f4ec69d9f33ad03f9a9f46a6dcb41`, which is four commits behind current GitHub `main`.
- GitHub commit status for current `main` shows the GitHub CI run passed, but Vercel deployment checks failed with a `build-rate-limit` account/plan limit. Do not bypass this limit or upgrade the plan without owner approval. The live hostname returns HTTP 200, but it serves the older deployment; therefore it is not verified as the latest main build.
- Vercel environment-variable names were inventoried with decryption disabled. No `GEMINI_API_KEY`, Firebase client configuration, or Firebase service configuration keys were present. No secret values were decrypted or copied. The repository's current `/api/auth/[...all]` route deliberately returns HTTP 410, so the existing auth/database environment inventory does not mean Firebase or account auth is operational.
- Do not claim the production site includes PR #31/#32 changes until the exact current-main SHA is deployed and checked. Resolve the Vercel build-rate limit through the account owner/provider's normal quota process; no paid plan upgrade is authorized by this work.
