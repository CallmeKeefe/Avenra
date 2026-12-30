# Avenra — Product Roadmap

**Updated:** 2026-12-30 WIB · **Current branch:** `main` (latest verified snapshot `e5b2e3b779438cbb240dc493c5148f04b8701572`)
**Success framework:** D-016 — independent reasoning, evidence literacy, retention & transfer. Engagement volume is never a success metric.

Avenra is organised around five pillars, not one tab per feature:

| Pillar | Promise | Primary surfaces |
|---|---|---|
| A. Independent Thinking | Form and defend your own positions | Opinion Arena, Thinking Ledger, seven-stage workspace |
| B. Media Intelligence | Examine claims, sources and manipulation | Media Detective, Investigate notebook |
| C. Self-Directed Learning | Learn durably and transfer | Seven-stage workspace, Reflect, Dashboard |
| D. Personal AI | Configure how AI helps and remembers | Companion, Teach Avenra (`/personalise`) |
| E. Personal Knowledge | Transparent, user-controlled memory of ideas and progress | Thinking Ledger (live), Dashboard (live), Memory prototype (design only) |

---

## Current implementation snapshot — 2026-12-30 WIB

- D-006 is Accepted for browser IndexedDB learning-session persistence on the current device only. Export and clear/delete controls are implemented; there is no cloud backup or cross-device sync.
- PR #40 corrected Companion availability copy; PR #41 merged local session persistence; PR #42 merged browser-origin checks and provider-error log redaction; PR #43 corrected privacy and release disclosures.
- PR #44 is open to reject same-site cross-origin Fetch Metadata when Origin is absent; its exact-head CI and automated risk audit must pass before merge.
- Current production Companion generation remains blocked/unverified after Vercel AI Gateway HTTP 403. No provider replacement or billing change is authorised.
- Vercel rejected a new deployment of the current main commit with HTTP 402 due to the free-plan daily deployment API quota (more than 100 requests; retry after 24 hours). The production alias still points to an older commit.
- Device-local persistence does not solve distributed sessions. Global rate limiting, true Live multimodal AI, local-runtime device validation, accessibility/student evaluation, and production load/soak testing remain open release gates.

## Current release status — 2026-12-30 WIB

- PR #46 merged device-local session export/clear end-to-end tests and a unit-tested export payload (ea9ab42ca3334efb02a47208c6b5036bed4ec33b).
- PR #48 merged baseline CSP headers and enforcement checks (a09e73cf3e6f17d6196174ae269d031ea56b9db0). The policy retains unsafe-inline for static Next.js rendering and is not a strict nonce policy.
- Latest production deployment remains on ea9ab42ca3334efb02a47208c6b5036bed4ec33b; production pages return HTTP 200, but CSP is absent from the live headers. The current main commit has not yet been deployed.
- Vercel rejected a direct deployment API request due to the free-plan daily quota (HTTP 402, retry after 24 hours). No billing or plan changes were made.
- Companion HTTP 403, global rate limiting, genuine Live multimodal AI, real-device local AI verification, manual accessibility/student evaluation, and load/soak tests remain release gates.

## 1. Release sequence

### Phase 0 — Audit and product architecture — **DONE (docs only)**
- `docs/PRODUCT_AUDIT.md`, `docs/PRODUCT_RESEARCH.md`, `docs/PRODUCT_ROADMAP.md`, `docs/CONNECTOR_CAPABILITIES.md`, `docs/MEMORY_ARCHITECTURE.md`, `docs/PRIVACY_DATA_FLOW.md`, `docs/PHASE_1_QA.md`.
- Approval-required decisions recorded in `DECISIONS.md`: D-018 (account/database/sync) and D-020 (connectors/OAuth) remain **Proposed**; **D-019 memory/knowledge graph was approved by the owner on 2026-12-24** (architecture only — not implemented, no storage provider selected).

### Phase 1 — The next coherent product release — **IMPLEMENTED IN THIS PASS (uncommitted)**
1. **Opinion Arena** (`/arena`) — working independent-opinion and social-pressure experience built on the existing in-memory `LearningSession` model and the Thinking Ledger.
2. **Media Detective** (`/detective`) — working investigation lab using four curated case files from real, checkable publications, a claim workbench for text, a technique library, synthetic-media guidance and discrimination practice.
3. **Teach Avenra How You Think** (`/personalise`) — real explicit preference configuration stored in the browser and applied to Companion's server prompt, with temporary per-conversation modes.
4. **Personal Dashboard** (`/dashboard`) — real session data and explicit profile only; honest empty states; no invented scores or streaks.
5. **Ledger integration** — Opinion Arena and Media Detective write into the existing session model; the Ledger now shows labelled working notes, revisits and the fourth "suspended judgement" position outcome.
6. **Clearly labelled prototypes** — `/memory`, `/connectors`, `/account` (design-only, disabled controls, no fake capability).

No database, auth, OAuth, sync, analytics, memory storage or connector import was implemented.

### Phase 2 — Account and personal knowledge foundation (D-019 approved; storage/account approval still required)
- Login/account UI built from the prototype; database architecture; user-controlled memory; knowledge graph; conversation archive & summaries; export and deletion.
- **Gate:** D-019 approves the architecture only. D-018 (accounts/server database/sync) remains Proposed; D-006 covers learning-session storage only and does not approve memory storage. A separate storage decision, provider review, retention design, and child-privacy review are still required. Not started.

### Phase 3 — Connector ecosystem (requires owner approval)
- User-initiated imports first: ChatGPT export, Claude export, Gemini export, Obsidian Markdown vault, manual document import.
- Then evaluate Gmail, Google Drive, GitHub, Discord, WhatsApp Business and WeChat individually under D-020. Only official APIs/scopes; no credential collection; no scraping.
- **Gate:** file parsing hardened against untrusted content, local-only parsing plan, deletion/retention design, owner approval.

### Phase 4 — Advanced learning and media
- Attention Lab, Argument Map, Decision Studio, Knowledge Garden, Transfer Practice, Voice/media workflows, Model Evaluation Studio.

---

## 2. Prioritised feature catalogue

Each item lists the user problem, evidence, target user, expected benefit, required data, privacy risk, dependencies, complexity, evaluation method, and release. Evidence references are in `docs/PRODUCT_RESEARCH.md`.

### Shipped in Phase 1

| Feature | User problem | Evidence | Target user | Benefit | Data used | Privacy risk | Dependencies | Complexity | Evaluation | Release |
|---|---|---|---|---|---|---|---|---|---|---|
| Opinion Arena | Users outsource opinions to crowds/AI; don't examine assumptions | Asch; Pennycook & Rand; Rogers et al.; metacognition literature | Students & adults | Practise forming/testing/revising a position before AI input | Learner's own text + confidence; session stored in browser IndexedDB on this device | Learner writes personal views; no analytics; device-local storage survives reload but is not synced or backed up | Session model, Ledger, ConfidenceSelector | Medium | Position change + rationale quality rubric; assumption identification | **Phase 1 done** |
| Media Detective — case files | Misinformation literacy needs repeated, technique-based practice | Huang et al. (2024); Simchon et al. (2025); Axelsson et al. (2024); Wineburg & McGrew (2019) | Students & adults | Practise source evaluation & technique recognition with real citations | Learner notes, chosen label, PDD (personal data): none beyond notes; curated static data | Notes are free text; no analytics | Evidence labels, Ledger, static dataset | Medium–High | Label justification, technique transfer to new examples | **Phase 1 done** |
| Media Detective — claim workbench | People meet arbitrary claims between cases | Same + paltering (Rogers et al.) | Students & adults | Structure a self-investigation of a pasted text claim | Pasted text + learner notes (kept only in memory unless learner exports) | Pasted text may contain sensitive info; no upload to AI; temporary; copy summary user-initiated | Local claim-spotting helper | Low–Medium | Checklist completeness, source traces | **Phase 1 done** |
| Technique library + synthetic media guide + practice | Learners need reference and retrieval | Simchon et al.; Ecker et al. (2022) | All | Recognition without blanket scepticism | Static content | None | — | Low | Practice accuracy/explanation quality | **Phase 1 done** |
| Teach Avenra (`/personalise`) | Users can't say how they want AI to explain/challenge | Right-to-control principle; Bastani et al. caution | All Companion users | Explicit, inspectable preferences; temporary modes | Explicit settings + optional own-words note in `localStorage` | Browser-only; free-text note; re-validated server-side; no inference | Companion route/prompt, localStorage | Medium | User can predict/verify prompt block; prefs persist & sanitize | **Phase 1 done** |
| Companion preference integration | AI defaults don't fit every learner | Same | All Companion users | Prompt adapts to explicit settings; override per chat; badge shows applied style | Sends sanitized preferences only when user sends a message | Server receives settings; not logged; no provider until send | AI Gateway; safe failure | Low–Medium | Prompt unit tests; browser send → provider-unavailable + style badge | **Phase 1 done** |
| Thinking Ledger evolution | Learner reasoning must stay central | Metacognition; retrieval/transfer | All users | Labelled notes, revisits, "suspended judgement" outcome | Session data in browser IndexedDB on this device | Same as existing | Existing Ledger | Low | Unit tests for notes/revisits/shift; browser flow | **Phase 1 done** |
| Personal Dashboard | Users need a trustworthy picture of progress | D-016 | All users | Surfaces active inquiries, open questions, investigations, real counts, personalisation & memory status | Device-local IndexedDB sessions + explicit profile | No invented stats; all local | Session utils, Ledger, profile | Low | Empty/partial/full states; unit tests on derivations | **Phase 1 done** |

### Design-only prototypes (shipped Phase 1, clearly labelled, non-functional)

| Prototype | Purpose | Implementation status | What is needed before real implementation |
|---|---|---|---|
| `/memory` Memory dashboard | Debate and validate an inspectable, user-controlled memory model | Static design copy + illustrative record; no storage/read | D-019 approved 2026-12-24; still needs D-018/D-006 storage approval, provider choice, schemas, export/delete, implementation and evaluation (LongMemEval dimensions) |
| `/connectors` Connector hub | Show honest capabilities/permissions for future imports | Registry of 11 connectors; disabled buttons; no OAuth/files | D-020 approval, parsing pipeline, consent/revocation UX, retention/deletion |
| `/account` Account screens | Design guest-first welcome/sign-in/export/deletion | 11 screen previews; disabled fields; no authentication | D-018 approval, auth provider, email verification/recovery, child-privacy review |

### Planned and deferred (not implemented)

| Feature | User problem | Evidence | Data needed | Privacy risk | Dependencies | Complexity | Evaluation | Release |
|---|---|---|---|---|---|---|---|---|
| Attention Audit / Focus Sessions / Feed Autopsy / Deep Reading | Short-form habits & self-regulation | Nguyen et al. (2025) correlational; learning science | Voluntary self-reports, user-supplied feed notes | Risk of overclaiming health effects; avoid monitoring | Attention Lab design, content library | Medium | Calibration/self-report before-after, non-alarmist | Phase 4 |
| Argument Map / Decision Studio / Philosophy Lab | Visualizing reasoning and trade-offs | Conceptual reasoning frameworks | User-authored nodes/edges | Low | Phase 2 storage | Medium–High | Structure quality rubric | Phase 4 |
| Reading Room / Retrieval practice / Spaced review / Transfer practice | Durable retention | Roediger & Karpicke (2006); Dunlosky et al. (2013) | User content + schedule | Low | Persistence approval | Medium–High | Delayed retention/transfer tasks | Phase 4+ |
| Knowledge graph + memory | Connect ideas across sessions; user-controlled recall | LongMemEval; Obsidian docs | Notes, sessions, sources, summaries | High (personal data) | D-019 approved; storage decision (D-018/D-006); database; deletion propagation | High | LongMemEval-style tests + inspect/delete verification | Phase 2 (after storage approval) |
| Import connectors | Bring in prior knowledge/export data | Export docs; portability principle | User-selected files/conversations | High (sensitive chats/emails) | D-020; parser sandboxing; retention | High | Preview/dedupe/delete tests; permission minimization | Phase 3 |
| Voice learning / transcription / media analysis | Learning from audio/video | Needs separate evidence review | User media | High | Storage, model access; D-012 local AI deferred | High | Accuracy & bias tests | Phase 4+ |
| Model Evaluation Studio | Compare AI models on reasoning tasks | Needs evaluation design | Prompt tasks + results | Medium | AI Gateway allowlist & billing | Medium | Evaluation design | Phase 4+ |
| Social features, public leaderboards, streaks | — | **Rejected** by product principles | — | High (engagement pressure) | — | — | — | Not planned |

---

## 3. Phase 1 feature specifications (acceptance summary)

### Opinion Arena
- **Question library:** 10 original cases, each with learning objective, neutral framing, claim, 3 assumptions, 4 evidence cards (research/reasoning labelled), 3 perspectives, "if you agree/if you disagree" challenges, further reading, difficulty.
- **Modes:** Independent First (default), Steelman Challenge, Social Pressure Simulator, FOMO Decision Lab, plus a Belief Revision panel for returning to recorded conclusions.
- **Sequence:** position/rationale/confidence/what-would-change-mind → assumptions → evidence + notes → perspectives → challenge (+ mode extras + response) → decision (retain/refine/change/suspend) + final position/rationale/confidence + optional transfer → recorded summary.
- **Gating:** "Continue" is disabled until a position is written; perspectives are not rendered before then.
- **Ledger:** creates one session with `origin: 'opinion-arena'`, `caseId`, and learner fields mapped verbatim; examined evidence adds real reading sources; notes carry labels; AI is never called.
- **Belief revision:** appends timestamped notes to `reflect.revisits` without changing earlier text; shown in the Ledger.
- **Non-goals:** no AI opinion, no forced disagreement, no scoring.

### Media Detective
- **Cases:** 4 files (The Viral Claim; The Missing Context; Is the Internet Becoming Artificial?; The Popular Opinion) with sources, evidence cards, timeline, techniques, established/uncertain/unsupported summary, suggested label, next step.
- **Workbench:** text-only claim spotting (deterministic, local), guided checklist, four-state label, save to Ledger, copy summary; explicit notice that screenshots/audio/video are out of reach.
- **Reference:** 14 technique cards; 8 synthetic-media notes; 8 practice examples including credible/unclear items.
- **Ledger:** `origin: 'media-detective'`, `caseId` for case files, claim/label/reasoning in Verify, conclusion/uncertainty in Reflect, case sources with citations.
- **Non-goals:** no automatic true/false verdict, no browsing, no AI detector claims, no fabricated citations.

### Teach Avenra + Companion
- **Profile fields:** goals (8, optional), 9 allowlisted preference groups, optional 280-char own-words note; stored in `localStorage` key `avenra-companion-profile`.
- **Server:** `parseCompanionRequest` validates/sanitizes `preferences` and `mode`; invalid shapes → 400; invalid values → safe defaults; prompts append an explicit "Learner-controlled Companion settings" block and optional "Temporary conversation mode" block after inquiry context.
- **UI:** auto-saving settings page with summary, reset, and a transparent instruction preview; Companion adds a per-chat style selector, a temporary-mode hint, a link to edit preferences, and a per-message style badge.
- **Non-goals:** no OAuth/account profile, no inferred traits, no psychological labels, no server-side preference storage.

### Personal Dashboard
- Sections: continue thinking (active sessions), open questions written by the learner, recent Arena/Detective investigations, real thinking counts (sessions, recorded thinking, stages, assumptions, four position outcomes), recent learning list, personalisation status, memory status; empty states explain what would appear.
- **Non-goals:** no scores, streaks, leaderboards, time-on-task, or invented data.

---

## 4. Dependencies and approval gates

- **D-006 / OQ-4** — this was unresolved when the roadmap was drafted. The 2026-12-29 update below records the accepted browser-local IndexedDB decision; D-018 remains required for cloud accounts or sync.
- **D-017 live generation** — Gateway billing still blocks model calls; everything in Phase 1 works without live AI (and Companion's preference prompt has not been confirmed against a live reply).
- **D-019** — memory architecture approved 2026-12-24 (not implemented). **D-018/D-020** — accounts/database/sync and connectors remain proposed; request approval before design lock.
- **D-010** — Indonesian copy for new screens is AI-drafted and needs human review.
- **No new dependencies** were added; no analytics or third-party requests were introduced.

## 5. Recommended next milestone

1. Owner review/acceptance of this Phase 1 pass (including the fourth position outcome and labelled notes in the Ledger).
2. Enable AI Gateway billing and verify one live Companion reply using the chosen preferences + temporary mode, checking that settings are respected and that the provider-unavailable path is unchanged.
3. D-019 is approved; choose the storage/persistence direction (D-018 server/database, D-006 browser-local, or another documented option) to unblock memory implementation, and approve (or reject) D-018/D-006 as needed — also the prerequisite for connectors and durable Ledger history.
4. Human review of Indonesian strings; schedule repeated media-literacy practice evaluation.


## Implementation status update — 2026-12-29

- D-006 is now accepted for browser IndexedDB session persistence on the current device only. JSON export and clear/delete controls are implemented; there is no cloud backup or cross-device sync.
- The local persistence implementation and reload smoke test merged through PR #41 (`df04eda73ed50a0ac003704080b89bcd62e29884`); the exact PR head passed CI and the automated risk audit.
- PR #42 also merged same-origin checks for browser Companion requests and redaction of raw provider error messages from logs (`ef69f8ec41de57ebd26c2f88f174251edc6c4533`). D-018 (accounts, server database and sync) and D-020 (OAuth connectors) remain proposed. Companion provider availability, global rate limiting, true multimodal Live AI, local-runtime device verification, accessibility review, and production load testing remain separate release gates.
