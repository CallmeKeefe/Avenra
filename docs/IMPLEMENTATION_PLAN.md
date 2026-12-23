# Avenra — Implementation Plan

## Operating assumptions

- Current planning date: December 23, 2026 (WIB).
- Submission deadline recorded by the team: January 19, 2027, 5:00 AM WIB.
- Primary coding agent: Claude Code.
- Hosting target: Vercel.
- Product format: responsive web application.
- Design direction: Editorial Intelligence.
- Build for the available laptop; avoid Docker and local model inference unless a demonstrated need emerges.

## Current Status: PHASE 2 COMPLETE ✅

The scaffold has been successfully implemented with:
- Next.js 15 App Router, TypeScript, Tailwind CSS
- ESLint configuration with lint/typecheck/build scripts
- Seven-stage learning workflow scaffolded (Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect)
- IndexedDB persistence layer with Dexie.js
- English/Indonesian i18n support
- Responsive UI components
- Unit tests for workflow transitions (jest.config.js, 13 tests in src/__tests__/session.test.ts)
- CI workflow updated with lint, type check, test, and build steps

## Proposed stack

- Next.js App Router using the current stable create-next-app defaults.
- React and TypeScript.
- Tailwind CSS.
- ESLint.
- npm as the initial package manager for a straightforward Windows setup.
- Accessible UI primitives; add a component library only when it reduces work without constraining the visual system.
- Playwright for the end-to-end critical path.
- Vercel connected to the GitHub repository after the first working scaffold exists.

The current Next.js installation guide recommends create-next-app with TypeScript, Tailwind CSS, ESLint, App Router, and Turbopack defaults. Confirm the Node.js version required by the current guide before setup.

## Scope control

Build one excellent end-to-end workflow. Do not start native apps, multi-agent orchestration, a model marketplace, social features, voice, or a complex account system.

## Phase 0 — Repository and environment (Dec 20) ✅ COMPLETE

- Clone the repository locally.
- Confirm Node.js and npm versions.
- Open Claude Code from the repository root.
- Have Claude inspect the existing docs and git state.
- Ask for a scaffold plan before writing application code.
- Select one AI provider only after comparing access, privacy, latency, and cost.
- Do not add paid services or billing without explicit approval.

Exit criteria: repository opens locally, Claude has read project instructions, and the scaffold plan is approved.

## Phase 1 — Application foundation (Dec 20–22) ✅ COMPLETE

- Scaffold Next.js App Router, TypeScript, Tailwind, and ESLint.
- Keep the app in the repository root.
- Create a clean route structure.
- Establish typography, color tokens, spacing, responsive shell, and focus styles.
- Build the landing page and workspace shell.
- Add lint, typecheck, and build scripts.

Exit criteria: production build succeeds ✅ | landing/workspace routes render at mobile and desktop widths ✅

## Phase 2 — Functional learning flow (Dec 23–27) ✅ COMPLETE

- Define the typed learning-session schema.
- Implement session creation.
- Capture initial belief, rationale, confidence, and what evidence could change the learner's mind.
- Add stage navigation and progress.
- Add local persistence with a clear privacy notice.
- Implement useful empty, loading, validation, and error states.

Exit criteria: a learner can complete a non-AI version of the full workflow using sample/manual inputs.

## Phase 3 — AI questioning (Dec 28–Jan 3)

- Choose one provider and document why.
- Add a server-only AI adapter.
- Validate requests and structured responses.
- Implement stage-aware questions, assumption prompts, and counterarguments.
- Keep the student in control; do not auto-complete the reasoning stages.
- Add rate/error handling and clear AI disclosure in the interface.

Exit criteria: AI supports the workflow without taking over the student's work; failures are recoverable.

## Phase 4 — Evidence and reflection (Jan 4–8)

- Implement a transparent source-capture experience.
- Start with student-provided source URLs, titles, and excerpts if reliable automated retrieval is not ready.
- If automated retrieval is added, ensure citations are real, traceable, and tied to retrieved content.
- Implement provisional evidence labels: Supported, Contradicted, Mixed / Contested (one label), or Insufficient Evidence.
- Build initial-versus-final reflection comparison.
- Record remaining uncertainty and next questions.

Exit criteria: a student can explain what evidence affected their conclusion and inspect the source information used.

## Phase 5 — Product polish (Jan 9–12)

- Refine layout and typography.
- Check mobile and desktop breakpoints.
- Add keyboard navigation and visible focus.
- Respect reduced-motion preferences.
- Remove dead buttons, fake metrics, placeholder text, and decorative clutter.
- Review copy for clarity and age-appropriate explanations.

Exit criteria: all visible controls work and the core experience feels coherent.

## Phase 6 — Testing and hardening (Jan 13–15)

- Unit-test session validation and stage transitions.
- Add a Playwright test for the complete learning path.
- Run lint, typecheck, and production build.
- Test network/API failure states.
- Check browser console and accessibility basics.
- Review dependencies, secrets, privacy, and data handling.
- Ask a small number of students to try the workflow if feasible and consent is appropriate; collect only non-sensitive feedback.

Exit criteria: no known critical defects in the demo path; limitations documented.

## Phase 7 — Submission freeze (Jan 16–18)

- Freeze new features.
- Fix only high-impact defects.
- Verify public repository contents and README.
- Finalize AI_USAGE.md and external credits.
- Prepare Devpost description.
- Record a 2–3 minute demo.
- State "Middle/High School" at the beginning of the video.
- Verify all links, screenshots, and submission fields.
- Submit before the official deadline.

Exit criteria: submission is complete and independently verified before Jan 19, 5:00 AM WIB.

## Recommended daily agent workflow

1. Read CLAUDE.md, STATE.md, TASKS.md, and relevant design/product docs.
2. Ask Claude for a plan for one task.
3. Review the plan and ask questions until you understand the intended result.
4. Approve a small implementation.
5. Run the tests and inspect the feature in a browser.
6. Ask Claude to explain changed files and important design decisions.
7. Record AI contributions accurately.
8. Commit the real, tested change.
9. Update STATE.md and TASKS.md.

Do not let two coding agents edit the same branch simultaneously. Use a second agent only for review or work on a separate branch.

## Vercel timing

Do not create the Vercel project before the application scaffold exists. Once the app has a valid package manifest and a passing production build, import the GitHub repository into Vercel and use the automatically detected Next.js settings. Confirm the project is on a free/appropriate plan and do not enable paid add-ons.

## Definition of done

Avenra is ready for the hackathon only when:
- The complete seven-stage workflow works.
- The student retains meaningful reasoning responsibility.
- Evidence and citations are traceable or limitations are explicit.
- Initial and final reflections can be compared.
- The mobile experience works.
- The critical path passes automated and manual testing.
- AI use and external resources are disclosed.
- The demo and Devpost submission satisfy the official rules.