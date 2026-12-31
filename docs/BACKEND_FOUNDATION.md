# V1 runtime and backend boundaries

Avenra's competition V1 is browser-first and guest-first. The main learning workflow does not depend on a server database, account system, or hosted AI provider.

## Runtime responsibilities

| Area | Current implementation | Boundary |
|---|---|---|
| Learning sessions | Browser IndexedDB through <code>src/lib/db/index.ts</code> | Local to the current browser profile and device; no server backup or sync. |
| Local model inference | Transformers.js / ONNX in a browser Web Worker | Curated text-generation catalogue; browser/device compatibility varies. |
| Local Companion | Prompt builder and worker client use the selected browser-local model | Tab-local conversation state; no durable chat memory or web search. |
| Ollama | Optional connection to an Ollama service on the user's own device | Ollama must be installed and started separately; keep its API local. |
| Live capture | Browser microphone, camera, and screen permission/preview | Not a Gemini Live or AI-connected session. |
| Authentication | Disabled for V1 | Account/sign-in pages are prototypes; auth routes are not active. |
| Cloud database and memory | Not active | No Firestore, PostgreSQL, cloud memory, or cross-device sync in V1. |
| Analytics | Not included in V1 | No tracking, advertising, or analytics without a new product/privacy decision. |

## Hosted Companion endpoint

<code>POST /api/companion</code> returns HTTP 410 with the public error code <code>disabled_for_v1</code>. This is intentional: the main V1 Companion runs through the browser-local model worker. A client cannot turn this endpoint into a hosted provider path by selecting a model or submitting a provider key.

Do not re-enable hosted inference in the V1 competition branch. Any future hosted-provider implementation needs a separate product decision, server-side secret handling, provider age/retention/region review, request limits, failure handling, and explicit data-flow disclosure.

## Local model data flow

- Model artifacts are fetched from upstream model repositories only after a user-initiated install/load action.
- Browser-compatible ONNX text-generation runs in a Web Worker.
- The browser stores model files through runtime-managed caching. Storage may be evicted or cleared; a saved model marker does not prove every model file is still cached.
- Ollama inference targets the local service configured by the user, not an Avenra-hosted model proxy.
- Avenra does not install desktop runtimes or guarantee that a model will fit every device's available memory.

See [Local Model Hub](LOCAL_MODEL_HUB.md) for model compatibility and setup details.

## Persistence and ownership

- Learning sessions are stored in IndexedDB on the current device.
- JSON export and local clear/delete controls are available through Preferences.
- Private reflections should not be entered on shared devices.
- Clearing browser site data, using private browsing, storage eviction, or changing devices/browsers can make sessions unavailable.
- Account migration, server storage, and cross-device sync are not active V1 features.

## Verification boundaries

Automated tests cover application logic, worker integration boundaries, route responses, and responsive smoke paths. They do not prove model quality, performance on every device, real microphone/speaker behaviour, accessibility with every assistive technology, or learning impact.

Complete [V1 device acceptance](V1_DEVICE_ACCEPTANCE.md) before making broad runtime or performance claims.
