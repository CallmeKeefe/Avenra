# Dependency Maintenance

## Automated update schedule

Dependabot checks the npm dependency graph and GitHub Actions references weekly on Monday (Asia/Jakarta time).

- npm production and development patch/minor updates are grouped separately to keep review batches understandable.
- Major npm updates remain separate so breaking changes receive focused review.
- GitHub Actions updates are proposed separately from application dependencies.
- Dependabot PRs are not auto-merged. Each update must pass the repository CI workflow.

## Review policy

1. Read the full Dependabot advisory and changelog.
2. Confirm whether the affected dependency is used by the active guest-first runtime.
3. Prefer compatible patch/minor updates where they address the advisory.
4. For major updates, inspect migration notes and update code/tests deliberately.
5. Keep `package.json` and `package-lock.json` synchronized; use `npm ci` to validate the committed lockfile.
6. Run ESLint, TypeScript, Jest, and the Next.js production build.
7. Record unresolved findings in `TASKS.md`; do not claim a vulnerability is fixed until the patched version is installed and verified.

## Current known debt

A GitHub Actions dependency installation on 2026-12-25 reported **21 npm audit findings (19 moderate, 2 high)**. This is a point-in-time count, not a permanent inventory. The exact advisories and dependency paths must be refreshed before remediation. No blind `npm audit fix` or force upgrade is approved.

The repository still contains direct Better Auth, Drizzle ORM, PostgreSQL, and `@types/pg` dependencies from disabled implementation drafts. They appear unused by the active runtime, but removal must be confirmed against the full source tree and performed with a regenerated lockfile plus CI verification. Do not manually edit lockfile dependency graphs.
