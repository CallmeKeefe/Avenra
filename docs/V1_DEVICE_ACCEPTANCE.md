# Avenra V1 device acceptance checklist

This checklist separates automated regression coverage from tests that require a real browser, microphone, speaker, GPU, or mobile device. A green CI run does not prove that a model performs well on every device.

## Automated checks

The repository's CI and browser smoke suite should cover:

- Lint, TypeScript, unit tests, and production build.
- Mobile and desktop route loading without horizontal overflow.
- Local Model Hub controls remain interactive while the worker starts.
- The main Companion loads the browser-local model worker, streams its output, and does not call `/api/companion`.
- The seven-stage inquiry restores each selected stage after a reload.
- Guest session persistence, JSON export, and clear/delete behavior.
- Model catalogue filtering and local Companion prompt constraints.

## Real-device model evaluation

Run the same prompt set on each device and record:

| Field | Record |
|---|---|
| Device / OS / browser | Exact device and version |
| Available memory | Browser-visible estimate, if available; note that it is capped/inexact |
| Model and revision | Exact Hugging Face repository and revision |
| Runtime | CPU/WASM or WebGPU |
| Cache state | Cold download or warm cached load |
| First visible text | Measured seconds |
| Total generation | Measured seconds |
| Output quality | Correctness, reasoning, language, evidence discipline |
| Failure | Error, crash, memory pressure, or incomplete output |

Use a short Indonesian prompt, a short English prompt, a source-evaluation prompt, and a prompt asking the model to distinguish evidence from assumptions. Compare factual correctness and coaching quality, not speed alone. Small models can be fast while producing shallow or incorrect reasoning. Never present a model as accurate without evaluation evidence.

## Seven-stage learning journey

1. Start a guest inquiry and enter a clear question.
2. Record the initial understanding and assumptions.
3. Make an independent attempt before asking the Companion.
4. Add at least one source and a note explaining its relevance.
5. Record a counterargument or alternative explanation.
6. Apply an evidence label and explain why it fits.
7. Reflect on what changed, what did not, and what remains uncertain.

Reload after each stage. Confirm that the current stage and entered work return. Use export to inspect the saved session, then test deletion and confirm that it is no longer listed.

## Speech Studio (manual hardware test)

On a device with a microphone and speaker:
- Grant microphone permission only after the user explicitly chooses the microphone action.
- Test a short, non-sensitive sentence in each supported language.
- Confirm the transcript is visible and editable before using it.
- Test speech playback, pause/stop, and a second playback.
- Deny permission and confirm the UI explains the limitation without crashing.
- Verify that no audio is uploaded to an AI provider in the V1 local-only workflow.

Automated route smoke tests cannot prove real microphone capture, recognition accuracy, or speaker output.

## Evidence and Media Detective

- Verify that a submitted source opens and matches the cited publisher/title.
- Check that the evidence label reflects the strength and limitations of the source.
- Test conflicting sources and record uncertainty rather than forcing a conclusion.
- Confirm that the UI does not claim to detect whether text or media was AI-generated.
- Check that unsupported claims are marked as insufficient rather than presented as verified.

## Responsive and interruption checks

Repeat the inquiry and model workflow at phone, tablet, and desktop widths. Test reload during model loading, cancellation during generation, storage quota errors, denied persistent-storage permission, and browser cache eviction. Browser-managed downloads are not guaranteed to continue after the page is closed or suspended.

## V1 boundary

V1 uses browser-local Hugging Face ONNX text-generation models. It does not include Gemini Live, hosted AI providers, cloud model fallback, native background installation, cross-device model sync, or a guarantee of identical speed across devices.
