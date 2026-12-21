# AI Usage and Contribution Disclosure

## Purpose

This file records AI tools used in the development of Avenra and the nature of their contributions. It supports accurate disclosure for Cosmo Hacks 2026 and future project transparency.

## Disclosure principles

- Disclose AI tools and meaningful AI-generated contributions accurately.
- Do not describe generated code as manually written.
- Distinguish AI suggestions, generated code, human decisions, and human verification.
- Record meaningful use as development progresses.
- Do not invent dates, tools, prompts, or contribution percentages.
- Follow the competition's latest disclosure instructions.

## Tools and activity log

| Date (WIB) | Tool                | Purpose                                                    | AI contribution                                                                                                                                                                                                   | Human contribution / review                                                                                                                                                 | Evidence                                                                                   |
| ---------- | ------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 2026-12-20 | ChatGPT (GPT-6)     | Initial repository documentation and planning              | Drafted/refined README, product brief, architecture, design-system guidance, project instructions, and planning documents                                                                                         | Project owner supplied the core product vision and selected Claude Code, Editorial Intelligence, and Vercel. Owner review of each document remains part of the next step.   | Initial repository commits                                                                 |
| 2026-12-20 | Claude Code         | Specification foundation and reconciliation                | AI-assisted drafting/reconciliation of project documentation.                                                                                                                                                     | Product owner supplied requirements, vision, and constraints. Owner review pending; documentation reconciled in PR #3, ready for owner review. No application code created. | PR #3, `integrate/product-foundation`                                                      |
| 2026-12-20 | Keefe Agent Toolkit | Multi-agent orchestration and specialist skill integration | Provided 63 reusable skills and 6 specialist agent definitions (`keefe-planner`, `keefe-researcher`, `keefe-implementer`, `keefe-reviewer`, `keefe-qa`, `keefe-security-auditor`) with orchestrator coordination. | Project owner directed toolkit integration, verification, and governance rules.                                                                                             | `.claude/skills/` and `.claude/agents/` integration, `feature/toolkit-and-ai-usage` branch |
| 2026-12-21 | Claude Code         | Documentation cleanup and decision reconciliation          | AI-assisted edits to PRODUCT_BRIEF.md, ARCHITECTURE.md, STATE.md, TASKS.md, SECURITY.md, README.md, CHANGELOG.md, AI_USAGE.md: accepted-decision statuses, privacy-first V1 statements, changelog entries. | Project owner explicitly approved D-013 (no analytics/trackers V1), D-014 (seven-stage conceptual model), D-015 (hybrid guided-learning journey, flexible research notebook), and D-016 (independent reasoning, evidence literacy, retention and transfer); authorized documentation-only reconciliation across 13 files, with corrections to decision statuses, privacy-first statements, and changelog entries. No application code created or modified. Owner review of documentation work completed per the authorized reconciliation plan. | Modified tracked files on `feature/toolkit-and-ai-usage` branch |
| Pending    | Claude Code         | Planned primary coding agent & specialist execution        | No implementation contribution recorded yet                                                                                                                                                                       | Not yet applicable                                                                                                                                                          | Add commit or PR reference after use                                                       |

## Contribution categories

- **AI-generated:** content or code substantially produced by an AI tool.
- **AI-assisted:** human-directed work where AI provides suggestions, debugging, edits, or partial implementation.
- **Human decision / verification:** product choices, prioritization, review, manual testing, and acceptance decisions made by the project owner.

## Submission disclosure — complete before submitting

- Tools and models actually used: ChatGPT (GPT-6), Claude Code, Keefe Agent Toolkit
- Main tasks performed by AI: Drafting/refining repository documentation; AI-assisted drafting and reconciliation of project documentation in PR #3; multi-agent skill and role integration via Keefe Agent Toolkit.
- Main tasks and decisions performed by the student: Product vision and requirements; selected Claude Code, Editorial Intelligence, Vercel, and Keefe Agent Toolkit integration rules; owner review of each document.
- External APIs, libraries, datasets, and assets: None yet — no application code created.
- Any reused code or prior work: Keefe Agent Toolkit (MIT License, https://github.com/CallmeKeefe/Keefe-Agent-Toolkit).
- How generated code was reviewed and tested: No application code generated; documentation and toolkit integration reviewed via Git diff and PR #3; `git diff --check` clean.

Do not estimate percentages unless the organizers specifically request them and a defensible method is available.
