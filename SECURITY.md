# Security Policy

## Reporting a vulnerability

Please do not publish exploit details, credentials, or private student information in a public issue.

Report suspected vulnerabilities privately to the repository owner through GitHub's private vulnerability reporting feature if available. Include the affected component, impact, and reproducible steps without exposing real user data.

## Security expectations

- Never commit API keys, tokens, passwords, or private environment files.
- Keep provider credentials server-side.
- Validate and constrain user input.
- Treat AI model output and retrieved web content as untrusted.
- Avoid logging student reflections or secrets.
- Minimize personal data collection.
- No analytics, advertising, or third-party trackers in V1; any future metric requires a documented need, minimization, and disclosure.
- Review dependencies and deployment configuration before release.
- Production responses use a baseline Content Security Policy from `next.config.js`: same-origin scripts, no inline event-handler attributes, constrained network connections, and blocked plugin/object content. The policy still permits `unsafe-inline` for scripts/styles and `wasm-unsafe-eval` for browser-local model execution. It is **not** a strict nonce-based CSP or a security certification. A nonce policy requires dynamic rendering and compatibility/performance testing.
- Browser-local IndexedDB data is not described as encrypted at rest. Users should not enter sensitive student information.

## Automated security checks

The repository includes the following automated checks:

- Dependency advisories: `npm audit --audit-level=moderate` in the main CI workflow.
- CodeQL: JavaScript/TypeScript and GitHub Actions analysis using GitHub's maintained CodeQL Action.
- Third-party CI actions are pinned to immutable commit SHAs when their source and release commit have been verified.
- Gitleaks: changed-range detection plus a second full-history scan across all refs fetched by a full-depth checkout on pull requests, pushes to `main`, and a weekly schedule. The scan cannot find commits in deleted/unavailable refs or material that was never committed.
- Dependabot: weekly npm and GitHub Actions update proposals.

A green automated scan only describes the exact commit and scan configuration that ran. It does not prove the absence of all vulnerabilities, leaked credentials outside Git history, insecure Vercel settings, runtime bugs, or third-party service risks. Record the exact workflow run and findings before making a release claim.

## V1 privacy and architecture boundaries

- Learning sessions are stored in the current browser's IndexedDB. There is no V1 account, cloud sync, or server-side session store.
- The V1 hosted Companion API is deliberately disabled. Browser-local model inference still downloads runtime/model files from the documented external delivery hosts.
- The optional Ollama path is intended for loopback access only. Do not expose a local model server to the public internet.
- Camera, microphone, and display capture require explicit browser permission. Live capture is not a connected real-time AI analysis service in V1.
- Account authentication, cloud memory, and OAuth integrations are not active V1 capabilities.

Avenra is an educational prototype. Do not submit real sensitive student information during testing.
