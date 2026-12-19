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

Prefer browser-local session persistence for the first prototype. Revisit if the core workflow requires cross-device access or accounts.

## D-007 — No definitive bot/AI-content detector
**Status:** Accepted

Avenra may teach provenance and media-literacy evaluation but must not label accounts or content as AI-generated/bot-operated without strong, validated evidence.