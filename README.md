# Avenra

### Think independently. Learn deeply.

Avenra is an AI-powered learning companion being developed to help students strengthen **independent thinking, critical reasoning, evidence literacy, and metacognition**.

> AI should strengthen human thinking, not replace it.

## The problem

Students encounter a high volume of online information, including unsupported claims, misleading arguments, and AI-generated material. Answer-first AI tools can also make it easy to outsource the reasoning that learning is meant to develop.

Avenra explores a different approach: guide students through forming, examining, and revising their own conclusions.

## Product principles

- **Metacognition first:** help learners notice what they know, what they do not know, and how their thinking changes.
- **Reasoning over answer generation:** ask useful questions before offering explanations.
- **Evidence over confidence:** examine sources, counterarguments, and uncertainty.
- **Transparency over false certainty:** distinguish Supported, Contradicted, Mixed / Contested (one label), and Insufficient Evidence claims.
- **Independence over dependency:** gradually reduce scaffolding so learners can apply the process without AI.

## Planned MVP: Independent Thinking Mode

The conceptual learning journey has seven stages: **Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer**.

1. **Encounter** — introduce a topic, question, or claim.
2. **Think** — record an initial position, rationale, and confidence.
3. **Attempt** — make a first reasoning attempt and identify where it is uncertain.
4. **Investigate** — identify questions and examine relevant sources.
5. **Challenge** — test assumptions and consider alternative explanations.
6. **Verify** — assess claims against evidence and disclose uncertainty.
7. **Reflect and Transfer** — compare initial and final reasoning, record what was learned, and apply the process to a new task without AI.

The MVP is intended to complete this learning loop. Features will only be described as implemented after they have been built and tested.

## Documentation

- [Product spec V1](docs/PRODUCT_SPEC_V1.md) — goals, users, journey, requirements, privacy, architecture, risks, open questions.
- [Research basis](docs/RESEARCH_BASIS.md) — established findings, product hypotheses, and assumptions; no invented evidence.
- [MVP scope](docs/MVP_SCOPE.md) — prioritized MVP scope, exclusions, and acceptance contract.

## Planned systems

- **Critical Thinking Coach:** prompts learners to examine assumptions and arguments.
- **Metacognition Engine:** supports reflection and confidence calibration.
- **Evidence Explorer:** helps inspect sources and evaluate claims.
- **Digital Media Literacy:** teaches careful evaluation of online information without unsupported AI/bot-detection claims.

## Development status

**Status:** Prototype scaffold under review in PR #7. It is not yet a complete or release-ready MVP; several product acceptance criteria and verification steps remain open.

Avenra is being developed for **Cosmo Hacks 2026**, under the theme **Tech for Student & Community Life**. The initial target is a focused, responsive web application—not separate native mobile and desktop apps.

### Prototype scaffold in PR #7 (subject to review)

- [x] Next.js 15 App Router with TypeScript and Tailwind CSS
- [x] Seven-stage workflow scaffold and stage forms (Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect); full MVP behavior and acceptance testing remain incomplete.
- [ ] Persistent session storage is deferred pending D-006/OQ-4. The current prototype uses an in-memory adapter; sessions are lost on reload or page close.
- [x] English and Indonesian localization with `useTranslation` hook
- [x] Reusable UI components: Button, Input, Textarea, ConfidenceSelector
- [x] Session creation flow and workspace navigation
- [ ] Formal accessibility audit: focus and reduced-motion styles exist, but WCAG 2.2 AA compliance has not been verified.

### Not yet implemented or not yet verified

- AI provider integration (server-side adapter; no AI calls are implemented).
- Automated evidence retrieval, source comparison, and source-quality evaluation.
- Final reasoning comparison, full retention/export behavior, and formal learning-outcome evaluation.
- Account system and sync (out of scope for V1; guest mode remains the intended path).

## Technology direction

The proposed stack is Next.js App Router, React, TypeScript, Tailwind CSS, accessible reusable UI components, server-side AI integration, source-backed evidence retrieval, Vercel deployment, and Playwright testing.

These are planned choices, not a claim that the stack has already been implemented. Final dependencies and architecture will be recorded as they are selected.

## Responsible AI and disclosure

AI tools may assist with research, planning, implementation, debugging, testing, and documentation. Their use will be disclosed accurately in [AI_USAGE.md](AI_USAGE.md). Generated code must be reviewed and tested before it is treated as complete.

## Privacy principles

- Collect only data necessary for the learning experience.
- Storage technology and retention/export behavior remain undecided under D-006/OQ-4. The provisional Dexie implementation has been removed; the current prototype is memory-only.
- Clearly disclose when information is sent to an external AI or evidence provider.
- Do not introduce background recording or surveillance.
- Keep API credentials on the server.
- Avoid presenting AI output as authoritative or infallible.

Accepted decisions: no analytics or third-party trackers in V1 (D-013); stage flexibility / seven canonical stages (D-015); independent reasoning, evidence literacy, retention and transfer as success dimensions (D-016).

## Repository guide

| File                                                   | Purpose                                            |
| ------------------------------------------------------ | -------------------------------------------------- |
| [PRODUCT_BRIEF.md](PRODUCT_BRIEF.md)                   | Product vision, users, problem, and MVP            |
| [PRODUCT_SPEC_V1.md](docs/PRODUCT_SPEC_V1.md)          | Full product specification V1                      |
| [RESEARCH_BASIS.md](docs/RESEARCH_BASIS.md)            | Evidence status: findings, hypotheses, assumptions |
| [MVP_SCOPE.md](docs/MVP_SCOPE.md)                      | MVP inclusion/exclusion and acceptance contract    |
| [ARCHITECTURE.md](ARCHITECTURE.md)                     | Proposed technical architecture                    |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                   | Visual and interaction principles                  |
| [AI_USAGE.md](AI_USAGE.md)                             | AI-tool and contribution disclosure                |
| [CLAUDE.md](CLAUDE.md)                                 | Instructions for the primary coding agent          |
| [STATE.md](STATE.md)                                   | Current project state and next action              |
| [TASKS.md](TASKS.md)                                   | Prioritized implementation backlog                 |
| [DECISIONS.md](DECISIONS.md)                           | Important product and engineering decisions        |
| [CHANGELOG.md](CHANGELOG.md)                           | Meaningful project changes                         |
| [Implementation plan](docs/IMPLEMENTATION_PLAN.md)     | Phases, milestones, and definition of done         |
| [Competition plan](docs/hackathon/COMPETITION_PLAN.md) | Rules, judging, and submission checklist           |

## Hackathon context

- **Event:** Cosmo Hacks 2026
- **Theme:** Tech for Student & Community Life
- **Division:** Middle & High School
- **Submission:** public GitHub repository and 2–3 minute demo video
- **Demo requirement:** state “Middle/High School” at the beginning
- **AI use:** disclose tools and contributions according to organizer rules
- **Build deadline recorded by the team:** January 19, 2027, 5:00 AM WIB

Check the official event pages for the latest requirements:

- https://cosmohacks.com/
- https://cosmohacks.com/judging.html
- https://cosmohacks.devpost.com/

## Deployment

**Live Demo:** [https://avenra-learn.vercel.app](https://avenra-learn.vercel.app)

A production deployment is available at the link above. The application is configured for:
- Email/password authentication
- Google OAuth sign-in
- GitHub OAuth sign-in

### Firebase Authentication Setup

To configure authentication locally:

1. **Sign in method** → Enable in Firebase Console:
   - Email/Password
   - Google
   - GitHub

2. **GitHub OAuth** → Create OAuth App at https://github.com/settings/developers:
   - Homepage URL: `https://avenra-learn.vercel.app`
   - Authorization callback: `https://avenra-ai.firebaseapp.com/__/auth/handler`

3. **Environment variables** → Set in Vercel → Project Settings → Environment Variables:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=avenra-ai.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=avenra-ai
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=avenra-ai.firebasestorage.app
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=649021011720
   NEXT_PUBLIC_FIREBASE_APP_ID
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
   ```

## License

Avenra is licensed under the MIT License. See [LICENSE](LICENSE).

---

**Avenra — Think independently. Learn deeply.**
