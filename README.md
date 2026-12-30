# Avenra

<p align="center">
  <strong>Think independently. Learn deeply.</strong><br />
  An evidence-first learning environment for independent reasoning, media literacy, and metacognition.
</p>

<p align="center">
  <a href="https://avenra-learn.vercel.app"><strong>Open Avenra</strong></a>
  ·
  <a href="https://github.com/CallmeKeefe/Avenra">Source code</a>
  ·
  <a href="docs/PRODUCT_SPEC_V1.md">Product specification</a>
</p>

> AI should strengthen human thinking, not replace it.

> **Current verified status (2026-12-30):** PR #51 is merged and the matching production deployment is READY. See [the current status and remaining release gates](docs/CURRENT_STATUS.md); visible screens are not proof that every integration is operational.

## The problem

Students face a constant stream of claims, arguments, and digital media. They need practical ways to examine evidence, identify assumptions, recognise uncertainty, and make reasoned decisions. Answer-first AI tools can make it tempting to outsource the thinking that learning is meant to develop.

Avenra takes a different approach: it makes the learner's reasoning the centre of the experience. The system guides students to form an initial view, investigate evidence, challenge assumptions, verify narrow claims, and reflect on what changed—or why their view did not change.

Avenra is being developed for **Cosmo Hacks 2026 — Tech for Student & Community Life**, with a focus on middle- and high-school learners. The product is a learning tool, not a validated educational intervention; claims about learning impact must be supported by user evaluation.

## Core learning method

The seven-stage model is the product's central framework:

1. **Encounter** — meet a topic, question, or claim.
2. **Think** — record an initial position, rationale, assumptions, and confidence.
3. **Attempt** — make an independent first attempt and identify uncertainty.
4. **Investigate** — form investigable questions and examine sources.
5. **Challenge** — test assumptions and consider counterarguments or alternative explanations.
6. **Verify** — assess narrow claims against evidence using provisional labels.
7. **Reflect and Transfer** — compare initial and final reasoning, record remaining uncertainty, and apply the process to a new task without AI.

The framework is flexible: learners may revisit or combine stages when appropriate. Avenra does not reward changing one's mind for its own sake. Retaining or suspending a judgement can be reasonable when evidence supports that choice.

### Evidence labels

Avenra uses four provisional labels for claims:

- **Supported**
- **Contradicted**
- **Mixed / Contested**
- **Insufficient Evidence**

These labels are not absolute truth scores. They apply to specific claims and depend on the quality, relevance, and limitations of the sources examined.

## Current product areas

The following areas exist in the current application. Their operational boundaries are described honestly below.

| Area | What it is for |
|---|---|
| Learning workspace | Guided seven-stage inquiry and reflection |
| Thinking Ledger | A learner-authored comparison of thinking before, discoveries, and thinking now |
| Opinion Arena | Structured practice examining positions, counterarguments, and belief revision |
| Media Detective | Text-based media and claim-literacy exercises; not an AI-content detector |
| Dashboard | A view derived from available learning sessions and explicit preferences |
| Teach Avenra | Explicit learner preferences that shape Companion's coaching style |
| Companion | AI coaching through a server-side provider route; live provider availability must be verified |
| Live | Browser microphone, camera, and screen capture previews with permission controls; **not currently a Gemini Live AI session** |
| Models / Library | Model and knowledge exploration surfaces; availability depends on the current build |

## Important capability status

Avenra is actively being developed. Do not interpret a visible screen or design prototype as proof that its backend capability is connected.

- **Guest-first use:** implemented. Core learning does not require an account. Learning sessions and stage answers are stored in browser IndexedDB on the current device. They are not uploaded by default; if a learner explicitly attaches inquiry context to a Companion message, only the selected context is sent with that request to the configured external provider through Avenra's server. Sessions survive reloads and browser restarts in the same browser profile, but are not synced or backed up; clearing site data, private browsing, storage eviction, or changing devices/browsers can make them unavailable. JSON export and clear/delete controls are available in Preferences.
- **Companion:** a server-side streaming route exists with bounded input, model allowlisting, timeout, and safe error mapping. Production generation remains unavailable/unverified after a Gateway HTTP 403 related to billing configuration. PR #40 improved the status and failure disclosure; it did not restore the provider.
- **Gemini Live:** not implemented. The Live page provides local browser capture and preview, not AI-powered real-time audio, camera, or screen understanding.
- **Accounts, server database, durable memory, and cloud sync:** not active. Account and Memory surfaces are prototypes; auth and memory APIs are disabled. D-006 accepts device-local IndexedDB for learning sessions only; D-018 (accounts/server database/sync) and D-020 (OAuth connectors) remain Proposed.
- **Local AI, public GitHub lookup, learning skills, plugin bundles, and the restricted Hugging Face MCP bridge:** merged into `main` through PR #33, but remain Preview pending real runtime/device verification.
- **Live model discovery and Ollama stream-integrity work:** merged through PR #38. This does not establish universal model compatibility or production-scale model downloads.
- **Memory and external OAuth connectors:** previews/proposals only.

See the [production and competition readiness audit](docs/RELEASE_READINESS_AUDIT.md) for the complete status and release blockers.

## Try the application

**Live application:** https://avenra-learn.vercel.app

Use the guest path to explore the learning workspace. Avoid entering sensitive personal information. Any AI feature that is enabled may send the submitted prompt and selected context to its configured external provider; review the in-product privacy information before using it.

## Platform support

Avenra is currently a **web application with a PWA manifest**, not a set of native apps. You can open it in a supported browser and, where the browser offers installation, add it to your device's home screen or app launcher.

- [Platform compatibility and installation instructions](docs/PLATFORM_SUPPORT.md)
- [Open Avenra](https://avenra-learn.vercel.app)

There are currently no App Store or Play Store listings and no downloadable `.ipa`, `.apk`, `.dmg`, or `.exe` packages. PWA installation does not provide offline use. Learning sessions persist locally in the current browser profile, but they are not synced or backed up.

## Technology

The repository uses:
- Next.js App Router and React
- TypeScript
- Tailwind CSS
- AI SDK and a server-side Vercel AI Gateway integration for Companion
- Jest for unit and regression tests
- GitHub Actions for CI

Exact versions and commands are defined in `package.json` and `package-lock.json`.

## Local development

Requirements: Node.js 22 and npm.

```bash
git clone https://github.com/CallmeKeefe/Avenra.git
cd Avenra
npm ci
npm run dev
```

Open http://localhost:3000.

Useful commands:

```bash
npm run lint
npm run typecheck
npm test -- --ci
npm run build
npm run check
```

Some integrations require external provider configuration. Do not put private API keys or service-account credentials in client-side variables or commit them to the repository. See [Development](docs/DEVELOPMENT.md) and [Backend Foundation](docs/BACKEND_FOUNDATION.md).

## Product principles

- **Reasoning before answers:** invite an independent attempt before offering a solution.
- **Evidence before confidence:** examine source quality and uncertainty.
- **No fabricated provenance:** never invent citations, quotations, or evidence.
- **No false balance:** alternatives must be plausible and evidence-sensitive.
- **Learner agency:** preserve the learner's own notes and decisions.
- **Dare to Start:** turn preparation into one safe, ethical, proportionate next action when appropriate—without pressure or engagement manipulation.
- **Privacy by design:** minimise data and make provider boundaries visible.
- **Honest capability claims:** label prototypes, unavailable providers, and unverified integrations.

## Privacy and safety

The current V1 direction is guest-first and does not include analytics, advertising, or third-party tracking. Learning sessions are stored in browser IndexedDB on the current device and are not uploaded by default. If a learner explicitly attaches inquiry context to Companion, the selected context is sent with the message to the configured remote AI provider through Avenra's server. Sessions are not synced or backed up. Live provider availability is currently unresolved. Browser media capture is user-initiated; the current Live capture preview does not itself connect captured media to Gemini or another AI model.

Avenra is intended for students, including minors. Provider eligibility, data retention, consent, and legal/privacy requirements must be reviewed before a public student pilot. The Privacy and Terms pages are starter materials and are not legal advice or evidence of completed legal review.

## Competition

**Cosmo Hacks 2026**  
Theme: Tech for Student & Community Life  
Division: Middle & High School  
Recorded build deadline: **January 19, 2027, 5:00 AM WIB**.

The project submission requires a public repository and a 2–3 minute demo video. The demo must state **“Middle/High School”** at the beginning. Verify current official requirements before submission.

- [Competition plan](docs/hackathon/COMPETITION_PLAN.md)
- [Official event site](https://cosmohacks.com/)
- [Judging criteria](https://cosmohacks.com/judging.html)
- [Devpost submission page](https://cosmohacks.devpost.com/)

## Documentation

| Document | Description |
|---|---|
| [Product brief](PRODUCT_BRIEF.md) | Problem, target learner, outcomes, and product principles |
| [Dare to Start](docs/DARE_TO_START.md) | Action-first learning, safe real-world transfer, and model behavior contract |
| [Product specification](docs/PRODUCT_SPEC_V1.md) | Requirements, journey, constraints, and acceptance criteria |
| [Research basis](docs/RESEARCH_BASIS.md) | Research findings, hypotheses, and assumptions |
| [MVP scope](docs/MVP_SCOPE.md) | Included and excluded scope |
| [Architecture](ARCHITECTURE.md) | System architecture and boundaries |
| [Backend foundation](docs/BACKEND_FOUNDATION.md) | API and backend behavior |
| [Privacy data flow](docs/PRIVACY_DATA_FLOW.md) | Data handling and provider boundaries |
| [Connector capabilities](docs/CONNECTOR_CAPABILITIES.md) | Connector status and approval requirements |
| [Release readiness audit](docs/RELEASE_READINESS_AUDIT.md) | Implemented vs. planned features and blockers |
| [Competition plan](docs/hackathon/COMPETITION_PLAN.md) | Submission checklist and judging plan |
| [Scale readiness plan](docs/SCALE_READINESS_1M_DAU.md) | Architecture, capacity model, and evidence gates for one million DAU |
| [Judging execution plan](docs/hackathon/JUDGING_EXECUTION_PLAN.md) | Evidence-led validation and rubric-aligned demo plan |
| [Licensing](docs/LICENSING.md) | Project license, third-party dependency metadata, fonts, and distribution notes |
| [AI usage disclosure](AI_USAGE.md) | AI tools and contributions |
| [Decisions](DECISIONS.md) | Accepted and proposed product/architecture decisions |
| [Tasks](TASKS.md) | Prioritised implementation backlog |
| [Changelog](CHANGELOG.md) | Project history |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Changes should include focused tests, truthful documentation, and a clear explanation of user-visible behavior.

## License

Avenra is licensed under the MIT License. See [LICENSE](LICENSE).


## Optional local AI and connector previews

Avenra includes optional, explicitly user-initiated Preview integrations:

- [Local AI Preview](/models/local/runtime) — browser-direct Ollama and LM Studio text inference, with loopback-only endpoints and explicit model-download consent.
- [Public GitHub connector](/connectors/github) — read-only metadata and README lookup for public repositories.
- [Local AI implementation boundaries](docs/LOCAL_AI.md)
- [MCP, skills and plugin boundaries](docs/MCP_SKILLS_PLUGINS.md)

These previews do not replace the main Companion provider, do not create accounts or persistent storage, and do not provide a generic MCP host or third-party plugin marketplace. Real runtime/device verification remains outstanding. The Local Model Hub at `/models/local` remains the primary hub; the separate local-AI playground lives at `/models/local/runtime`.
