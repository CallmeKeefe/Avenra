---
name: avenra-local-ai
description: Implement or audit Avenra's optional local model runtime adapters, local inference UI, model privacy boundaries, and hardware compatibility.
---

# Avenra Local AI Skill

## Required product constraints

- Local AI is an optional post-V1 capability; the guest-first core must continue working without it.
- Keep the main Companion provider unchanged until a separate provider-switch acceptance review.
- Never silently fall back to a cloud provider.
- Never call remote hosts from this local runtime adapter.
- Only permit explicitly configured loopback endpoints: localhost, 127.0.0.1, and ::1.
- Do not scan ports or execute shell commands from the web app.
- Keep tokens and prompts out of localStorage, cookies, URLs, analytics, and logs.
- Treat local model output as untrusted and potentially incorrect.
- Never claim a model supports vision, audio, tool calling, or reasoning controls unless verified.
- Do not automatically download large model weights.

## Implementation workflow

1. Read `docs/LOCAL_AI.md`, `DECISIONS.md`, `ARCHITECTURE.md`, and `docs/SECURITY.md`.
2. Verify current official runtime API docs and installed runtime versions.
3. Keep provider adapters separate; do not assume Ollama and LM Studio have identical APIs.
4. Validate loopback origins before making any request.
5. Use injected fetch functions for unit tests.
6. Test malformed responses, unauthorized access, unavailable runtimes, cancellation, invalid models, and streaming parser edge cases.
7. Run real integration tests only when the corresponding local runtime is available; label unrun tests as blocked.
8. Update the acceptance matrix and AI disclosure.

## Do not

- Add OAuth or account persistence as a side effect.
- Expose local runtime ports publicly.
- Store provider tokens persistently.
- Send user files or session history without explicit selection.
- Claim the main Companion is local merely because the playground is local.
