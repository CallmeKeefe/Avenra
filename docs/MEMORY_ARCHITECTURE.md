# Avenra — Personal Memory Architecture

**Decision:** D-019 was **accepted by the owner on 2026-12-24** (approval recorded via chat). The architecture, principles, schema and evaluation requirements below are approved.

**Implementation status:** **Not built.** No memory exists in this build; nothing is stored, read, summarised, synchronised or sent to Companion as memory. `/memory` is still a labelled prototype.

**Remaining implementation gate:** D-018 (account/database/sync) and D-006 (local-first persistence) are still **Proposed**, and no storage provider has been selected. This document does not select or approve a storage technology; §8 lists candidates. Memory cannot be persisted until the owner approves a storage direction and a privacy review is completed.

**Why not "a brain":** Avenra will not claim a neural replica, biological copy, automatic personality model or silent profiling. The technical concept is a transparent, user-controlled **personal knowledge and memory layer** built on source-linked records.

---

## 1. Design principles (non-negotiable)

1. **Explicit permission first.** No memory is created from a conversation unless the learner approves it (default: off). No background extraction.
2. **Provenance on every record.** Every memory points to where it came from (message, session stage, note, import, learner statement) and when.
3. **Inspect, correct, delete.** Every visible memory can be opened, edited, marked outdated, excluded from Companion, expired, or deleted.
4. **No inferred sensitive traits.** Never derive or store personality, mental-health conditions, intelligence, political beliefs or hidden psychological labels. Preferences are only what the learner selects or confirms.
5. **Summaries are not facts.** A summary must carry uncertainty/status and link back to the original; the original is kept according to retention settings.
6. **Abstain when evidence is missing.** If no approved memory supports an answer, Companion must say so rather than invent recall.
7. **No hidden sync.** Cross-device sync is not available until accounts (D-018) are approved; until then nothing leaves the browser.
8. **Honest deletion.** Deleting a memory must delete what the product claims it deletes. Until cross-record deletion (summaries, graph edges, derived embeddings) is implemented and verified, the UI must say exactly what is and is not removed.

---

## 2. Memory layers

| Layer | What it holds | Creation | Retention default | Permission |
|---|---|---|---|---|
| **Preference memory** | Explicit Companion settings (response depth, challenge level, goals, own-words note) | Learner-set on `/personalise` | Until changed/reset | Explicit only; currently browser-stored |
| **Working context** | Current conversation messages + attached inquiry context (whitelisted) | Automatic for the active conversation | Session only; not retained after reload | Implicit to active conversation |
| **Episodic memory** | Specific learning events chosen by the learner (e.g. "completed Missing Context case", "revisited popularity conclusion") | Learner-approved; later may be suggested for approval | Until deleted | Off in V1 |
| **Semantic memory** | Concepts, definitions, claims and evidence labels the learner has developed or verified | Learner-approved from a session/note | Until deleted | Off in V1 |
| **Project memory** | Goals, decisions, artifacts and source references tied to a learner-created project | Learner attaches items to a project | Life of project | Off in V1 |
| **Summaries** | Compact structured recaps of conversations/sessions/projects | Generated only when learner enables compaction, then shown for approval | Stored with source links | Explicit approval |

**Current implementation:** only *preference memory* (explicit settings in `localStorage`) and *working context* (in-tab conversation / in-memory sessions) exist. All other layers are design-only.

---

## 3. Approved record schema (implementation pending storage approval)

```ts
type MemoryType = 'preference' | 'semantic' | 'episodic' | 'project' | 'summary' | 'working'
type MemoryStatus = 'active' | 'outdated' | 'excluded' | 'expired' | 'deleted'
type MemoryPermission = 'companion_allowed' | 'companion_blocked'

interface MemoryRecord {
  id: string                       // stable id, never reused
  content: string                  // learner-visible text (never silently rewritten)
  type: MemoryType
  source: 'learner_statement' | 'session' | 'conversation' | 'import' | 'profile' | 'compaction'
  sourceReference: string          // e.g. sessionId/stage, messageId, file hash, preference key
  createdAt: string                // ISO timestamp
  lastConfirmedAt: string          // last time learner reviewed/confirmed it
  status: MemoryStatus
  confidence: 'explicit' | 'high' | 'medium' | 'low' // never presented as fact when low
  scope: 'conversation' | 'project' | 'all'
  permission: MemoryPermission
  expiresAt?: string | null
  relations: Array<{ targetId: string; kind: KnowledgeEdgeKind }>
  correctionHistory: Array<{ at: string; previous: string; next: string; reason?: string }>
  provenanceLabel?: string         // e.g. "You wrote this in Reflect"
  schemaVersion: number
}
```

Every entity in the wider conceptual model also has a purpose, ownership model, retention rule and deletion behaviour:

| Entity | Purpose | Owner | Retention | Deletion |
|---|---|---|---|---|
| `User` | Identity for accounts (future) | Learner | Until account deletion | Full account purge + verifiable cascade |
| `UserPreference` | Explicit Companion settings | Learner | Until changed/reset | Delete/reset immediately |
| `LearningGoal` | Learner-chosen aims | Learner | Until changed | Delete with profile |
| `LearningSession` | Seven-stage work + Ledger source | Learner | Today in-memory only; future per retention setting | Delete session and derived links |
| `ThinkingLedger` | Read-only derived projection (not separately stored today) | Derived from session | Rebuilt from session | Follows session |
| `Conversation` | Companion thread (currently in-tab only) | Learner | Future setting; default off | Delete thread |
| `ConversationSummary` | Compacted recap with source links | Learner | With sources | Delete summary + unlink; original per its own setting |
| `Memory` | Approved reusable facts/preferences/events | Learner | Per record | Delete record + edges + derived summaries (must be verified) |
| `KnowledgeNode` / `KnowledgeEdge` | Conceptual network (concept, question, claim, evidence, source, note, project, goal, conclusion) | Learner | With owner record | Cascade or explicit orphan handling shown in UI |
| `Project` | Grouping of work and memory | Learner | Until deleted | Delete/unlink choice |
| `Artifact` | Learner-created output | Learner | Until deleted | Delete |
| `Source` / `Evidence` | Citation and evidence label data | Learner | With session/memory | Delete/unlink |
| `Connector`, `ConnectorPermission` | Provider status and granted scopes | Learner | While connected | Revoke + delete token |
| `ImportedRecord` | Items brought in from exports | Learner | Per connector policy | Delete selected or all; revoke source |
| `ConsentRecord` | Who approved what, when, for which provider | Learner + product | Audit length defined before launch | Handled under privacy policy |

Knowledge relationships (for the future graph): `related_to`, `supports`, `contradicts`, `depends_on`, `derived_from`, `inspired_by`, `revisited_in`, `changed_my_mind_about`, `part_of_project`, `learned_from`. Each edge must have a human-readable label and a source; no decorative random graphs.

---

## 4. Memory provenance and uncertainty UI

When a memory is shown or used, the interface must expose:
- the exact content and type;
- source kind + source reference (link to the session/stage/message/file);
- created and last-confirmed dates;
- whether it was explicitly saved or suggested (and by which process);
- confidence/uncertainty wording for anything inferred from a summary;
- scope (which conversations/projects may use it);
- correction history.

**Claim → evidence boundary:** Companion must never present a stored summary as an established fact. Low-confidence or outdated records are visibly flagged and excluded by default until reconfirmed.

---

## 5. Memory controls (required before any implementation is called complete)

| Control | Behaviour | Current build |
|---|---|---|
| Inspect memories | Browse/search by type/scope/project; open source | Prototype only |
| Correct inaccurate memories | Edit content; append correction history; preserve original as history | Not implemented |
| Delete individual memories | Immediate removal; UI states precisely what derived data is also removed | Not implemented |
| Exclude a conversation | Conversation never contributes to memory or Companion context | Not implemented |
| Pause automatic memory | Global switch; suggestions stop; existing memories remain inspectable | Not implemented |
| Export knowledge graph | JSON/Markdown archive with records, edges and sources | Not implemented |
| Delete account + stored data | Verified cascade; explanation of any legal retention | Not implemented |
| Set expiry / mark outdated | Records expire or are hidden from Companion until confirmed | Not implemented |

---

## 6. Automatic memory and context compaction (proposed workflow)

1. Detect context pressure (message/token threshold set by the model allowlist).
2. Propose compaction to the learner when automatic memory is enabled; never silently delete original messages.
3. Produce a **structured** summary separating: decisions made, unresolved questions, explicit preferences, source references, learner's own words (quoted), and assistant suggestions (labelled as such).
4. Attach provenance links for every retained claim; mark inference clearly; do not invent details not present.
5. Keep original conversation records available wherever retention settings allow.
6. Show the learner exactly what was summarised and what was dropped before the summary is used.
7. Allow inspection and correction; corrections append history rather than overwriting silently.
8. Reject or flag any summary sentence that lacks a supporting source record.

**Limitations:** summaries are inherently lossy; numbers, dates and attributions are at risk of drift. Until implemented and evaluated, the product will not claim reliable summarisation.

---

## 7. Companion context rules (future)

- The only context sent to a model is built server-side from (a) the active conversation, (b) the learner's explicit profile settings, and (c) records with `permission: companion_allowed`, `status: active`, in scope.
- **Never** send the whole knowledge graph, excluded records, expired records, or unrelated projects.
- Every context payload must be shown in the UI before the first send in a memory-enabled conversation (counts and inspectable items).
- Abstention rule: if the learner asks about something that would require memory and none is present, say it is not recorded.

---

## 8. Candidate storage options and trade-offs (decision NOT made)

| Option | Pros | Cons / risks | Approval needed |
|---|---|---|---|
| Browser-only IndexedDB/Dexie.js | Offline, no server, privacy by default | No sync, device loss, export/delete complexity, prior unapproved choice (D-006) | D-006 must be explicitly accepted or rejected |
| Server PostgreSQL (e.g. Neon) + auth | Sync, relational constraints, deletion cascades, export | Account/PII obligations, backups, hosting cost, child-privacy review | D-018 + provider approval |
| Supabase (Postgres + Auth + RLS) | Integrated auth/storage, row-level policies | Vendor lock-in, policy configuration risk, RLS mistakes are costly | D-018 + provider approval |
| Local Markdown/files + user-chosen cloud | Transparent, portable (like Obsidian) | No built-in sync or cross-device merge; conflicts | D-006 + export format approval |
| Hybrid (local-first + optional encrypted sync) | Privacy + portability | Most complex sync/conflict/encryption work | D-006 + D-018 |

**Not chosen here.** Any choice requires a documented decision record and privacy review.

---

## 9. Evaluation plan (must be implemented before reliability claims)

Reference benchmark: **LongMemEval** (information extraction, multi-session reasoning, knowledge updates, temporal reasoning, abstention).

Required tests before any "memory works" claim:
1. Correct fact retrieval from an approved record; refusal when absent.
2. Temporal reasoning ("what did I change my mind about last month?"); last-confirmed timestamps win.
3. Changed preference supersedes old one and old is preserved in history.
4. Contradictory records are shown as a conflict, not silently merged.
5. Project separation: project A context never leaks to project B.
6. Abstention when no record exists; never confabulate.
7. Source attribution: every recalled item links to its record/source.
8. Excluded/outdated/expired records never appear in Companion context.
9. Deletion propagation: deleting a record removes edges, summaries and context eligibility; verified by test and UI wording.
10. Imported records (future) stay distinguishable from learner-authored ones.

No claim of reliable memory will be made until these tests run against the real backend.

---

## 10. Current build summary

- **Approved (D-019, 2026-12-24):** the architecture in this document — principles, layers, record schema, provenance/uncertainty UI, controls, compaction workflow, Companion context rules and evaluation plan.
- Implemented: explicit preferences (browser `localStorage`), in-memory sessions, derived Thinking Ledger, labelled prototype page `/memory`.
- Not implemented: any long-term memory, knowledge graph storage, compaction, memory dashboard controls, sync, accounts. The approved schema and behaviour above are not a description of running code.
- Still required before implementation: an owner-approved storage/persistence decision (D-018 and/or D-006), a selected provider, privacy review, and passing the §9 evaluation before any reliability claim.
