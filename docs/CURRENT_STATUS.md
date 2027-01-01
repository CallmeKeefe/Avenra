# Avenra V1 — capability and verification boundaries

This is the authoritative release snapshot. It distinguishes repository state, production deployment, automated test evidence, hosted-browser checks, and physical-device acceptance. A visible page or READY deployment is not proof that every integration works.

## Current repository and production status — 1 January 2027

- **Current main HEAD:** [86f3b33b9bca56daf467e822f41f00f8ee095620](https://github.com/CallmeKeefe/Avenra/commit/86f3b33b9bca56daf467e822f41f00f8ee095620). This commit adds CodeQL and Gitleaks workflows and updates the security policy; the latest application-runtime implementation remains PR #72.
- **Pull requests:** no open pull requests were returned by the repository search at this check. **Issue [#37](https://github.com/CallmeKeefe/Avenra/issues/37) remains open** because its broader acceptance requirements are not complete.
- **Production:** [avenra-learn.vercel.app](https://avenra-learn.vercel.app) is READY at deployment [dpl_8gVHJjEpsbWoRxPnVRxHx9bcoDfT](https://vercel.com/stevenkeefe/avenra/8gVHJjEpsbWoRxPnVRxHx9bcoDfT), with source commit 86f3b33b9bca56daf467e822f41f00f8ee095620. Vercel's deployment metadata identifies the same GitHub main SHA. This deployment includes the merged PR #72 local-runtime and recording changes.
- **Latest CI:** [run #53100825957](https://github.com/CallmeKeefe/Avenra/actions/runs/53100825957) completed successfully on this exact commit. Its log records 31 test suites and **299/299 Jest tests passed**, **30/30 responsive route/viewport smoke checks passed**, and all checks through production build succeeded.
- **Dependency audit:** that CI run reports npm audit **0 info, 0 low, 0 moderate, 0 high, 0 critical, 0 total vulnerabilities** at the time of the run. This is an advisory-database snapshot, not a guarantee that dependencies are vulnerability-free forever.
- **CodeQL:** [run #53100825844](https://github.com/CallmeKeefe/Avenra/actions/runs/53100825844) completed successfully and uploaded analysis results. It covered **218/218 TypeScript files, 8/8 JavaScript files, and 4/4 GitHub Actions files**. Its log also records one raw diagnostic message during JavaScript analysis; this status does not claim that the repository has zero CodeQL alerts.
- **Secret scanning:** [run #53100825893](https://github.com/CallmeKeefe/Avenra/actions/runs/53100825893) completed successfully. Gitleaks reports no leaks in the pushed change and no leaks across **1,046 reachable commits** in the full-history scan. This cannot inspect deleted/unavailable refs, secrets never committed, or credentials leaked outside Git history.
- **Production response headers:** a live response included a baseline CSP, HSTS max-age=63072000, X-Frame-Options: SAMEORIGIN, X-Content-Type-Options: nosniff, and Referrer-Policy: strict-origin-when-cross-origin. The CSP still permits unsafe-inline and wasm-unsafe-eval; it is not a strict nonce-based CSP or a security certification.
- **Storage/privacy boundary:** learning sessions remain browser-local in IndexedDB. There is no V1 account, server-side session database, cloud sync, or claim of encryption at rest. Do not use real sensitive student information in tests.

## Production verification — 1 January 2027

The following tests used an isolated, unauthenticated hosted browser or direct HTTP requests. They did not use the project owner's device, credentials, or personal learning data.

- **Route availability:** **20/20** production paths returned HTTP 200: /, /think, /arena, /detective, /investigate, /reflect, /companion, /live, /connectors, /connectors/github, /models, /models/local, /models/local/runtime, /models/local/speech, /models/explore, /dashboard, /library, /preferences, /privacy, and /about. This check confirms HTTP route responses and page titles, not full interactions on all routes.
- **Seven-stage workflow and local persistence:** an earlier hosted-browser QA run completed a synthetic seven-stage inquiry, reloaded it, confirmed the saved record in the Library, and then cleared the test data through Preferences. The current CI smoke suite separately passed checks for stage restoration after reload, browser persistence, export, and clearing. These tests do not establish learning gains or a supervised student outcome.
- **Responsive UI:** the current CI log records 15 mobile and 15 desktop route/viewport checks as passing.
- **Local Model Hub inference:** the production page showed onnx-community/SmolLM2-135M-Instruct-ONNX-GQA using **CPU/WASM** and a completed response to “Name one question to ask before trusting an online claim.” The UI reported approximately **4.1 seconds total** and **0.9 seconds to first visible text** in the latest hosted-browser run. The answer was: “What is the source of the information? Is it credible, unbiased, and relevant to the topic?” This is one short English inference result, not a quality benchmark. The test session showed the model as saved; it does not conclusively distinguish a first-time download from a cached load.
- **WebGPU:** the hosted test browser did not provide a usable WebGPU adapter, and Avenra disabled the WebGPU option while exposing CPU/WASM as the fallback. This verifies the fallback selection in that environment, not the owner's GPU support.
- **Companion local inference:** in a separate production hosted-browser session, selecting SmolLM2 135M and sending a synthetic reasoning prompt produced a reply while the UI reported **Reply complete** and **on this device**. The observed response was brief and generic (“Is the claim credible and reliable?”); this is evidence of one local Companion load-and-send path, not broad response-quality proof. Opt-in saved-inquiry context was not verified: the test browser had no prior saved session, and a synthetic inquiry could not proceed past Investigate because the UI required at least one source title or URL even though the test case honestly had no source.
- **Public GitHub connector:** one read-only request for CallmeKeefe/Avenra returned public repository metadata and a README preview. The UI labels the feature as Preview; this does not verify private GitHub OAuth, Gmail, Drive, Discord, or other account connectors.

## Issue #37 — open acceptance work

Issue #37 covers substantially more than physical-device verification. The model explorer already queries the live Hugging Face Hub with cursor pagination and exposes separate Ollama Library search and Ollama Cloud API catalogue views. The separate Local Model Hub provides a curated five-model browser-ONNX execution list. Issue #37 remains open because catalogue metadata, on-device Ollama endpoint lifecycle verification, verified size/runtime compatibility, model installation and hardware acceptance still have gaps. The following acceptance areas remain open:

1. Complete and verify discovery metadata: Hugging Face pagination exists; Ollama Library search currently scrapes its public HTML and may expose only its first result page; the Ollama Cloud catalogue is a separate view. The Local Model Hub includes an installed-model view by connecting to the user-configured loopback Ollama `/api/tags` endpoint; unit tests cover local model-list parsing. A live target-device connection and refresh have not been verified. Task, source, license, runtime and verified download-size fields can be missing or approximate, so unknowns must remain explicit.
2. Capability and size filter controls already exist, including Chat/Vision/Audio/Reasoning/Tools/Code/Embedding/STT/TTS and All/Up to 4 GB/4–12 GB/Over 12 GB. The remaining work is to test classifications and boundaries against upstream task/config metadata, distinguish parameter-size labels from actual download bytes, preserve unknown values, and make live/cached/curated status clear.
3. Hardware-aware preflight that reports only browser-exposed signals, estimates memory overhead cautiously, and performs a small real inference before marking a model ready.
4. Target-device acceptance for the implemented Ollama `/api/tags` connect/refresh, `/api/pull` download-progress, and `/api/chat` streaming paths, including local browser CORS permissions, abort/failure recovery, and successful inference on a machine with Ollama installed.
5. Real model-weight download, cold/warm load, and inference through both Local Model Hub and Companion on the owner's target PC; WebGPU must only be reported when a usable adapter exists.
6. STT/TTS model catalogue, license/language metadata, actual model download/load/transcription/synthesis, and Indonesian/English quality checks with real microphone/speaker hardware.
7. BYOK is **not an implemented V1 capability**. Any later implementation requires explicit privacy, provider eligibility, browser-CORS, memory-only key handling, and no-server/no-log/no-storage verification. Do not encourage bypassing provider age or account restrictions.
8. Responsive/accessibility review beyond the current automated smoke checks, error-state review, and human testing with appropriate approval and non-identifying data.

Do not close issue #37 until its acceptance criteria are independently evidenced. Hosted Chromium and CI are not physical-device acceptance.

## Security and release limitations

- The automated security baseline now includes npm advisory checks, CodeQL for JavaScript/TypeScript and GitHub Actions, Gitleaks changed-range and reachable-history scanning, and weekly Dependabot proposals.
- No independent penetration test or formal security certification is established by these checks.
- The production CSP is a compatibility-oriented baseline with permissive inline/WASM directives, not a strict nonce policy.
- IndexedDB contents are not claimed to be encrypted at rest. The V1 product should not receive sensitive student data.
- /api/companion remains deliberately disabled for V1. Main Companion inference is browser-local; there is no hosted AI provider or automatic cloud fallback.
- Live capture is not a connected real-time AI media-understanding service. Browser capture/recording, speech transcription, and speech synthesis still need target-device verification.
- The application does not claim million-user capacity, measured learning gains, full WCAG conformance, universal model compatibility, or guaranteed hackathon results.

## Implemented V1 capabilities

| Area | Implementation | Boundary |
|---|---|---|
| Guest-first learning workspace | No account required; seven-stage inquiry flow. | Learning impact has not been established by a supervised study. |
| Session persistence | Browser IndexedDB on the current device, plus local export and clear/delete controls. | No server database, cloud backup, or cross-device sync. |
| Thinking Ledger | Learner-authored initial position, evidence, counterarguments, final reasoning, confidence, and uncertainty. | It reflects recorded work; it is not an objective score of a learner. |
| Opinion Arena | Curated practice with positions and counterarguments. | Practice material is not a measure of real-world belief or ability. |
| Media Detective | Text-first claim and media-literacy exercises. | Not an AI-content, bot, or deepfake detector. |
| Main Companion | Browser-local model worker using the curated Hugging Face ONNX text-generation catalogue. | Small models can be wrong or shallow; no hosted fallback, durable chat memory, or web search. |
| Local Model Hub | User-approved browser model downloads and optional Ollama connection; worker startup/runtime import fixed and covered by Chromium preflight in main. | Model-weight download/load/inference and Ollama pull/generation remain unverified on physical devices; not an unrestricted Hugging Face installer. |
| Live | Browser microphone, camera, and screen capture permission/preview. | Not Gemini Live or real-time AI understanding. |
| Speech Studio | Separate browser-local STT/TTS paths; worker startup/runtime import fixed and covered by Chromium preflight in main. | Speech model downloads, transcription, synthesis, real microphone/speaker capture, and language quality remain unverified. |

## Deliberately outside V1

- Firebase Authentication, email/phone/OAuth sign-in, and account deletion.
- Firestore/PostgreSQL session storage, guest-to-account migration, and cloud sync.
- Durable cloud memory or cross-session AI profile.
- Hosted AI provider fallback for Companion.
- Gemini Live, real-time media understanding, or sending Live capture to an AI model.
- Automatic source retrieval in the main inquiry workflow.
- Universal Hugging Face model compatibility, native model installation, or guaranteed background downloads.
- Native iOS, Android, macOS, or Windows applications.
- Claims of measured learning gains, universal model accuracy, guaranteed speed, or one-million-daily-user capacity.

Account, Memory, and some Connector screens are prototypes or previews. Do not present those screens as active services.

## Automated verification

The GitHub Actions workflow includes dependency security checks, ESLint, TypeScript, Jest, a Next.js production build, Chromium installation, and responsive browser smoke tests. The smoke suite checks selected UI and architecture boundaries at mobile and desktop viewport sizes.

Automated checks do not prove:
- model download, cache restoration, inference latency, or output quality on every physical device;
- successful Ollama installation and inference on a user's computer;
- real microphone capture, speech recognition accuracy, or speaker playback;
- full screen-reader and accessibility acceptance;
- student usability or learning outcomes;
- concurrency, soak behaviour, incident response, or production scale.

## Remaining acceptance work

1. Test the browser Hugging Face path on representative low-memory, CPU-only, and WebGPU devices. Record model revision, runtime, cold/warm load, latency, and output quality.
2. Test Ollama connection, origin configuration, model pull, generation, cancellation, and recovery on a separate device with Ollama installed.
3. Test speech capture and playback with real microphone/speaker hardware, including denied permissions.
4. Complete keyboard, screen-reader, zoom, reduced-motion, and small-screen reviews.
5. Conduct any student usability work only with appropriate adult/school approval, informed consent, and minimal non-identifying data. Do not claim learning gains from a small formative test.
6. Run workload-specific load and recovery tests before making capacity or availability claims.

The strongest competition demonstration is one complete, genuine learner journey. Show the working flow and label optional or unverified tools honestly.


## Historical production snapshot before PR #65 — 31 December 2026

- **Production source SHA:** 69d688b7088b0734288c760654bf15f8d60c7fff (last confirmed live build before PR #65 merged).
- **GitHub CI:** [run #52953495243](https://github.com/CallmeKeefe/Avenra/actions/runs/52953495243) completed with success, including npm ci, full npm audit, ESLint, TypeScript, Jest, Next.js production build, and responsive Chromium smoke tests.
- **Vercel production:** deployment dpl_4bKHn46sytpkHn7RQDHPyY5eUZcS reached READY for the same commit; alias [avenra-learn.vercel.app](https://avenra-learn.vercel.app).
- **Open repository work:** issue [#37](https://github.com/CallmeKeefe/Avenra/issues/37) remains open for model discovery, compatibility, and real model/speech acceptance. PRs #59 and #60 were closed unmerged; their branches remain preserved for V2. PR [#65](https://github.com/CallmeKeefe/Avenra/pull/65) has since merged as `057e2ff5910cb127e15ef8bcc0427339969516af`; the changes are in GitHub main but not in this production commit.
- **Browser audit caveat:** one isolated production browser session displayed Local Model Hub and Speech Studio worker-startup errors. The worker file and Transformers.js CDN returned HTTP 200; Vercel had no runtime-error cluster for the most recent hour; the interactive console trace timed out. Root cause remains unknown and normal-device reproduction is pending. Treat model and speech as not fully device-verified.
- **Still unverified:** representative low-memory CPU/WebGPU inference, Ollama/LM Studio installation on other machines, speech accuracy and real microphone/speaker behaviour, assistive-technology accessibility, student usability/learning outcomes, local community impact, and production-scale load/recovery.

A READY deployment and passing automated checks are evidence of release health for this SHA, not proof of every runtime path or learning outcome.

## Historical release snapshot — PR #62 / commit 2556afb

The following section is retained as historical evidence for that earlier commit and is not the current production status.
### Release snapshot — 31 December 2026 (historical)

- **Main commit:** `2556afb19386fb42af59fe85eed96216cba817af` (PR #62, V1 privacy/dependency correction).
- **CI evidence:** [PR #62 workflow](https://github.com/CallmeKeefe/Avenra/actions/runs/52952040512) passed locked install, npm security audit, ESLint, TypeScript, Jest, Next.js production build, and responsive Chromium smoke tests. The new bilingual privacy-disclosure regression test is included in the Jest run.
- **Dependency state:** scoped Jest/Glob override uses `glob@15.0.20`; the npm-generated lockfile excludes unused `better-auth`, `drizzle-orm`, `pg`, and `@types/pg` packages. The CI npm audit gate passed for this commit.
- **Vercel production:** deployment `dpl_3Jz5u4DD6dbPYAGuK6AQLFqNXieK` for commit `2556afb` reached READY. The intended production domain is `https://avenra-learn.vercel.app`.
- **Still unverified:** learner outcome/impact, representative low-resource device inference, speech-device acceptance, real student usability, and production scale. A deployment being READY is not evidence of these product claims.

This snapshot records the last confirmed production deployment before PR #65 merged. The merged main commit `057e2ff5910cb127e15ef8bcc0427339969516af` passed post-merge CI run [52960388148](https://github.com/CallmeKeefe/Avenra/actions/runs/52960388148), but Vercel rejected deployment because the free-plan daily deployment cap was exceeded (more than 100 requests; retry after 24 hours). Production therefore still serves the last confirmed READY commit `69d688b` until a later deployment succeeds.


## Historical repository and production status after PRs #65–#67 — 31 December 2026

- **Repository:** PR #65 (winner benchmark, reusable research skill, bilingual privacy/AI copy, regression test), PR #66 (post-merge status correction), and PR #67 (durable status wording) are merged. There are no open pull requests. Issue [#37](https://github.com/CallmeKeefe/Avenra/issues/37) remains the open engineering item for model discovery and real-device model/speech acceptance.
- **GitHub CI:** PR #65 run #1005, PR #66 run #1006, and PR #67 run #1008 passed locked install, full npm audit, ESLint, TypeScript, Jest, production build, Chromium installation, and responsive browser smoke tests. Their Portfolio PR Audit runs #323, #324, and #325 completed with no automated blockers. A further post-merge CI run for the final status-only commit is in progress.
- **Vercel production:** deployment `dpl_2Vr1xNRbWpPRfizFUfZuBB28hR7G` is READY for main commit `237fdada9bb36ebb241bd3d8e4a6d33d316372c7`. The production aliases include [avenra-learn.vercel.app](https://avenra-learn.vercel.app).
- **Live route checks after deployment:** `/`, `/preferences`, `/about`, and `/privacy` returned HTTP 200. Preferences/About/Privacy visibly state that the selected ONNX text model runs in a browser Web Worker; browser downloads contact jsDelivr/Hugging Face; Ollama/LM Studio are separate user-installed runtimes; no hosted Companion provider or cloud fallback is active. The former Gateway/HTTP 403 copy is not present on these pages.
- **Still unverified:** representative low-memory CPU/WebGPU inference, Ollama/LM Studio model pull/generation on other machines, STT/TTS quality and real microphone/speaker behaviour, assistive-technology accessibility, supervised student usability/learning outcomes, local community impact, and production-scale load/recovery.
- **Browser model/speech symptom:** an earlier isolated browser audit displayed Local Model Hub and Speech Studio worker-startup errors; worker assets and CDN returned HTTP 200, but an interactive console trace timed out. Root cause remains unknown and issue #37 stays open until reproduced and addressed on a normal browser/device.

A Vercel READY deployment and successful route/copy checks establish that the latest app snapshot is deployed and reachable. They do not prove every model, speech, or device-specific inference path.

