---
name: avenra-implementation
description: Plan and execute a bounded Avenra engineering task with clear acceptance criteria, small diffs, tests, and honest reporting.
---

# Avenra Implementation Workflow

## Before editing

1. Inspect git status, current branch, project scripts, relevant files, and existing patterns.
2. Read the relevant product, architecture, design, and state documents.
3. Restate the requested outcome in one sentence.
4. Propose a small plan, list files likely to change, and identify risks.
5. Define acceptance criteria and the exact checks to run.
6. Ask for approval before broad refactors, new paid services, destructive changes, or scope expansion.

## During implementation

- Work in small coherent increments.
- Reuse established components and tokens.
- Avoid unrelated refactors and unnecessary dependencies.
- Keep changes understandable and explain important decisions.
- Do not fabricate fixtures that look like real evidence or production data.
- Keep AI usage documentation accurate.

## Before completion

- Run the relevant lint, typecheck, unit, integration, and end-to-end checks that exist.
- Inspect the diff for unrelated changes, secrets, dead code, and accessibility regressions.
- Check responsive behavior for UI work.
- Update state, tasks, decisions, changelog, and AI usage records where relevant.
- Report exactly what changed, commands actually run, pass/fail results, untested areas, and remaining risks.
- Never claim tests passed if they were not run.

## Token and time discipline

- Prefer one bounded task per session.
- Do not reread the entire repository when targeted inspection is enough.
- Keep progress reports concise.
- Ask one clarification only when a missing decision blocks safe progress.
