# Avenra — Current Verified Status

**Snapshot date:** 30 December 2026 (WIB)  
**Repository:** [CallmeKeefe/Avenra](https://github.com/CallmeKeefe/Avenra)  
**Main commit:** `806fa81b6fc555b4b0ae8d1b54865769d682fb30`  
**Latest production deployment:** `dpl_HUKqPSU58WaMBk66TZdQ5WrMtyDA` — **READY**  
**Deployment URL:** https://avenra-lodesjxoj-stevenkeefe.vercel.app  
**PR #51:** [merged](https://github.com/CallmeKeefe/Avenra/pull/51)

This file is the authoritative current status snapshot. Older dated entries in `STATE.md`, `docs/PRODUCT_ROADMAP.md`, and `docs/RELEASE_READINESS_AUDIT.md` are historical records and must not override this file.

## Verified delivery

- PR #51 merged as squash commit `806fa81b6fc555b4b0ae8d1b54865769d682fb30`.
- PR #51 exact-head CI passed: npm security audit, lint, TypeScript, unit tests, production build, Chromium installation, responsive browser smoke tests, and the dependency-remediation candidate validation.
- PR #51 automated PR risk audit passed.
- Post-merge CI on `main` passed.
- Vercel produced a production deployment for the exact `main` SHA and reported it as **READY**.
- PR #51 clarifies the distinction between desktop runtimes and model weights, adds a bilingual setup guide, gates Hugging Face browser-model actions on the worker-ready handshake, and adds browser smoke coverage for the fail-closed state.

## Product capability status

| Area | Current status | What must not be claimed |
|---|---|---|
| Guest-first learning workspace | Implemented; no account required | No cross-device sync or cloud backup |
| Learning sessions | Browser IndexedDB on this device; export and clear/delete controls | Not a server database |
| Seven-stage learning journey | Implemented in the application | Learning impact is not yet validated by a supervised study |
| Thinking Ledger, Opinion Arena, Media Detective, Dashboard | Implemented; their data is grounded in learner sessions and curated learning content | Media Detective is not an AI-content detector |
| Teach Avenra | Explicit browser-local preferences | Not a durable psychological profile or account memory |
| AI Companion | Server route and streaming client exist; production generation remains unavailable/unverified after a provider HTTP 403 | Do not claim reliable live AI replies until a successful production response is verified |
| Live microphone, camera, screen | Browser capture/preview surfaces | Not Gemini Live, not real-time AI understanding |
| Gemini Live / multimodal AI | Not implemented | Do not list as a working feature |
| Ollama / LM Studio | Local runtime discovery, user-approved downloads, and text-inference paths exist in code; PR #51 improves setup and honest state reporting | Real installations, downloads, and inference are not verified on physical devices |
| Hugging Face browser model path | Browser-worker ONNX path exists; actions wait for the worker-ready handshake | Not a native desktop installer; real-device inference remains unverified |
| STT / TTS | Separate browser-worker paths exist | Real microphone/speaker transcription and synthesis are not verified |
| MCP | Restricted Hugging Face model-search bridge via LM Studio is documented | Not a generic MCP host or arbitrary connector marketplace |
| Accounts, cloud memory, sync, OAuth | Prototypes or disabled routes; not active product capabilities | Do not claim sign-in, long-term memory, OAuth import, or cloud sync |
| Analytics | Deliberately absent from V1 | Do not add tracking without an explicit product/privacy decision |

## Security and infrastructure findings

- The deployed CSP is a baseline policy, not a strict nonce-based CSP. It retains `unsafe-inline` for the current static Next.js setup.
- The obsolete `eslint` key in `next.config.js` is being removed in the follow-up maintenance PR; lint remains an explicit CI step.
- Vercel build output previously reported an unknown npm `cache-dir` setting. No matching tracked repository configuration or project environment-variable name was found in this audit. Treat this warning as unresolved until the build environment source is identified.
- npm also reported an install-script review warning for a transitive watcher package. Review the dependency and its install script before changing the install allowlist.
- `better-auth`, `drizzle-orm`, `pg`, and `@types/pg` are declared in package metadata, but code search did not find active source imports. Do not remove them without a dedicated package-lock regeneration and full CI run.
- Vercel project metadata contains database and object-storage integration environment variables across deployment environments. Their values were **not read or decrypted** in this audit. Code search did not find matching application references. Their presence does not prove the application uses those services. Review ownership, scope, and revocation with the project owner before changing them; this audit did not modify credentials or environment settings.
- No analytics, database, object-storage, billing, or provider configuration was changed by PR #51 or this maintenance branch.

## Remaining release gates

### P0 — Verify real user paths
1. Obtain a successful production Companion response or keep the unavailable state explicit.
2. Test Ollama and LM Studio installation, model discovery, approved download, inference, cancellation, and recovery on supported physical devices.
3. Test Hugging Face browser-worker model loading and inference on supported browsers and constrained hardware.
4. Verify STT/TTS end-to-end with real microphone and speaker hardware.
5. Run the complete learning journey on production, including reload recovery, export, and deletion.

### P1 — Product quality and security
6. Complete manual accessibility and mobile usability reviews.
7. Conduct supervised student usability evaluation; do not claim measured learning gains without evidence.
8. Review the Vercel environment-variable inventory and remove or narrow unused integrations only with owner approval.
9. Trace the npm `cache-dir` warning to its source and resolve the transitive install-script warning through a documented dependency decision.
10. Regenerate the dependency lockfile before removing any apparently unused packages.

### P2 — Scale and operations
11. Run load, concurrency, soak, and failure-recovery tests against a defined workload.
12. Measure latency for the intended Indonesian user base.
13. Define operational limits, incident response, and rollback procedures.
14. Do not claim one-million-daily-active-user capacity until measured tests support it.

## Release decision

Avenra has a successful current production deployment and passing automated CI, but it is **not yet fully production-verified or scale-certified**. The remaining gaps are real provider/device validation, accessibility and student evaluation, and operational load testing. A green build is not proof that every integration works.
