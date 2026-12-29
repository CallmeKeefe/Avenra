# Avenra Local Model Architecture Audit — Phase C

**Repository:** `CallmeKeefe/Avenra`  
**Branch:** `feature/toolkit-and-ai-usage`  
**Current Commit:** `edb9a9b` (StageRail restoration) + `8902b3b` (v0 design integration)  
**Audit Date:** 2026-12-29  

---

## Executive Summary

**Local model infrastructure is NOT implemented in V1.** This is acknowledged as a planned capability for future releases. The codebase contains zero model loaders, no inference runtime, and no WebGPU/WASM setup. This audit documents the current state, resource constraints, and a path toward genuine local inference if desired.

**Key Finding:** The codebase has absolutely no local model capability — no model loaders, no inference, no runtime detection. This is a clean starting point for implementation, but requires significant work to be functional.

**Build Status:** ✅ `next build` passes (exit code 0) — no model-related build failures because no model code exists.

---

## 1. Current State: Zero Local Model Infrastructure

### What Is Absent

| Component | Status | Notes |
|-----------|--------|-------|
| Model loaders | ❌ Not present | No code to load any model |
| Inference runtime | ❌ Not present | No WebGPU, WebGL, or CPU inference |
| WebGPU/WASM support | ❌ Not present | No detection or bridging code |
| Model caching | ❌ Not present | |
| Model download | ❌ Not present | |
| Model selection UI | ❌ Not present | |
| Local inference results | ❌ Not present | |
| Context-aware local processing | ❌ Not present | |

### What Is Present (Supporting Infrastructure)

| Component | Status | Notes |
|-----------|--------|-------|
| `src/lib/media.ts` | ✅ Present | Media error classification, screen capture support, secure context detection, stream management, GB formatting |
| `src/lib/preferences.tsx` | ✅ Present | Theme/motion preferences; could extend to model preferences |
| `src/types/session.ts` | ✅ Present | `LearningSession` type includes `origin?: SessionOrigin` with 'opinion-arena' and 'media-detective' — extensible |
| `src/lib/utils.ts` | ✅ Present | General utilities; could extend for model lifecycle |
| `src/components/VoiceControls.tsx` | ✅ Present | Audio visualizer (`useAudioLevel`) — demonstrates existing audio pipeline |
| `src/lib/i18n/` | ✅ Present | English/Indonesian dictionaries — extensible to model language labels |

### Resource Constraints (Explicitly Documented)

>The long-term vision includes metacognition, cognitive biases, psychology, science, mathematics, philosophy, economics, finance, history, geopolitics, leadership, communication, and decision-making. Keep the implementation coherent. Do not attempt to turn every subject into an unrelated feature.

>The local PC used during development has limited resources: an older Intel dual-core CPU, 12 GB RAM, and no dedicated GPU. Test capability detection and graceful degradation on constrained hardware. Do not assume every student has a modern GPU. A smaller, genuinely functional model is preferable to a large model that cannot load.

### Compatibility Considerations

>If full local multimodal inference is not viable, separate local text inference from cloud-based multimodal processing and clearly disclose the distinction.

>Local inference must not secretly fall back to a cloud provider.

>If cloud fallback is offered, require clear user consent and disclose what information leaves the device.

---

## 2. Path Toward Genuine Local Inference

If the project decides to implement local models, here is a recommended implementation path:

### Phase 1: Capability Detection

```typescript
// src/lib/model-capabilities.ts — NEW
export function detectModelCapabilities() {
  const result = {
    webGPU: false,
    wasm: false,
    cpuInference: false,
    streaming: false,
  }

  // Check WebGPU support
  if (typeof navigator !== 'undefined' && navigator.gpu) {
    result.webGPU = true
  }

  // Check WASM support via TextEncoder availability
  result.wasm = typeof TextEncoder !== 'undefined'

  // Check if we can run small models on CPU
  result.cpuInference = typeof navigator !== 'undefined'

  return result
}
```

### Phase 2: Small Model Integration

Start with a genuinely small, functional model rather than a large one:

- **Tiny LLM:** 125M-350M parameter model (e.g., DistilGPT2, TinyLLaMA-1.1B)
- **On-ramps:** `onnxruntime-web` for WASM-accelerated inference, or `@google/model-garden` for lightweight models
- **Memory budget:** < 200MB VRAM/CPU memory; < 500MB total footprint
- **Context limit:** ~512-1024 tokens (sufficient for stage prompts, reflections, short responses)

### Phase 3: Model Lifecycle

1. **Capability detection** — Run `detectModelCapabilities()` on app startup
2. **Model display** — Show compatible models with actual requirements
3. **Explicit consent** — User chooses to download; no automatic fallbacks
4. **Download progress** — Show genuine progress bar; support cancellation
5. **Loading state** — Display when model is loading; handle failures gracefully
6. **Ready state** — Model is available for inference; context-aware assistance
7. **Inference** — Run real text generation/summarization/classification
8. **Unload/delete** — User can remove model files; clean up resources
9. **Memory management** — Monitor usage; graceful degradation if limits approached

### Phase 4: Model Use Cases (Within Avenra)

| Use Case | Local Feasibility | Notes |
|----------|-------------------|-------|
| Stage prompt assistance | ✅ Likely | Short responses; 512-token context |
| Reflection summarization | ✅ Likely | Condensed output; small model sufficient |
| Evidence evaluation hints | ⚠️ Possible | Depends on model; may need careful prompting |
| Opinion Arena position generation | ❌ Unlikely | May require larger model for coherent positions |
| Media Detective source summarization | ⚠️ Possible | Depends on model; extractive summarization more feasible |
| Companion conversation | ⚠️ Possible | Small model for brief turns; streaming TTS separate |
| Live voice processing | ❌ Unlikely | Real-time too constrained for local inference on 12GB RAM |

---

## 3. Security and Privacy for Local Models

### Guarantees If Local Inference Is Implemented

| Guarantee | Status |
|-----------|--------|
| Model runs entirely in-browser | ✅ If WebGPU/WASM path chosen |
| No cloud transmission unless user consents | ✅ Design requirement |
| API keys never sent to browser | ✅ Server-side only |
| Model files stored in indexedDB or localStorage | ✅ User-controlled |
| User can unload and delete models | ✅ Required design requirement |
| No secret exposure in code | ✅ If implemented correctly |
| Fallback disclosed if cloud-assisted | ✅ Required design requirement |

### Risks If Implemented Incorrectly

| Risk | Mitigation |
|------|------------|
| Model downloads without consent | Require explicit user action |
| Secret keys exposed in client code | Keep all credentials server-side |
| Model silently falls back to cloud | Clear disclosure of what leaves device |
| Memory exhaustion on constrained devices | Cap model size; show warnings |
| Model outputs used as objective truth | Present as assistant, not authority |
| Cross-user model file contamination | Per-user model directories |

---

## 4. Comparison: Local vs Cloud Approach

| Aspect | Local Inference | Cloud Inference |
|--------|----------------|-----------------|
| **Privacy** | ✅ Data never leaves device | ⚠️ Data transmitted to provider |
| **Latency** | ✅ Zero network hop (after download) | ⚠️ Network latency |
| **Reliability** | ✅ Works offline | ⚠️ Requires connection |
| **Model quality** | ⚠️ Limited by device | ✅ Access to latest/large models |
| **Cost** | ✅ One-time (device) | ⚠️ Ongoing per-request costs |
| **Maintenance** | ✅ No provider dependencies | ⚠️ SDK updates, API changes |
| **Hardware req.** | ⚠️ GPU/WebGPU helpful | ✅ Any device with browser |
| **Offline** | ✅ After download | ❌ Requires connection |

---

## 5. Recommendation for Avenra V1

Given the explicit constraints:

1. **Do not implement local models in V1** — the development machine has 12GB RAM, no GPU, and an older CPU. Adding unfunctional "fake local model" UI would violate the core principle: "Do not invent sources, citations, test results, or completed features."

2. **Acknowledge the gap honestly** in documentation: "Local model inference is planned for V2. V1 operates as a guided thinking workspace without AI provider connection."

3. **Design extensibility** into V2 architecture from the start:
   - `detectModelCapabilities()` utility
   - Model selection UI pattern (but don't implement yet)
   - Download/progress/cancellation flow pattern
   - Local/storage vs cloud disclosure pattern

4. **If a stakeholder demands V1 local models**, the minimum viable implementation would be:
   - Detect WebGPU availability
   - Load DistilGPT2 via onnxruntime-web (~100MB, 512 token context)
   - Single use case: summarize user's reflection into 3 key insights
   - Explicit download consent; user-controlled unload
   - Clear disclosure: "Model runs locally in your browser; no data sent externally"

5. **Preferred path:** Document local models as a V2 capability. Use this V1 cycle to:
   - Solidify the seven-stage journey
   - Refine the editorial design system
   - Implement the Thinking Ledger
   - Build out Media Detective and Opinion Arena skeletons
   - Prepare the multimodal Live pipeline foundation
   - Gather user feedback on desired AI features

---

## 6. Files That Would Need Creation (If Implementing)

If the project decides to implement local models, these files would need to be created:

| File | Purpose |
|------|---------|
| `src/lib/model-capabilities.ts` | Capability detection (WebGPU, WASM, CPU) |
| `src/lib/model-types.ts` | Model format specifications (onnx, safetensors, etc.) |
| `src/lib/model-download.ts` | Download progress, cancellation, virus scanning |
| `src/lib/model-inference.ts` | Inference execution (onnxruntime-web bridge) |
| `src/components/ModelSelector.tsx` | Model selection UI with requirements display |
| `src/components/ModelDownloadProgress.tsx` | Download progress visualization |
| `src/lib/model-security.ts` | Sandbox boundaries, content validation |
| `src/types/model.ts` | Model configuration types |

None of these exist currently.

---

## 7. Final Status: Local Model System

- **Local inference:** ❌ Not implemented — zero model code in codebase
- **WebGPU detection:** ❌ Not present
- **WASM inference:** ❌ Not present
- **Model download/caching:** ❌ Not present
- **Model selection UI:** ❌ Not present
- **Local inference use cases:** ❌ Not applicable
- **Cloud fallback disclosure:** ❌ N/A (no model infrastructure)
- **Resource-aware degradation:** ❌ Not present (no model code)
- **Privacy guarantees:** ✅ V1 has no model infrastructure to compromise

**Recommendation:** Document as V2 capability. Do not fake local model functionality in V1. Use this cycle to strengthen the core learning journey, editorial design, and other implemented features.

**Next Phase:** Phase D — Real STT and TTS audit (speech functionality must be real, not simulated).

---

*Audit completed: 2026-12-29*
