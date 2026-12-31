# Avenra architecture

This document describes the current guest-first V1 runtime. It is an implementation guide, not a promise that proposed V2 services are active.

## Runtime overview

Avenra is a responsive Next.js application. The core learning experience runs in the browser and does not require an account, server database, or hosted AI provider.

### Main components

| Component | Responsibility |
|---|---|
| <code>src/app</code> | Next.js routes, layouts, metadata, and route-level composition. |
| <code>src/components</code> | Shared interface primitives and learning/product-area views. |
| <code>src/lib</code> | Learning-session logic, evidence labels, the Thinking Ledger, model catalogues, storage adapters, and local Companion prompt construction. |
| <code>src/lib/db/index.ts</code> | IndexedDB persistence for learning sessions on the current browser profile and device. |
| <code>public/workers</code> | Browser workers for local model and speech workflows. |
| <code>public/brand</code> | Application mark, wordmark, lockup, and related visual assets. |

## V1 data paths

### Learning sessions

1. The learner starts an inquiry without signing in.
2. Stage updates are stored in the browser through the session repository.
3. The browser repository persists session data in IndexedDB.
4. Preferences provide local export and clear/delete controls.

This is device-local persistence. It is not a server database, account history, cloud backup, or cross-device sync. Clearing site data or browser eviction can remove local sessions.

### Local Hugging Face model path

1. The learner selects a model from the curated browser-compatible catalogue.
2. The browser downloads compatible model artifacts from the upstream model host after the learner chooses the install/load action.
3. Transformers.js loads the ONNX model in a Web Worker.
4. The worker runs inference using WebGPU where supported, with a CPU/WASM path available.
5. The application receives generated text from the worker and renders it in the Local Model Hub or local Companion.

The catalogue is intentionally limited. Arbitrary Hugging Face repositories, GGUF files, Safetensors checkpoints, embeddings, and vision/audio models are not interchangeable with this text-generation path. Browser memory, GPU support, storage quotas, and cache eviction vary by device.

### Local Companion

The main Companion builds a bounded prompt from recent tab-local turns, selected inquiry context, and explicit coaching preferences, then sends it to the selected browser-local model worker. It does not call the hosted Companion API and does not have durable cross-device chat memory or web search.

Small local models can produce shallow or incorrect answers. Generated text is coaching output, not evidence. Learners must inspect sources and make their own decisions.

### Optional Ollama path

The Local Model Hub can connect to an Ollama service on the user's own device. Avenra does not install the Ollama desktop runtime. The user must install and start Ollama separately and configure its local-origin permissions when required. Keep the Ollama API bound to the local device; do not expose it to the public internet.

### Live capture

The Live surface uses browser permission controls for microphone, camera, and screen capture previews. It is not connected to Gemini Live or a real-time multimodal AI session in this version. Do not describe a capture preview as AI understanding.

## Server boundary

The route <code>POST /api/companion</code> intentionally returns HTTP 410 with <code>disabled_for_v1</code>. Hosted model inference is reserved for a separately reviewed version and is not a fallback for the competition V1 Companion.

The V1 learning path does not use Firebase Authentication, Firestore, PostgreSQL, cloud memory, or OAuth sync. Account, Memory, and some Connector surfaces are previews/prototypes; visible UI must not be interpreted as an active backend.

## Mermaid data-flow view

<pre>
Browser UI
  ├── Learning stages ─────── IndexedDB (local sessions)
  ├── Thinking Ledger ────── learner-authored session fields
  ├── Local Companion ────── browser worker ────── ONNX model
  ├── Local Model Hub ────── model cache / optional localhost Ollama
  └── Live capture ───────── browser permission and preview only
</pre>

## Security and privacy boundaries

- Do not add credentials to browser bundles or commit environment files.
- Do not send learning sessions to a server by default.
- Keep model prompts on the local inference path; model files themselves are downloaded from their upstream repositories.
- Keep user-initiated media capture separate from AI inference and make permission state visible.
- Treat model output and imported content as untrusted data.
- Do not add analytics, advertising, account storage, or external connectors without a documented product and privacy decision.

## Deferred work

Accounts, server-side persistence, cross-device sync, durable personal memory, hosted AI providers, OAuth connectors, and real-time multimodal sessions require separate product decisions, privacy review, implementation, and tests. Their presence in a design or prototype does not mean they are implemented.
