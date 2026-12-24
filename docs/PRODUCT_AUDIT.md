# Avenra — Product Audit (Phase 0)

**Date:** 2026-12-24
**Branch:** `feature/warm-editorial-redesign` (worked on in place; PR #8 preserved; no merge, no deploy, no commit)
**Baseline commit before this pass:** `31d6e74` ("Connect Companion to Vercel AI Gateway") plus the previous uncommitted Thinking Ledger work
**Audit performed by:** inspecting the working tree, tests, and the running Next.js app in the sandbox browser

This audit records what actually exists in the repository before the Phase 1 changes, what is real versus prototype, and which constraints shape the work. It is not a marketing summary.

---

## 1. Architecture as found

| Area | Implementation | Honest status |
|---|---|---|
| Framework | Next.js 15 App Router, React 19, TypeScript 5.6, Tailwind CSS 3.4, Jest 30 + ts-jest | Real |
| Session model | `src/types/session.ts`: `LearningSession` with the seven stages, four evidence labels, position shift, optional Encounter/Reflect fields | Real, in-memory |
| Session storage | `src/lib/db/index.ts`: module-level `Map` in the browser bundle | Temporary by design; sessions are lost on reload. D-006 / OQ-4 unresolved |
| Seven-stage workspace | `/workspace/[sessionId]`, seven stage components, stage rail/header, Stage/Ledger switch | Real UI and state; no persistence |
| Thinking Ledger | `src/lib/ledger.ts` + `src/components/ledger/ThinkingLedger.tsx` derived from the session; `/reflect` reuses it | Real, read-only, learner text verbatim; uncommitted at audit time |
| Companion | `/companion` + `POST /api/companion` via AI SDK 7 and Vercel AI Gateway, allowlisted models, NDJSON streaming, validation, rate limit, safe errors | Real code; live calls return HTTP 403 from Gateway billing → safe 502 `provider_unavailable` |
| Companion prompt | `src/lib/companion-ai.ts`: learning-coach persona, context whitelist (`buildCompanionContext`), JSON-escaped `<inquiry_context>` delimiter | Real; no web search, no tools |
| Other product areas | `/live` (browser capture only), `/models` (catalogue preview), `/library` (real sessions), `/preferences` (theme, motion, language, clear sessions), `/about`, `/privacy`, `/terms` | Real surfaces with honest disclosures |
| i18n | `useTranslation` + `en/id` base dictionaries and `en.extra/id.extra` merged extension dictionaries; `localStorage` key `avenra-language` | Real; Indonesian strings AI-drafted awaiting human review (D-010) |
| Preferences | `src/lib/preferences.tsx`: theme/motion in `localStorage`; language in the i18n hook | Real, browser-only |
| Security config | `next.config.js` baseline headers (`nosniff`, Referrer-Policy, HSTS, X-Frame-Options, Permissions-Policy); Companion rate limit per instance; validated input | Real; rate limit is in-memory per instance |
| CI | GitHub Actions workflow for lint, type-check, test, build | Exists; remote status not re-checked from this workspace |
| Tests | 5 suites / 78 tests at baseline (session, library, models, ledger, companion) | Real; no component/DOM test library installed |

### Findings from the audit

1. **No database, authentication, accounts, sync or analytics exist.** That matches accepted decisions D-006 (Proposed), D-008, D-012 and D-013.
2. **The seven-stage session model is the single learning data model.** Any new experience should write into it rather than create a parallel store.
3. **The Thinking Ledger already covers "before → discovered → now"** with progress, confidence, assumptions, position shift, transfer and sources. It must not be duplicated.
4. **Companion's prompt has no learner-preference layer.** It reads only optional inquiry context; there is no per-user explanation style, challenge level, mode override, or inspectable "why it answered this way" signal.
5. **Navigation was designed before Opinion Arena, Media Detective, Personalisation, Dashboard and prototypes existed.** The sidebar had groups *Learn / Assist / Explore / System* and no *Personal* group.
6. **No dashboard of real learning data existed.** `/` is the overview/landing with an inquiry desk; `/library` lists sessions.
7. **Evidence labels are fixed to four states** (`Supported`, `Contradicted`, `Mixed/Contested`, `Insufficient Evidence`) and rendered with token-backed classes (`evidence-supported`, etc.). New features must reuse them.
8. **Position shift had three states** (`changed`, `refined`, `retained`). Opinion Arena needs "suspend judgement" as a fourth honest outcome.
9. **No memory, connector or account UI existed.** These must be prototypes labelled as such, not fake functionality.
10. **The AI Gateway billing blocker is unchanged:** no live model reply has been verified. Every feature that could fall back to AI must remain useful without it — Opinion Arena and Media Detective do not call an AI model at all.

---

## 2. What is genuinely functional vs. incomplete vs. design-only (before this pass)

### Functional
- Session creation, seven stage forms, stage navigation, completion tracking, Thinking Ledger derivation, `/library` and `/reflect` reading real in-memory sessions.
- Theme/motion/language preferences in the browser.
- Companion request validation, streaming client, stop/retry, model allowlist, attached-inquiry context whitelist, safe provider errors.
- Live camera/mic/screen capture with permission handling (no recording/upload/transcription).
- Baseline response headers and privacy-first behaviour (no analytics or trackers).

### Incomplete or provider-dependent
- Companion generation (blocked by Vercel AI Gateway billing; verified with stub + unit tests only).
- Persistence, export/delete of sessions, accounts (blocked by unresolved D-006 / owner approval).
- Local AI (deferred, D-012).
- Source retrieval/evidence providers (manual-only by accepted decision D-011).
- Indonesian copy review (D-010).
- Screen-reader audit and automated browser tests (none).

### Design-only / preview surfaces
- Model Library (catalogue preview; downloads disabled).
- Companion Live transcription (labelled not connected).
- Legal pages (starter copy pending qualified review).

---

## 3. Constraints carried into this pass

- Work only on `feature/warm-editorial-redesign`; do not merge PR #8; do not deploy; **do not commit** (task instruction); do not rewrite history; preserve existing uncommitted Thinking Ledger work.
- Do not implement a database, authentication, persistent cloud storage, local-first persistence or sync. D-006 stays unresolved; D-008, D-012, D-013, D-014, D-015, D-016, D-017 remain in force.
- No analytics/tracking; no hidden profiling; no automatic memory; no silent connector imports.
- Keep the AI Gateway allowlist and context whitelist; never trust client input; keep AI output distinct from learner writing.
- Prototypes must be labelled; no fabricated citations, statistics, URLs or capability claims.
- Bilingual UI (English + Indonesian, AI-drafted Indonesian flagged for review).

---

## 4. Changes made in this pass (Phase 0 + Phase 1)

### New documentation
- `docs/PRODUCT_AUDIT.md` (this file)
- `docs/PRODUCT_RESEARCH.md`
- `docs/PRODUCT_ROADMAP.md`
- `docs/MEMORY_ARCHITECTURE.md`
- `docs/CONNECTOR_CAPABILITIES.md`
- `docs/PRIVACY_DATA_FLOW.md`
- `docs/PHASE_1_QA.md`

### New shared libraries (pure, unit-tested)
- `src/lib/opinion-arena.ts` — 10 curated cases, 4 modes, 20 cited readings, draft→session mapping, belief-revision append.
- `src/lib/media-detective.ts` — 4 case files from real publications, 14 manipulation techniques, 8 synthetic-media notes, 8 constructed practice examples, deterministic claim-spotting helper, workbench/case session mapping and plain-text exports.
- `src/lib/companion-preferences.ts` — explicit preference model + allowlists, sanitizer, `localStorage` persistence, prompt-instruction builder and temporary modes.
- `src/lib/dashboard.ts` — derivations from real sessions + explicit profile; no invented scores.
- `src/lib/connectors.ts` — capability registry shared by the Connector prototype and docs.
- `src/lib/memory-prototype.ts` — design-only memory layers, record example, controls.
- `src/lib/i18n/feature-text.ts` — typed English/Indonesian interface copy for the new surfaces (curated case content stays English and is labelled as such when the UI is Indonesian).

### New or extended UI and routes
- `/arena` — Opinion Arena (case library, 4 modes, 6-step flow, belief-revision panel).
- `/detective` — Media Detective (case files, claim workbench, technique library, synthetic-media guide, spot-the-technique practice).
- `/personalise` — "Teach Avenra How You Think" goals, explicit preferences, profile summary, instruction preview.
- `/dashboard` — Personal Dashboard from real session data.
- `/memory`, `/connectors`, `/account` — clearly labelled design prototypes.
- `AppShell`, `CommandMenu`, `ThinkView`, `InvestigateView`, `CompanionView` updated; `Tabs`/`Badge`/`Button`/`Field`/`Textarea`/`ConfidenceSelector`/`ListEditor`/`EvidenceLabelPicker`/`Notice`/`TemporaryNotice` reused.
- Session schema extended with optional `origin`, `caseId`, `ResearchNote.label`, `ReflectStage.revisits`, fourth `PositionShift` value `suspended`, optional labeled notes and revisits in the Ledger.

### Files changed in existing code
`src/types/session.ts`, `src/lib/db/index.ts`, `src/lib/session-utils.ts`, `src/lib/ledger.ts`, `src/lib/companion-ai.ts`, `src/lib/companion-route.ts`, `src/components/AppShell.tsx`, `src/components/CommandMenu.tsx`, `src/components/views/CompanionView.tsx`, `src/components/views/ThinkView.tsx`, `src/components/views/InvestigateView.tsx`, `src/components/stage/ReflectionForm.tsx`, `src/lib/i18n/use-translation.ts`, `src/lib/i18n/dictionaries/en.json`, `id.json`, `en.extra.json`, `id.extra.json`; new tests in `src/__tests__/`.

### Files NOT changed / deliberately not added
- No database, auth provider, OAuth, IndexedDB/Dexie, analytics or service worker.
- No new npm dependencies.
- `next.config.js` security headers unchanged.
- Existing uncommitted Thinking Ledger work preserved and extended, not overwritten.

---

## 5. Risks and mitigations

| Risk | Mitigation in this pass |
|---|---|
| Curated case facts could be wrong or misread | Each research card names a real publication; claims were taken from abstracts/published text retrieved during research. Working papers and books are labelled; no statistics were invented. |
| Users could mistake curated content for live AI analysis | UI says cases are written and reviewed by Avenra, not generated live by AI; Opinion Arena never calls Companion; Media Detective states it cannot browse/watch/verify. |
| "Steelman" / "challenge" copy could pressure users to change views | Copy states all four outcomes are valid; "retain with better reasons" and "suspend judgement" are first-class choices. |
| Companion preferences could be ignored, leaked or over-trusted | Profile kept in `localStorage` only, re-validated server-side against allowlists, transmitted only when the learner sends a message; no inferred traits; explicit instruction that the learner's note cannot override accuracy rules. |
| Prototype surfaces could imply working accounts/memory/connectors | Badges, notices, disabled controls and repeated "not implemented in this build" labels; capability registry is honest about unavailable APIs. |
| Temporary sessions could look persistent | Existing `TemporaryNotice` reused on the new pages; dashboard copy states sessions clear on reload; belief revision shows "Sessions are temporary" context. |
| New pages could hurt accessibility or i18n | Semantic landmarks, fieldsets/legends, real labels, `aria-pressed`/`aria-expanded`, keyboard-operable `Tabs`, focus-ring checks; feature copy typed for both `en` and `id`; curated content language flagged. |
| Gateway billing still blocks live coaching | Companion changes were verified via unit tests and safe-failure browser check only; no claim of live model output. |

---

## 6. Open decisions (not made by this pass)

- **D-006 / OQ-4** — persistence technology (still Proposed; sessions remain in memory).
- **D-018 (proposed)** — account, database and sync architecture.
- **D-019 (architecture accepted by the owner 2026-12-24, after this audit pass; not implemented)** — long-term memory and knowledge-graph design; storage/provider selection remains part of D-018/D-006.
- **D-020 (proposed)** — connector OAuth, scopes and imported-data retention.
- Live AI Gateway billing; Indonesian human review (D-010); legal copy review.
