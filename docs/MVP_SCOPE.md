# Avenra — MVP Scope

**Status:** Draft for review. This document is a scope contract, not a feature backlog.
**Last updated:** 2026-12-20
**Companions:** `PRODUCT_SPEC_V1.md`, `PRODUCT_BRIEF.md`, `TASKS.md`, `STATE.md`, `DECISIONS.md`

---

## 1. Purpose

Define the minimum viable product for the Avenra hackathon build: the smallest complete version of the Independent Thinking Mode workflow that can be demonstrated on mobile, in English and Indonesian, with traceable evidence and no account requirement.

This document answers "what is in V1" and "what is explicitly not." It is intentionally conservative. The goal is a coherent, working foundation — not a large collection of speculative features.

---

## 2. Product promise for V1

A student can, without an account, on a phone, in English or Indonesian:

1. Enter a topic, question, claim, or short material.
2. Record an initial position, rationale, confidence, and what evidence would change their mind.
3. Attempt a reasoning step and receive graduated help rather than a finished answer.
4. Investigate using either sources they add manually or, if available, traceable retrieved sources with provenance.
5. Compare sources and identify agreements, conflicts, and limits.
6. Record final reasoning, what changed or did not, why, and remaining uncertainty.
7. Review the session in a history list and delete it.
8. Use the core workflow with keyboard access and at small screen widths.

If a piece of the workflow cannot be completed, the app must show an explicit, recoverable failure state and preserve the student's input.

---

### 2.1 Action transfer is part of the learning promise

For suitable learning sessions, Reflect and Transfer should let a student leave Avenra with **one concrete, safe, ethical, proportionate next action** they can try in an appropriate real-world context. The action should be specific and small enough to begin soon; it must not require the student to feel perfectly ready. The learner may optionally record what happened and one adjustment in the existing session/Thinking Ledger. This is not a mandatory check-in or a new parallel journal.

Acceptance expectations:
- A learner can identify one visible action rather than only a broad self-improvement goal.
- The action includes enough context to make the first step understandable and includes a proportionate safety/ethics check.
- A learner can leave the app and try the action without needing an AI response or further app session.
- A learner can choose not to act, choose a private/rehearsal-sized first step, or pause when the situation is unsafe or high-stakes.
- No streak, time-spent metric, ranking, public proof, or penalty is attached to action completion.

## 3. MVP priorities (P0)

The task's priority list is used as the delivery order. Each item is expected to be demonstrable in the hackathon build.

| # | Priority | What it means for V1 | Acceptance summary |
|---|---|---|---|
| 1 | Simple onboarding | Start without an account; choose English or Indonesian; explain how Avenra works and what is stored locally; privacy notice. | Core workflow starts without sign-up; language choice works; notice states local-first storage. |
| 2 | Thinking Workspace | Create a session; enter topic/material; capture initial reasoning (position, rationale, confidence 0–100, what would change the mind). | Session persists across stages and reload; empty input rejected clearly. |
| 3 | Guided reasoning and hints | Graduated hints; explanation on request; no forced acceptance of AI output. | Hint ladder works; explanation is labeled AI-generated and does not replace student reasoning; error state preserves input. |
| 4 | Evidence investigation and citations | Manual source capture with provenance; optional automated retrieval if a provider is configured; no fabricated citations. | Each source shows title, publisher/date, excerpt, relevance, limitations; unknown source cannot render as retrieved evidence; retrieval failure is distinguishable from no sources. |
| 5 | Source comparison | Place two or more sources side by side; note agreements, conflicts, scope/method differences. | Stacks on mobile, side-by-side on wide screens; conflicts shown with evidence, not an unexplained AI verdict. |
| 6 | Reflection and learning journal | Final reasoning (position, rationale, confidence, decisive evidence, uncertainty, next questions); initial/final comparison; local history; delete. | Comparison shows changes, continuities, and reasons — not a single changed/unchanged score; history lists sessions; delete is immediate and confirmed. |
| 7 | Basic evidence-based progress | Observable-artifact progress: stages completed, sources inspected, reflection recorded. No time/engagement metrics, no rankings. | Progress is descriptive and not presented as a guarantee or comparative ranking. |
| 8 | Responsive UI | Mobile-first core workflow at 360/390/768/1024/1280/1440; keyboard access; visible focus; reduced motion; no color-only status; readable text. | No horizontal scroll at 360px; critical path usable on mobile; automated and manual accessibility checks show no blocking issues. |
| 9 | English and Indonesian | First-class localization of core strings; Indonesian copy human-reviewed before release. | Core workflow renders in both languages without truncation or broken layout at 360px. |

**Priority rationale:** Items 1–4 create the workflow; 5 adds evidence discrimination; 6 creates the learning record and reflection; 7 makes progress honest; 8–9 make it usable. No P0 item depends on an account, a native app, offline inference, or a model marketplace.

---

## 4. In scope for V1

### 4.1 Product scope

- A single responsive web application (proposed: Next.js App Router) with a guest, local-first mode.
- Structured session model with typed stages and persisted student reasoning.
- Server-side AI assistance behind a provider-independent interface, with timeouts, retries, and failure states.
- Structured validation of model output before it is shown.
- Manual source capture with provenance fields; optional retrieval behind the same source model.
- Evidence labels: Supported, Contradicted, Mixed / Contested (one label), Insufficient Evidence, applied to narrow claims, with uncertainty shown.
- Source comparison and side-by-side conflict display.
- Initial/final reflection comparison and local history.
- Basic progress based on observable artifacts.
- English and Indonesian localization of core strings.
- Accessibility: keyboard, screen reader, focus visible, reduced motion, no color-only status.
- No analytics/trackers in V1; no background recording or surveillance.

### 4.2 Technical scope

- Client: responsive web app; local-first session persistence is the proposed direction. Storage technology and retention/export behavior remain unresolved (see `PRODUCT_SPEC_V1.md` OQ-4).
- Server: thin API layer for AI and (optionally) retrieval; no client secrets; server-side input and output validation.
- Model: provider-independent adapter interface; provider selection is an open choice (OQ-1). No model download or local inference in V1.
- Evidence: optional retrieval adapter (Firecrawl is a candidate tool, not an adopted dependency) with provenance fields; manual path is a complete fallback.
- Persistence: local-first storage is proposed for V1; confirm technology, retention, export, and deletion requirements before implementation.
- Testing: unit tests, adapter failure tests, Playwright critical path, responsive checks at documented widths, accessibility checks.
- Deployment: Vercel target per accepted decision D-005; not deployed at the time of writing.

### 4.3 Explicitly out of scope for V1

- Accounts, sign-up, login, password recovery, or cloud sync.
- Guest-to-account migration (design later; not required for the hackathon demo).
- Native iOS/Android or desktop applications.
- Offline inference, model downloads, local model installation, or hardware-aware model recommendations as a working feature.
- Teacher dashboards, class management, rosters, assignments, or grading.
- Leaderboards, competitions, social features, sharing, or notifications.
- Model marketplace, model switching, or provider-agnostic "any model" selection by students.
- WhatsApp, email, Discord, or other messaging integrations.
- Extensive MCP integrations or agentic multi-agent workflows.
- Advanced bot-network detection or AI-content detection of people/accounts.
- Automated grading, certification, or scoring of learning.
- International curriculum packs beyond a configurable example/topic structure.
- Always-on agents, background recording, screen capture, or keystroke logging.
- Analytics, advertising, or third-party trackers (unless a documented need and approval exist).
- Legal claims, medical/psychological advice, or diagnosis.
- Accessibility remediation beyond the V1 checks listed in `PRODUCT_SPEC_V1.md` §9.

---

## 5. Deferred / future phases (not committed)

These are candidates for later phases, not V1 commitments. Each needs its own decision and acceptance criteria.

| Area | Deferred item | Why deferred | Precondition |
|---|---|---|---|
| Accounts | Optional accounts with consent and guest migration | Child-privacy and data-protection review; migration complexity | Legal/privacy review; explicit consent design; tested export/migration |
| Offline/local AI | Local inference with hardware-aware recommendations | Device variability; model licensing; no downloads in V1 | Hardware policy; model evaluation; safety/quality testing; user choice |
| Retrieval at scale | Automated evidence retrieval with abuse controls | Provider terms, quotas, cost, provenance quality | Provider decision; abuse/rate controls; evaluation of retrieved-source quality |
| Teachers | Teacher/observer views and class features | Privacy; not required for the core workflow | Consent and data-minimization design; role permissions |
| Social | Sharing, study groups, peer feedback | Manipulation risk; moderation burden | Safety and privacy review |
| Content | Curriculum packs, multilingual expansion beyond EN/ID | Localization review; scope | Human-reviewed content per locale |
| Accessibility | Broader assistive-technology testing | V1 scope is a baseline | User testing with disabled learners |
| Evaluation | Pilot study with minors | Ethics/consent; sample size | IRB/ethics review as applicable; consent; data plan |

---

## 6. MVP acceptance criteria (contract)

A build is V1-complete for demonstration when all of the following are true, unless a documented exception is approved:

1. **No-account start:** a first-time visitor can start a session without creating an account.
2. **Complete core path:** the student can move through Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer without dead ends.
3. **Student-owned reasoning:** student text is editable and never silently replaced; AI output is presented as a suggestion/prompt and requires explicit action.
4. **No fabricated evidence:** the system cannot display a citation/source it did not retrieve or that the student did not provide; missing fields show "not available."
5. **Honest states:** model failure, retrieval failure, empty results, and offline behavior are distinct and recoverable; student input is preserved.
6. **Reflection:** initial and final reasoning are stored and compared with reasons, not a binary change score.
7. **History and deletion:** completed sessions are listed locally; the student can delete a session, with confirmation.
8. **Responsive:** the critical path works at 360px and at the documented widths with no horizontal scroll and no clipped essential content.
9. **Accessibility:** keyboard-only completion of the critical path; visible focus; labels; status not color-only; reduced-motion respected.
10. **Localization:** core workflow usable in English and Indonesian; Indonesian copy reviewed by a competent human speaker before release.
11. **No manipulative mechanics:** no streaks, shaming, social comparison, or variable rewards.
12. **No secrets in the client:** no provider keys in the bundle or repository; credentials server-side only.
13. **Documentation and disclosure:** this scope, the spec, and AI usage disclosure are current; AI use is disclosed per the competition rules.
14. **Demo:** the 2–3 minute demonstration can show the core path, a source comparison, and a reflection without relying on unmocked external services that may fail.

Definition of Done also requires: no known Critical/High defects on the critical path; tests actually run and results recorded; known limitations documented; and no claim that features are complete unless the relevant check was run.

---

## 7. What V1 does not claim

- Not that it improves learning or test scores.
- Not that it prevents hallucination or overreliance.
- Not that local models are available on all devices or are hallucination-free.
- Not that bot/AI-content detection of people is accurate or in scope.
- Not that it is compliant with every jurisdiction's child-privacy law; compliance review is required for accounts and any data leaving the device.
- Not that it is a general-purpose chatbot or a replacement for a teacher.
- Not that a pilot proves long-term or causal impact.

---

## 8. Scope risks and boundary rules

- **Scope creep:** the core workflow wins. Any new feature must justify displacement of a P0 item or a documented exception.
- **Fake completeness:** no placeholder that looks like real evidence, real citations, or real learner data.
- **Mocked external services:** any mocked AI/retrieval must be clearly labeled in the demo and in development, and must not appear as live evidence.
- **Overclaiming in the demo:** the presentation should state what is demonstrated, what is prototype, and what is not yet validated.
- **Data loss:** local storage can be cleared by the browser or device; this is disclosed, and deletion/export behavior is tested.

---

## 9. Relationship to other documents

- `PRODUCT_SPEC_V1.md` — full product specification, goals, users, journey, requirements, privacy, architecture, risks.
- `PRODUCT_BRIEF.md` — original concise brief; its stage list is reconciled to the seven-stage conceptual model in the spec.
- `TASKS.md` — implementation backlog; this scope defines what P0 means.
- `STATE.md` — current build state and known limitations.
- `DECISIONS.md` — accepted/proposed decisions that constrain scope.
- `RESEARCH_BASIS.md` — evidence status; none of these sources prove the V1 design works.