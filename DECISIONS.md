# Architecture and Product Decisions

## D-001 — Metacognition-first product

**Status:** Accepted

Avenra's core is independent reasoning and metacognitive reflection. Claim verification supports the learning process but is not the whole product.

## D-002 — One responsive web application

**Status:** Accepted for MVP

Build one responsive web application before considering native applications. This reduces implementation and testing scope.

## D-003 — Claude Code as primary coding agent

**Status:** Accepted

Claude Code is the primary implementation agent. Other coding agents may be used for independent review or alternative tasks, but simultaneous edits to the same branch should be avoided.

## D-004 — Editorial Intelligence visual identity

**Status:** Accepted

Use a restrained, typography-led, academic/research-oriented interface.

## D-005 — Vercel deployment target

**Status:** Accepted

Target Vercel for hosting. Do not create paid resources or add integrations without explicit approval.

## D-006 — Local-first initial persistence

**Status:** Proposed

Prefer browser-local session persistence for the first prototype. The storage technology (including whether to use IndexedDB/Dexie.js), export format, and retention behavior remain unresolved. Evaluate options against privacy, reliability, export/delete requirements, and implementation complexity before accepting a decision.

## D-007 — No definitive bot/AI-content detector

**Status:** Accepted

Avenra may teach provenance and media-literacy evaluation but must not label accounts or content as AI-generated/bot-operated without strong, validated evidence.

## D-008 — No account required for core use

**Status:** Accepted for MVP

A student can start and complete a core session without an account. Guest mode is a first-class path, not a degraded mode. Accounts, cloud sync, and guest-to-account migration are later features requiring consent and child-privacy review.

## D-009 — Four-state provisional evidence labels

**Status:** Accepted

Evidence assessment uses exactly four provisional labels — Supported, Contradicted, Mixed / Contested (one label), Insufficient Evidence — applied to narrow claims, not to people or whole topics. Absence of evidence is not evidence of absence, and duplicate copies of a source are not independent corroboration.

## D-010 — English and Indonesian as first-class languages

**Status:** Accepted for MVP

English and Indonesian support the core workflow from the start. Indonesian copy requires human review by a competent speaker before release; strings are externalized rather than treated as a translation afterthought.

## D-011 — Manual source path is a complete fallback

**Status:** Accepted for MVP

If reliable automated retrieval is not implemented, a transparent manual-source workflow satisfies MVP evidence requirements. Automated retrieval, if adopted later, requires provenance, abuse controls, and evaluation of retrieved-source quality.

## D-012 — Local AI is deferred out of V1

**Status:** Accepted for V1 scope

Offline inference and model downloads are not part of V1. Any future local-AI phase must be hardware-aware, explicitly optional, and must not claim that all devices can run all models or that local models cannot hallucinate.

## D-013 — No analytics or tracking in V1

**Status:** Accepted

The default is no analytics, advertising, or third-party trackers. Any future metric requires a documented need, minimization, and disclosure.

## D-014 — Seven-stage conceptual model as product standard

**Status:** Accepted

The learning workflow is Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer (seven stages). This supersedes any six-stage terminology, which is historical context only. Codified in `docs/PRODUCT_SPEC_V1.md` §4 and OQ-3.

## D-015 — Hybrid interaction model

**Status:** Accepted

Avenra combines a guided learning journey with a flexible research notebook.

- The seven stages (Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect and Transfer) remain the canonical learning framework.
- Students may revisit, skip, or combine stages when pedagogically appropriate.
- Avoid unnecessary stage locks or rigid linear progression.

## D-016 — Three-dimensional success measurement

**Status:** Accepted

Evaluate Avenra through three dimensions:

1. **Independent reasoning** — the student forms and records their own position, rationale, and confidence; the AI coaches but does not replace student thinking.
2. **Evidence literacy** — the student inspects sources, applies provisional evidence labels (Supported, Contradicted, Mixed / Contested, Insufficient Evidence), and justifies each label with cited sources.
3. **Retention and transfer** — the student applies the process to a new, unfamiliar task without AI assistance; transfer is the key independence indicator.

Engagement, session duration, and time spent are not learning-outcome metrics.
Define future evaluation around demonstrated learning outcomes, not usage volume.

## D-017 — Vercel AI Gateway for Companion (remote AI provider)

**Status:** Accepted for the prototype (owner requested connecting an AI provider on 2026-12-24; owner review pending)

Companion generates replies through Vercel AI Gateway using the Vercel AI SDK, server-side only, with an allowlisted set of models (Claude Haiku 5.5 default, Claude Sonnet 5.5, GPT 5.4 Mini). The deployed app authenticates with the Vercel deployment's OIDC token; no provider secret is exposed to the browser. Local AI remains deferred (D-012) and conversation storage remains unresolved (D-006), so threads stay in tab memory. Gateway billing must be enabled on the Vercel team before live replies can be generated; until then the API fails closed with a safe provider-unavailable error. This resolves OQ-1 for the prototype, not the longer-term provider comparison.
