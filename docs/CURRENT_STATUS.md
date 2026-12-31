# Avenra V1 — capability and verification boundaries

This is the authoritative release snapshot. It separates deployed `main`, preview-only pull requests, automated test evidence, and physical-device acceptance. A visible page, successful build, or READY deployment is not proof that every integration is operational.

## Current repository and production status — 1 January 2027

- **GitHub main:** `ae4ec9841b2b00dc3ee76dca7428d461dfbbaec5`. PRs #72, #73, #74, and #75 are merged. No open pull requests were returned at this snapshot.
- **PR #72 merge:** `ae4ec9841b2b00dc3ee76dca7428d461dfbbaec5` (local worker fallback, backend-aware cache switching, opt-in saved workspace context, local recorder/download).
- **Production deployment:** [avenra-learn.vercel.app](https://avenra-learn.vercel.app), READY deployment `dpl_HcxeWQNdRGjLLeLnWAVFDTbJ43Am`, source SHA `b09da6849df6068ea6794c47c3663e56b57e25d8`. This is the latest READY build and does not yet include PR #72's merged runtime/recording code.
- **Vercel status for the PR #72 merge:** Vercel reports failure with `api-deployments-free-per-day` / build-rate-limit for merge commit `ae4ec9841b2b00dc3ee76dca7428d461dfbbaec5`. Do not claim that commit is deployed until Vercel shows a READY deployment with that exact source SHA.
- **Footer:** merged PR #73 adds `© 2027 Steven Keefe.`; this is present in the current production deployment and was verified in the rendered DOM.
- **PR #72 pre-merge evidence:** CI [run #53012467630](https://github.com/CallmeKeefe/Avenra/actions/runs/53012467630) passed locked install, npm audit gate, lint, TypeScript, unit tests, production build, Chromium install and responsive route/viewport smoke checks. Portfolio PR audit [run #53012468062](https://github.com/CallmeKeefe/Avenra/actions/runs/53012468062) completed successfully.
- **PR #72 worker-source harness:** the exact branch `runtime-selection.js` and `local-model.worker.js` were executed in isolated hosted Chromium with a WebGPU load request and no available adapter. The worker reported CPU/WASM fallback, loaded SmolLM2 135M, and generated a short answer (3.142 s total, 1.113 s to first visible text). This did not test the complete Companion component or the owner's PC.
- **Post-merge CI:** push workflow [run #53016938073](https://github.com/CallmeKeefe/Avenra/actions/runs/53016938073) was still in progress at the time this snapshot was written. Check its final result before stating post-merge CI passed.
- **Issue #37:** remains open. Its physical-device acceptance requirement is not satisfied by hosted Chromium tests. PR #72 was merged at the owner's explicit direction after successful pre-merge CI and a hosted worker-source inference test; the remaining device/feature acceptance work is still required.
- **Production local-model test:** the current deployed Local Model Hub baseline loaded `onnx-community/SmolLM2-135M-Instruct-ONNX-GQA` on CPU/WASM and returned one short source-reliability answer (2.7 s total, 1.0 s first visible text). The current deployed Companion baseline failed to load the same model in its separate worker because it selected WebGPU when no adapter was available. PR #72's worker-source fallback was verified separately; it is not live in production until the next successful deployment.
- **Companion scope:** PR #72 adds an explicit opt-in, bounded, read-only snapshot from local IndexedDB. It does not see unsaved work, operate feature pages, or write learner records. It is not a shared model runtime embedded in every feature.
- **Connectors:** one public GitHub repo lookup returned metadata and README preview. The UI remains marked Preview. Gmail, Drive, private GitHub OAuth, Discord and external MCP/account integrations are not all active or end-to-end tested.
- **Live/Speech:** PR #72 adds a user-controlled local recording/download path and manual Speech Studio handoff. Live does not provide real-time AI understanding. Real STT/TTS, microphone/speaker, and MediaRecorder lifecycle are still unverified on the target device.

## Production browser acceptance — 1 January 2027

An isolated, unauthenticated browser session was used against the live production alias `https://avenra-learn.vercel.app`. No personal data or user credentials were used.

- **Homepage:** returned successfully; the page title and primary heading rendered; the site-wide `© 2027 Steven Keefe.` footer was present in the rendered DOM.
- **Route smoke pass:** 19 routes returned HTTP 200: `/think`, `/arena`, `/detective`, `/investigate`, `/reflect`, `/companion`, `/live`, `/connectors`, `/connectors/github`, `/models`, `/models/local`, `/models/local/runtime`, `/models/local/speech`, `/models/explore`, `/dashboard`, `/library`, `/preferences`, `/privacy`, and `/about`. No uncaught page errors were observed. One in-flight Hugging Face catalogue request was aborted when the test rapidly navigated away; it was not a failed route response.
- **Seven-stage guest workflow:** created a synthetic QA inquiry, advanced through Encounter, Think, Attempt, Investigate, Challenge, Verify, and Reflect, then completed the inquiry. The test used a clearly labelled synthetic placeholder rather than claiming to check a real source; the Verify outcome was Insufficient Evidence / suspended judgment.
- **Persistence:** after completion and page reload, the inquiry still showed 7/7 and Completed. The Knowledge Library showed one session, one reflection, and one source entry for the QA record.
- **Cleanup:** the QA record was removed through Preferences → Privacy & data → Clear all sessions. The isolated browser profile then reported `0 stored locally`.
- **Public GitHub connector:** a separate read-only request for `CallmeKeefe/Avenra` returned its public repository metadata (TypeScript, `main`) and README preview through the official public API without OAuth. The route still labels itself `Preview · live API unverified`; this single successful public-repository lookup does not validate private repositories or any other connector.

**Scope of this seven-stage workflow test:** it did not call a local model or exercise connectors. A separate local-model smoke test is recorded below. The browser session was not the project owner's physical computer, so issue #37's physical-device acceptance gate remains open.

### Additional production local-model and Companion smoke — 1 January 2027

A fresh isolated hosted Chromium session on the production alias tested the Local Model Hub and Companion separately:

- The selected model was `onnx-community/SmolLM2-135M-Instruct-ONNX-GQA` (catalogue estimate approximately 181 MB), with **CPU/WASM** selected and WebGPU disabled.
- The worker loaded successfully and reported `Ready on wasm`.
- A short English prompt asking for a source-reliability check generated: “One question I should ask about an online claim is: ‘Is the source credible?’” The page reported **2.7 seconds total** and **1.0 second to first visible text**. This is one relevant, short response, not a broad reasoning-quality evaluation.
- In Companion, the same model was selected but its separate worker failed to load with `no available backend found. ERR: [webgpu] Error: Failed to get GPU adapter`. The send control remained disabled and no Companion answer was produced.
- The current production Companion code chooses WebGPU when the browser exposes `navigator.gpu`, rather than first proving that `requestAdapter()` returns a usable hardware adapter. PR #72 adds a hardware-adapter probe and CPU/WASM fallback in the shared workers. The PR preview is READY but access-protected in this browser, so that proposed fix was not verified end-to-end here.

This is evidence of one working remote CPU/WASM Model Hub load and generation, plus a reproduced production Companion load failure in the same remote environment. It does **not** establish that the owner's PC can load or run the model, that Companion works with PR #72's fallback, or that WebGPU, Ollama, STT/TTS, microphone/speaker, camera/screen recording, and every connector work. Issue #37's physical-device acceptance gate remains open.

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

