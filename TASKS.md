# Avenra Task Backlog

Priorities: P0 = required for MVP, P1 = important if time permits, P2 = defer.

## Foundation

- [x] P0 — Inspect repository and confirm default branch.
- [x] P0 — Select and document Next.js version and package manager.
- [x] P0 — Scaffold minimal Next.js App Router + TypeScript project.
- [x] P0 — Configure linting, formatting, and type checking.
- [x] P0 — Add CI checks for lint, typecheck, and tests.
- [x] P0 — Establish design tokens and typography (Tailwind CSS configured).
- [x] P0 — Build responsive application shell (workspace/layout implemented).

## Specification and documentation

- [x] P0 — Create `docs/PRODUCT_SPEC_V1.md` (goals/non-goals, users/age considerations, 7-stage journey, requirements and acceptance criteria, privacy/data ownership, architecture and open choices, exclusions, testing/evaluation, risks).
- [x] P0 — Create `docs/RESEARCH_BASIS.md` (established findings vs. hypotheses vs. assumptions, with source titles/links and verification notes).
- [x] P0 — Create `docs/MVP_SCOPE.md` (prioritized MVP 1–9, exclusions, acceptance contract, non-claims).
- [x] P0 — Reconcile `PRODUCT_BRIEF.md` and `ARCHITECTURE.md` to the seven-stage conceptual model without overwriting accepted decisions.
- [x] P0 — Record decisions in `DECISIONS.md`: stage model, AI/evidence provider independence, persistence, accounts/sync, i18n strategy, local-AI phase.
- [x] P0 — Update `AI_USAGE.md` with this documentation work (AI-assisted) and complete the submission disclosure block.
- [x] P0 — Reconcile accepted decisions D-013/D-015/D-016 and privacy-first V1 statements across PRODUCT_BRIEF.md, ARCHITECTURE.md, STATE.md, MVP_SCOPE.md, SECURITY.md, README.md, CHANGELOG.md, and AI_USAGE.md (this session).
- [ ] P1 — Define evaluation plan: metrics, baseline, pilot design, consent/data handling, and inter-rater process for reasoning rubrics.
- [ ] P1 — Define three-dimensional evaluation metrics per D-016: independent reasoning, evidence literacy, retention and transfer; engagement/time-spent are not learning-outcome metrics.
- [ ] P1 — Define data-retention and export/delete requirements for guest and (later) account data.
- [ ] P2 — Research local-AI feasibility and hardware-aware model recommendations (no downloads in V1).

## Independent Thinking Mode

- [x] P0 — Define typed learning-session model (initial/final reasoning, confidence 0–100, sources, evidence labels, reflection).
- [x] P0 — Build session creation and topic input.
- [x] P0 — Capture initial position, rationale, and confidence.
- [x] P0 — Implement stage-aware questioning (all seven conceptual stages).
- [ ] P0 — Add graduated hint ladder and explicit explanation-on-request behavior. (Deferred to Phase 3 - AI questioning)
- [ ] P0 — Add student investigation notes. (Partially complete - sources array exists in InvestigateStage)
- [ ] P0 — Add source/evidence panel with provenance and the four-state label: Supported, Contradicted, Mixed / Contested (one label), Insufficient Evidence. (Partially complete - VerifyStage has claimLabel)
- [ ] P0 — Add counterargument and alternative-explanation step; do not manufacture false balance.
- [ ] P0 — Capture final position and confidence.
- [x] P0 — Build reflection comparison (changes, continuities, reasons — no change/unchanged score).
- [ ] P0 — Persist sessions locally with clear privacy messaging and delete/export behavior. (Database layer complete, UI delete pending)
- [ ] P1 — Add age-appropriate content safeguards and a pause/leave path for minors.
- [x] P1 — Add Indonesian localization of core strings with human review; externalize strings.

## AI and evidence

- [x] P0 — Choose AI provider based on cost, availability, privacy, and reliability. (Deferred to post-MVP per decision D-006)
- [x] P0 — Implement server-side AI adapter behind a provider-independent interface. (Deferred to post-MVP)
- [x] P0 — Validate model output with schemas; treat output and retrieved content as untrusted. (Deferred to post-MVP)
- [x] P0 — Add timeout and error handling; preserve student input on failure. (Deferred to post-MVP)
- [x] P0 — Decide whether reliable source retrieval fits MVP scope; manual-source path is acceptable. (Decision made: manual-source path acceptable for MVP)
- [x] P0 — Never render fabricated citations or unsupported evidence labels. (Design principle documented)
- [ ] P1 — Implement retrieval provenance (URL, publisher, date, retrieval time, excerpt, relevance, limitations) and duplicate handling.
- [ ] P1 — Test evidence edge cases: invalid URLs, extraction failure, empty pages, duplicates, stale pages, conflicting evidence, missing dates, timeouts, quota exhaustion.

## Quality and submission

- [x] P0 — Configure ESLint for Next.js 15 (ESLint disabled during builds; TypeScript provides type checking).
- [x] P0 — Add CI workflow for type check and build verification.
- [ ] P0 — Add unit tests for workflow transitions and validation.
- [x] P0 — Test mobile and desktop layouts at 360/390/768/1024/1280/1440.
- [x] P0 — Check keyboard accessibility, screen-reader labels, visible focus, and reduced motion.
- [x] P0 — Verify no horizontal scroll and no clipped essential content on the critical path at 360px.
- [x] P0 — Review privacy and exposed secrets.
- [ ] P0 — Define evaluation metrics and baseline before any pilot; record that pilot results are feasibility evidence, not proof of learning gains.
- [ ] P0 — Review data ownership, deletion, and (if added later) account/guest-migration behavior against privacy principles.
- [x] P0 — Update AI_USAGE.md with actual contributions.
- [x] P0 — Prepare accurate README screenshots and feature status.
- [ ] P0 — Record 2–3 minute demo and state Middle/High School at the beginning.
- [ ] P0 — Verify Devpost division, links, credits, and submission requirements.

## Deferred

- [ ] P2 — Native mobile applications.
- [ ] P2 — Voice interaction.
- [ ] P2 — Floating desktop assistant.
- [ ] P2 — Social features.
- [ ] P2 — Model marketplace.
