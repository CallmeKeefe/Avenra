# Live model catalogue and local runtime boundaries

## Discovery sources

Avenra's Model Explorer reads three live sources:

1. **Hugging Face Hub** — public model metadata from the Hub models API, fetched through a Vercel route with a short shared cache. Results use the Hub's opaque Link-header cursor; Avenra does not invent page numbers or decode cursor contents. The displayed Safetensors total is upstream metadata, not a promise of the exact download size for a selected quantization or file set.
2. **Ollama Library** — public model-family search results from https://ollama.com/search. Ollama does not document this page as a JSON API. Avenra parses its server-rendered search cards, caches the result briefly, and fails closed if the page structure changes. The page currently returns 20 results per search request; narrow the query or use the official search page to continue exploring. This is not a complete export of every model tag.
3. **Ollama Cloud API catalogue** — public model metadata from GET https://ollama.com/v1/models, filtered to entries the API marks visible and supported. This is a cloud API catalogue, not the complete Ollama Library and not proof that a model can be pulled locally.

Avenra does not mirror either public catalogue into a user database. Vercel's server-side fetch cache reduces repeated upstream requests; it does not store learner prompts, model weights, API keys, or user model installations.

## Installation and execution

### Hugging Face browser runtime

- The Model Explorer enables its browser install action only when the Hub metadata declares library_name = transformers.js and pipeline_tag = text-generation.
- The existing browser worker uses Transformers.js and ONNX-compatible model artifacts. It downloads the selected repository through the browser worker and runs text generation in the browser.
- Model metadata is not a compatibility guarantee. A gated, malformed, unsupported, or changed repository can still fail during load. The worker reports the failure rather than claiming success.
- Arbitrary PyTorch/Safetensors, GGUF, multimodal, embedding, STT, and TTS repositories are not automatically runnable by this text-generation worker. Speech tasks remain in Local Speech Studio with its own curated model/task support.
- The selected browser model is held by the worker for the current page session. Transformers.js may cache files in browser-managed storage; Avenra does not manage a durable system-wide installation inventory.

### Ollama

- Selecting an Ollama Library or Cloud catalogue entry opens Local Model Hub with the exact model identifier prefilled.
- The learner must explicitly press the local pull action. The browser contacts the user's Ollama daemon directly at a validated loopback address; model files remain managed by Ollama.
- The Ollama daemon must already be installed and running. Browser CORS settings may need to allow the Avenra origin. Do not expose port 11434 to the public internet.
- A public cloud catalogue entry is not guaranteed to be a valid local pull target. The local runtime response is authoritative; errors are shown to the user.
- Avenra does not install the Ollama application, expose a remote runtime, or silently fall back to a cloud provider.

## Capability and size labels

- Hugging Face task labels use declared pipeline metadata plus tags; tags may be incomplete or ambiguous.
- Ollama Library capabilities are limited to labels rendered by the upstream model search page (for example vision, tools, thinking, embedding, and audio). They are not independently benchmarked by Avenra.
- Ollama Cloud capability labels use the modalities and reasoning/tool metadata returned by the API.
- Ollama search's parameter-count labels (for example 27b) are not download sizes. Ollama entries are therefore excluded from GB size bands unless a future supported metadata source reports actual artifact size.
- Unknown size remains unknown. It is never treated as zero.
- Browser hardware hints are opt-in and approximate. Web pages cannot reliably inspect total free RAM, GPU VRAM, thermal limits, or competing application usage. No compatibility guarantee is made.

## Security and privacy

- Catalogue endpoints are fixed to public Hugging Face and Ollama origins. User-supplied remote URLs are not fetched.
- Model weights are fetched from their publishers or by the user's own Ollama runtime; Avenra does not proxy weights.
- Ollama pull and inference are direct to the user's loopback daemon using the existing loopback URL validation.
- No provider API key is requested or stored by this feature. Ollama Cloud model listing is public metadata only; actual cloud inference is not connected here.
- Do not send private files, learning-session history, or learner prompts to these catalogue endpoints.

## Verification status

Automated tests cover the Hugging Face cursor route and validation, Ollama Cloud catalogue response filtering and upstream failures, Ollama Library search bounds and HTML card parsing, plus the existing application suites. GitHub Actions CI passed on code head c3553d9d50c1762cbfda9831602f0dde4cd0b05e: lint, TypeScript typecheck, all 15 test suites / 194 tests (including all three new catalogue route test files), and the Next.js production build.

These checks do not substitute for manual verification on real browsers/devices. Before calling the model feature fully production-ready, verify:
- a compatible Hugging Face model download, CPU inference, WebGPU inference where available, cache/reload behavior, and an unsupported/gated model error;
- Ollama connection, CORS setup, pull progress, failed pull, installed-model refresh, and chat streaming on an actual local daemon;
- mobile memory pressure, cancellation, offline/network interruption, screen-reader and keyboard behavior;
- upstream model cards, licenses, exact revisions, and file hashes for any curated or recommended model.

Do not claim every Hugging Face or Ollama model can be installed or run by Avenra. The catalogues are broader than the supported execution runtimes.
