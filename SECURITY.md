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
- Production responses use a baseline Content Security Policy from `next.config.js`: same-origin scripts, no inline event-handler attributes, constrained network connections, and blocked plugin/object content. The policy keeps `unsafe-inline` for Next.js's current statically rendered pages; it is not a strict nonce-based CSP. Do not claim strict XSS protection. A nonce policy requires dynamic rendering and a separate performance/compatibility review.

Avenra is an educational prototype. Do not submit real sensitive student information during testing.
