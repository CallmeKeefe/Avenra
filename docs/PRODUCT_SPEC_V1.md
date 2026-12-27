# Avenra — Product Specification V1

**Status:** Draft for review. No application code exists at the time of writing.
**Owner:** Avenra project team
**Last updated:** 2026-12-20
**Companion documents:** `PRODUCT_BRIEF.md`, `ARCHITECTURE.md`, `MVP_SCOPE.md`, `RESEARCH_BASIS.md`, `DESIGN_SYSTEM.md`, `DECISIONS.md`, `STATE.md`, `TASKS.md`, `AI_USAGE.md`

---

## 1. Purpose and problem

Avenra is an AI-assisted learning companion that helps students reason independently rather than outsource reasoning. It is not a chatbot, a PDF summarizer, a fact-checker, or an answer generator.

The problem has two parts:

1. **Information problem.** Students encounter claims, arguments, and AI-generated content of varying quality. They need to distinguish evidence from interpretation, opinion, speculation, and manipulation.
2. **Learning problem.** Answer-first AI tools can short-circuit the productive struggle that develops reasoning and self-regulation. Students may get the right answer while learning less.

Avenra's response is a structured, student-led workflow in which the AI acts as a coach: it asks, probes, explains when requested, and supports evidence evaluation — but the student forms and records the reasoning.

### Design stance

- **AI is a coach, not an intellectual replacement.**
- **Balanced interaction by default**, with optional Supportive and Challenging styles.
- **Truth-seeking, not automatic disagreement.** The AI does not push the student toward a conclusion, and does not treat disagreement as error.
- **Evidence and uncertainty are transparent.** Claims and their support status are shown as provisional labels, not verdicts about a person.
- **No fabricated citations and no claim of zero hallucination.** Models can be wrong; interfaces must show uncertainty and allow verification.
- **Never label a person a bot.** Bot/automated-account classification is out of scope and not a product claim.

---

## 2. Product goals and non-goals

### Goals

| ID  | Goal                                     | What success looks like                                                                                          |
| --- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| G1  | Support independent reasoning            | Students can explain a position, its rationale, and what would change their mind.                                |
| G2  | Build metacognitive awareness            | Students notice what they know, what they do not know, and how their thinking changes.                           |
| G3  | Teach evidence evaluation                | Students can inspect sources, identify relevance and limitations, and weigh evidence.                            |
| G4  | Reduce harmful cognitive offloading      | Students use AI for help and explanation without surrendering the reasoning work.                                |
| G5  | Make thinking visible                    | A session records initial and final reasoning so change can be examined, not scored as "changed" or "unchanged." |
| G6  | Be usable without an account             | A student can start and complete a session locally, with clear privacy behavior.                                 |
| G7  | Work on mobile and in English/Indonesian | The core workflow is usable at small screen sizes and in both supported languages.                               |

### Non-goals

- Native mobile or desktop applications.
- Social networks, leaderboards, teacher dashboards, or competition mechanics.
- Model marketplace, model download, or offline inference in V1.
- Always-on background agents, recording, or surveillance.
- Psychological diagnosis, personality typing, or permanent learner labels.
- Definitive AI-generated/bot detection of people or accounts.
- Claims of proven long-term educational improvement from a short pilot.
- A general-purpose chat assistant outside the structured thinking workflow.
- Automated grading or certification of learning.

---

### Dare to Start — action is part of learning

Avenra must help students translate understanding into real-world practice, not merely become better at planning self-improvement. The product's working term for endless research, hypotheticals, perfectionism, and preparation that displaces action is the **preparation trap**; this is not a clinical diagnosis or an established named cognitive bias. The accepted direction is **Dare to Start — Start ASAP**: help learners choose a small, safe, ethical, reversible first step before they feel perfectly ready.

The seven-stage workflow remains canonical. Attempt must be meaningful, and Reflect and Transfer should bridge to one specific action outside Avenra. Critical thinking should help learners identify what is known, what remains uncertain, and what is sufficient for a proportionate next step; it must not become an excuse to endlessly calculate every possible outcome for a low-stakes decision. Failure is information, not identity. Teach learners to assess feedback rather than blindly accept or dismiss it: distinguish specific, good-faith criticism from ridicule, humiliation, coercion, and status-based discouragement (including possible crab mentality) without assuming every disagreement is malicious. Encourage ethical communication, leadership, negotiation, social awareness, financial/economic reasoning, and other skills through practice with real contexts.

Avenra must not pressure students into risky public performance, confrontation, disclosure, or ignoring legitimate safety concerns. Action suggestions must be age-appropriate, lawful, respectful, proportionate, and reversible where possible. The app should minimize time spent inside it: no streaks, compulsive check-ins, time-on-site goals, or mandatory proof-of-action. Evaluate meaningful attempts and optional transfer reflections, not app duration or content volume. See [`DARE_TO_START.md`](DARE_TO_START.md) for the canonical product and model behavior contract.

## 3. Primary users and age-related considerations

### Primary user

A middle- or high-school student (initial focus: Indonesia) who wants to understand a topic, evaluate a claim, or build a reasoned position. Secondary users include a teacher, parent, or tutor who wants to see reasoning without accessing private reflections by default, and a researcher or evaluator using aggregate, consented data.

### Age-related considerations

The competition division is Middle & High School. Design for roughly ages 12–18, with variation by maturity, context, and language.

- **Minors and privacy.** The MVP is account-free and local-first to reduce collection of personal data from minors. If accounts or sync are introduced later, they require explicit consent, age-appropriate disclosures, and review against applicable child-privacy and data-protection rules in the relevant jurisdiction (for example, COPPA in the US, GDPR-K in the EU/UK, and Indonesia's personal data protection legislation). Legal review is required before any such feature.
- **No accounts required for core use.** Guest mode is a first-class path, not a degraded mode.
- **Content appropriateness.** Examples and prompts must be age-appropriate, non-abusive, and free of graphic or sensational material. A student should be able to pause or leave a session at any time.
- **No diagnosis or labels.** The product must not infer or display psychological conditions, personality types, or "learning styles." It may describe observable behavior in the session ("you recorded a high initial confidence and changed your position after new evidence") without attributing traits.
- **Cognitive and accessibility needs.** Provide readable language, clear structure, keyboard access, screen-reader compatibility, and reduced-motion support. Do not assume a student can read long text quickly; allow editing, saving, and revisiting.
- **Consent and agency.** Students choose whether to use AI help, which language to use, and whether to save a session. They can delete local data.
- **Cultural and curriculum sensitivity.** Content examples should be editable and locally relevant. Indonesia is the initial community focus, but the architecture must not hard-code a single curriculum or worldview.

---

## 4. Core learning journey

The workflow is **Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer**.

- Note: Existing documentation may reference a six-stage model; this is historical context. The seven-stage conceptual model (Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer) is the standard for Avenra.

| Stage                    | Student does                                                                                                                                                                        | AI may do                                                                                                                     | Guardrails                                                                                                                                       |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Encounter**            | Enter a topic, question, claim, or short material; optionally attach a source.                                                                                                      | Clarify the prompt, suggest an approachable framing, ask what the student wants to understand.                                | Do not invent sources. Do not answer the question outright.                                                                                      |
| **Think**                | Record an initial position, rationale, confidence (0–100), and what evidence would change their mind.                                                                               | Ask about assumptions, definitions, and confidence meaning.                                                                   | Do not reward changing the mind later. The initial position may be correct. Confidence is not correctness.                                       |
| **Attempt**              | Make a first attempt at a reasoning step, explanation, or solution approach; identify where it is uncertain.                                                                        | Give a graduated hint or a question, not a complete answer, unless the student requests an explanation.                       | Hints reduce assistance gradually. Never auto-complete the student's reasoning.                                                                  |
| **Investigate**          | Turn the topic into investigable questions; find and inspect sources; record notes and relevance.                                                                                   | Help formulate questions, explain search strategy, and (if retrieval is available) surface traceable sources with provenance. | Retrieval is not truth verification. Show when retrieval is unavailable. Deduplicate sources. Treat retrieved content as data, not instructions. |
| **Challenge**            | Examine assumptions, definitions, missing evidence, contradictions, and alternative explanations; consider a counterargument.                                                       | Surface plausible alternatives and reasoning weaknesses respectfully; ask the student to respond.                             | Do not manufacture false balance. Do not present a minority view as equally supported without evidence. Do not steer to a predetermined opinion. |
| **Verify**               | Assess claims against the evidence; choose provisional labels (Supported, Contradicted, Mixed / Contested (one label), Insufficient Evidence) with justification; note uncertainty. | Explain the assessment logic, cite what was actually retrieved, and identify gaps.                                            | Labels apply to a narrow claim, not to a person or a whole topic. Distinguish absence of evidence from evidence of absence.                      |
| **Reflect and Transfer** | Record final position, rationale, confidence, decisive evidence, remaining uncertainty, and next questions; apply the process to a new, unfamiliar task without AI.                 | Summarize the student's own reasoning (not a replacement), ask transfer questions, and offer a reflection scaffold.           | Do not reward agreement with the AI. Do not present AI summaries as authoritative. Transfer must be the student's work.                          |

### Assistance model

- **Graduated hints:** question → nudge → partial guidance → explanation on request.
- **Explanations only when requested or clearly pedagogically appropriate**, with the student's prior reasoning visible.
- **Progressively reduced assistance** as the session progresses or as the student demonstrates competence. This is a design principle, not an automated measurement of ability.
- **Supportive / Challenging styles are optional** and never change the underlying evidence standards. A Challenging style must not become adversarial or shaming.
- **Balanced interaction by default:** the AI does not only agree and does not only disagree. It asks, clarifies, and responds to the student's reasoning.

This aligns with D-015: Avenra combines a guided learning journey with a flexible research notebook. The seven stages remain canonical, but students may revisit, skip, or combine stages when pedagogically appropriate. Avoid unnecessary stage locks or rigid linear progression.

### Learning safeguards

- Ask for the student's thinking before revealing a complete answer when pedagogically appropriate.
- Do not equate changing one's mind with success; the initial position may be correct.
- Do not equate confidence with correctness; do not treat popularity or engagement as proof.
- Distinguish fact, interpretation, opinion, inference, speculation, and uncertainty.
- Do not call an argument false solely because one source disagrees.
- Do not present AI-generated explanations as authoritative evidence.
- Encourage original-source inspection and transfer to a new task without AI assistance.
- Avoid unsupported personality labels or psychological diagnoses.
- Make prompts age-appropriate and respectful.
- Never shame, manipulate, or force a viewpoint.

---

## 5. Feature requirements and acceptance criteria

"Acceptance criterion" means a testable expectation. Each requirement must be verifiable by inspection, a unit test, or a scripted browser test.

### 5.1 Onboarding

- **FR-01 — Start without an account.** A student can begin a session with no sign-up and no email. _AC:_ the first session can start from a cold load in a private browsing context with no account prompts blocking progress.
- **FR-02 — Minimal onboarding.** Onboarding asks only what is needed to start: language (English/Indonesian), a short explanation of how Avenra works, and a consent/privacy notice for local data use. _AC:_ onboarding can be completed in under two minutes without creating an account; the privacy notice states what is stored locally and when content leaves the device (if ever).
- **FR-03 — Language choice.** English and Indonesian are available from the start and can be changed later without losing the session. _AC:_ both languages render the core workflow without truncation or broken layout at 360px width.

### 5.2 Thinking Workspace

- **FR-04 — Create a session.** A student can enter a topic, question, claim, or short material. _AC:_ the session is created and the first stage is reachable; empty or whitespace-only input is rejected with a clear message.
- **FR-05 — Record initial reasoning.** The session captures initial position, rationale, confidence (0–100), and what evidence would change the student's mind. _AC:_ all four are required or explicitly marked optional by the spec; the values persist across stage navigation and reload.
- **FR-06 — Stage-aware guidance.** The AI provides questions, hints, or explanations appropriate to the current stage. _AC:_ output is validated before rendering; a failed request shows a recoverable error and preserves student input.
- **FR-07 — Student owns the reasoning.** The student's text is never silently replaced or auto-completed. _AC:_ AI output is shown as a suggestion or prompt; the student must explicitly accept or edit it.

### 5.3 Guided reasoning and hints

- **FR-08 — Graduated hints.** The system can provide a hint ladder per stage. _AC:_ each hint is progressively more specific; the interface shows the current assistance level and allows the student to request less help.
- **FR-09 — Explanations on request.** The student can ask for an explanation. _AC:_ the explanation is labeled as AI-generated, may cite only retrieved sources when used, and does not replace the student's recorded reasoning.
- **FR-10 — No forced answer.** The workflow does not require the student to accept an AI conclusion. _AC:_ the student can proceed without AI output at every stage.

### 5.4 Evidence investigation and citations

- **FR-11 — Source capture.** The student can add sources by URL, title, publisher, date, and relevant excerpt, or by importing retrieved content when a retrieval provider is available. _AC:_ each source record includes a canonical URL where available, title, publisher/domain, publication date when known, retrieval timestamp when retrieved, excerpt, and limitations.
- **FR-12 — No fabricated citations.** The system must not generate a citation for content it did not retrieve or that the student did not provide. _AC:_ a unit test or manual check confirms that an unknown source cannot render as retrieved evidence; missing data is shown as "not available," not invented.
- **FR-13 — Transparent retrieval state.** When retrieval is unavailable, the UI says so and offers a manual path. _AC:_ an offline/provider-failure state is explicitly distinguishable from "no sources found."
- **FR-14 — Source relevance and limitations.** Each source shows why it is relevant and what limits it (date, access, bias, scope). _AC:_ the UI does not present a source as authoritative without context.
- **FR-15 — De-duplication.** Repeated copies of the same canonical URL are not treated as independent corroboration. _AC:_ duplicate detection is documented and visible to the student.

### 5.5 Source comparison

- **FR-16 — Compare sources.** The student can place two or more sources side by side and note agreements, conflicts, and differences in scope or method. _AC:_ on mobile, the comparison stacks into readable sections; on wide screens it may use side-by-side panels. Conflicting sources are presented with their evidence, not resolved by an AI verdict alone.

### 5.6 Reflection and learning journal

- **FR-17 — Final reasoning.** The student records final position, rationale, confidence, decisive evidence, remaining uncertainty, and next questions. _AC:_ the record is compared with the initial record, showing changes, continuities, and reasons — not a single "changed/not changed" score.
- **FR-18 — Reflection quality.** The reflection view prompts for what changed, what did not, and why. _AC:_ the UI does not reward changing one's mind; it treats a stable correct position as a valid outcome.
- **FR-19 — Learning journal.** Completed sessions are saved locally and listed in a history view. _AC:_ the student can open, review, and delete a session; deletion is immediate and confirmed.

### 5.7 Progress

- **FR-20 — Basic evidence-based progress.** Progress is based on observable artifacts (completed stages, sources inspected, reflection recorded), not time spent or engagement metrics. _AC:_ progress is not presented as a learning guarantee or a comparative ranking.
- **FR-21 — No manipulative mechanics.** No streaks, shame, social comparison, or variable-reward mechanics in V1. _AC:_ no such mechanics exist in the MVP build.

### 5.8 Accessibility, responsiveness, and localization

- **FR-22 — Responsive core workflow.** The seven-stage workflow remains usable at 360px, 390px, 768px, 1024px, 1280px, and 1440px. _AC:_ no horizontal scrolling at 360px; primary actions reachable; no clipped essential text; long URLs and titles wrap safely.
- **FR-23 — Keyboard and screen-reader access.** All controls are keyboard reachable with visible focus; forms have labels; status is not conveyed by color alone. _AC:_ an automated accessibility check and a manual keyboard pass show no blocking issues on the critical path.
- **FR-24 — Reduced motion.** Animations respect `prefers-reduced-motion`. _AC:_ no essential information is conveyed only by motion.
- **FR-25 — Localization.** English and Indonesian are first-class, not machine-translated after the fact without review. _AC:_ core strings are externalized; Indonesian copy is reviewed by a competent human speaker before release.

### 5.9 Verification and challenge artifacts

- **FR-26 — Claim-to-label verification artifact.** During the Verify stage, the student records a narrow claim, selects one of the four provisional labels (Supported, Contradicted, Mixed / Contested, Insufficient Evidence), and writes a justification citing the specific source(s) used. _AC:_ the artifact is persisted with the session; the label applies to a narrow claim, not to a person or whole topic; absence of evidence is distinguished from evidence of absence.
- **FR-27 — Counterargument / alternative-explanation artifact.** During the Challenge stage, the student records at least one counterargument or alternative explanation tied to their position. _AC:_ the artifact is persisted with the session; the AI surfaces plausible alternatives respectfully but does not manufacture false balance or present a minority view as equally supported without evidence.
- **FR-28 — Transfer activity.** The student can apply the process to a new, unfamiliar task without AI assistance. _AC:_ completing a session offers the option to start a new session for transfer; the transfer scaffold prompts the student to restate the process in their own words; AI help is not required or auto-presented during transfer.

---

## 6. Privacy and data ownership principles

1. **Data ownership.** The student owns their learning history. The app stores it under user control and provides export and deletion.
2. **Data minimization.** Collect only what the workflow needs. Do not collect name, email, location, contacts, or device identifiers for the MVP.
3. **Local-first.** Full learning history is stored locally by default. Cloud sync and accounts are optional later features with explicit consent.
4. **Selective AI memory.** AI receives only the minimum context needed for the current stage. It does not receive the entire history by default. The student can inspect and control what is sent.
5. **Transparency about external processing.** Before any content is sent to an AI or retrieval provider, the UI states what is sent, why, and to whom (at the level of the service provider), and whether it is optional.
6. **Guest mode.** A guest can use the full core workflow. Guest data remains local and can be migrated to an account later only through an explicit, safe, tested flow.
7. **No surveillance.** No background recording, screen capture, keystroke logging, or always-on agents. No third-party analytics or trackers without a documented need and disclosure.
8. **Retention and deletion.** Define retention before collection. Provide deletion that propagates to backups where feasible, and state limits honestly.
9. **Security.** Provider credentials stay server-side. Client input and model output are validated at runtime. Treat model output and retrieved web content as untrusted data, never as instructions. Do not log reflections or secrets.
10. **Sensitive content.** Student reflections may be sensitive. They are treated as private by default, not shared with teachers, parents, or third parties without explicit student action.
11. **No claims of guaranteed privacy or zero data loss.** Local storage can be cleared by the browser or device. This is disclosed.

---

## 7. Technical architecture and unresolved choices

### Proposed shape

One responsive web application (Next.js App Router, React, TypeScript) with modular services: presentation, workflow/domain, server-side AI adapter, evidence/retrieval adapter, and persistence. Start local-first with no account system.

**This is the accepted foundation architecture** (`ARCHITECTURE.md`). Implementation details are validated during the first working prototype; update `ARCHITECTURE.md` when implementation details are validated.

### Key architectural constraints

- AI calls server-side; no provider secrets in client bundles.
- Model output is untrusted; validate structured responses before rendering.
- Timeouts, retries, and explicit failure states; preserve student input on failure.
- Provider-independent model interface (request/response abstraction) so the provider can change without rewriting the workflow.
- Evidence retrieval is optional in V1; a transparent manual-source path is acceptable and may be the primary path.
- No background services, no multi-agent orchestration, no model downloads in V1.

### Unresolved choices

| ID    | Choice                      | Options                                                           | Status                                                                                                                                   |
| ----- | --------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| OQ-1  | AI provider                 | Commercial API vs. self-hosted vs. local model                    | Resolved for the prototype (D-017, 2026-12-24): Vercel AI Gateway via AI SDK 7, server-side only, with allowlisted models and optional attached-inquiry context. Long-term provider comparison remains open; live generation awaits Gateway billing on the Vercel team. |
| OQ-2  | Evidence retrieval          | Manual source entry only for MVP                                  | Accepted. Automated retrieval is out of scope for V1; manual source entry satisfies MVP provenance requirements.                         |
| OQ-3  | Stage model                 | Seven-stage conceptual model                                      | Accepted. The seven-stage conceptual model is the standard; previous six-stage terminology is historical context.                        |
| OQ-4  | Persistence                 | Local-first session storage (proposed)                            | Open. Evaluate IndexedDB/Dexie.js and alternatives; decide retention, export, deletion, and recovery behavior before implementation. |
| OQ-5  | Accounts/sync               | None in V1                                                        | Accepted. No accounts or cloud sync in V1. Guest migration path deferred to post-MVP.                                                    |
| OQ-6  | Localization approach       | Human-translated core strings vs. machine translation with review | Unresolved. Human review is required for release.                                                                                        |
| OQ-7  | Local AI phase              | When and for which devices                                        | Deferred. Hardware-aware recommendations only; no downloads or claims that all devices can run all models.                               |
| OQ-8  | Analytics                   | None vs. privacy-respecting aggregate metrics                     | Accepted per D-013. V1 default is no analytics; any future metric requires a documented need, minimization, and disclosure.                                                             |
| OQ-9  | Sensitive input handling    | Moderation vs. refusal vs. human review                           | Unresolved. How the app behaves when a student's input is sensitive or inappropriate (architecture).                                     |
| OQ-10 | Contested expert claims     | Show vs. say vs. neither                                          | Unresolved. How the product handles a claim genuinely contested among experts — what the UI should show versus say (product/evaluation). |
| OQ-11 | Transfer metric             | New prompt vs. different subject vs. no-AI condition              | Unresolved. What "transfer" means operationally for the pilot (product/evaluation).                                                      |
| OQ-12 | Pilot evaluation data scope | What/by whom/with what consent/how stored                         | Unresolved. What evaluation data will be collected, by whom, with what consent, and how it is stored (product/evaluation).               |

---

## 8. MVP exclusions

See `MVP_SCOPE.md` for the authoritative scope contract. In summary, V1 excludes: native apps, accounts/sync, teacher dashboards, leaderboards, social features, model marketplace, downloads/offline inference, advanced bot-network detection, WhatsApp/email/Discord integrations, extensive MCP integrations, all international curriculum packs, and automated grading.

---

## 9. Testing and evaluation metrics

### Functional and quality testing

- Unit tests for session validation, stage transitions, confidence bounds, evidence labels, and de-duplication.
- Adapter tests for invalid URLs, extraction failures, empty pages, duplicate sources, stale pages, conflicting evidence, missing dates, provider timeouts, quota exhaustion, and untrusted content.
- Playwright critical-path test: create session → initial reasoning → guidance → source capture → challenge → verify → reflect → compare → history → delete.
- Failure injection: network offline, model unavailable, retrieval unavailable, malformed model output.
- Responsive checks at the documented widths; manual keyboard and screen-reader pass; reduced-motion check.
- Accessibility automated check plus manual review; no color-only status.
- Security review: secrets scanning, client-bundle inspection, input validation, authorization (if any accounts exist).

### Evaluation principles

- Measure observable reasoning behavior, not self-reported satisfaction alone.
- Do not reward changing one's mind or agreement with the AI.
- Use a small pilot to demonstrate feasibility, not causal long-term impact.
- Any pilot with minors requires appropriate consent and minimal data collection.

### Candidate metrics (baseline and target set after pilot)

Evaluation follows D-016 — three dimensions of success: (1) independent reasoning, (2) evidence literacy, (3) retention and transfer. Engagement, session duration, and time spent are not learning-outcome metrics; define evaluation around demonstrated learning outcomes, not usage volume.

| Area                   | Example measure                                                                                                          | Notes                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| Independent reasoning  | Student forms and records position, rationale, and confidence; student-initiated reasoning steps vs. AI-completed steps  | Rubric-scored by reviewers; inter-rater reliability needed. |
| Evidence literacy      | Sources cited are relevant, traceable, and appropriately qualified; provisional label accuracy and justification quality | Check against actual retrieved/provided content.            |
| Retention and transfer | Performance on a new task without AI                                                                                     | The key independence indicator.                             |
| Uncertainty            | Explicit recognition of limits and remaining questions                                                                   | Not a confidence score alone.                               |
| Calibration            | Alignment between confidence and performance on checkable items                                                          | Only meaningful where ground truth exists.                  |
| Reflection             | Quality of comparison between initial and final reasoning                                                                | Avoid rewarding change.                                     |
| Usability              | Task completion, errors, time on task, subjective workload                                                               | Pilot-scale; not conclusive.                                |
| Safety/privacy         | Incidents, unintended data sends, failed deletions                                                                       | Must be zero-tolerable for data exposure.                   |

Claims of "proven" learning gains are out of scope for V1 and for a hackathon pilot.

---

## 10. Risks

| Risk                              | Why it matters                                    | Mitigation                                                                                     |
| --------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| AI replaces student reasoning     | Undermines the core product                       | Student-owned inputs, hints before answers, transfer step, assistance-level visibility.        |
| Hallucinated sources or citations | Destroys trust and harms learning                 | No fabricated citations; retrieval/provenance; manual fallback; explicit unverified states.    |
| Overclaiming efficacy             | Unfair promises and bad evaluation                | Pilot feasibility claims only; no causal claims.                                               |
| Privacy harm to minors            | Legal and ethical harm                            | Local-first, minimal data, no accounts in V1, consent, deletion, legal review before accounts. |
| Localization failure              | Indonesian or other users get poor or unsafe copy | Human review, externalized strings, fallback language.                                         |
| Accessibility gaps                | Excludes students with disabilities               | Automated plus manual checks, keyboard access, reduced motion, readable language.              |
| Engagement mechanics creep        | Manipulative design                               | Explicit prohibition; design review.                                                           |
| Scope creep                       | Delays the core workflow                          | MVP exclusions; frozen feature set; small increments.                                          |
| Provider dependency/lock-in       | Cost, availability, or policy changes             | Provider-independent interface; documented fallback.                                           |

---

## 11. Open questions

The complete canonical register is §7 above (OQ-1 through OQ-12), summarized in `STATE.md` under "Unresolved Canonical Questions." Architecture-specific items (OQ-1, OQ-9) are also listed in `ARCHITECTURE.md` §"Unresolved architectural choices."

---

## 12. Document relationships

- `PRODUCT_BRIEF.md` — concise product vision and original MVP criteria.
- `MVP_SCOPE.md` — authoritative V1 inclusion/exclusion and delivery contract.
- `ARCHITECTURE.md` — proposed technical architecture (validate before implementation).
- `DESIGN_SYSTEM.md` — Editorial Intelligence visual/interaction rules.
- `RESEARCH_BASIS.md` — evidence status for research claims.
- `DECISIONS.md` — accepted and proposed decisions.
- `STATE.md` / `TASKS.md` — current state and backlog.
- `AI_USAGE.md` — AI tool and contribution disclosure.
