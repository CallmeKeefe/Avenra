# Architecture and Product Decisions

## D-001 — Metacognition-first product

**Status:** Accepted

Avenra's core is independent reasoning and metacognitive reflection. Claim verification supports the learning process but is not the whole product.

## D-002 — One responsive web application

**Status:** Accepted for MVP

Build one responsive web application before considering native applications. This reduces implementation and testing scope.

## D-003 — Claude Code as primary coding agent

**Status:** Accepted

Claude Code is the primary implementation agent. Other coding agents may be used for independent review or alternative tasks, but simultaneous edits to the same branch should be avoided.

## D-004 — Editorial Intelligence visual identity

**Status:** Accepted

Use a restrained, typography-led, academic/research-oriented interface.

## D-005 — Vercel deployment target

**Status:** Accepted

Target Vercel for hosting. Do not create paid resources or add integrations without explicit approval.

## D-006 — Local-first initial persistence

**Status:** Accepted — browser IndexedDB, device-local only (2026-12-29)

Learning sessions and stage answers are stored in IndexedDB in the current browser profile on the current device. The implementation includes JSON export and clear/delete controls. Data is not uploaded by default; selected inquiry fields are sent only when the learner explicitly attaches them to a Companion message. Sessions are not synced or backed up. Browser site-data clearing, private browsing, storage eviction, or changing devices/browsers can make sessions unavailable. Companion threads remain tab-memory-only. This decision does not approve accounts, cloud databases, server-side persistence, or synchronization; those remain under D-018.

## D-007 — No definitive bot/AI-content detector

**Status:** Accepted

Avenra may teach provenance and media-literacy evaluation but must not label accounts or content as AI-generated/bot-operated without strong, validated evidence.

## D-008 — No account required for core use

**Status:** Accepted for MVP

A student can start and complete a core session without an account. Guest mode is a first-class path, not a degraded mode. Accounts, cloud sync, and guest-to-account migration are later features requiring consent and child-privacy review.

## D-009 — Four-state provisional evidence labels

**Status:** Accepted

Evidence assessment uses exactly four provisional labels — Supported, Contradicted, Mixed / Contested (one label), Insufficient Evidence — applied to narrow claims, not to people or whole topics. Absence of evidence is not evidence of absence, and duplicate copies of a source are not independent corroboration.

## D-010 — English and Indonesian as first-class languages

**Status:** Accepted for MVP

English and Indonesian support the core workflow from the start. Indonesian copy requires human review by a competent speaker before release; strings are externalized rather than treated as a translation afterthought.

## D-011 — Manual source path is a complete fallback

**Status:** Accepted for MVP

If reliable automated retrieval is not implemented, a transparent manual-source workflow satisfies MVP evidence requirements. Automated retrieval, if adopted later, requires provenance, abuse controls, and evaluation of retrieved-source quality.

## D-012 — Local AI is deferred out of V1

**Status:** Historical V1 scope decision; the curated local text-model path was later approved by D-026 (2026-12-31).

At the time this decision was recorded, offline inference and model downloads were excluded from V1. D-026 supersedes that exclusion only for a narrow, optional browser-local ONNX text-generation path and separately labelled local-runtime adapters. The broader constraints in this decision remain: the feature is optional, hardware-aware, and must not claim that all devices can run all models or that local models cannot hallucinate.

## D-013 — No analytics or tracking in V1

**Status:** Accepted

The default is no analytics, advertising, or third-party trackers. Any future metric requires a documented need, minimization, and disclosure.

## D-014 — Seven-stage conceptual model as product standard

**Status:** Accepted

The learning workflow is Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer (seven stages). This supersedes any six-stage terminology, which is historical context only. Codified in `docs/PRODUCT_SPEC_V1.md` §4 and OQ-3.

## D-015 — Hybrid interaction model

**Status:** Accepted

Avenra combines a guided learning journey with a flexible research notebook.

- The seven stages (Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer) remain the canonical learning framework.
- Students may revisit, skip, or combine stages when pedagogically appropriate.
- Avoid unnecessary stage locks or rigid linear progression.

## D-016 — Three-dimensional success measurement

**Status:** Accepted

Evaluate Avenra through three dimensions:

1. **Independent reasoning** — the student forms and records their own position, rationale, and confidence; the AI coaches but does not replace student thinking.
2. **Evidence literacy** — the student inspects sources, applies provisional evidence labels (Supported, Contradicted, Mixed / Contested, Insufficient Evidence), and justifies each label with cited sources.
3. **Retention and transfer** — the student applies the process to a new, unfamiliar task without AI assistance; transfer is the key independence indicator.

Engagement, session duration, and time spent are not learning-outcome metrics.
Define future evaluation around demonstrated learning outcomes, not usage volume.

## D-017 — Vercel AI Gateway for Companion (remote AI provider)

**Status:** Historical prototype decision; superseded as the active V1 Companion runtime by D-026 (2026-12-31).

Companion generates replies through Vercel AI Gateway using the Vercel AI SDK, server-side only, with an allowlisted set of models (Claude Haiku 5.5 default, Claude Sonnet 5.5, GPT 5.4 Mini). The deployed app authenticates with the Vercel deployment's OIDC token; no provider secret is exposed to the browser. Local AI remains deferred (D-012) and conversation storage remains unresolved (D-006), so threads stay in tab memory. Gateway billing must be enabled on the Vercel team before live replies can be generated; until then the API fails closed with a safe provider-unavailable error. This resolves OQ-1 for the prototype, not the longer-term provider comparison. This server-side path is no longer active in competition V1: `POST /api/companion` returns HTTP 410 (`disabled_for_v1`), and the current Companion does not fall back to a hosted provider. Retain this decision as implementation history only.

## D-019 — Personal memory and knowledge graph

**Status:** Accepted (owner approved the architecture on 2026-12-24 via chat; implementation not started). Storage/account architecture (D-018) remains Proposed; D-006 separately approves only local browser IndexedDB for learning sessions. No personal memory is stored yet.

Avenra's personal memory is an explicit, opt-in, source-linked knowledge layer — never a hidden neural replica, fine-tune, or inferred personality model. The approved architecture in `docs/MEMORY_ARCHITECTURE.md` covers:

- **Layers:** explicit preferences, working context, episodic, semantic, project and learner-approved summaries — all source-linked.
- **Record schema:** ID, content, type, source and source reference, created/last-confirmed timestamps, validity status, confidence/uncertainty, scope, permission (`companion_allowed` / `companion_blocked`), expiry, relationships and correction history.
- **Controls:** inspect, correct, exclude from Companion, mark outdated, set expiry, pause automatic memory, inspect conflicts, review summaries, inspect sources, export, and verified deletion.
- **Compaction:** structured summaries proposed for approval, originals kept where permitted, no invented details, unsourced sentences rejected or flagged.
- **Companion context rules:** only explicitly permitted, active records in scope; abstain when memory is missing; never send the whole knowledge graph.
- **Evaluation before reliability claims:** LongMemEval-referenced tests for retrieval, temporal reasoning, changed preferences, contradictions, project separation, abstention, source attribution, excluded and deleted records.

**What this approval does not do:** it does not approve D-018 (accounts/database/sync) or D-020 (connectors), and does not make `/memory` functional. Any memory implementation requires a separate approved storage/persistence decision and privacy review.

---

## Decisions proposed for owner approval (NOT accepted)

The 2026-12-24 Phase 1 pass designed prototype screens for these areas but implemented none of the underlying systems. D-018 and D-020 remain proposals; D-019 was accepted by the owner on 2026-12-24 and recorded above.

### D-018 — Account, database and sync architecture (Proposed)

**Status:** Proposed — not approved; no provider selected.

Guest use remains first-class. A future account layer would require an explicit choice of authentication and database provider(s), a documented data model (see `docs/MEMORY_ARCHITECTURE.md` §3), retention/deletion behaviour, export format, child-privacy review and security review. Trade-offs such as server PostgreSQL, Supabase or local Markdown files are listed in `docs/MEMORY_ARCHITECTURE.md` §8. Browser-only IndexedDB is already selected for learning sessions under D-006; it does not provide accounts, cloud persistence, or sync. `/account` is a disabled design prototype only.

### D-020 — Connector OAuth and imported-data retention (Proposed)

**Status:** Proposed — not approved; no connector is wired.

Start with user-initiated exports (ChatGPT/Claude/Gemini) and Markdown/document files; OAuth providers (Gmail, Drive, GitHub, Discord) require minimum scopes, explicit consent, revocation and retention rules; WhatsApp Business and WeChat are documented as unavailable for personal chat history; no credential collection, scraping or hidden background collection. Full matrix in `docs/CONNECTOR_CAPABILITIES.md`. `/connectors` is a capability registry and design prototype only.

---

## D-021 — Dare to Start: action-first learning and real-world transfer

**Status:** Accepted (owner direction, 2026-12-27)

Avenra must combine theory, metacognition, and evidence evaluation with practical use in everyday life. The product should help learners take a small, safe, ethical first step before they feel perfectly ready, learn from mistakes and feedback, and try again. The seven-stage journey remains canonical; Reflect and Transfer should bridge to one specific real-world action where appropriate. Critical thinking is a tool for proportionate decisions and action, not endless hypothetical analysis or perfectionistic delay. The working term "preparation trap" describes self-improvement activity that displaces practice; it is not a clinical diagnosis or established named bias. Avenra must not optimize for time-on-site, streaks, compulsive check-ins, or performative discipline. Feedback should be evaluated rather than automatically accepted or dismissed; distinguish constructive criticism from ridicule or status-based discouragement without assuming all disagreement is crab mentality. Actions must be safe, age-appropriate, ethical, lawful, and proportionate. See `docs/DARE_TO_START.md` for the product and model behavior contract.

---

## D-024 — MCP integration

**Status:** Proposed — technical compatibility and security review required

Avenra should evaluate becoming an MCP-capable host/client and potentially exposing a narrowly scoped read-only MCP server. MCP is distinct from Avenra skills and plugins. No MCP client or server is implemented by this decision.

Before implementation, select an official SDK line compatible with the current Next.js, Node, and TypeScript toolchain; define remote transport, local-bridge requirements, per-server and per-tool permissions, credential handling, data minimisation, prompt-injection defenses, revocation, and integration tests. Do not claim MCP support until a real server/client protocol test passes.

---

## D-025 — Restricted Hugging Face MCP bridge through LM Studio

**Status:** Accepted for a narrow, read-only local-AI workflow (owner authorization on 2026-12-29)

Avenra may delegate one public Hugging Face model-search MCP request to LM Studio 0.4.0+ using its ephemeral MCP API. This is not a generic Avenra MCP host/client.

- The MCP server is fixed to `https://huggingface.co/mcp`.
- The only allowlisted tool is `model_search`.
- The user explicitly enters and submits the public search query.
- The request does not include local file attachments, session history, private account data, or Hugging Face credentials; LM Studio request storage is disabled.
- The UI discloses that the query is sent to Hugging Face and requires LM Studio's "Allow per-request MCPs" setting.
- No arbitrary server URL, tool name, or write-capable MCP integration is allowed.
- Real runtime verification against LM Studio 0.4.0+ remains required before claiming end-to-end completion.

D-024 remains Proposed for a future generic Avenra MCP host/client, with separate SDK compatibility and security review.


## D-026 — Browser-local Companion and curated model runtimes

**Status:** Accepted for competition V1 (owner-directed implementation scope, 2026-12-31).

V1's active Companion path is browser-local: a selected, supported ONNX text-generation model runs inside a browser Web Worker through Transformers.js. The model catalogue is curated for that execution format; it is not a universal Hugging Face installer. The browser fetches the inference runtime from jsDelivr and model assets from Hugging Face after an explicit load action. Prompts are passed to the local worker and are not sent to Avenra's server or a hosted model provider by this path.

The Local Model Hub also exposes separate optional adapters for a learner-installed Ollama or LM Studio service on loopback. Those runtimes are not installed by Avenra and are not the same path as the browser ONNX worker. When a learner explicitly selects one of those adapters, the prompt is sent to that user's configured local service.

**Scope and exclusions:**
- No hosted AI Gateway/provider fallback; `POST /api/companion` remains disabled with HTTP 410 (`disabled_for_v1`).
- No arbitrary Hugging Face repository installation or automatic format conversion. GGUF, arbitrary Safetensors, and non-ONNX formats require a compatible separate runtime.
- No claim that the curated browser Companion catalogue provides vision, general audio understanding, STT/TTS, embeddings, or tool-calling.
- Speech Studio is a separate local STT/TTS workflow and must be evaluated independently.
- No account, cloud memory, session upload, remote inference proxy, BYOK credential storage, or automatic cloud fallback.

**Verification boundary:** automated CI and mocked browser-worker tests do not prove real-device inference. Before claiming a device/runtime as supported, record browser/OS/device, model revision, download/load/inference result, WebGPU or CPU/WASM backend, cold/warm latency, memory/storage pressure, cache restoration, cancellation, and error recovery. Speech requires real microphone/speaker acceptance and English/Indonesian sample testing. Issue #37 tracks model discovery and runtime acceptance; unresolved worker-startup symptoms must remain visible until reproduced and fixed.

**Rationale:** maintain a guest-first, privacy-preserving core and use AI as optional coaching rather than an answer authority. Keep hardware limits explicit and focus the V1 demo on the seven-stage learner-owned reasoning flow.

## Implementation notes (not new product decisions)

- **Fourth position outcome ("suspended judgement"):** `PositionShift` gained `suspended` (alongside changed/refined/retained) so Opinion Arena can record "the evidence is not enough yet" honestly. Reflect form, Ledger, Companion labels and en/id copy were updated. This extends D-014's existing reflection step; it does not replace the seven-stage model.
- **Session provenance fields:** optional `origin`, `caseId`, `ResearchNote.label` and `ReflectStage.revisits` were added to the existing `LearningSession` model so Opinion Arena / Media Detective can feed the existing Thinking Ledger without a parallel store. Older sessions without these fields behave unchanged.
- **Explicit Companion settings:** the `localStorage` profile (`avenra-companion-profile`) is an explicit learner preference, re-validated on the server, not an account or psychological profile; D-006/D-008/D-013 are unchanged.
- **Ledger/AI separation:** Opinion Arena and Media Detective never call an AI model; Companion's preference block is appended after escaped inquiry context and cannot override accuracy rules. The active V1 Companion uses the browser-local path in D-026. The hosted route is disabled with HTTP 410 and no Gateway billing/fallback is part of V1; D-017 is retained as historical prototype context.
- **Disabled account/memory implementation drafts (2026-12-25):** Better Auth, Drizzle/Postgres and database-backed memory code appeared in the PR #8 branch before D-018 and D-006 were approved. The unapproved auth, database and repository modules have been removed from the branch; account and memory API stubs return HTTP 410, Account and Memory are labelled prototypes, sign-in/sign-up redirect to the Account preview, and Companion has no authenticated identity or memory loader. This is an implementation safeguard, not acceptance of D-018 or D-006. D-019 remains approval of the conceptual memory architecture only; no storage provider is selected and no personal memory is stored.
