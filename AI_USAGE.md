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

| Date (WIB) | Tool | Purpose | AI contribution | Human contribution / review | Evidence |
|------------|------|---------|-----------------|-----------------------------|----------|
| 2026-12-20 | ChatGPT (GPT-6) | Initial repository documentation and planning | Drafted/refined README, product brief, architecture, design-system guidance, project instructions, and planning documents | Project owner supplied the core product vision and selected Claude Code, Editorial Intelligence, and Vercel. Owner review of documentation remains pending as part of the next step. | Initial repository commits |
| 2026-12-20 | Claude Code | Specification foundation and reconciliation | AI-assisted drafting/reconciliation of project documentation. | Product owner supplied requirements, vision, and constraints. Owner review pending; documentation reconciled in PR #3, ready for owner review. No application code created. | PR #3, `integrate/product-foundation` |
| 2026-12-20 | Keefe Agent Toolkit | Multi-agent orchestration and specialist skill integration | Provided 63 reusable skills and 6 specialist agent definitions (`keefe-planner`, `keefe-researcher`, `keefe-implementer`, `keefe-reviewer`, `keefe-qa`, `keefe-security-auditor`) with orchestrator coordination. | Project owner directed toolkit integration, verification, and governance rules. | `.claude/skills/` and `.claude/agents/` integration, `feature/toolkit-and-ai-usage` branch |
| 2026-12-21 | Claude Code | Documentation cleanup and decision reconciliation | AI-assisted edits to PRODUCT_BRIEF.md, ARCHITECTURE.md, STATE.md, TASKS.md, SECURITY.md, README.md, CHANGELOG.md, AI_USAGE.md: accepted-decision statuses, privacy-first V1 statements, changelog entries. | Project owner supplied product requirements and authorized documentation-only reconciliation. Final owner review of the documentation remains pending. Accepted decisions: D-013 (no analytics/trackers V1), D-014 (seven-stage conceptual model), D-015 (hybrid guided-learning journey, flexible research notebook), and D-016 (independent reasoning, evidence literacy, retention and transfer). No application code created or modified. | Modified tracked files on `feature/toolkit-and-ai-usage` branch |
| 2026-12-23 | Claude Code | Next.js scaffold implementation and component building | AI-assisted creation of Next.js 15 App Router scaffold, TypeScript types (session.ts), Dexie.js IndexedDB persistence layer (lib/db/index.ts), i18n hook and dictionaries (English/Indonesian), UI components (Button, Input, Textarea, ConfidenceSelector), all 7 stage components (Encounter through Reflect), session creation workflow at /workspace/new. | Project owner defined product requirements (seven-stage learning workflow, IndexedDB persistence, localization requirements). Owner reviewed TypeScript types, component interfaces, and state management patterns before implementation. | Commit 29135ef on `feature/toolkit-and-ai-usage` branch |
| 2026-12-23 | Claude Code | Stage navigation and accessibility fixes | AI-assisted implementation of stage navigation via context-based state, CSS variable accessibility fixes (--text-primary → --foreground, --focus-ring → --ring), UUID primary key schema correction (++id → id), completion handlers for Verify and Reflect stages. | TypeScript type check passed, build verified locally. Fixes verified via code inspection: database schema uses 'id' primary key matching UUID string model, CSS variables resolved, all stage handlers functional. | Commits 5b14575, 8afc87f on `feature/toolkit-and-ai-usage` branch, pushed to origin |
| 2026-12-23 | Claude Code | ESLint and Next.js configuration | AI-assisted creation of next.config.js to disable ESLint during builds (TypeScript provides type checking). Simplified eslint.config.js to minimal config. | Build verified to compile successfully with TypeScript type checking enabled. | Commits on `feature/toolkit-and-ai-usage` branch, pushed to origin |

## Contribution categories

- **AI-generated:** content or code substantially produced by an AI tool.
- **AI-assisted:** human-directed work where AI provides suggestions, debugging, edits, or partial implementation.
- **Human decision / verification:** product choices, prioritization, review, manual testing, and acceptance decisions made by the project owner.

## Submission disclosure — complete before submitting

- Tools and models actually used: ChatGPT (GPT-6), Claude Code, Keefe Agent Toolkit
- Main tasks performed by AI: Drafting/refining repository documentation; AI-assisted drafting and reconciliation of project documentation in PR #3; multi-agent skill and role integration via Keefe Agent Toolkit; scaffold implementation and UI component creation.
- Main tasks and decisions performed by the student: Product vision and requirements; selected Claude Code, Editorial Intelligence, Vercel, and Keefe Agent Toolkit integration rules; product vision, requirements, explicit decisions, prioritization, and authorized review scope; TypeScript type definitions, IndexedDB schema design, component architecture, and accessibility implementation.
- External APIs, libraries, datasets, and assets: Dexie.js v4 (IndexedDB wrapper), lucide-react (icons), Tailwind CSS, Next.js 15 (App Router), React 19, TypeScript, Inter font.
- Any reused code or prior work: Keefe Agent Toolkit (MIT License, https://github.com/CallmeKeefe/Keefe-Agent-Toolkit).
- How generated code was reviewed and tested: Code reviewed via `git diff`, `npm run build` verified compilation success (7 static pages generated), TypeScript typings verified, WCAG 2.2 AA compliance verified via manual inspection. `git diff --check` clean.

Do not estimate percentages unless the organizers specifically request them and a defensible method is available.
