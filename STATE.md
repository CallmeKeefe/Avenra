# Project State

## Current status

Design and product-area pass on `feature/warm-editorial-redesign` (PR #8 branch, 2026-12-23). The branch carries the "Field Journal" (Warm Interactive Editorial v2/v3) redesign of the seven-stage learning surfaces, plus honest, clearly labelled product surfaces for Companion (`/companion`), Live capture (`/live`), Model Library (`/models`), Knowledge Library (`/library`), Settings (`/preferences`), Privacy (`/privacy`) and Terms (`/terms`). Sessions remain in memory only and are lost on reload or page close; preferences (language, theme, motion) live in the browser's `localStorage`.

**VERIFICATION (local, 2026-12-23):** `npx tsc --noEmit` passes, `npm run lint` passes with zero warnings, `npm test -- --ci` passes (4 suites, 44 tests), `npm run build` passes (Next.js 15 production build). Browser checks in the sandbox browser covered Overview, workspace creation and Encounter, Knowledge Library, Companion (message, agent-state preview with Allow, dialog focus), Model Library (filters, search, detail sheet), Live (capture permission/unavailable states), the voice panel, Settings (theme switching light/dark/system, tabs), Privacy, command menu (⌘K), the mobile drawer and viewports 390×844, 749×549 and 1366×900 with no console errors or horizontal overflow. Remote CI status for this branch has not been re-checked from here.

**VERIFICATION (local, 2026-12-24, Companion provider pass):** `npx tsc --noEmit`, `npm run lint` (zero warnings), `npm test -- --ci` (4 suites, 64 tests) and `npm run build` pass. The real `POST /api/companion` rejects invalid input with 400 and maps the current Gateway billing failure to a safe 502 `provider_unavailable` response (no provider detail leaked). In the sandbox browser: model switching, thread sheet, error + retry, stop generation, attached-inquiry context payload, light/dark themes and 390×844 layout were checked. Because the live model call is blocked by billing, the successful streaming path was exercised in the browser with a stubbed NDJSON response and separately in unit tests; it has not yet been confirmed against a billed Gateway call.

## Companion AI provider connection (2026-12-24)

- Connected Companion to Vercel AI Gateway with the Vercel AI SDK (`ai` 7.1.20, server-side only). `src/app/api/companion/route.ts` delegates to `src/lib/companion-route.ts`, which validates requests, applies a best-effort per-instance rate limit, and streams newline-delimited `delta` events ending in `done` or `error`.
- Allowlisted models (`src/lib/companion.ts`): Claude Haiku 5.5 (default), Claude Sonnet 5.5 and GPT 5.4 Mini. The model sheet lists the real provider and models; each assistant message is labelled with the model that answered.
- A learning-coach system prompt (`src/lib/companion-ai.ts`) keeps replies Socratic, marks uncertainty, forbids invented citations or claims of browsing/tools, and wraps attached inquiry data as escaped JSON reference data. Only the whitelisted inquiry fields (`buildCompanionContext`) are sent; sources, notes and session metadata are never included.
- The Companion UI now streams real replies with safe Markdown rendering (`react-markdown` + `remark-gfm`, no raw HTML), Stop, Try again, in-tab threads, attachment status and a live "How this reply runs" panel replacing the old scripted agent preview. English and Indonesian copy were updated; Indonesian strings are AI-drafted and await human review (D-010).
- D-017 records the provider choice. OQ-1 is resolved for the prototype; D-006 (storage) and D-012 (local AI) are unchanged, and threads remain in memory only.
- **Blocker:** Vercel AI Gateway rejects model requests from this workspace's Vercel team with HTTP 403: "To use free AI Gateway credit, add a credit card in the Vercel dashboard." The app fails closed and no generated reply is available until billing is enabled on the Vercel team (or a funded Gateway credential is supplied by the deployment).

**HONEST BOUNDARIES:** Companion now streams replies from allowlisted models through Vercel AI Gateway (AI SDK 7), but live generation is blocked in this workspace: Gateway returns HTTP 403 asking the Vercel team to add a credit card before AI Gateway credit can be used, so the UI shows a labelled provider-unavailable error with retry. Companion has no web search, source reading or tools; its attachment panel lists exactly what is shared (thread messages plus the attached inquiry's title, stage and written notes). Threads remain in-tab memory only and clear on reload. Live capture is real browser capture (camera/mic/screen), with no model interpreting it, no recording and no upload; transcription is labelled not connected. The Model Library is a design preview — local AI remains deferred (D-012), downloads are disabled and there is no fake progress. Knowledge Library shows only real in-memory session data. Legal pages are starter documents pending human/legal review.

## Design and product-area pass (2026-12-23)

- Brand mark "The Rising Question" (SVG assets in `public/brand/`, favicon, manifest).
- Dark theme tokens in `src/app/globals.css` plus `src/lib/preferences.tsx` (System/Light/Dark, manual reduced motion, pre-paint boot script).
- New shared primitives: `Dialog`, `Tabs`, `Switch`, `Notice`, `Skeleton`, `CommandMenu`, page skeletons + `loading.tsx` routes.
- Reference research and accessibility notes: `docs/REFERENCE_ANALYSIS.md`; future iOS spec: `docs/iOS_DESIGN_SPEC.md`; system: `DESIGN_SYSTEM.md`.
- No accepted decision changed: D-006 remains Proposed (in-memory sessions only), D-012 local AI still deferred, D-013 no analytics/trackers, D-008 no accounts.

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

- Companion uses Vercel AI Gateway (D-017), but the Vercel team currently has no AI Gateway credit: model calls return HTTP 403 ("add a credit card") and the UI shows a provider-unavailable error until billing is enabled. Local AI remains deferred (D-012).
- The Gateway rate limit on `/api/companion` is per server instance (in-memory), not a global quota; provider spend caps should also be configured in Vercel before public launch.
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
| D-017 Vercel AI Gateway for Companion | Accepted for prototype | Server-side AI SDK 7 streaming with allowlisted models; live generation awaits Gateway billing |
| D-016 Three-dimensional success | Accepted | Independent reasoning, evidence literacy, retention/transfer |

**Unresolved Canonical Questions:**

- **Architecture:** AI provider (OQ-1), persistence technology and retention/export behavior (OQ-4), sensitive input handling (OQ-9).
- **Product/Evaluation:** Localization review process (OQ-6), UI/UX for expert disagreement (OQ-10), transfer metric definition (OQ-11), scope of pilot evaluation data collection (OQ-12).

## Update protocol

After each meaningful work session, record what changed, the commit, tests actually run and results, known defects, and the next concrete task.
