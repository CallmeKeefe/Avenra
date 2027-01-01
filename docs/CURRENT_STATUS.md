# Avenra V1 — capability and verification boundaries

This is the authoritative release snapshot. It separates repository state, production deployment, automated tests, hosted-browser checks, and physical-device acceptance. A READY deployment or visible page is not proof that every integration works.

## Current repository and production status — 1 January 2027 (snapshot base: 554374fe6b8eef84e170e37c6679386f9335c4a0)

- **Main snapshot base:** [554374fe6b8eef84e170e37c6679386f9335c4a0](https://github.com/CallmeKeefe/Avenra/commit/554374fe6b8eef84e170e37c6679386f9335c4a0), after PR #80’s feature merge, PR #81’s release-status correction, and PR #82’s AI-use disclosure. PRs #80–#82 are merged; no open PRs were returned before this documentation-only update.
- **Production at snapshot time:** [avenra-learn.vercel.app](https://avenra-learn.vercel.app) is READY at deployment [dpl_DeVAJNbyGwMEPrdcbDkxookq73Nx](https://vercel.com/stevenkeefe/avenra/DeVAJNbyGwMEPrdcbDkxookq73Nx), source commit 554374fe6b8eef84e170e37c6679386f9335c4a0. Deployment metadata and the snapshot base SHA match. The only change in the following documentation PR is release-record text.
- **Main CI:** [run #53117622450](https://github.com/CallmeKeefe/Avenra/actions/runs/53117622450) completed successfully on the snapshot base. It records **32/32 Jest suites, 307/307 tests**, and **30/30 responsive route/viewport smoke checks** (15 mobile and 15 desktop). It includes the no-source flow and Companion context-propagation regression test.
- **Dependency audit:** snapshot-base CI reports npm audit **0 info, 0 low, 0 moderate, 0 high, 0 critical, 0 total vulnerabilities** at scan time. This is an advisory-database snapshot.
- **Snapshot-base security checks:** [CodeQL #53117622547](https://github.com/CallmeKeefe/Avenra/actions/runs/53117622547) and [Gitleaks #53117622600](https://github.com/CallmeKeefe/Avenra/actions/runs/53117622600) completed successfully. The [PR #82 risk audit](https://github.com/CallmeKeefe/Avenra/actions/runs/53116176837) passed with no automated blockers.
- **Production headers:** live responses include CSP, HSTS max-age=63072000, X-Frame-Options: SAMEORIGIN, X-Content-Type-Options: nosniff, and Referrer-Policy: strict-origin-when-cross-origin. CSP still permits unsafe-inline and wasm-unsafe-eval; this is not a strict nonce-based CSP or certification.
- **Storage/privacy boundary:** learning sessions remain browser-local in IndexedDB. No V1 account, server-side session database, cloud sync, or encryption-at-rest claim.

## Production verification — 1 January 2027

Tests used an isolated, unauthenticated hosted browser and direct HTTP requests. They did not use the project owner's device, credentials, or personal learning data.

- **Route availability:** **20/20** actual production page paths returned HTTP 200: /, /think, /arena, /detective, /investigate, /reflect, /companion, /live, /connectors, /connectors/github, /models, /models/local, /models/local/runtime, /models/local/speech, /models/explore, /dashboard, /library, /preferences, /privacy, and /about. Workspace stages are held within the workspace route, not separate top-level /attempt, /challenge, or /verify routes.
- **Seven-stage workflow:** CI confirms stage restoration after reload, IndexedDB persistence, JSON export, and clearing. The new no-source test completed Investigate only after an investigation question, a working note, and explicit acknowledgement that no relevant source was found.
- **Insufficient Evidence:** the test selected Insufficient Evidence, required a written justification and explicit no-source acknowledgement, proceeded to Reflect, then reloaded Investigate and Verify and confirmed both acknowledgements persisted. Missing evidence is not represented as proof that the claim is false.
- **Companion saved-work context:** the saved-work checkbox is **off by default**. The test verified that after a learner explicitly attaches local saved work, the saved synthetic inquiry note and both no-source flags reach the browser-local Companion worker. The worker was deterministic test code that echoes the generated prompt. This proves UI opt-in and context propagation, **not** that a real 135M/0.5B model reliably understands or reviews a full notebook.
- **Export and deletion:** the same Playwright test exported the synthetic saved inquiry and cleared local sessions through Preferences; the final check confirmed the record was removed.
- **Responsive UI:** 15 mobile and 15 desktop route/viewport smoke checks passed.
- **Local model inference:** an earlier hosted production browser completed one short prompt with onnx-community/SmolLM2-135M-Instruct-ONNX-GQA on CPU/WASM (about 4.1 seconds total, 0.9 seconds to first visible text). It is one short English generation, not a benchmark or device acceptance result.
- **Companion real-model smoke:** an isolated production-browser check loaded SmolLM2 135M in Companion and produced one generic coaching reply. This is one local load-and-send result, not a model-quality benchmark.
- **WebGPU:** the hosted test browser exposed no usable WebGPU adapter, and Avenra selected CPU/WASM. This says nothing definitive about the owner's GPU.
- **Public GitHub connector:** one read-only lookup returned public repository metadata and a README preview. Private OAuth and other account connectors are not established.

## Issue #37 — open acceptance work

The model explorer already provides cursor-paginated Hugging Face discovery, separate Ollama Library and Ollama Cloud views, capability/size filters, and a curated browser-ONNX execution catalogue. The Local Model Hub also includes the loopback Ollama /api/tags installed-model view, /api/pull progress, and /api/chat streaming paths. Issue [#37](https://github.com/CallmeKeefe/Avenra/issues/37) remains open because implementation is not the same as real-device acceptance.

1. Verify catalogue metadata from upstream tasks/config/model cards, including unknown task/license/runtime/size values, and validate size bands against actual download bytes rather than parameter labels.
2. Verify the public Ollama HTML search pagination/capability extraction and status labelling; do not infer missing metadata.
3. Test Ollama connection/refresh, model pull, streaming chat, cancellation, and error recovery on a target device with Ollama installed and browser-origin access configured.
4. Test Hugging Face ONNX download, cache, cold/warm load, CPU/WASM/WebGPU inference, and Companion on the owner's target PC. Record revision, backend, free memory, latency, output and failure modes.
5. Verify hardware preflight conservatively. Browser hints do not reveal exact total RAM or dedicated VRAM.
6. Test actual STT/TTS model loading, transcription, synthesis, Indonesian/English samples, and real microphone/speaker permission flows.
7. BYOK is **not implemented in V1**. Any future work must verify provider browser eligibility, no server/key storage, no logs, no analytics, memory-only key lifecycle, and external data disclosures. Do not bypass age or provider rules.
8. Test **real-model** Companion review of saved Avenra work for evidence-grounded usefulness and limitations. Current CI confirms saved context is passed to a deterministic local worker only after explicit opt-in; it does not benchmark a real LLM's notebook analysis.

Do not close issue #37 until the remaining criteria have evidence attached. CI and hosted Chromium are not physical-device acceptance.

## Security and release limitations

- Automated baseline includes npm advisory checks, CodeQL for JavaScript/TypeScript and GitHub Actions, Gitleaks change/history scanning, and Dependabot.
- No independent penetration test or formal security certification is established.
- CSP remains compatibility-oriented, allowing inline scripts and WASM evaluation.
- IndexedDB contents are not claimed encrypted at rest. Do not use sensitive student data.
- /api/companion remains deliberately disabled for V1. Main Companion inference is browser-local; no hosted AI provider or automatic cloud fallback.
- Live capture is not a real-time AI media-understanding service. Capture/recording, speech transcription, and speech synthesis still require target-device testing.
- The application does not claim measured learning gains, full WCAG conformance, universal model compatibility, million-user capacity, or guaranteed hackathon results.

## Implemented V1 capabilities

| Area | Implementation | Boundary |
|---|---|---|
| Guest-first learning workspace | No account required; seven-stage inquiry flow, including an explicit no-source Investigate path and an Insufficient Evidence conclusion without fabricated citations. | Learning impact has not been established by a supervised study. |
| Session persistence | Browser IndexedDB on the current device, plus local export, clear/delete controls, and persisted no-source acknowledgements. | No server database, cloud backup, or cross-device sync. |
| Thinking Ledger | Learner-authored initial position, evidence, counterarguments, final reasoning, confidence, and uncertainty. | It reflects recorded work; it is not an objective score of a learner. |
| Opinion Arena | Curated practice with positions and counterarguments. | Practice material is not a measure of real-world belief or ability. |
| Media Detective | Text-first claim and media-literacy exercises. | Not an AI-content, bot, or deepfake detector. |
| Main Companion | Browser-local model worker using the curated Hugging Face ONNX text-generation catalogue; saved Avenra work can be attached as bounded, read-only context after explicit user opt-in. | Small models can be wrong or shallow; real-model notebook-review quality is unverified; no hosted fallback, durable chat memory, or web search. |
| Local Model Hub | User-approved browser model downloads; Ollama installed-model listing, pull progress, and chat-stream paths; worker startup/runtime import covered by Chromium preflight. | Real model-weight download/load/inference and Ollama lifecycle remain unverified on physical devices; not an unrestricted Hugging Face installer. |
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

The GitHub Actions workflow includes dependency security checks, ESLint, TypeScript, Jest, a Next.js production build, Chromium installation, and responsive browser smoke tests. Current main run #53114669963 passed 32 Jest suites / 307 tests and 30 mobile/desktop route checks. The Playwright suite verifies no-source Investigate/Insufficient Evidence persistence, explicit Companion context opt-in and propagation to a deterministic local worker, and export/clear of its synthetic test session.

Automated checks do not prove:
- real-model reasoning quality over an attached saved notebook; CI verifies only that the opted-in context reaches a deterministic stub worker;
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

