# Project State

## Current status

Repository documentation foundation established. Product implementation has not started.

Foundation specification work and documentation reconciliation completed on 2026-12-21: `docs/PRODUCT_SPEC_V1.md`, `docs/RESEARCH_BASIS.md`, and `docs/MVP_SCOPE.md` were created; existing briefs, architecture, decisions, state, tasks, and AI usage were reconciled to the seven-stage conceptual workflow, explicit evidence classification, and privacy-first V1 principles.

## Confirmed direction

- Product: Avenra.
- Tagline: Think independently. Learn deeply.
- Primary coding environment: Claude Code.
- Visual identity: Editorial Intelligence.
- Deployment target: Vercel.
- Initial product: responsive web application.
- MVP: Independent Thinking Mode.
- Core principle: develop student reasoning and metacognition rather than replace them.
- Privacy: strictly no analytics, advertising, or third-party trackers in V1 (D-013, Accepted).
- Learning workflow: Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer (seven-stage conceptual model).
- Interaction model: hybrid guided journey + flexible research notebook (D-015, Accepted).
- Success measurement: three dimensions — independent reasoning, evidence literacy, retention and transfer (D-016, Accepted).

## Current known limitations

- No application scaffold yet.
- No AI provider selected or configured.
- No evidence retrieval provider selected.
- No Vercel project linked.
- No automated tests yet.
- No user research or outcome evaluation yet.

## Next action

The specification foundation is complete. Next is human review and approval of the spec, research basis, and MVP scope. After approval, propose the minimal Next.js scaffold and dependencies, and wait for approval before implementation.

Decisions requiring a choice are tracked in `docs/PRODUCT_SPEC_V1.md` §7.

**Unresolved Canonical Questions:**

- **Architecture:** AI provider (OQ-1), persistence technology and retention/export behavior (OQ-4), sensitive input handling (OQ-9).
- **Product/Evaluation:** Localization review process (OQ-6), UI/UX for expert disagreement (OQ-10), transfer metric definition (OQ-11), scope of pilot evaluation data collection (OQ-12).

## Update protocol

After each meaningful work session, record what changed, the commit, tests actually run and results, known defects, and the next concrete task.
