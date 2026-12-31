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
| Latest application-code merge | `ae4ec9841b2b00dc3ee76dca7428d461dfbbaec5` (PR #72) | PRs #72–#76 are merged. No open pull requests at this snapshot; later commits are documentation-only. |
| Production | [avenra-learn.vercel.app](https://avenra-learn.vercel.app) — READY deployment [`dpl_HcxeWQNdRGjLLeLnWAVFDTbJ43Am`](https://vercel.com/stevenkeefe/avenra/HcxeWQNdRGjLLeLnWAVFDTbJ43Am), source `b09da6849df6068ea6794c47c3663e56b57e25d8`. | This is the latest READY production deployment. It contains the footer and docs snapshot, but **does not contain PR #72's merged runtime/recording code**. |
| Merged local-runtime work | [PR #72](https://github.com/CallmeKeefe/Avenra/pull/72), merge commit `ae4ec9841b2b00dc3ee76dca7428d461dfbbaec5`. | Included in GitHub main; not yet deployed to production because Vercel rejected the new build at the daily deployment limit. |
| Copyright | Site-wide AppShell footer: `© 2027 Steven Keefe.` | Added by merged [PR #73](https://github.com/CallmeKeefe/Avenra/pull/73) and verified in production. |
| Learning workflow | Seven-stage guest-first inquiry; sessions persist in IndexedDB on this browser/device, with export and clear controls. | No server database, cloud backup, or cross-device sync. |
| Main Companion | Browser-local Hugging Face ONNX text worker. PR #72 adds hardware-aware CPU/WASM fallback and bounded, opt-in read-only context from saved learning sessions. | Companion is still a separate worker; saved context is bounded and read-only. It does not operate all feature pages, inspect unsaved work, or write to records. Actual Companion UI behaviour on the owner's PC remains unverified. |
| Local Model Hub | One hosted-Chromium CPU/WASM test loaded SmolLM2 135M and generated one short relevant English answer. The exact PR #72 worker source also passed a separate no-WebGPU-adapter → WASM fallback + inference harness test. | Remote-browser evidence only, not target-PC acceptance or broad quality validation. The current production Companion baseline failed to load in the same no-adapter browser; PR #72's worker fallback code passed the isolated harness, but the merged code is not yet deployed. |
| Connectors | Directory is a capability/status prototype; one read-only public GitHub repository lookup returned metadata and a README preview in production. | Gmail, Drive, private GitHub OAuth, Discord and other account integrations are not active. A single public-repository test does not verify all connector integrations. See `src/lib/connectors.ts`. |
| Live and Speech | Browser capture/preview and separate local speech model paths exist; PR #72 adds a user-controlled local recording/download path. | Real STT/TTS, microphone/speaker, MediaRecorder device lifecycle and real-time multimodal AI remain unverified. Live is not a real-time AI session. |

### Current release gates

- **PR status:** PRs #72, #73, #74, and #75 are merged; no open PRs were returned at the snapshot. PR #72's merge did not mean that physical-device acceptance was complete.
- **Post-merge CI:** GitHub push CI run [#53016938073](https://github.com/CallmeKeefe/Avenra/actions/runs/53016938073) is running at the snapshot; its final result must be checked before claiming post-merge CI passed. PR #72's pre-merge CI [#53012467630](https://github.com/CallmeKeefe/Avenra/actions/runs/53012467630) and Portfolio PR audit [#53012468062](https://github.com/CallmeKeefe/Avenra/actions/runs/53012468062) passed.
- **Vercel deployment:** Vercel rejected the deployment for main merge commit `ae4ec9841b2b00dc3ee76dca7428d461dfbbaec5` with the free-plan daily deployment-rate limit (`api-deployments-free-per-day`). The last READY deployment remains source `b09da6849df6068ea6794c47c3663e56b57e25d8`; do not say PR #72 is live until a deployment for `ae4ec984` is READY.
- **Issue #37:** remains open. It records the physical-device acceptance requirement. This merge was made at the project owner's explicit direction after passing pre-merge CI and a hosted worker-source inference test; the physical-PC acceptance work is still unfinished and the issue remains open.
- **Physical-device requirement:** test the actual target PC for model download/load/inference, actual Companion load/send/reply, CPU/WASM and any genuinely supported WebGPU path, speech, and recording. Record the model revision, backend, memory/latency, and failure states. Hosted Chromium is not a substitute.
- **Whole-app AI scope:** Companion's attached context is opt-in, bounded, read-only saved IndexedDB data. It is not a universal shared runtime in every Avenra feature and cannot execute app actions. Do not describe it as having unrestricted access to all of Avenra.
- **Connector scope:** connector cards are not proof of active integrations. Gmail, Drive, private GitHub OAuth, Discord and generic MCP/account workflows are not all connected or independently tested.
- **Production browser evidence:** 19 public routes returned HTTP 200 with no uncaught page errors. A synthetic guest inquiry completed all seven stages, survived reload, appeared in Library, then was deleted from the isolated QA profile. A public GitHub repository lookup succeeded. A separate hosted-browser Local Model Hub test produced one short CPU/WASM answer. These tests do not establish target-PC compatibility, broad AI quality, speech, recording hardware, learning outcomes, or connector-wide reliability.

A READY deployment and passing CI are release-health evidence, not proof that every model, connector, recording path, learning outcome, or device is fully verified. Do not claim guaranteed compatibility, measured learning gains, one-million-user capacity, or a hackathon win probability without evidence.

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

Labels apply to a specific claim, not to a person or an entire topic. They are not scores of absolute truth.

## What is included

| Area | Purpose and current boundary |
|---|---|
| **Learning workspace** | Guest-first, seven-stage inquiry with learner-authored notes and revisitable stages. |
| **Thinking Ledger** | Brings the learner's initial position, evidence, counterarguments, final reasoning, confidence, and uncertainty together. |
| **Opinion Arena** | Structured practice with positions, counterarguments, and reasoned disagreement. |
| **Media Detective** | Text-based media-literacy exercises. It is not an AI-content or deepfake detector. |
| **Dashboard and Library** | Views based on locally saved learning sessions and curated material; no invented scores or streaks. |
| **Local Model Hub** | A curated Hugging Face browser-model catalogue and an optional connection to an Ollama runtime installed by the user. |
| **Companion** | Optional coaching through the selected browser-local model. It is designed to ask useful questions and preserve learner agency. |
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
