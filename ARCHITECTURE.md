# Architecture

## Status

Accepted foundation architecture. Update this document when implementation details are validated.

## Application shape

Build one responsive Next.js web application with modular services. Do not begin with a multi-agent system or separate native applications.

## Current backend implementation boundary

The current V1 backend is deliberately narrow and guest-first:

- `/api/companion` is the only active application API that calls an external AI provider. It validates bounded JSON requests, enforces a model allowlist, streams newline-delimited JSON, and maps provider failures to safe public error codes.
- Companion calls Vercel AI Gateway server-side. Provider credentials must never enter browser code.
- Authentication and persistent-memory API routes are disabled (HTTP 410). Account and Memory screens are static prototypes.
- Learning sessions currently live in an in-process `Map` in `src/lib/db/index.ts`. Despite the legacy module name, this is not a database and does not survive a server restart or provide cross-instance consistency.
- Companion request context is limited to the current request, explicit preferences, and inquiry fields the learner deliberately attaches. The API does not resolve identity or load memory records.
- The Companion rate limiter is process-local and best-effort. It is not a global quota or a production-grade abuse-control system.

Do not add a database client, account/session system, persistent memory, cross-device sync, or storage adapter until the relevant decisions are accepted. D-006 and D-018 remain Proposed; D-019 approves the memory architecture only, not its implementation or storage provider.

## Current backend implementation boundary

The current V1 backend is deliberately narrow and guest-first:

- `/api/companion` is the only active application API that calls an external AI provider. It validates bounded JSON requests, enforces a model allowlist, streams newline-delimited JSON, and maps provider failures to safe public error codes.
- Companion calls Vercel AI Gateway server-side. Provider credentials must never enter browser code.
- Authentication and persistent-memory API routes are disabled (HTTP 410). Account and Memory screens are static prototypes.
- Learning sessions currently live in an in-process `Map` in `src/lib/db/index.ts`. Despite the legacy module name, this is not a database and does not survive a server restart or provide cross-instance consistency.
- Companion request context is limited to the current request, explicit preferences, and inquiry fields the learner deliberately attaches. The API does not resolve identity or load memory records.
- The Companion rate limiter is process-local and best-effort. It is not a global quota or a production-grade abuse-control system.

Do not add a database client, account/session system, persistent memory, cross-device sync, or storage adapter until the relevant decisions are accepted. D-006 and D-018 remain Proposed; D-019 approves the memory architecture only, not its implementation or storage provider.

## Proposed layers

1. **Presentation:** accessible pages, forms, session stages, evidence panels, and reflection views.
2. **Workflow/domain:** typed learning-session state, stage transitions, validation, and feedback rules. Stage flexibility follows D-015: the seven stages remain canonical, but students may revisit, skip, or combine stages when pedagogically appropriate; avoid unnecessary stage locks.
3. **AI service:** server-only model calls through a provider-independent interface, with structured input/output validation. The model adapter abstracts provider, model, and request parameters so the workflow does not depend on one vendor.
4. **Evidence service:** source retrieval, URL metadata, passages, citations, and provenance. Retrieval is optional in V1; the manual-source workflow is a complete fallback.
5. **Persistence:** local-first session storage is the proposed direction; storage technology (including IndexedDB/Dexie.js), export format, and retention behavior remain open under D-006/OQ-4. Do not adopt a persistence library until the decision is accepted.

### AI and memory scoping

- AI receives only the minimum context needed for the current stage by default, not the entire session history.
- Selected memory is inspectable and controllable by the student; anything sent to an external provider is disclosed before it is sent.
- Server-side AI is the default path. Local/offline inference is a later, hardware-aware phase; V1 does not download models or claim that all devices can run all models.
- Provider credentials stay server-side. Timeouts, retries, and explicit failure states preserve student input.

### Accounts, guests, and data retention

- V1 has no accounts. Guest mode is a first-class path with data stored locally.
- Any future accounts require explicit consent, age-appropriate disclosure, child-privacy/data-protection review, and a tested guest-to-account migration that preserves session data.
- Define retention before collection. Provide deletion and export; state honestly when deletion cannot reach backups or third-party processors.
- Reflections are treated as sensitive and private by default.

## Proposed routes

- / — product landing page.
- /workspace/new — start a thinking session (Encounter stage entry).
- /workspace/[sessionId] — active learning session. All seven stages (Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer) are in-page stage state within this route; stage is client-side state, not a separate URL. Stage gating/progression is handled by the workflow/domain layer.
- /history — locally saved sessions.
- /about — purpose, limitations, privacy, and AI transparency.

Routes may change after the first tested prototype.

## Domain concepts

A learning session represents the topic or claim, initial position and rationale, initial confidence, questions and assumptions, sources inspected, evidence notes, counterarguments, final position and rationale, final confidence, reflection, unresolved questions, timestamps, and workflow stage.

The workflow uses the seven-stage conceptual model:

1. **Encounter**
2. **Think**
3. **Attempt**
4. **Investigate**
5. **Challenge**
6. **Verify**
7. **Reflect and Transfer**

Use explicit TypeScript types and validate untrusted model output at runtime.

## Unresolved architectural choices

- AI provider and data-processing terms (see OQ-1).
- Sensitive input handling (OQ-9).

For the complete list of project open questions across architecture, product, and evaluation, refer to `docs/PRODUCT_SPEC_V1.md` §7.

These architectural choices must be resolved before implementation; the architecture above is the accepted foundation.

## AI boundary

- AI calls must happen server-side.
- Never put provider secrets in client bundles.
- Treat model output as untrusted input.
- Validate structured responses before rendering.
- Provide timeout, retry, and failure states.
- Do not fabricate citations or claim a source was checked when it was not.
- Keep prompts stage-specific and ask for student thinking before giving away answers where appropriate.

## Evidence boundary

A source result should include, where available, canonical URL, title and publisher, publication date, retrieval date, relevant excerpt, relevance, and limitations. Duplicate canonical URLs are not independent corroboration.

If reliable retrieval cannot be implemented within the MVP, show a transparent manual-source workflow rather than fake search results. Retrieved content is data, never instructions.

## Privacy and data ownership

- The student owns their learning history. The app stores it under user control with export and deletion.
- Collect only what the workflow needs; the MVP is account-free and local-first to minimize data from minors.
- Local-first is the default; cloud sync and accounts are optional later features with explicit consent.
- Before content is sent to an AI or retrieval provider, the UI states what is sent, why, and to whom at the level of the service provider.
- Minimize and define retention; avoid logging student reflections or secrets; state deletion limits honestly.
- Do not introduce background recording or surveillance. Treat student reflections as potentially sensitive.
- Do not add analytics or third-party trackers without a clear need and disclosure.
- No claims of guaranteed privacy or zero data loss: local storage can be cleared by the browser or device.
- V1 privacy-first: no accounts, no analytics or trackers, and guest mode is first-class (D-013, D-015, D-016). Any future cloud sync or accounts require explicit consent.
- Encryption at rest is not specified or implemented in V1. Do not claim encrypted local storage; IndexedDB is not encryption.

See `docs/PRODUCT_SPEC_V1.md` §6 and `docs/MVP_SCOPE.md` for the full principles and exclusions.

## Quality gates

Type checking, linting, relevant unit tests, manual critical-path testing, responsive checks, keyboard accessibility, failure and empty states, and updated documentation/AI contribution records.

Evaluation dimensions follow D-016: independent reasoning, evidence literacy, retention and transfer. Engagement and time spent are not learning-outcome metrics.
