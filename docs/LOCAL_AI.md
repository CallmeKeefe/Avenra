# Avenra local AI

This document distinguishes the **main V1 Companion**, the **browser-model hub**, and optional desktop runtimes. They are separate paths; a working path in one screen does not prove another path is available.

## Main Companion — browser-local inference

The guest-first V1 Companion uses a browser Web Worker at `public/workers/local-model.worker.js`. It runs a learner-selected, supported ONNX text-generation model in the browser. It does not call the hosted `/api/companion` route or a remote AI inference provider.

1. Open Companion and select a model from the supported browser catalogue.
2. Choose **Load model** and wait for the worker to report that the model is ready.
3. Enter a non-sensitive prompt. The response must arrive from the worker before the interface can report a completed generation.
4. The model and runtime can take time and browser memory. WebGPU is used where available; the worker has a CPU/WASM fallback. Neither path is guaranteed to work on every browser or device.

The browser downloads the Transformers.js 3.8.1 runtime from jsDelivr and the selected ONNX model files from Hugging Face. The external hosts receive ordinary asset-request metadata. The application sends the prompt to the browser worker for inference; it does not include the prompt in model-file download requests.

The selected model, current conversation, and output are not a hosted service. Companion threads are in page memory and are not cross-device chat history. The model may generate incorrect or shallow advice; it is coaching output, not evidence or a source.

## Browser Local Model Hub

The Local Model Hub at `/models/local` is a separate page for inspecting and testing supported local models.

### Hugging Face browser catalogue

The browser catalogue currently contains a small curated list of Transformers.js/ONNX text-generation models, including Qwen 2.5 and SmolLM2 variants. It supports text search, model-profile filters (fast, balanced, reasoning, coding), and approximate download-size bands.

After the learner explicitly chooses **Install / Load**, the browser worker downloads compatible model assets from the selected Hugging Face repository and executes text generation in the browser. The runtime stores browser cache data; Avenra also stores a small model-selection/load record in browser IndexedDB. This is not a native OS-wide installation and browser cache may be cleared or evicted.

The catalogue is **not** a universal Hugging Face installer. It does not establish compatibility with arbitrary repositories, Safetensors, GGUF, vision-language, embedding, audio, STT, or TTS models. The current curated browser catalogue is text-generation only. Review each upstream model card, licence, revision, task, file size, and hardware requirements before use.

Current model entries and approximate size guidance are maintained in `src/lib/browser-model-catalog.ts` and documented in [Local Model Hub](LOCAL_MODEL_HUB.md). Sizes vary with backend, quantization, tokenizer/config files, and upstream revisions; they are not guaranteed download totals.

### Ollama

The separate Ollama adapter connects to an Ollama service that the user has installed and started on the same device. Avenra can list models, request a user-confirmed pull, and stream a local chat response through Ollama's loopback API. Avenra does not download or install Ollama itself.

Keep Ollama bound to loopback and allow only Avenra's origin in its CORS settings. Do not expose the Ollama API to a LAN or the public internet. Selecting a remote/cloud model inside a local runtime may still send prompts outside the device; a loopback address alone does not make a remote-backed model private.

### LM Studio

A separate optional local-runtime view includes an LM Studio adapter. It contacts the user-installed LM Studio server on loopback; it is not the main Companion path and does not make the hosted Companion endpoint active. Verify the actual LM Studio version, CORS behavior, model inventory, downloads, and inference on a device before claiming compatibility.

## What V1 does not provide

- A hosted Companion AI provider, Vercel AI Gateway fallback, or remote cloud inference.
- Universal Hugging Face Hub browsing or installation of every model format.
- Browser-model vision, image understanding, audio, STT, TTS, embeddings, tool calling, or structured-output support through the current text-generation catalogue.
- Guaranteed model speed, hardware compatibility, memory availability, download resume, checksum verification, or persistent model storage across browsers/devices.
- Automatic Ollama or LM Studio installation.
- Cross-device model files or Companion chat history.

The `POST /api/companion` endpoint intentionally returns HTTP 410 (`disabled_for_v1`). Do not describe old Vercel AI Gateway experiments as a working feature of the current release.

## Security and privacy

- Main Companion prompts are passed to the browser worker with `postMessage`; no prompt is POSTed to Avenra's hosted Companion route.
- Runtime and model downloads contact jsDelivr and Hugging Face. These services receive their ordinary network and asset-request metadata.
- Ollama and LM Studio prompts are sent to the loopback runtime only when a learner explicitly uses those separate paths. Those runtimes may keep their own logs or model cache.
- Do not expose local model-runtime ports to the network. Avenra restricts configured local endpoints to loopback addresses.
- Do not enter sensitive or identifying information, particularly on shared devices.
- Browser cache can be cleared or evicted. A saved model record is not proof that the model's full weight files remain cached or will load later.

## Verification boundaries

Automated CI verifies code quality, unit tests, build, and the repository's browser smoke checks. It does **not** prove successful model download and inference on every device. Before describing a model path as device-verified, record the exact browser/OS/device/model revision, download result, loaded device backend (WebGPU or CPU/WASM), first-token latency, completion result, memory pressure, cancellation/error behavior, and privacy/network behavior.

The developer-reported Intel Core i3-2100 / 12 GB RAM / no dedicated GPU machine is a low-resource test target, not evidence of universal compatibility. Measure real performance rather than estimating from browser hardware signals.
