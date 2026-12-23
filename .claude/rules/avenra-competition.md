# Avenra — Competition Development Rules

**Competition:** Cosmo Hacks 2026  
**Theme:** Tech for Student & Community Life  
**Division:** Middle & High School  
**Build Deadline:** January 19, 2027, 5:00 AM WIB

## Permanent Rules (Preserve These)

1. **AI should strengthen student thinking, not replace it.** Avenra is not a generic chatbot, answer generator, PDF summarizer, or simplistic fact-checking website. The core product is the complete Independent Thinking Mode workflow.

2. **Evidence labels must be exactly four states:** Supported, Contradicted, Mixed / Contested (one label), Insufficient Evidence. Apply labels to narrow claims, not people or whole topics.

3. **Seven canonical stages:** Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer. Stages are revisitable and non-linear. Do not introduce unnecessary locks.

4. **Privacy by design:** Collect only data necessary for the learning experience. Prefer local storage. Do not introduce background recording or surveillance.

5. **No accounts required for core use:** A student can start and complete a core session without an account. Guest mode is a first-class path, not a degraded mode.

6. **No analytics or third-party trackers in V1:** The default is no analytics, advertising, or third-party trackers. Any future metric requires a documented need, minimization, and disclosure.

7. **No fabricated citations or unsupported evidence.** Models can be wrong; interfaces must show uncertainty and allow verification. Never label a person a bot based on weak signals.

8. **Do not invent sources, citations, test results, or completed features.**

9. **Keep AI_USAGE.md accurate.** Distinguish AI-generated, AI-assisted, and human-authored work. Link to AI_USAGE.md from README.

10. **Preserve all competition and product requirements.** Never force-push or destroy existing work. Merge only after verification and when safe.

## Git & Collaboration Rules

- Commit frequently after meaningful, independently reviewable work.
- Push completed work regularly to the feature branch.
- Create coherent commits for independently completed units (docs, refactors, tests, fixes).
- Never create artificial commits to inflate commit count.
- Never force-push or destroy existing work.
- Merge only after verification and when safe. Use the repository's supported safe merge method.
- Never push directly to main as a shortcut.

## Documentation Rules

- Update STATE.md, TASKS.md, DECISIONS.md, and CHANGELOG.md when relevant.
- Keep README current with project status and AI usage disclosure.
- Do not add meaningless enterprise-style documents just to increase file count.
- Preserve accurate AI disclosure — do not invent human contributions or hide AI involvement.

## Release & Submission

- Professional and understandable repository structure.
- Coherent source organization.
- Clear tomorrow continuation instructions in docs/DEVELOPMENT_STATUS.md.
- All relevant tests and build checks executed.
- Feature branch pushed to GitHub.
- PR merged safely if all requirements permit.
- Working tree clean after successful completion.

## Files to Read Before Significant Work

- PRODUCT_BRIEF.md
- ARCHITECTURE.md
- DESIGN_SYSTEM.md
- STATE.md
- TASKS.md
- DECISIONS.md
- AI_USAGE.md
- .claude/rules/avenra-competition.md

## Git authorship and AI disclosure

- Do not add `Co-Authored-By: Claude Code <noreply@anthropic.com>` (or any automatic AI co-author trailer) to commits in this repository.
- Keep Git author and committer identities truthful; never rewrite a human or AI identity to misrepresent who authored work.
- Record meaningful AI-generated and AI-assisted contributions accurately in `AI_USAGE.md`.
