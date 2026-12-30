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

Curated catalogue (not an unrestricted Hugging Face browser):
- `onnx-community/Qwen2.5-0.5B-Instruct` — recommended balanced multilingual starting point.
- `onnx-community/SmolLM2-135M-Instruct-ONNX-GQA` — ultra-light quick tests; weaker reasoning and language coverage.
- `HuggingFaceTB/SmolLM2-360M-Instruct` — small English-first model; Q4 is about 388 MB on CPU and Q4F16 about 273 MB on WebGPU.
- `onnx-community/Qwen2.5-Coder-0.5B-Instruct` — coding-practice specialist; Q4 about 862 MB on CPU and Q4F16 about 555 MB on WebGPU.
- `onnx-community/Qwen2.5-1.5B-Instruct` — higher-capacity general option; heavier memory and download cost.

The model picker supports search plus filters for fast/lightweight, balanced learning, stronger reasoning, coding practice, and approximate download-size bands. These labels are guidance, not benchmark claims. The SmolLM2 card describes the 360M family as primarily English, so Avenra's multilingual Qwen model remains the default recommendation for Indonesian-first use.

The approximate catalogue sizes are based on the upstream Q4 ONNX artifacts and can vary by selected backend and tokenizer/config files. Re-check upstream file sizes before release. Before public release, verify each repository's current model card, supported task, exact revision, license, file sizes, and hashes. The runtime attempts WebGPU with q4f16 and falls back to WASM CPU with q4. WebGPU support varies by browser, operating system, GPU, and driver. The UI does not guarantee that the device has enough free memory.

## Generation responsiveness

- Text generation streams decoded output to the page as it is produced, so learners can see the first words before the full response completes.
- The default generation budget is 64 new tokens. The learner can choose 48, 64, 96, or 160 tokens; longer answers necessarily take longer.
- The UI reports first-visible-text latency and total generation time when the worker completes. Streaming improves perceived responsiveness; it does not increase the model's underlying token throughput.
- WebGPU uses the `q4f16` quantized path when selected; CPU/WASM uses `q4`. Hardware and model support vary, and WebGPU failures fall back to WASM.

## Storage and privacy

- Model weights are downloaded from the upstream publisher directly to the browser or Ollama installation.
- Inference requests are sent to the selected local runtime, not to an Avenra model proxy.
- Browser cache may be evicted by browser storage policies. Clearing site data removes cached browser models.
- Ollama manages its own model storage and removal; this UI currently lists and downloads models but does not yet expose an uninstall action.
- The browser runtime currently does not provide a complete model-size preflight, robust download resume, checksum verification, or a verified inventory of cached weight files. IndexedDB records successful loads, but a record cannot prove that the browser cache still contains every model file. The curated list is deliberately limited to repositories with a Transformers.js text-generation path. Arbitrary Hugging Face repositories, Safetensors, GGUF, vision-language, embedding, and speech models are not automatically interchangeable. The current V1 Local Model Hub catalogue is text-generation only.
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
