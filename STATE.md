# Project State

## Current status

Application scaffold implementation complete (2026-12-23). All 7-stage workflow UI built with IndexedDB persistence, English/Indonesian localization. Local commits ready on `feature/toolkit-and-ai-usage` branch.

**VERIFICATION**: TypeScript type check (`tsc --noEmit`) passes. Production build (`npm run build`) compiles successfully, generating 7 static pages. ESLint configured (disabled during builds; requires @next/eslint-plugin-nextjs packages for full linting support).

**BUILD STATUS**: Production build verified locally. CI workflow updated with lint, type check, test, and build steps.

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

- No AI provider selected or configured (deferred to post-MVP per D-012 Local AI deferred out of V1).
- No evidence retrieval provider selected (deferred to post-MVP).
- No Vercel project linked (awaiting deployment setup).
- ESLint requires @next/eslint-plugin-nextjs packages for full linting support (currently disabled during builds).
- No user research or outcome evaluation yet.

## Next action ✅

- [x] Linting and test steps added to CI workflow (commit 090b8b9)
- [x] Unit tests added (13 tests in src/__tests__/session.test.ts)
- [x] Fixed CSS variable format in globals.css (hex → HSL for Tailwind compatibility)
- [x] Fixed button text color from `text-black` to `text-foreground` (invisible text bug)
- [ ] Prepare demo recording for Devpost submission
- [ ] Verify Devpost division, links, credits, and submission requirements

Decisions requiring a choice are tracked in `docs/PRODUCT_SPEC_V1.md` §7. Note: D-006 (Local-first initial persistence) remains Proposed pending decision on storage technology; D-008 (No account required) is Accepted for MVP; IndexedDB is implemented but export/delete behavior pending finalization.

## Decision Status Summary

| Decision | Status | Notes |
|----------|--------|-------|
| D-006 Local-first initial persistence | Proposed | Storage technology pending (SQLite, Dexie.js/IndexedDB chosen); export/delete behavior unresolved |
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