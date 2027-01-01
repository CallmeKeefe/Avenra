<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/avenra-mark-light.svg" />
    <img src="public/brand/avenra-mark-accent.svg" width="76" alt="Avenra mark" />
  </picture>
</p>

<h1 align="center">Avenra</h1>
<p align="center"><strong>Think independently. Learn deeply.</strong></p>
<p align="center">A guided learning workspace for independent reasoning, evidence literacy, media literacy, and reflection.</p>

<p align="center">
  <a href="https://avenra-learn.vercel.app"><strong>Open the live app</strong></a>
  ·
  <a href="docs/PRODUCT_SPEC_V1.md">Product specification</a>
  ·
  <a href="docs/README.md">Documentation</a>
</p>

<p align="center">
  <a href="https://github.com/CallmeKeefe/Avenra/actions/workflows/ci.yml"><img src="https://github.com/CallmeKeefe/Avenra/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status" /></a>
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-5.6%2B-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/License-MIT-6B55A5" alt="MIT license" />
</p>

<p align="center">
  <em>AI should strengthen student thinking, not replace it.</em>
</p>

---

## Current release snapshot — 1 January 2027

| Area | Verified state | Boundary |
|---|---|---|
| Main branch | [189006cb61204406ea618d47dc1982902038ba90](https://github.com/CallmeKeefe/Avenra/commit/189006cb61204406ea618d47dc1982902038ba90); PR #72–#80 are merged and no open pull requests were returned at this check. | Issue [#37](https://github.com/CallmeKeefe/Avenra/issues/37) remains open for wider model/runtime and device acceptance. |
| Production | [avenra-learn.vercel.app](https://avenra-learn.vercel.app) — READY deployment [dpl_CKUYxceenhsQufY1EVMWtmUDGkdg](https://vercel.com/stevenkeefe/avenra/CKUYxceenhsQufY1EVMWtmUDGkdg), source SHA exactly matches current main. | Includes PR #80's no-source Investigate/Verify path and Companion saved-work context fields. READY does not prove every feature. |
| CI and dependencies | [Main CI run #53114669963](https://github.com/CallmeKeefe/Avenra/actions/runs/53114669963): 32/32 Jest suites, 307/307 tests, 30/30 responsive mobile/desktop smoke checks, and npm audit 0 advisories at scan time. | Automated CI evidence for the merged main commit; not a guarantee of zero defects. |
| Security analysis | [CodeQL #53114669982](https://github.com/CallmeKeefe/Avenra/actions/runs/53114669982) and [Gitleaks #53114669940](https://github.com/CallmeKeefe/Avenra/actions/runs/53114669940) passed on current main. The PR-risk audit for PR #80 also passed with no automated blockers. | Automated coverage is not a penetration test or a certification. |
| Production routes and headers | 20/20 checked production page routes returned HTTP 200. Production responses included CSP, HSTS, nosniff, frame protection, and Referrer-Policy: strict-origin-when-cross-origin. | CSP allows unsafe-inline and wasm-unsafe-eval; it is not a strict nonce-based policy. |
| Seven-stage learning flow | Playwright completed the seven-stage persistence journey and the explicit no-source path: Investigate question + working note → Insufficient Evidence justification → reload both stages and confirm both flags persist. | Tests use synthetic data; they do not establish learning gains or supervised student outcomes. |
| Companion context | Saved-work context stays off by default. CI verifies that the actual synthetic inquiry note and the two no-source flags reach the local worker only after explicit opt-in. | The propagation test uses a deterministic stub worker. It does not establish that a small real model can reason reliably over an attached notebook. |
| Local Model Hub | Hosted browser completed one short local inference with onnx-community/SmolLM2-135M-Instruct-ONNX-GQA using CPU/WASM (about 4.1 s total, 0.9 s first visible text). | One short English smoke result, not a quality benchmark or proof for the owner's PC. |
| Connectors | One public GitHub repository lookup returned metadata and README preview. | The connector UI remains Preview; private GitHub OAuth, Gmail, Drive, Discord and other account integrations are not established. |
| Live and Speech | Browser capture/preview and local speech-worker paths exist. | Real STT/TTS, mic/speaker quality, recording lifecycle, and real-time AI media understanding are not yet device-verified. |

### Current release gates

- **Open engineering work:** [Issue #37](https://github.com/CallmeKeefe/Avenra/issues/37) remains open for model metadata correctness, real-device Ollama lifecycle, exact model size/runtime and hardware estimates, model execution on the target PC, speech quality/device tests, real-model Companion notebook reasoning quality, and BYOK (not implemented in V1).
- **Target-device verification:** run cold/warm model load and inference through Local Model Hub and Companion on the owner's PC; record model revision, backend, memory, latency, output quality, and errors. Verify WebGPU only if the browser exposes a usable adapter.
- **Ollama and speech:** test Ollama /api/tags, /api/pull, and /api/chat paths against an installed local runtime; test actual STT/TTS model load, transcription, synthesis, microphone, speaker, and permission-denied states.
- **Security:** no independent penetration test or formal certification is established. IndexedDB data is not claimed to be encrypted at rest; the CSP retains compatibility-oriented inline and WASM permissions.
- **Product evidence:** use genuine school/community observations and appropriately approved user feedback before claiming impact. No measured learning gains, million-user capacity, universal model compatibility, or guaranteed award outcome are established.

Avenra's V1 should be presented as a guest-first learning prototype with a working seven-stage workflow, an honest Insufficient Evidence path, and a limited browser-local model path—not as a fully integrated AI platform. See [docs/CURRENT_STATUS.md](docs/CURRENT_STATUS.md) for detailed evidence and limitations.

---
## Why Avenra exists

Students regularly encounter claims, arguments, and media that ask them to decide what is credible. At the same time, answer-first AI can make it easy to accept a polished response before forming an independent view.

**The school/community problem Avenra is designed to address:** students need repeatable practice in checking claims, examining sources, and explaining why they trust a conclusion—not only receiving a final answer. That need appears in both classroom inquiry and everyday student/community discussions. Avenra turns it into a guided routine: think independently, attempt an answer, investigate evidence, challenge assumptions, verify one specific claim, and reflect.

Avenra is designed around a different sequence: the learner thinks first, makes an attempt, examines sources, challenges assumptions, evaluates a specific claim, and reflects on what remains uncertain. AI is optional coaching—not the authority, evidence, or owner of the learner's conclusion.

The initial audience is middle- and high-school learners, with an Indonesia-first context. This is the project's problem hypothesis, not a claim of completed school/community research: no formal local survey, school partnership, measured learning gain, or student-impact result is reported in this repository. The project owner should name the specific community observation and cite any authentic evidence in the final competition submission.

## The learning journey

Avenra organises an inquiry into seven revisitable stages:

| Stage | What the learner does |
|---|---|
| **01 · Encounter** | Name a question, topic, or claim worth understanding. |
| **02 · Think** | Record an initial position, reasons, assumptions, and confidence. |
| **03 · Attempt** | Reason independently before looking for an answer. |
| **04 · Investigate** | Add sources manually, record relevant excerpts, and note limitations. |
| **05 · Challenge** | Consider counterarguments and plausible alternative explanations. |
| **06 · Verify** | Judge one narrow claim against the sources actually examined. |
| **07 · Reflect and Transfer** | Compare initial and final reasoning, preserve uncertainty, and decide how to use the method again. |

A learner does not have to change their mind to have learned something. Keeping a well-supported position—or suspending judgment because the evidence is insufficient—is a valid outcome.

### Evidence labels

Verification uses four provisional labels:

- **Supported**
- **Contradicted**
- **Mixed / Contested**
- **Insufficient Evidence**

Labels apply to a specific claim, not to a person or an entire topic. They are not scores of absolute truth. When a learner cannot find a relevant source, Avenra now lets them record the investigation question and working note, acknowledge that no source was found, and continue with Insufficient Evidence—without fabricating a citation.

## What is included

| Area | Purpose and current boundary |
|---|---|
| **Learning workspace** | Guest-first, seven-stage inquiry with learner-authored notes and revisitable stages. |
| **Thinking Ledger** | Brings the learner's initial position, evidence, counterarguments, final reasoning, confidence, and uncertainty together. |
| **Opinion Arena** | Structured practice with positions, counterarguments, and reasoned disagreement. |
| **Media Detective** | Text-based media-literacy exercises. It is not an AI-content or deepfake detector. |
| **Dashboard and Library** | Views based on locally saved learning sessions and curated material; no invented scores or streaks. |
| **Local Model Hub** | A curated Hugging Face browser-model catalogue and an optional connection to an Ollama runtime installed by the user. |
| **Companion** | Optional coaching through the selected browser-local model, with a separate explicit opt-in to attach locally saved Avenra work as read-only context. |
| **Live** | Permission-controlled browser capture and preview. It is not a real-time multimodal AI session. |

## How the local AI path works

The competition V1 Companion uses a browser worker and a curated set of compatible text-generation models. It does not use a hosted AI provider or silently fall back to a cloud model.

The current catalogue includes small SmolLM2 and Qwen2.5 ONNX options, including a multilingual general model and a coding-focused model. The runtime can use WebGPU where supported and a CPU/WASM path otherwise. Model download size, memory use, speed, and output quality vary by device.

Ollama is a separate optional path. Avenra can connect to an Ollama service on the user's own device, but it does not install the Ollama desktop runtime. The user must install and start it separately.

**Compatibility matters:** the Hugging Face browser path is a curated Transformers.js/ONNX workflow, not an installer for every repository on Hugging Face. GGUF and other formats need a compatible local runtime such as Ollama.

See [Local Model Hub](docs/LOCAL_MODEL_HUB.md) and [Local AI boundaries](docs/LOCAL_AI.md) before testing models.

## Architecture at a glance

<pre>
Browser
  |
  +-- Learning workspace
  |     +-- Seven-stage inquiry
  |     +-- Thinking Ledger
  |     +-- IndexedDB (sessions on this device)
  |
  +-- Local Companion
  |     +-- Browser Web Worker
  |     +-- Transformers.js / ONNX model
  |     +-- Browser model cache
  |
  +-- Local Model Hub
  |     +-- Curated Hugging Face browser models
  |     +-- Optional Ollama service on localhost
  |
  +-- Live
        +-- Browser permission and capture preview
        +-- No Gemini Live or connected AI media session
</pre>

The browser is the primary runtime for the V1 learning experience. Learning sessions are stored in IndexedDB on the current device. The main Companion sends prompts to the selected local model worker; the hosted <code>/api/companion</code> route is deliberately disabled for this competition V1.

## Privacy and capability boundaries

Avenra is guest-first. The core learning workflow does not require an account.

- Learning sessions are stored in browser IndexedDB on the current device and browser profile. They are not backed up or synchronised across devices.
- Companion does not attach saved work by default. The learner must explicitly opt in before a bounded, read-only local snapshot is included in a message; it remains in the browser-local model path.
- The learner can export or clear locally saved sessions through Preferences.
- Browser-local model inference runs on the device after model files have been downloaded. Downloading model files requires an internet connection and browser storage may be cleared or evicted.
- The optional Ollama path sends inference requests to the local Ollama service configured by the user. Do not expose its local API to the public internet.
- The Live page previews browser capture; captured media is not connected to Gemini Live or another real-time AI understanding service in this build.
- Account sign-in, Firebase/Firestore session sync, durable cloud memory, and OAuth account connectors are not active V1 capabilities.
- There is no analytics, advertising, or third-party tracking in the V1 product scope.

### What this version does not claim

Avenra does not claim Gemini Live, automatic source discovery in the main inquiry workflow, a universal model installer, guaranteed offline operation, cross-device synchronisation, native iOS/Android/desktop apps, or proven learning improvements. Speech Studio has separate local speech paths; end-to-end microphone and speaker behaviour still needs real-device acceptance testing.

## Try Avenra

**Live application:** [avenra-learn.vercel.app](https://avenra-learn.vercel.app)

Start with a non-sensitive question and choose the guest path. A useful first inquiry is one where you have an initial view but are willing to examine what supports it, what challenges it, and what remains unknown.

**Competition demo:** the final two-to-three-minute recording will be linked here before submission. It will show a complete inquiry rather than a feature montage.

## Run locally

### Requirements

- Node.js 22 LTS
- npm
- Git

### Install and start

<pre><code>git clone https://github.com/CallmeKeefe/Avenra.git
cd Avenra
npm ci
npm run dev</code></pre>

Open <a href="http://localhost:3000">http://localhost:3000</a>.

The guest-first learning flow does not require a <code>.env.local</code> file or provider API key. Optional local model runtimes must be configured separately; see the model documentation.

### Verification commands

<pre><code>npm run lint
npm run typecheck
npm test -- --ci
npm run build
npm run check</code></pre>

For the production-build browser smoke suite, run <code>npm run build</code> followed by <code>npm run test:e2e:smoke</code>. The smoke script starts the built app on port 3100 and checks key routes at mobile and desktop sizes, Content Security Policy headers, and selected local-model/Companion interaction boundaries.

## Repository map

<pre>
.
├── .claude/                  Project-specific agent rules and skills
├── .devcontainer/            Codespaces development environment
├── .github/                  CI and contribution templates
├── docs/                     Product, research, QA, privacy, and hackathon docs
├── public/
│   ├── brand/                Avenra logo and brand assets
│   └── workers/              Browser-local model and speech workers
├── scripts/                  Browser smoke-test scripts
├── src/
│   ├── app/                  Next.js routes and layouts
│   ├── components/           Shared UI and product-area components
│   ├── hooks/                Reusable React hooks
│   ├── lib/                  Learning logic, storage, models, and adapters
│   ├── types/                Shared TypeScript types
│   └── __tests__/            Jest tests
├── AI_USAGE.md               AI contribution disclosure
├── ARCHITECTURE.md            Runtime architecture and data boundaries
├── DECISIONS.md               Product and architecture decisions
├── DESIGN_SYSTEM.md           Visual and interaction standards
├── README.md                  Project entry point
└── package.json               Scripts and dependencies
</pre>

## Documentation

Start at the [documentation index](docs/README.md).

| Topic | Document |
|---|---|
| Product goals and constraints | [Product brief](PRODUCT_BRIEF.md) · [Product specification](docs/PRODUCT_SPEC_V1.md) |
| Architecture and data flow | [Architecture](ARCHITECTURE.md) · [Backend boundaries](docs/BACKEND_FOUNDATION.md) · [Privacy data flow](docs/PRIVACY_DATA_FLOW.md) |
| Local models and speech | [Local Model Hub](docs/LOCAL_MODEL_HUB.md) · [Local AI](docs/LOCAL_AI.md) · [Platform support](docs/PLATFORM_SUPPORT.md) |
| Quality and release checks | [Device acceptance checklist](docs/V1_DEVICE_ACCEPTANCE.md) · [Release-readiness audit](docs/RELEASE_READINESS_AUDIT.md) |
| Competition | [Competition plan](docs/hackathon/COMPETITION_PLAN.md) · [Judging execution plan](docs/hackathon/JUDGING_EXECUTION_PLAN.md) · [Local problem evidence](docs/hackathon/LOCAL_PROBLEM_EVIDENCE.md) · [2024–2026 winner benchmark](docs/hackathon/HACKATHON_WINNER_BENCHMARK_2024_2026.md) · [Reusable research skill](.claude/skills/hackathon-winner-research/SKILL.md) |
| Governance | [AI usage disclosure](AI_USAGE.md) · [Decisions](DECISIONS.md) · [Licensing](docs/LICENSING.md) |

## Competition context

Avenra is being prepared for **Cosmo Hacks 2026 — Tech for Student & Community Life**, in the **Middle/High School** division. The submission must explain the student/community problem, what was built, how it was built, and demonstrate the project working in a two-to-three-minute video. Check the [official rules](https://cosmohacks.devpost.com/rules) and [builder guide](https://www.cosmohacks.com/builder-guide.html) before submitting.

## AI use, credits, and license

AI-assisted development is disclosed in [AI_USAGE.md](AI_USAGE.md). The repository records tools, generated contributions, human decisions, and verification limits; read it alongside the code history.

The application uses open-source libraries listed in <code>package.json</code> and <code>package-lock.json</code>. Model licences and compatibility are model-specific; review each upstream model card before redistribution or use. Additional licensing notes are in [docs/LICENSING.md](docs/LICENSING.md).

Avenra is released under the [MIT License](LICENSE).
