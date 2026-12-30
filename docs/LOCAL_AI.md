# Avenra Local AI

## Beginner quick start

A **runtime** is the application that executes a model. A **model** is a separate set of downloaded weights. Installing a runtime does not install a model, and a model download does not prove it can run on every computer.

1. Choose one route:
   - **Ollama**: install the desktop application from the [official quickstart](https://docs.ollama.com/quickstart), open it, and keep its API bound to loopback.
   - **LM Studio**: install it from the [official site](https://lmstudio.ai/), download a compatible model, open Developer, and start its local server.
2. In Avenra's Local AI page, choose the same runtime. Keep the default localhost address and select **Check connection**.
3. A successful connection only confirms that Avenra can read the runtime's model list. If the list is empty, use the explicit model download section. Review the model card, file size, licence, quantization, and device requirements first.
4. Select an installed model and run a short, non-sensitive test prompt. A returned response—not a connected badge—is the evidence that inference worked.
5. If a connection fails, confirm that the runtime is running, the port matches the selected runtime, and CORS permits only the Avenra origin. Do not disable browser protections, expose the runtime to the LAN, or bind it to `0.0.0.0`.

### Which local model path should I choose?

- **Ollama / LM Studio**: the desktop runtime manages model files and runs inference. Avenra sends requests directly to the local loopback API.
- **Hugging Face browser models on /models/local**: compatible ONNX model files are fetched from their public repository and loaded by Transformers.js in a browser worker. This is not a native desktop installation and may use substantial browser memory/storage.
- **Local Speech Studio**: separate browser-worker STT/TTS pipelines. Speech model download, load, transcription, and synthesis are distinct operations; a page loading successfully does not prove any of those model operations succeeded.

Never treat model discovery, a download request, or a runtime connection as proof of successful inference. The UI should report each stage separately and show a successful response only after a real runtime result arrives.

**Implementation status (2026-12-30):** The Local AI page and Local Model Hub contain the documented Ollama, LM Studio, and browser-worker flows. PR #51 adds clearer setup guidance and an explicit worker-ready gate. GitHub CI, build, and responsive browser smoke tests passed for the PR head. These automated checks do not verify real Ollama/LM Studio installations, browser model downloads/inference, or STT/TTS on physical devices; those remain manual verification tasks.

## What is implemented

- `/models/local` lets a learner select Ollama or LM Studio, configure a loopback endpoint, check the runtime, list installed models, select one, and run a streaming text-inference test.
- Ollama uses `GET /api/tags` and `POST /api/chat` with NDJSON streaming.
- LM Studio uses the native `GET /api/v1/models` inventory (with a compatibility fallback to `GET /v1/models`) and `POST /v1/chat/completions` with SSE streaming.
- Requests are made directly by the browser to the user's local runtime; Avenra's server does not proxy the test prompt.
- Endpoint validation permits only `localhost`, `127.0.0.1`, and `::1` over HTTP(S). No LAN IPs, arbitrary URLs, port scans, credentials in URLs, or remote endpoints are accepted.
- The LM Studio token, if supplied, is held in component memory and is not persisted by this feature.
- A small first-party learning-skill registry can add a selected Avenra learning workflow to the local test prompt.
- After an explicit confirmation checkbox, Avenra can ask Ollama to pull a model through its local `/api/pull` endpoint.
- After explicit confirmation, Avenra can ask LM Studio to download a catalogue model or an exact Hugging Face model-repository URL through `/api/v1/models/download`, then poll its download-status endpoint. Quantization is selectable for Hugging Face repository downloads.
- Model download progress comes from the local runtime; Avenra does not proxy model weights or estimate free disk space.

## What is not implemented yet

- Local inference is not yet a selectable provider for the main Companion route.
- No automatic fallback to Vercel AI Gateway or any cloud provider exists.
- Avenra does not directly fetch or store model weights, manage model files, update, or delete models. It sends a user-approved download request to the selected local runtime.
- General Hugging Face Hub browsing/search is not implemented. One restricted public `model_search` MCP request is available through LM Studio as described below. A user can also provide an exact Hugging Face repository URL to LM Studio's local download API; the runtime handles the download. Not every Hugging Face repository or file format is compatible.
- Vision, image understanding, audio, STT, TTS, tool calling, structured outputs, and model-specific reasoning controls are not inferred from a model name and are not tested by this text-only adapter.
- Generic MCP server discovery and arbitrary MCP execution are not implemented. One fixed Hugging Face model_search MCP tool is available through LM Studio 0.4.0+.
- No model or conversation settings are persisted.

## Restricted MCP model search

When LM Studio 0.4.0+ is selected, Avenra exposes a separate Hugging Face model-search panel. It uses LM Studio's ephemeral MCP integration with the fixed server `https://huggingface.co/mcp` and the single allowlisted tool `model_search`. The learner supplies the query and presses Search. The query is sent to Hugging Face by LM Studio; no local file, session history, private account data, or Hugging Face token is included. LM Studio Server Settings must have **Allow per-request MCPs** enabled. This is a delegated, read-only MCP bridge, not a generic Avenra MCP host.

Official reference: [LM Studio MCP via API](https://lmstudio.ai/docs/developer/core/mcp).

## Setup

### Ollama

1. Install and start Ollama using its official setup instructions.
2. Download a model using the Ollama app, CLI, or Avenra's explicit model-download control. Example: `ollama pull qwen3:0.6b`. Model size and performance vary; this example is not a guarantee for any particular computer.
3. Keep the server bound to loopback. The default local API is `http://127.0.0.1:11434`.
4. If browser CORS blocks Avenra, configure Ollama's `OLLAMA_ORIGINS` to allow only `https://avenra-learn.vercel.app`, then restart Ollama. On Windows, set it as a user environment variable, quit Ollama from the system tray, and reopen it. Keep the default loopback bind; do not set `OLLAMA_HOST=0.0.0.0` or expose the runtime to your LAN. Do not use a wildcard origin for a public deployment.
5. Open Avenra → Models → Local AI, choose Ollama, and check the connection.

Official docs:
- [Ollama quickstart](https://docs.ollama.com/quickstart)
- [Ollama local API and CORS FAQ](https://docs.ollama.com/faq)
- [Ollama API reference](https://docs.ollama.com/api)

### LM Studio

1. Install LM Studio and download a compatible model through its model browser or Avenra's explicit model-download control.
2. Open the Developer tab and start the local server.
3. Keep **Serve on Local Network** disabled.
4. Enable CORS for Avenra's exact origin if required. If API authentication is enabled, enter the token in the page; it is not stored.
5. Enable **Allow per-request MCPs** only if you want to use the restricted Hugging Face model-search panel.
5. The default OpenAI-compatible endpoint is `http://127.0.0.1:1234`.

Official docs:
- [LM Studio local API server](https://lmstudio.ai/docs/developer/core/server)
- [LM Studio model download API](https://lmstudio.ai/docs/developer/rest/download)
- [LM Studio download status API](https://lmstudio.ai/docs/developer/rest/download-status)
- [OpenAI-compatible endpoints](https://lmstudio.ai/docs/developer/openai-compat)
- [LM Studio server settings, including CORS and authentication](https://lmstudio.ai/docs/developer/core/server/settings)

### Hugging Face models

Hugging Face is a model hub, not one universal local inference runtime. Avenra does not search the Hub or download model weights itself. For a compatible GGUF repository, you can enter the exact `https://huggingface.co/owner/repository` URL in the LM Studio download control; Avenra sends that URL to LM Studio's local download API. The runtime performs the download and stores the files. Check the model card, licence, format, quantization, file size, and hardware requirements first. Not every Hub repository or file format is compatible.

Official reference: [Hugging Face Transformers model loading](https://huggingface.co/docs/transformers/models).

## Browser and network security

A hosted Avenra page can request a local runtime only when the browser and local runtime permit it. This can require CORS configuration and browser local-network permission. Avenra does not ask the user to disable browser protections.

The runtime must remain on loopback. Do not expose the runtime to the public internet or local network for this feature. The page does not scan ports, access files, or invoke shell commands. The browser may still display permission or network-access prompts depending on browser version and policy.

## Privacy boundary

- Only the text entered into the local test and the selected learning-skill instructions are sent to the local runtime.
- The user chooses the runtime and model.
- A model download request is sent only to the explicitly selected local runtime after the user checks the confirmation box; the runtime then contacts its model source.
- The inference request is not sent to Avenra's remote Companion endpoint.
- The local runtime may keep its own logs or model cache according to its own settings. Avenra cannot control that.
- If the user chooses an Ollama cloud model or another remote model endpoint inside a runtime, the processing is no longer entirely local. Avenra currently blocks non-loopback endpoints, but users must also choose a genuinely local model within the runtime.

## Hardware guidance

Avenra's browser hardware signals are incomplete. They do not reveal exact free RAM, VRAM, model quantization, context allocation, thermal limits, or runtime offloading. The app must not promise that a model will run well based only on browser-reported memory or CPU count.

The developer's reported machine (Intel Core i3-2100, 12 GB RAM, no dedicated GPU) is a low-resource test target. It should not be used to claim universal compatibility. Measure actual load time, first-token latency, throughput, peak memory, and failure behavior on each target device.

## Acceptance matrix

| Capability | Current status | Evidence required before claiming complete |
|---|---|---|
| Loopback URL validation | Implemented in code | Unit tests pass in CI |
| Ollama model discovery | Implemented in code | Test against an installed local Ollama server |
| Ollama streaming text inference | Implemented in code | Test against an installed local Ollama model |
| LM Studio model discovery | Implemented in code | Test against an installed LM Studio server |
| LM Studio streaming text inference | Implemented in code | Test against an installed local LM Studio model |
| Ollama model pull | Implemented in code | Test a user-approved pull against a local Ollama server |
| LM Studio catalogue/Hugging Face download | Implemented in code | Test a user-approved download and status polling against LM Studio 0.4+ |
| Restricted Hugging Face MCP model search | Implemented in code | Verify against LM Studio 0.4+ and the real public Hugging Face MCP server |
| Main Companion provider switch | Not implemented | Consent, privacy review, model adapter integration, full E2E |
| Hugging Face Hub search | Not implemented | Direct exact-repository download is supported through LM Studio; Hub search and model metadata browsing remain separate work |
| Generic MCP host/client | Not implemented | Separate MCP host/client architecture and security review; the fixed Hugging Face `model_search` bridge is implemented separately |
| Vision/audio/tool calling | Not implemented by this adapter | Per-runtime/per-model capability checks and dedicated tests |
