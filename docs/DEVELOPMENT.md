# Development setup

This guide describes the supported local and GitHub Codespaces workflow for the current Avenra repository.

## Requirements

- Node.js 22 LTS
- npm
- Git

## Local setup

```bash
git clone https://github.com/CallmeKeefe/Avenra.git
cd Avenra
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run the complete verification sequence before opening a pull request:

```bash
npm run check
```

The individual checks are `npm run lint`, `npm run typecheck`, `npm test -- --ci`, and `npm run build`.

## GitHub Codespaces

The repository includes [`.devcontainer/devcontainer.json`](../.devcontainer/devcontainer.json).

1. Open the repository and select **Code → Codespaces → Create codespace on this branch**.
2. Wait for the dev container setup to finish. It runs `npm ci`.
3. Start the application with `npm run dev -- --hostname 0.0.0.0`.
4. Open the forwarded port 3000 preview.

The configuration provides Node.js 22, shared VS Code recommendations, and port forwarding. It does not create a Codespace automatically; creating one is a separate action in GitHub. Existing Codespaces may need a rebuild after dev-container changes.

## Environment and release-gated services

Do not copy production environment variables into a Codespace or commit local environment files.

The PR #8 branch currently contains Better Auth, PostgreSQL/Drizzle, account routes, and database-backed memory routes. However, D-018 (accounts/database/sync) and D-006 (persistence) remain Proposed. Code presence is not approval to collect student data or enable those services.

Until the owner approves the relevant decisions and the release gate is closed:

- Do not connect a personal or production database.
- Do not enable account registration or persistent learner memory for real users.
- Do not commit database URLs, auth secrets, or provider credentials.
- Treat account and memory runtime behavior as unverified in a clean Codespaces environment.
- Keep the guest-first learning flow as the intended V1 path.

Companion uses a server-side provider integration. A successful build or stubbed stream does not prove live provider generation. See `AI_USAGE.md` and [PR #9](https://github.com/CallmeKeefe/Avenra/pull/9).

## Contribution workflow

- Create a focused branch from the correct base.
- Keep changes small and reviewable.
- Add or update tests for behavior changes.
- Run `npm run check` before opening a pull request.
- Update `AI_USAGE.md` for meaningful AI-assisted work.
- Change product decisions only after explicit owner approval.
- Never commit secrets, generated build output, or local environment files.

See [CONTRIBUTING.md](../CONTRIBUTING.md) and [SECURITY.md](../SECURITY.md).
