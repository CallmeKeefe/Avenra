# Avenra — Privacy and Data Flow

**Updated:** 31 December 2026. This document describes the active guest-first V1 implementation. It distinguishes learner content from the external requests needed to download the browser AI runtime and model files.

## 1. V1 data inventory

| Data | Location / recipient | Persistence | Notes |
|---|---|---|---|
| Learning sessions and stage answers | IndexedDB in the learner's browser profile on the current device | Persists locally until deleted, browser site data is cleared, or storage is evicted | Not uploaded to Avenra by the V1 learning workspace. There is no server database, cloud backup, or cross-device sync. |
| Theme, motion, and interface-language preferences | Browser localStorage | Until reset or site data is cleared | Device-local display preferences. |
| Main Companion messages and selected inquiry context | Browser tab memory and a browser Web Worker | In-memory for the current tab; conversation is lost on reload/close | The selected message and any explicitly attached inquiry context are passed to the local worker with `postMessage`. The active V1 Companion does not POST prompts to Avenra's hosted Companion route or an external AI inference provider. |
| Browser inference library | jsDelivr | Loaded by the browser when the worker starts; may be cached by the browser | The worker imports Transformers.js 3.8.1 from jsDelivr. |
| Selected ONNX model files | Hugging Face model hosting and its configured file-delivery hosts | Downloaded into browser-managed cache when the learner loads a model | Model downloads require an internet connection. These hosts receive ordinary network request metadata and requests for model assets; the application does not attach the learner's prompt to these model-download requests. Actual browser cache retention is controlled by the browser. |
| Optional Ollama / LM Studio model actions | User-installed Ollama or LM Studio service on the same device, restricted to loopback addresses by the app | Managed by the user's local runtime installation | These are separate, explicit local-runtime connections, not the main browser ONNX Companion path. Avenra does not install or host either runtime. Do not expose their local APIs to the public internet; prompts sent through these adapters are handled by the selected runtime. |
| Live camera, microphone, and screen preview | Browser and device | Not recorded by Avenra | Permission is requested only after the learner starts capture. The V1 Live surface is a preview, not a connected AI media session. |
| Account and memory prototype examples | Static illustrative content | No learner records are created | Account and Memory screens are previews; their server routes are disabled. |

**Not enabled in V1:** account registration or sign-in, server-side learner profiles, Firestore/PostgreSQL session storage, persistent cloud memory, cross-device sync, OAuth connectors, hosted Companion inference, analytics, advertising, session replay, or server-side capture recording.

The current source does not add analytics or advertising code. Avenra is hosted on Vercel, which may process ordinary website request and operational metadata under its own current terms. The browser also contacts jsDelivr and Hugging Face when a learner loads the local model runtime or model files.

## 2. Main Companion request and inference flow

1. The learner types a message in the Companion interface. Conversation turns remain in the page's in-memory state.
2. If the learner chooses to attach the current inquiry, the app adds the selected inquiry fields to the prompt locally. It does not upload the inquiry to an Avenra server.
3. The app sends the prompt to `/workers/local-model.worker.js` using the browser Worker's `postMessage` API.
4. The worker imports Transformers.js 3.8.1 from jsDelivr and loads the selected compatible ONNX text-generation model from Hugging Face. Model files are downloaded only after a learner selects the model-load action.
5. Inference runs in the browser worker using WebGPU where available, with a CPU/WASM fallback where supported. Generated tokens are returned to the page through worker messages.

**Hosted route boundary:** `POST /api/companion` intentionally returns HTTP 410 with `disabled_for_v1`. The current V1 Companion does not use that route. Historical Vercel AI Gateway/provider experiments are not active V1 functionality and must not be described as a working hosted integration.

**External download disclosure:** model code and weight files are fetched from jsDelivr and Hugging Face. Those services can receive ordinary network metadata and the requested asset paths. The current browser-local inference code does not send the learner's prompt as part of those asset-download requests. A local model's answer may still be incorrect or shallow; it is coaching output, not evidence.

**Optional local-runtime paths:** Local Model Hub and the separate local-runtime view can connect to an Ollama or LM Studio service that the learner separately installs and runs on the same device. When the learner explicitly uses one of these paths, the prompt is sent to the configured loopback service. Avenra does not install or host these runtimes, and their own logging, caching, and retention behaviour is controlled by the runtime installation. Do not expose either local API to the public internet.

## 3. Account and memory boundaries

- `/account` is a labelled design prototype. `/sign-in` and `/sign-up` redirect to it.
- Authentication endpoints return HTTP 410 (`accounts_not_enabled`). No active route initialises Better Auth or resolves an account session.
- `/memory` is a labelled architecture preview with static illustrative examples only.
- Memory collection, mutation, link, and export endpoints return HTTP 410 (`persistent_memory_not_enabled`).
- The Companion memory panel links to the architecture preview; it cannot load or send stored memory.
- The unapproved Better Auth, Drizzle/Postgres, account-form, and database-memory implementation modules were removed from the active source tree. The unused `better-auth`, `drizzle-orm`, `pg`, and `@types/pg` package declarations have also been removed from the V1 manifest; no V1 account or database service is shipped.

D-006 accepts browser-local IndexedDB session persistence only. It does not approve cloud storage, account identity, backup, or cross-device sync. D-018 (accounts/server database/sync) remains Proposed. Any future server-side storage requires a separate product decision, data-flow and threat review, age-appropriate consent, retention/deletion/export design, and verification before real learner data is collected.

## 4. Other product areas

- **Thinking Ledger, Opinion Arena, Media Detective, and Dashboard:** derive views from learner sessions and curated learning content. Session data remains in local browser storage; selected inquiry fields enter the Companion prompt only when the learner explicitly attaches them.
- **Teach Avenra:** stores explicit learner-selected preferences in browser localStorage. It does not infer psychological traits or create a durable cloud profile.
- **Model Library and Knowledge Library:** display curated catalogue/reference material. Model metadata and weights remain governed by their respective upstream providers and licences.
- **Connectors:** prototype only; no OAuth or imported personal history is active.
- **Live:** browser capture/preview only after explicit user action. It is not Gemini Live, is not connected to a hosted AI model, and is not an Avenra recording service.
- **Speech Studio:** separate local speech paths are present; real microphone capture, transcription accuracy, and speaker playback still require device-level acceptance testing.

## 5. Security controls and limitations

- The main Companion uses a browser Web Worker and local ONNX inference. This is a data-flow description, not a claim that every browser/device is secure or that model output is accurate.
- The hosted `/api/companion` route returns HTTP 410 in V1; it does not accept or forward learner prompts to a model provider.
- The Content Security Policy permits the documented jsDelivr runtime and Hugging Face model-file hosts. This is required for model loading and means those hosts participate in asset delivery.
- Learning sessions are stored in the current browser profile. Anyone with access to that profile/device may be able to read them; private browsing and browser storage eviction may remove them.
- The current V1 source does not add analytics, advertising, session replay, or third-party tracking. Vercel still hosts the application and can process ordinary HTTP request/operational metadata under its platform terms.
- Never commit `.env` files, database URLs, auth secrets, or provider credentials. No active V1 Companion provider key is required.
- Privacy and Terms pages are plain-language project disclosures, not a legal compliance certification. They require human review before broad school deployment.

## 6. Release requirements before public student use

1. Human-review English and Indonesian privacy, safety, and product copy.
2. Review the current terms and licences for the Transformers.js runtime and each model selected for use; do not assume all Hugging Face repositories have the same licence or browser compatibility.
3. Verify model-file hosting, CORS, CSP, cache behavior, cancellation, memory pressure, and worker recovery on representative browsers and lower-resource devices.
4. Test the complete learning workflow, local export/delete controls, and browser-storage recovery on the exact deployed build.
5. Test optional Ollama and LM Studio connections separately, on devices where the learner has installed the respective runtime; verify that each remains loopback-only and that each runtime's own data handling is disclosed.
6. Complete keyboard, screen-reader, mobile, and permission-denial reviews.
7. Obtain appropriate adult/school approval and any required guardian consent before collecting feedback or involving other students. Minimise data and do not collect identifying or sensitive learner reflections.
8. Do not enable accounts, persistent memory, databases, cloud sync, connectors, or hosted model inference until the relevant product decision, privacy review, and technical verification are complete.

This document should be updated whenever the source code's data-flow boundaries change. It must not be copied forward from historical provider prototypes without rechecking the active implementation.
