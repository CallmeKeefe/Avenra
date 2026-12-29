# Avenra Local Intelligence — implementation notes

## Current branch implementation

The Local Speech Studio is a browser-side speech inference experiment. It uses a module worker and Transformers.js 3.8.1 loaded from jsDelivr, with ONNX model files fetched from Hugging Face.

| Capability | Model | Language | License / caveat |
|---|---|---|---|
| STT | `onnx-community/whisper-tiny` | Multilingual Whisper | Verify exact model card/license before public release |
| TTS | `payam1394/traxlate-mms-tts-ind` | Indonesian | CC-BY-NC-4.0; non-commercial only |
| TTS | `Xenova/mms-tts-eng` | English | Check upstream model card before distribution |

Sources:
- Transformers.js browser inference and WASM/WebGPU: https://github.com/huggingface/transformers.js
- Whisper ONNX model: https://huggingface.co/onnx-community/whisper-tiny
- Indonesian MMS TTS ONNX: https://huggingface.co/payam1394/traxlate-mms-tts-ind
- English MMS TTS ONNX: https://huggingface.co/Xenova/mms-tts-eng

## Runtime behavior

- Models are downloaded only after the learner presses Install.
- First installation requires internet access.
- Transformers.js uses browser caching; clearing site data removes cached models.
- Inference is performed inside a Web Worker, not through an Avenra API route.
- WASM CPU is the default. WebGPU is an optional experimental choice.
- Device memory and GPU compatibility are not reliably discoverable in all browsers; successful model load and inference are the actual compatibility checks.
- The initial implementation does not provide native desktop/mobile installers, background download guarantees, model integrity pinning, or a cross-device model library.
- The browser model cache is controlled by browser storage and may be evicted by the browser.

## API keys (BYOK) policy

Avenra should not require developers to add users' provider keys to deployment environment variables. A future Bring Your Own Key (BYOK) panel must:
- accept a key entered by the user,
- keep it in memory for the current tab/session by default,
- never persist it to localStorage, IndexedDB, cookies, analytics, logs, or Avenra's database,
- never send the key to an Avenra server route,
- call the selected provider directly from the browser only where that provider explicitly supports browser-origin requests,
- clearly disclose that the provider receives prompts/audio and may apply its own retention and billing terms,
- provide a one-click clear action and clear the key on logout/tab close,
- never ask users to paste service-account credentials or private deployment tokens.

Provider keys can grant access to paid services. Do not encourage minors to create provider accounts or bypass provider age rules; require compliance with each provider's eligibility and adult-consent requirements.

## Production gate

This branch is not production-ready until:
1. The worker's remote-module import is allowed by the deployed Content Security Policy and verified on Vercel.
2. Real downloads complete on supported browsers.
3. A known Indonesian and English audio sample is transcribed correctly enough for the product's stated use.
4. Indonesian and English TTS produce audible output on CPU.
5. WebGPU is tested on supported hardware and gracefully falls back to WASM.
6. Model cache survives reload and behavior under browser storage eviction is tested.
7. Worker cancellation, errors, unsupported codecs, long audio, memory pressure, and mobile browsers are tested.
8. Model cards, exact revisions, licenses, and SHA-256 digests are pinned and reviewed.
9. Model downloads have explicit size estimates and user-controlled storage management.
10. Accessibility and onboarding are tested with keyboard, screen reader, and mobile layouts.

Do not label a model "installed" after a failed or incomplete download. Do not describe browser cache as a native system-wide installation.
