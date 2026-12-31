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

## Current known debt and remediation

A GitHub Actions dependency installation on 2026-12-29 reported **18 moderate npm audit findings** in the Jest/Glob/Minimatch development-test tree. A narrowly scoped override to `glob@14.0.6` appeared to resolve that earlier advisory set, and the then-current candidate passed its CI validation.

**This historical zero-finding result is no longer current.** On 31 December 2026, the PR #61 build and dependency-candidate jobs both reported **17 moderate npm audit findings**. The checked-in lockfile resolves `glob@14.0.6`, which is affected by newly published Glob advisories, including [GHSA-c2rc-mfgr-7g6v](https://github.com/advisories/GHSA-c2rc-mfgr-7g6v), [GHSA-hp5p-9wvv-f553](https://github.com/advisories/GHSA-hp5p-9wvv-f553), [GHSA-ph72-6qx5-m2gq](https://github.com/advisories/GHSA-ph72-6qx5-m2gq), and [GHSA-w4g8-mp59-hhc3](https://github.com/advisories/GHSA-w4g8-mp59-hhc3). The cited advisories identify patched releases in the `15.0.x` line, with GHSA-w4g8-mp59-hhc3 fixed in `15.0.14` or later.

Do not report the current dependency audit as clean. The next remediation must:
- test a patched Glob release (at least `15.0.14`; check the current registry version at remediation time);
- verify that the exact Jest consumers support the selected major version;
- regenerate `package-lock.json` with npm rather than editing it by hand;
- run `npm ci`, the full npm audit, ESLint, TypeScript, Jest, production build, and browser smoke tests on the exact candidate commit; and
- retain the audit report and explain any accepted residual findings.

PR #61's current CI fails at the npm audit step, before lint, TypeScript, unit tests, build, and browser smoke tests execute. A Vercel preview reaching READY does not replace those checks. Do not merge the documentation PR as a substitute for dependency remediation, and do not weaken the audit gate merely to obtain a green result.

Keep overrides scoped. Do not replace them with blanket overrides or upgrade Jest without checking each consumer's API compatibility and rerunning the complete verification suite. Revisit the policy whenever Jest, Glob, Minimatch, or test-exclude is upgraded.


## Install-script policy

The Vercel build log on 2026-12-30 identified `@parcel/watcher@2.6.0` as a transitive dependency of `jest-haste-map`. Its install hook is a native-addon build helper; it is not an application runtime dependency. Avenra now explicitly denies this package's install script with the version-independent `allowScripts` entry `"@parcel/watcher": false`. This avoids silently approving a transitive native build hook. The normal Jest test path and production build must pass with npm 11 for this policy to be accepted. The CI dependency-validation job uses Node.js 24/npm 11 to exercise the policy; the main build job remains on Node.js 22.

The separate Vercel `npm_config_cache_dir` warning is not controlled by this repository: it was absent from tracked project configuration and the Vercel project environment-variable name inventory, while appearing in the Vercel build environment. Do not add a guessed `.npmrc` key or override the platform's cache command to hide it. Track it as a platform compatibility warning until Vercel changes the injected variable or provides a supported setting.
