# Development setup

This guide describes the guest-first Avenra V1 prototype and its supported local workflow.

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

Open http://localhost:3000.

Run the verification sequence before opening a pull request:

```bash
npm run check
```

This runs ESLint, TypeScript, Jest and the Next.js production build.

## GitHub Codespaces

The repository includes the .devcontainer/devcontainer.json configuration.

1. Open the repository and select **Code → Codespaces → Create codespace on this branch**.
2. Wait for the dev container setup to finish. It runs npm ci.
3. Start the application with npm run dev -- --hostname 0.0.0.0.
4. Open the forwarded port 3000 preview.

The configuration provides Node.js 22, shared VS Code recommendations, and port forwarding. It does not create a Codespace automatically.

## V1 runtime and environment boundaries

Avenra is guest-first. No database or account environment variables are required for the core learning flow.

- Account registration, sign-in and session resolution are disabled. /account is a prototype and /sign-in and /sign-up redirect to it.
- Auth endpoints return HTTP 410. Memory collection, mutation, link and export endpoints also return HTTP 410.
- /memory is a static architecture preview. No personal memory is stored or loaded by Companion.
- Unapproved Better Auth, Drizzle/Postgres and database-memory source modules have been removed. Related packages may remain unused in the lockfile pending dependency cleanup; do not add secrets or environment variables to enable these systems.
- Companion uses a server-side Vercel AI Gateway integration. Messages, included chat history, explicitly attached inquiry context and explicit preferences are sent to the configured remote provider when the learner submits a request. Review current provider terms, retention, training settings, region and age eligibility before public student use.
- Live Gateway generation previously returned a billing-related 403. A build or stubbed stream does not establish live provider availability.
- Do not commit .env files, database URLs, auth secrets or provider credentials.

D-019 approves the memory architecture concept only. D-006 (persistence) and D-018 (accounts/database/sync) remain Proposed. Code drafts are not approval to collect learner data.

## Contribution workflow

- Create a focused branch from the correct base.
- Keep changes reviewable and add tests for behavior changes.
- Run npm run check before opening a pull request.
- Update AI_USAGE.md for meaningful AI-assisted work.
- Change product decisions only after explicit owner approval.
- Preserve truthful authorship and AI-use disclosures; do not add false co-authors or rewrite existing Git history.
- Never commit secrets, generated build output or local environment files.

See CONTRIBUTING.md and SECURITY.md.
