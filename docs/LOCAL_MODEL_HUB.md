# Avenra Local Model Hub

## Supported local runtimes

### Ollama (desktop runtime)

The Local Model Hub can connect to an Ollama service bound to the user's own device at `http://localhost:11434`. It uses Ollama's local HTTP API to:

- list installed models (`GET /api/tags`),
- pull a model into the user's Ollama model store (`POST /api/pull`),
- run a chat completion locally (`POST /api/chat`).

Avenra does not download Ollama binaries or install the Ollama daemon. The user must install and start Ollama separately. The browser may require the user to allow the Avenra origin in Ollama's `OLLAMA_ORIGINS` setting, then restart Ollama. Do not expose port 11434 to the public internet. The UI restricts the configured service URL to localhost addresses.

Model tags are entered by the user and resolved by Ollama. Model sizes, memory requirements, availability, and licenses vary by model. The example `qwen2.5:0.5b` is only a starting point, not a guarantee of compatibility.

## Hugging Face browser runtime

The browser worker uses Transformers.js 3.8.1, loaded as an ES module from jsDelivr, and ONNX model repositories. It downloads model files from Hugging Face when the user selects Install, caches them using the runtime's browser cache, and performs text generation in a Web Worker.

The production Content Security Policy must allow the Transformers.js module origin (`cdn.jsdelivr.net`) in `script-src`, and Hugging Face model/config/tokenizer delivery hosts in `connect-src`. The current allowlist includes `huggingface.co`, its subdomains, `hf.co`, its subdomains, and the Xet model-file delivery subdomains. This is a network permission only: it does not proxy model files through Avenra or guarantee that every upstream repository is CORS-compatible.

Initial catalogue:
- `onnx-community/Qwen2.5-0.5B-Instruct` — recommended starting point for modest devices.
- `onnx-community/SmolLM2-135M-Instruct-ONNX-GQA` — fastest/lightest test option; weaker reasoning.
- `onnx-community/Qwen2.5-1.5B-Instruct` — stronger compact option; higher memory and download cost.

The approximate catalogue sizes are based on the upstream Q4 ONNX artifacts and can vary by selected backend and tokenizer/config files. Re-check upstream file sizes before release. Before public release, verify each repository's current model card, supported task, exact revision, license, file sizes, and hashes. The runtime attempts WebGPU with q4f16 and falls back to WASM CPU with q4. WebGPU support varies by browser, operating system, GPU, and driver. The UI does not guarantee that the device has enough free memory.

## Generation responsiveness

- Text generation streams decoded output to the page as it is produced, so learners can see the first words before the full response completes.
- The default generation budget is 96 new tokens. The learner can choose 64, 96, 160, or 256 tokens; longer answers necessarily take longer.
- The UI reports first-token latency and total generation time when the worker completes. Streaming improves perceived responsiveness; it does not increase the model's underlying token throughput.
- WebGPU uses the `q4f16` quantized path when selected; CPU/WASM uses `q4`. Hardware and model support vary, and WebGPU failures fall back to WASM.

## Storage and privacy

- Model weights are downloaded from the upstream publisher directly to the browser or Ollama installation.
- Inference requests are sent to the selected local runtime, not to an Avenra model proxy.
- Browser cache may be evicted by browser storage policies. Clearing site data removes cached browser models.
- Ollama manages its own model storage and removal; this UI currently lists and downloads models but does not yet expose an uninstall action.
- The browser runtime currently does not provide a complete model-size preflight, robust download resume, checksum verification, or a verified inventory of cached weight files. IndexedDB records successful loads, but a record cannot prove that the browser cache still contains every model file. The curated list is deliberately limited to model repositories with a Transformers.js text-generation path; arbitrary Hugging Face repositories, Safetensors, GGUF, vision-language, embedding, and speech models are not automatically interchangeable.
- Do not enter sensitive content on shared devices. Other software on the user's device may have access to local model files or prompts.

## Important compatibility boundary

Avenra is a web application. Its Hugging Face browser runtime can only run models supported by Transformers.js/ONNX and browser memory limits. It cannot directly load arbitrary PyTorch Safetensors, GGUF, or every Hugging Face repository. Ollama is the path for GGUF and other model formats supported by Ollama, but requires the separately installed local Ollama runtime.

## Verification gate

The code compiling is not proof of real inference. Before describing this feature as production-ready, verify on real devices:

1. Ollama connection, CORS configuration, model listing, model pull, interrupted pull behavior, and chat streaming.
2. Hugging Face model download, reload/cache behavior, CPU inference, WebGPU inference, and fallback.
3. Actual model repository task compatibility, model licenses, exact revisions, and SHA-256 integrity.
4. Memory pressure, long prompts, worker cancellation, unsupported browser, and mobile browser behavior.
5. Keyboard and screen-reader accessibility and clear user-facing model storage controls.

Do not call a model installed until model loading has completed. Do not describe browser cache as native or system-wide installation.

## Stream completion integrity

Ollama pull and chat streams are consumed as newline-delimited JSON. Avenra processes a final buffered record even if the stream does not end with a newline, surfaces upstream error records, and treats the operation as successful only after receiving Ollama's terminal pull status (`success`) or chat completion flag (`done: true`). A stream that closes early is reported as incomplete rather than as a successful download or inference.

This parser behavior is covered by unit tests for split transport chunks, trailing records, premature stream closure, upstream errors, and malformed JSON. These automated tests do not replace verification against an actual local Ollama installation or physical device.
