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
- [Development setup](docs/DEVELOPMENT.md) — local setup, Codespaces, commands, and environment boundaries.
- [Repository structure](docs/REPOSITORY_STRUCTURE.md) — source-tree responsibilities and code organization.

## Planned systems

- **Critical Thinking Coach:** prompts learners to examine assumptions and arguments.
- **Metacognition Engine:** supports reflection and confidence calibration.
- **Evidence Explorer:** helps inspect sources and evaluate claims.
- **Digital Media Literacy:** teaches careful evaluation of online information without unsupported AI/bot-detection claims.

## Development status

**Current state:** The Field Journal redesign and expanded product surfaces are under review in [PR #8](https://github.com/CallmeKeefe/Avenra/pull/8). The branch is a substantial prototype, not a production-ready release.

The current branch includes:
- Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS.
- A seven-stage learning workspace and a flexible research notebook.
- Opinion Arena, Media Detective, Thinking Ledger, and a learner dashboard.
- Companion UI and a server-side Vercel AI Gateway integration. Live generation has not been verified because the configured Gateway currently returns a billing-related 403.
- Account and database-backed memory code. **These runtime capabilities are release-gated:** D-018 (accounts/database/sync) and D-006 (persistence) remain Proposed. Their presence in this branch does not constitute product approval.

PR #8 must not be merged into `main` or promoted to production until its privacy, authentication, database, product-decision, and verification blockers are resolved. See [PR #9](https://github.com/CallmeKeefe/Avenra/pull/9) for the release gate. A successful build or preview deployment does not close those blockers.

Avenra is being developed for **Cosmo Hacks 2026**, under the theme **Tech for Student & Community Life**. The competition submission must connect the product to a concrete, validated student or community learning problem.

## Responsible AI and disclosure

AI tools may assist with research, planning, implementation, debugging, testing, and documentation. Their use will be disclosed accurately in [AI_USAGE.md](AI_USAGE.md). Generated code must be reviewed and tested before it is treated as complete.

## Privacy and release boundaries

- D-013: no analytics, advertising, or third-party tracking in V1.
- D-012: local AI remains outside V1.
- D-019: the personal-memory architecture is accepted, but storage implementation is not automatically approved.
- D-006 and D-018 remain Proposed. Do not enable persistent sessions, account creation, database-backed memory, or sync without a separate approved decision and privacy review.
- The PR #8 branch currently contains account and database-backed memory code. Treat these as release blockers until implementation, consent, retention, deletion, security, and privacy documentation are reconciled.
- Companion sends learner messages and explicitly attached inquiry context to the configured server-side AI provider. Do not describe provider processing as local or claim live generation works until verified.
- Keep credentials server-side and never commit environment files or secrets.

## Development environment

[Open this branch in GitHub Codespaces](https://github.com/codespaces/new?repo=CallmeKeefe/Avenra&ref=chore/repository-professionalization) · [Read the development guide](docs/DEVELOPMENT.md)

The repository includes a dev container configuration. Creating a Codespace is a separate action in GitHub; the configuration installs locked npm dependencies and forwards the Next.js development port.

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

## License

Avenra is licensed under the MIT License. See [LICENSE](LICENSE).

---

**Avenra — Think independently. Learn deeply.**
