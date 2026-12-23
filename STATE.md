# Project State

## Current status

Prototype scaffold under review in PR #7 (2026-12-23). The branch contains a seven-stage UI, session forms, basic manual source entry, English/Indonesian dictionaries, and a temporary in-memory session adapter. It is not a complete or release-ready MVP; sessions are lost on reload or page close.

**VERIFICATION**: The initial GitHub Actions run failed TypeScript checking because Jest globals were excluded from `tsconfig.json`. The compiler configuration has been corrected to include Jest types. A fresh CI run is pending; do not claim the current branch passes until that run completes.

**ARCHITECTURE**: Persistent storage is not implemented. The provisional Dexie.js/IndexedDB code was removed so D-006 remains unresolved without silently choosing a technology. The current in-memory adapter is temporary and loses sessions on reload or page close.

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
- No account required for core use (D-008, Accepted for MVP).
- Learning workflow: Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer (seven-stage conceptual model).
- Interaction model: hybrid guided journey + flexible research notebook (D-015, Accepted).
- Success measurement: three dimensions — independent reasoning, evidence literacy, retention and transfer (D-016, Accepted).

## Current known limitations

- No remote AI provider selected or configured; D-012 defers local AI only, not the remote-provider decision.
- No evidence retrieval provider selected (deferred to post-MVP).
- Vercel GitHub integration provides PR preview deployments; production domain/alias and production deployment status have not been independently verified.
- ESLint currently applies core rules to JavaScript configuration files; TypeScript/TSX are typechecked with tsc, but TypeScript-aware ESLint rules are not configured. Confirm the latest CI run passes all configured checks.
- No user research or outcome evaluation yet.

## Next action ✅

- [x] CI workflow includes lint, type-check, test, and build steps.
- [x] Added a small unit-test file for stage order and evidence-label constants; coverage of actual persistence and UI flows is still missing.
- [x] Corrected Jest type inclusion and several workflow-state defects during PR audit.
- [ ] Obtain an explicit D-006 storage decision before implementing any persistent session adapter.
- [ ] Complete persistence, source validation, reflection comparison, localization controls, accessibility, and responsive acceptance checks.
- [ ] Prepare demo recording for Devpost submission.
- [ ] Verify Devpost division, links, credits, and submission requirements.

Decisions requiring a choice are tracked in `docs/PRODUCT_SPEC_V1.md` §7. Note: D-006 (Local-first initial persistence) remains Proposed; no storage technology is approved. The provisional Dexie/IndexedDB implementation was removed; no storage technology is approved. OQ-4 remains unresolved.

## Decision Status Summary

| Decision | Status | Notes |
|----------|--------|-------|
| D-006 Local-first initial persistence | Proposed | Storage technology, retention, export, and deletion behavior unresolved; current prototype is memory-only |
| D-008 No account required | Accepted for MVP | Guest mode functioning correctly |
| D-012 Local AI deferred | Accepted for V1 | Offline inference/model downloads phased to post-MVP |
| D-013 No analytics/trackers | Accepted | Privacy-first default |
| D-014 Seven-stage model | Accepted | Canonical workflow |
| D-015 Hybrid interaction | Accepted | Guided + flexible notebook |
| D-016 Three-dimensional success | Accepted | Independent reasoning, evidence literacy, retention/transfer |

**Unresolved Canonical Questions:**

- **Architecture:** AI provider (OQ-1), persistence technology and retention/export behavior (OQ-4), sensitive input handling (OQ-9).
- **Product/Evaluation:** Localization review process (OQ-6), UI/UX for expert disagreement (OQ-10), transfer metric definition (OQ-11), scope of pilot evaluation data collection (OQ-12).

## Update protocol

After each meaningful work session, record what changed, the commit, tests actually run and results, known defects, and the next concrete task.