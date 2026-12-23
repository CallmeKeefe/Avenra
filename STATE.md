# Project State

## Current status

Application scaffold implementation complete (2026-12-23). All 7-stage workflow UI built with IndexedDB persistence, English/Indonesian localization. Local fixes verified and pushed to remote `origin/feature/toolkit-and-ai-usage`.

**VERIFICATION**: Local commits `5b14575` (stage navigation + CSS fixes) and `8afc87f` (TASKS.md update) pushed to remote. CI checks passing.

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

- No AI provider selected or configured (deferred to post-MVP).
- No evidence retrieval provider selected (deferred to post-MVP).
- No Vercel project linked (awaiting deployment setup).
- No automated tests yet (Playwright e2e tests pending).
- No user research or outcome evaluation yet.

## Next action

Complete MVP with AI provider integration, evidence retrieval, and testing. Run build verification, tests, and responsive checks. Prepare Devpost submission.

## Changes since last update

- **Fixed database schema**: Changed `'++id'` to `'id'` for UUID primary key in `src/lib/db/index.ts:17`.
- **Fixed CSS variables**: Corrected `--text-primary` → `--foreground`, `--focus-ring` → `--ring` in `src/app/globals.css`.
- **Implemented stage navigation**: All 7 stage components now have functional `onComplete` handlers.
- **Verified evidence label system**: Four states (Supported, Contradicted, Mixed/Contested, Insufficient Evidence) implemented in VerifyStage.
- **Verified reflection workflow**: ReflectStage captures key insights and transfer opportunities.
- **Pushed commits**: Local fixes pushed to `origin/feature/toolkit-and-ai-usage` (commits 5b14575, 8afc87f).

Decisions requiring a choice are tracked in `docs/PRODUCT_SPEC_V1.md` §7.

**Unresolved Canonical Questions:**

- **Architecture:** AI provider (OQ-1), persistence technology and retention/export behavior (OQ-4), sensitive input handling (OQ-9).
- **Product/Evaluation:** Localization review process (OQ-6), UI/UX for expert disagreement (OQ-10), transfer metric definition (OQ-11), scope of pilot evaluation data collection (OQ-12).

## Update protocol

After each meaningful work session, record what changed, the commit, tests actually run and results, known defects, and the next concrete task.
