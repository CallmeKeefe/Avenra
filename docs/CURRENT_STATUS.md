# Avenra V1 — current release status

**Snapshot date:** 1 January 2027  
**Application release SHA:** [5fcdf344421e948ba7a32e3fd0b47ca9a268be46](https://github.com/CallmeKeefe/Avenra/commit/5fcdf344421e948ba7a32e3fd0b47ca9a268be46)  
**Production:** [avenra-learn.vercel.app](https://avenra-learn.vercel.app)  
**Vercel deployment:** [dpl_HDCL1chTQcEDF9f69A4EUTcALamz](https://vercel.com/stevenkeefe/avenra/HDCL1chTQcEDF9f69A4EUTcALamz) — READY, exact source SHA match.

This file is the authoritative release snapshot. It separates repository state, production deployment, automated tests, hosted-browser checks, and physical-device acceptance. A READY deployment or visible page is not proof that every integration works.

## 1. Repository, deployment, and automated checks

- **Application release source:** 5fcdf344421e948ba7a32e3fd0b47ca9a268be46. Application PRs #80–#84 are merged; PR #85 is the documentation-only release snapshot update.
- **Production:** Vercel deployment dpl_HDCL1chTQcEDF9f69A4EUTcALamz is READY and aliases avenra-learn.vercel.app. Vercel metadata confirms the exact application release SHA above.
- **CI:** [run #53119289696](https://github.com/CallmeKeefe/Avenra/actions/runs/53119289696) passed on the exact application release SHA: **32/32 Jest suites, 309/309 tests**, and **30/30 responsive route/viewport checks** (15 mobile and 15 desktop).
- **Dependency audit:** that CI run reports npm audit **0 info, 0 low, 0 moderate, 0 high, 0 critical, 0 total advisories** at scan time. This is an advisory-database snapshot, not a guarantee that future advisories will remain zero.
- **CodeQL:** [run #53119289785](https://github.com/CallmeKeefe/Avenra/actions/runs/53119289785) completed successfully on the exact application release SHA.
- **Secret scanning:** [Gitleaks run #53119289691](https://github.com/CallmeKeefe/Avenra/actions/runs/53119289691) completed successfully on the exact application release SHA.
- **PR risk review:** PR #84's [automated audit #53119048327](https://github.com/CallmeKeefe/Avenra/actions/runs/53119048327) recommended REVIEW with no automated blockers. This is advisory automation, not a security certification.
- **Production headers:** live responses include a baseline CSP, HSTS max-age=63072000, X-Frame-Options: SAMEORIGIN, X-Content-Type-Options: nosniff, and Referrer-Policy: strict-origin-when-cross-origin. CSP still permits unsafe-inline and wasm-unsafe-eval; it is not a strict nonce-based CSP.
- **Storage/privacy:** learning sessions are stored locally in browser IndexedDB. V1 has no account backend, server-side session database, cloud sync, or claim of encryption at rest.

## 2. Production route and API verification

Tests used direct production HTTP/API requests or isolated hosted browsers. They did not use the project owner's computer, credentials, or personal learning data.

- **Page routes:** **20/20** checked production paths returned HTTP 200: /, /think, /arena, /detective, /investigate, /reflect, /companion, /live, /connectors, /connectors/github, /models, /models/local, /models/local/runtime, /models/local/speech, /models/explore, /dashboard, /library, /preferences, /privacy, and /about.
- **Hugging Face discovery:** /api/models/huggingface?search=Qwen returned HTTP 200, 30 model records, and a next-page cursor.
- **Ollama Library discovery:** /api/models/ollama-library?search=llama returned HTTP 200, 20 model records, hasMore=true, download counts, tag counts, and parameter-size labels. PR #84 repaired a parser regression caused by Ollama changing model-card links to relative /library/{slug} paths. This endpoint currently returns the first results page and reports that more are available; complete pagination is not established.
- **Ollama public API catalogue:** /api/models/ollama returned HTTP 200 and 29 catalogue entries. This catalogue is separate from a local Ollama runtime installed on a learner's computer.
- **Model size boundary:** Hugging Face size filtering uses source-reported Safetensors totals where available. Ollama Library search provides parameter-size variants, not verified download bytes; those results must not be presented as exact download sizes.

## 3. Learning workflow and Companion evidence

- **Seven-stage journey:** CI browser tests check stage restoration after reload, IndexedDB persistence, JSON export, and clearing.
- **Honest no-source outcome:** PR #80 added an explicit Investigate outcome for “I could not find a relevant source”. The learner must record an investigation question and working note; they do not need to invent a source to continue.
- **Insufficient Evidence:** Verify permits this label with a written justification and an explicit no-source acknowledgement. CI completes the flow, advances to Reflect, reloads Investigate and Verify, and confirms both no-source flags persist. Missing evidence is not represented as proof that a claim is false.
- **Companion context privacy:** the saved-work checkbox is **off by default**. CI verifies that the synthetic saved inquiry note and both no-source flags reach the browser-local Companion worker only after explicit opt-in. The propagation regression uses a deterministic worker stub; it does not prove that a real model reliably understands or reviews an entire notebook.
- **Export and deletion:** CI exports the synthetic inquiry and clears local sessions through Preferences. A separate isolated production-browser profile showed 0 stored locally after cleanup and an empty Library.
- **Real-model smoke tests:** an isolated hosted browser completed one short CPU/WASM generation with onnx-community/SmolLM2-135M-Instruct-ONNX-GQA in Local Model Hub (about 4.1 seconds total, 0.9 seconds to first visible text). A separate Companion browser check loaded SmolLM2 135M and produced one generic local coaching reply. These are individual smoke tests, not model-quality benchmarks or target-device acceptance.
- **WebGPU:** the hosted test browser exposed no usable WebGPU adapter and selected CPU/WASM. This says nothing definitive about the project owner's GPU.
- **Manual Verify caveat:** the hosted-browser manual click-through of the evidence-label selector was inconclusive. The automated Playwright regression on the merged application release commit is the accepted evidence for the no-source/Insufficient Evidence transition.

## 4. Model and runtime implementation boundaries

- The Model Explorer provides cursor-paginated Hugging Face discovery, separate Ollama Library search and Ollama Cloud catalogue views, capability filters, and size filters.
- The Local Model Hub has a curated browser-ONNX execution catalogue; it is not a universal installer for every Hugging Face repository or model format.
- Local Model Hub includes code paths for local Ollama /api/tags model listing, /api/pull progress, and /api/chat streaming. The parser/stream helpers have unit tests. A live end-to-end lifecycle on the project owner's PC remains unverified.
- The local speech studio includes model-loading paths, but actual speech recognition and synthesis quality, Indonesian/English samples, and physical microphone/speaker operation have not been accepted on the target device.
- BYOK is **not implemented in V1**. The main Companion uses a browser-local ONNX text-generation model; there is no hosted Companion provider or automatic cloud fallback. /api/companion remains deliberately disabled for V1.
- The public GitHub connector returned metadata and a README preview for one public repository. Private GitHub OAuth, Gmail, Drive, Discord, and other account-level integrations are not established.

## 5. Security, privacy, and release limitations

- Automated baseline includes npm advisory checks, CodeQL for JavaScript/TypeScript and GitHub Actions, Gitleaks change/history scanning, and Dependabot.
- No independent penetration test or formal security certification is established.
- The CSP is compatibility-oriented and allows inline scripts and WASM evaluation.
- IndexedDB contents are not claimed to be encrypted at rest. Do not use sensitive student data.
- Browser model files and the runtime are downloaded from their publishers/CDN; those are external network dependencies.
- Live capture is not a complete real-time AI media-understanding service. Capture/recording, speech, and device-specific behaviour still need target-device verification.
- No million-user capacity, measured learning gains, full WCAG conformance, universal model compatibility, school endorsement, or guaranteed competition result is established.

## 6. Remaining acceptance work — issue #37

Issue [#37](https://github.com/CallmeKeefe/Avenra/issues/37) remains open. Do not close it until evidence is attached for the remaining criteria:

1. Test Hugging Face ONNX downloads, cache restoration, cold/warm load, CPU/WASM/WebGPU inference, and Companion on the intended PC. Record model revision, backend, free memory, latency, output quality, and failures.
2. Test local Ollama connection/refresh, model pull, streaming chat, cancellation, and error recovery on a computer with Ollama installed and browser-origin access configured.
3. Verify catalogue task, license, runtime, and size metadata against upstream model cards/configuration; preserve unknown values rather than infer them.
4. Test actual STT/TTS model loading, transcription, synthesis, Indonesian/English samples, and real microphone/speaker permission flows.
5. Test real-model Companion review of saved Avenra work for evidence-grounded usefulness and limitations. Current CI verifies context propagation through a deterministic stub only.
6. Complete keyboard, screen-reader, zoom, reduced-motion, and assistive-technology review.
7. Conduct any student usability work only with appropriate adult/school approval, informed consent, and minimal non-identifying data. Do not claim learning gains from a small formative test.
8. Run workload-specific load and recovery tests before making capacity or availability claims.

**Recording recommendation:** present Avenra as a guest-first learning prototype with a verified seven-stage workflow, an honest Insufficient Evidence path, local-first storage, and tested model-discovery APIs. Demonstrate a real model only after it has loaded and generated on the actual recording computer. Clearly label unverified local speech, Ollama runtime lifecycle, connectors, and target-device model support.

