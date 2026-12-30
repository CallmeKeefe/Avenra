# Avenra

> Think independently. Learn deeply.

**Website:** https://avenra-learn.vercel.app

Avenra is an AI-powered learning companion designed to help students develop **independent thinking, critical reasoning, evidence literacy, and metacognition**. The AI acts as a coach—not an answer generator—guiding students through structured reasoning with questions, hints, and evidence evaluation before offering explanations.

![Avenra interface showing the seven-stage learning workspace with inquiry context and Companion panel](https://avatars.githubusercontent.com/i/28990822)<br>
*Figure 1: The Independent Thinking Mode workspace (screenshot placeholder)</small>

---

## The Problem

Students today navigate a high-volume information environment: claims, arguments, and AI-generated content appear everywhere. Traditional answer-first AI tools can short-circuit the very thinking that learning is meant to develop. Students may get the right answer while learning less.

Avenra's response is a structured, student-led workflow where AI acts as a coach: it asks probing questions, provides graduated hints, and supports evidence evaluation—but students form and record their own reasoning.

---

## Learning Philosophy

### Core Principle
**AI strengthens student thinking, it doesn't replace it.**

### Product Philosophy
- **Metacognition first** — notice what you know, what you don't, and how thinking changes
- **Reasoning over answers** — useful questions before explanations
- **Evidence over confidence** — examine sources, counterarguments, uncertainty
- **Transparency** — distinguish Supported, Contradicted, Mixed/Contested, Insufficient Evidence
- **Independence** — gradually reduce scaffolding for future AI-free application

---

## The Seven-Stage Learning Journey

```
┌──────────┐     ┌──────┐     ┌─────────┐     ┌─────────────┐     ┌──────────┐     ┌─────────┐     ┌──────────────────────┐
│ Encounter │ → │ Think │ → │ Attempt │ → │Investigate │ → │Challenge │ → │ Verify │ → │Reflect & Transfer│
└──────────┘     └──────┘     └─────────┘     └─────────────┘     └──────────┘     └─────────┘     └──────────────────────┘
```

| Stage | Student Does | AI May Do |
|-------|--------------|-----------|
| **Encounter** | Enter a topic, question, or claim | Clarify the prompt, suggest framing |
| **Think** | Record initial position, rationale, confidence (0-100) | Ask about assumptions, definitions |
| **Attempt** | Make a first reasoning step | Provide graduated hints (never complete answers) |
| **Investigate** | Find sources, record notes | Help formulate questions, explain strategy |
| **Challenge** | Examine assumptions, consider alternatives | Surface weaknesses respectfully |
| **Verify** | Assess claims, apply evidence labels | Explain assessment logic, cite sources |
| **Reflect** | Compare initial and final reasoning | Summarize observations, prompt transfer |

---

## Verified Features

### Seven-Stage Workspace (`/workspace/[sessionId]`)
- Complete independent thinking workflow in a single page
- Client-side state with automatic recovery
- Evidence labels applied to narrow claims only

### Companion (`/companion`)
- Server-side AI through Vercel AI Gateway
- Streaming NDJSON responses with Stop/Retry controls
- Model allowlist: Claude Haiku 5.5 (default), Claude Sonnet 5.5, GPT 5.4 Mini
- Safety: Request validation, 64KB body limit, graduated error handling

### Thinking Ledger (`/reflect`)
- Shows "My thinking before → What I discovered → My thinking now"
- Seven-stage progress, confidence comparison, assumptions tracking
- Read-only view of student's own reasoning

### Opinion Arena (`/arena`)
- 10 curated questions with real citations
- 4 reasoning modes: Independent First, Steelman, Social Pressure, FOMO Decision Lab
- Never calls Companion; writes to existing session store

### Media Detective (`/detective`)
- 4 case files built from real publications
- Technique library (14 methods) with practice exercises
- Text-only claim workbench with evidence labeling

### Personal Dashboard (`/dashboard`)
- Session statistics (thinking counts, position outcomes)
- Recent investigations, open questions
- No scores, streaks, or manipulative mechanics

### Language Support
- English and Indonesian interfaces
- Bilingual case content and instructional text

---

## Architecture

### Technology Stack
- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS, Design System: Editorial Intelligence
- **AI SDK:** Vercel AI SDK 7.1.20, server-side only
- **Deployment:** Vercel (guest-first, serverless)

### Backend Boundary (V1)
```
┌─────────────────────────────────────────────────────────────┐
│  Client: Browser (TypeScript + React)                      │
│  ──────────────────────────────────────────────────────────│
│  /api/companion: Request validation → rate limit → stream │
│  Session: In-memory Map (lost on reload/close)            │
│  Preferences: localStorage                                  │
│  Auth/Memory: HTTP 410 (disabled prototypes)              │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow
1. Learner creates session (local memory only)
2. Messages → `/api/companion` with validation
3. Request includes: messages, whitelisted inquiry context, preferences
4. Vercel AI Gateway processes with allowlisted models only
5. Streaming response → client with safe Markdown rendering
6. Session data never leaves browser (in V1)

---

## Repository Structure

```
Avenra/
├── README.md              # Project overview and documentation
├── CHANGELOG.md           # Release history
├── SECURITY.md            # Vulnerability reporting
├── CONTRIBUTING.md        # Development workflow
├── CODE_OF_CONDUCT.md     # Collaboration standards
├── .env.example           # Environment variable template
├── .devcontainer/         # Codespaces configuration
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── eslint.config.js       # Linting rules
├── next.config.js         # Next.js configuration
│
├── public/                # Static assets
│   └── brand/             # SVG logo variations
│
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── api/           # Backend routes (Companion only active)
│   │   ├── workspace/     # Seven-stage learning interface
│   │   └── ...            # Arena, Detective, Dashboard, etc.
│   │
│   ├── components/        # Reusable UI primitives
│   ├── lib/               # Business logic, AI adapters, utilities
│   ├── types/             # TypeScript type definitions
│   └── __tests__/         # 173 unit tests across 11 suites
│
├── docs/                  # Architecture and planning docs
│   ├── PRODUCT_SPEC_V1.md
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   ├── MVP_SCOPE.md
│   └── ...
│
└── .github/
    └── workflows/         # CI/CD configuration
```

---

## Development

### Quick Start
```bash
git clone https://github.com/CallmeKeefe/Avenra.git
cd Avenra
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Setup
1. Node.js 22 LTS (or Codespaces)
2. `npm ci` to install locked dependencies
3. `npm run dev` for development server

### GitHub Codespaces
```bash
# Create a codespace on this branch
# It auto-runs npm ci and forwards port 3000
```

### Verification Commands
```bash
npm run check      # Run lint, typecheck, tests, build
npm run typecheck  # TypeScript --noEmit
npm test           # Jest unit tests
npm run build      # Next.js production build
```

### Verification Status
- **Tests:** 173 unit tests pass (Jest)
- **TypeCheck:** Pass (exit code 0)
- **Build:** Pass (32 pages)
- **ESLint:** Not tested (auto-mode restrictions)

---

## Environment Variables

The `.env.example` file documents all available configuration. V1 core functionality requires no environment variables.

| Variable | Purpose | Default |
|----------|---------|---------|
| `VERCEL_GATEWAY_API_KEY` | Enable live AI generation | (disabled) |
| `RATE_LIMIT_WINDOW_MS` | Rate limiter window | 300000 |
| `RATE_LIMIT_MAX` | Requests per window | 30 |

**Privacy:** Never commit `.env.local` or files containing credentials.

---

## AI Integration

### How Companion Works
- **Server-side only:** Provider credentials never reach browsers
- **Allowlisted models:** Claude Haiku, Sonnet 5.5; GPT 5.4 Mini
- **Streaming:** Newline-delimited JSON delta events
- **Timeouts:** 28-second default with 1 retry

### Known Limitations
- Live generation requires Vercel AI Gateway billing (currently returns `provider_unavailable` - NOT VERIFIED)
- No web search, retrieval, or tools
- AI responses are coaching, not verified answers
- Model output treated as untrusted input

---

## Privacy & Security

### Privacy by Design (D-013)
- No analytics, advertising, or third-party trackers
- Guest mode is first-class (no account required)
- Sessions are ephemeral (lost on reload/close)
- Preferences stored in browser `localStorage` only

### Data Collection
- Zero personal data collected in V1
- No name, email, location, or device identifiers
- No background recording or surveillance
- Student reflections treated as sensitive and private

### Security
- All provider credentials server-side
- Request body limited to 64KB
- Content-type validation before parsing
- Rate limiting prevents abuse
- [Report vulnerabilities](https://github.com/CallmeKeefe/Avenra/security)

---

## Decisions & Status

Current decisions (see `DECISIONS.md`):

| ID | Decision | Status |
|----|----------|--------|
| D-006 | Local-first persistence | **Proposed** — not implemented |
| D-008 | No account required (V1) | **Accepted** |
| D-012 | Local AI deferred | **Accepted** |
| D-013 | No analytics/trackers | **Accepted** |
| D-014 | Seven-stage model | **Accepted** |
| D-017 | Vercel AI Gateway | **Accepted (prototype)** |
| D-019 | Personal memory architecture | **Accepted (conceptual only)** |
| D-018 | Accounts/database/sync | **Proposed** |
| D-020 | Connectors OAuth | **Proposed** |

---

## Roadmap

### V1 Completion (Work In Progress)
- [ ] Human review of Indonesian localization
- [ ] **Enable AI Gateway billing and verify live generation** (NOT VERIFIED - requires billing activation)
- [ ] Complete accessibility audit (WCAG 2.2 AA) (NOT TESTED)
- [ ] Prepare competition demo recording
- [ ] ESLint verification (blocked by auto-mode)

### Post-V1 Considerations
- Local-first persistence (D-006)
- Account system and sync (D-018)
- Connector integrations (D-020)

---

## Contributing

1. Read `README.md`, `ARCHITECTURE.md`, and `DESIGN_SYSTEM.md`
2. Check `TASKS.md` before starting work
3. Create a feature branch from the correct base
4. Add tests for behavior changes
5. Run `npm run check` before PR
6. Update `AI_USAGE.md` for meaningful AI assistance

See `CONTRIBUTING.md` for full details.

---

## Legal

- **License:** MIT — see [LICENSE](LICENSE)
- **Privacy:** See [Privacy Policy](docs/PRIVACY.md)
- **Terms:** See [Terms of Service](docs/TERMS.md)

---

**Avenra — Think independently. Learn deeply.**