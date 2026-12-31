# Development setup

## Requirements

- Node.js 22 LTS
- npm
- Git

## Local setup

<pre><code>git clone https://github.com/CallmeKeefe/Avenra.git
cd Avenra
npm ci
npm run dev</code></pre>

Open <a href="http://localhost:3000">http://localhost:3000</a>.

The guest-first core workflow requires no <code>.env.local</code> file, database URL, authentication secret, or hosted AI API key.

## Verification commands

<pre><code>npm run lint
npm run typecheck
npm test -- --ci
npm run build
npm run check</code></pre>

<code>npm run check</code> runs lint, TypeScript, Jest, and the production build.

For browser smoke testing, first build the application, then run:

<pre><code>npm run build
npm run test:e2e:smoke</code></pre>

The smoke script launches the built Next.js app on port 3100 and checks key routes at mobile and desktop widths, required Content Security Policy headers, horizontal overflow, browser errors, the local-model worker readiness state, and that the main Companion uses the local worker rather than the hosted API route.

## Local model setup

- **Hugging Face browser models:** choose a compatible model from the Local Model Hub. Model files are downloaded to browser-managed storage after explicit user action. WebGPU support and available memory vary.
- **Ollama:** install and start the Ollama desktop runtime separately. Configure the local Avenra origin in Ollama when its CORS/origin settings require it. Keep the local API bound to the device and do not expose it publicly.

Avenra does not install desktop runtimes or support arbitrary Hugging Face repositories as browser models. See [Local Model Hub](LOCAL_MODEL_HUB.md).

## GitHub Codespaces

The repository includes <code>.devcontainer/devcontainer.json</code>.

1. Open the repository and choose **Code → Codespaces → Create codespace on this branch**.
2. Let the dev container setup finish; it runs <code>npm ci</code>.
3. Start the application with <code>npm run dev -- --hostname 0.0.0.0</code>.
4. Open the forwarded port 3000 preview.

The configuration provides Node.js 22, editor recommendations, and port forwarding. It does not create a Codespace automatically.

## V1 runtime and environment boundaries

- Account registration, sign-in, and account session resolution are not active V1 capabilities.
- The hosted Companion API route returns HTTP 410 intentionally; the main Companion uses browser-local inference.
- Learning sessions are stored in local IndexedDB. No server database, cloud memory, or cross-device sync is active.
- The Live page is a browser capture/preview surface, not Gemini Live.
- Do not add provider keys, database URLs, service-account credentials, or private environment files to the repository.
- Do not describe local model compatibility, real-device performance, or learning outcomes more broadly than the tests support.

## Contribution workflow

- Create a focused branch from current <code>main</code>.
- Keep changes reviewable and add tests for behaviour changes.
- Run <code>npm run check</code> before opening a pull request.
- Update <code>AI_USAGE.md</code> for meaningful AI-assisted work.
- Change product decisions only after explicit owner approval.
- Preserve truthful authorship and AI-use disclosures; do not add false co-authors or rewrite Git history.
- Never commit secrets, generated build output, or local environment files.

See [CONTRIBUTING.md](../CONTRIBUTING.md), [CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md), and [SECURITY.md](../SECURITY.md).
