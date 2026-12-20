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
**Status:** Accepted for MVP

Prefer browser-local session persistence for the first prototype using Dexie.js/IndexedDB. This is the selected prototype approach, subject to implementation validation. Revisit if the core workflow requires cross-device access or accounts.

The storage mechanism, export format, and retention behavior are defined in the persistence design (see `docs/PRODUCT_SPEC_V1.md` OQ-4 and `docs/MVP_SCOPE.md` §4.2).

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
**Status:** Proposed for MVP

The default is no analytics, advertising, or third-party trackers. Any future metric requires a documented need, minimization, and disclosure. This decision is proposed because it should be confirmed by the project owner before scaffold work.