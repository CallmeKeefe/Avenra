# Backend Foundation

**Status:** Guest-first V1 hardening merged into `main` via PR #13; production release remains separate and unapproved. This document describes implemented boundaries, not a promise that deferred systems exist.

## 1. Current runtime

| Area | Current implementation | Explicit limitation |
|---|---|---|
| Companion API | `POST /api/companion` | Only active application API that invokes an external model |
| Model provider | Vercel AI Gateway through the AI SDK, server-side | Live generation has not been verified; prior request failed because Gateway billing was not enabled |
| Request validation | Streaming byte-bounded JSON body, message/history limits, model allowlist, validated preferences and stage context | Unknown top-level fields are ignored; they do not grant capabilities |
| Response | Newline-delimited JSON stream (`delta`, `done`, `error`) | Provider errors are mapped to safe public codes |
| Abuse guard | Fixed-window in-memory rate limiter with bounded key storage, a shared overflow bucket, and Vercel-managed client identity in production | Per process/instance only; not a global quota; new client keys share the overflow bucket after capacity is reached |
| Learning sessions | Browser IndexedDB in `src/lib/db/index.ts` | Device- and browser-profile-local; no cloud backup, account sync, or cross-device access |
| Authentication | Disabled; auth API returns HTTP 410 | No accounts, sessions, or identity resolution |
| Personal memory | Architecture documented under D-019 | No memory storage, retrieval, or Companion injection |
| Analytics | None in V1 (D-013) | Do not add tracking without a new documented decision |

## 2. Companion request boundary

The active route:
1. Rejects requests whose `Origin` does not match the request URL or whose Fetch Metadata says `cross-site`; requests without these browser headers remain supported for non-browser clients.
2. Resolves the client key from Vercel's injected `x-vercel-forwarded-for` header in production; generic forwarding headers are only used during local development.
3. Applies a best-effort per-instance rate limit and returns `Retry-After` when the request budget is exhausted.
3. Requires `Content-Type: application/json`.
4. Reads the request body through a bounded stream (64 KB maximum), then parses JSON. A declared oversized Content-Length is rejected before reading.
5. Validates the message list, model identifier, attached inquiry context, preferences, and temporary coaching mode.
6. Calls the allowlisted model through Vercel AI Gateway from the server.
7. Streams text deltas and a terminal event; maps provider failures to safe error codes.

The browser cannot choose an arbitrary provider/model or supply a server identity. A client-supplied `memoryIds` field is not used. The route has no identity resolver and no memory repository dependency.

## 3. Code ownership

- `src/app/api/companion/route.ts`: thin Next.js route entry point.
- `src/lib/companion-route.ts`: request orchestration, rate limit, provider stream, and HTTP behavior.
- `src/lib/companion-ai.ts`: pure request validation, context projection, prompt construction, and safe error classification.
- `src/lib/companion.ts`: provider model allowlist and shared model metadata.
- `src/lib/rate-limit.ts`: process-local fixed-window limiter.
- `src/lib/db/index.ts`: browser IndexedDB adapter for local learning sessions; its non-browser fallback is in-memory for tests/rendering only.

Keep route handlers thin. Put deterministic parsing and domain rules in testable modules. Keep provider calls and secrets server-side. Do not log learner messages, inquiry notes, provider prompts, or raw provider error messages; error logs use a sanitised name, bounded status code, and a fixed redacted message.

## 4. Deferred architecture — approval required

- **D-006 (Accepted, local-only):** learning sessions persist in browser IndexedDB on the current device. Export and clear controls are available in Preferences. No cloud storage, sync, account identity, backup, or cross-device access is included.
- **D-018 (Proposed):** decide whether accounts, server database, and sync are needed; define provider, identity, ownership and guest migration.
- **D-019 (Accepted architecture only):** personal memory concept and controls are approved, but storage and runtime integration are not.
- **D-020 (Proposed):** connectors/OAuth and imported-data retention are not enabled.
- **D-012 (Accepted deferral):** local AI remains outside V1.
- **D-013 (Accepted):** no analytics, advertising, or third-party tracking in V1.

Do not add a server database, schema/migration, authentication flow, cloud repository, background job, or connector without separate approval under D-018/D-020.

## 5. Backend readiness backlog

Before a public student pilot:
- Verify live Gateway behavior and provider age eligibility, retention, training settings, processing region and subprocessors.
- Design a global quota and abuse-control strategy; the current in-memory limiter is not sufficient as a distributed control.
- Define request/response contracts and route-level tests for every active API.
- Complete security review of forwarded-IP handling, request-size enforcement, origin behavior, error handling and provider timeouts.
- Complete data minimization, retention, export/deletion and age-appropriate consent review before collecting durable data.
- Browser-local persistence is implemented under D-006. Any server-side persistence or sync still requires D-018 approval and a documented threat/data-flow review.
- Verify deployed behavior; unit tests and preview smoke checks do not establish provider availability or production readiness.

## 6. Non-goals for this increment

This backend foundation does not add authentication, database storage, persistent memory, chat history, cloud sync, connectors, analytics, or a production deployment. It does not make Avenra production-ready or establish learning-outcome efficacy.
