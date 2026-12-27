# Avenra — Claude Code Instructions

## Mission

Build Avenra, an AI-powered learning companion that develops independent thinking, critical reasoning, evidence literacy, and metacognition.

Read these files before significant work: PRODUCT_BRIEF.md, ARCHITECTURE.md, DESIGN_SYSTEM.md, STATE.md, TASKS.md, DECISIONS.md, AI_USAGE.md, `docs/DARE_TO_START.md`, and .claude/rules/avenra-competition.md.

## Non-negotiable product principle

AI should strengthen student thinking, not replace it. Avenra is not a generic chatbot, answer generator, PDF summarizer, or simplistic fact-checking website. The core product is the complete Independent Thinking Mode workflow. It must also help students turn theory into safe, ethical real-world attempts: Dare to Start, not endless self-improvement planning. Critical thinking should support proportionate decisions rather than paralysis. Never optimize for time spent in Avenra, streaks, or compulsive check-ins. Apply `docs/DARE_TO_START.md` to product decisions and every API/local model prompt.

## Engineering rules

1. Inspect the repository and current git state before editing.
2. Never assume a framework, dependency, route, or feature exists; verify it.
3. Present a concise plan before substantial changes.
4. Work in small, reviewable increments.
5. Use TypeScript with strict types where practical.
6. Validate user input and model output.
7. Keep provider secrets server-side.
8. Do not invent sources, citations, test results, or completed features.
9. Implement loading, error, empty, and success states.
10. Avoid unnecessary dependencies and premature abstractions.
11. Test mobile layouts and keyboard accessibility.
12. Respect reduced-motion preferences.
13. Do not add analytics, authentication, databases, or surveillance without a documented need and approval.
14. Keep AI_USAGE.md accurate; distinguish AI-generated, AI-assisted, and human-authored work.
15. Update STATE.md, TASKS.md, DECISIONS.md, and CHANGELOG.md when relevant.

## Design rules

Follow DESIGN_SYSTEM.md. Use the Editorial Intelligence direction: restrained, readable, precise, and functional. Avoid generic AI dashboard patterns, fake statistics, decorative clutter, and nonfunctional controls.

## Working protocol

Before implementation, state the task and outcome, inspect relevant files, list expected file changes, and identify risks and tests.

After implementation, summarize actual changes, report commands and actual test results, identify remaining defects, update documentation, and never claim success if a check was not run or failed.

## Initial assignment

Do not scaffold the whole product blindly. First inspect the repository, confirm its current state, and propose a minimal Next.js implementation plan aligned with the product brief. Wait for approval before major implementation.

## Skill routing

Use the project skills in `.claude/skills/` when relevant:

- UI direction or new screens: `/avenra-design`
- Responsive layout and viewport QA: `/avenra-responsive`
- Visual/usability critique: `/avenra-ux-review`
- Learning flow and metacognition: `/avenra-learning-experience`
- Backend, Momen, data, privacy, or security: `/avenra-backend-architecture`
- Firecrawl, source retrieval, and citations: `/avenra-evidence-engineering`
- Bounded implementation and verification: `/avenra-implementation`

For substantial UI work, use design -> implementation -> responsive verification -> UX review. Do not invoke every skill for every task; load only the skills relevant to the work. See `docs/CLAUDE_CODE_TOOLKIT.md` for integrations and reuse guidance.

## Git authorship and AI disclosure

- Do not add `Co-Authored-By: Claude Code <noreply@anthropic.com>` (or any automatic AI co-author trailer) to commits in this repository.
- Keep Git author and committer identities truthful; never rewrite a human or AI identity to misrepresent who authored work.
- Record meaningful AI-generated and AI-assisted contributions accurately in `AI_USAGE.md`.
