# Avenra — Privacy and Data Flow

**Updated:** 2026-12-29. This document describes the guest-first V1 runtime after the account and memory routes were disabled. D-013 (no analytics or tracking in V1) remains accepted.

## 1. V1 data inventory

| Data | Location / recipient | Persistence | Notes |
|---|---|---|---|
| Learning sessions and stage answers | Browser IndexedDB on the learner's device | Persists in that browser profile until deleted or browser site data is cleared | Not uploaded by default. Selected inquiry fields leave the browser only when the learner explicitly attaches them to a Companion message; no cloud backup or cross-device sync. Private browsing or browser storage eviction may remove it. |
| Theme and motion preferences | Browser localStorage | Until cleared by the learner | Display preferences only. |
| Interface language | Browser localStorage | Until cleared by the learner | UI preference. |
| Explicit Companion profile | Browser localStorage (avenra-companion-profile) | Until reset or browser storage is cleared | Learner-selected goals/preferences and optional learner-written note. |
| Companion messages and threads | Browser tab memory | Lost when the tab is closed or reloaded | Not stored in an Avenra database. |
| Companion request | Avenra server route, then configured Vercel AI Gateway/provider | Provider handling governed by provider terms | Sent only when the learner submits a Companion message. |
| Live camera/microphone preview | Browser/device only | Not recorded by Avenra | Permission is requested only after the learner initiates capture; no background capture. |
| Memory/account prototype examples | Static source code | Not personal data | Illustrative only; no forms submit or records are collected. |

**Not enabled in V1:** account registration, sign-in sessions, database-backed memory, persistent Companion chat history, cloud sync, connectors/OAuth, analytics, advertising, session replay, heatmaps, or server-side recording. Learning sessions are stored only in device-local IndexedDB.

## 2. Companion request flow

When a learner submits a message, the browser sends a same-origin POST to /api/companion. The request may include:

- the selected allowlisted model identifier;
- trimmed chat turns from the current tab;
- explicitly attached inquiry context, restricted to the fields selected by the context builder;
- explicit Companion preferences stored in the learner's browser;
- an optional temporary coaching mode.

The server validates request shape, size, message count, model allowlist, preferences and mode. It then sends the request to the configured Vercel AI Gateway and streams the response to the browser. No account identity or saved-memory records are loaded. The route does not persist messages.

**External processing disclosure:** learner text, chat history included in the request, attached inquiry fields, and explicit preferences leave the browser and are processed by Vercel AI Gateway and the selected model provider. Their retention, training, region, subprocessors and age-related terms are governed by those providers' current terms and settings, not by Avenra. These details require a fresh review and clear learner/guardian disclosure before public student use. Do not claim that provider-side processing is local, zero-retention, or excluded from training unless verified from current contractual settings.

**Availability:** a previous live request returned HTTP 403 due to Gateway billing configuration. The API maps provider failures to safe error codes; live production generation is not verified by unit tests or stubbed streams.

## 3. Account and memory boundaries

- /account is a labelled design prototype. /sign-in and /sign-up redirect to it.
- The auth API returns HTTP 410 (accounts_not_enabled). No active route initialises Better Auth or resolves an account session.
- /memory is a labelled architecture preview with static illustrative examples only.
- Memory collection, mutation, link and export endpoints return HTTP 410 (persistent_memory_not_enabled).
- Companion's memory panel links to the architecture preview; it cannot load or send stored memory.
- The unapproved Better Auth, Drizzle/Postgres, account-form and database-memory repository modules were removed from the active source tree. Related packages may remain unused in the lockfile until dependency cleanup; no route initialises them.

D-019 approves the conceptual memory architecture only. D-006 is accepted for browser-local IndexedDB session persistence only; this is not cloud storage, backup, or sync. D-018 (accounts/server database/sync) remains Proposed. Any future server-side storage requires a separate approved decision, data-flow and threat review, age-appropriate consent, retention/deletion/export design, migration and ownership controls, and verification before collecting real learner data.

## 4. Other product areas

- **Opinion Arena / Media Detective / Thinking Ledger / Dashboard:** operate on the current in-memory learning-session state. Learner-entered content is not sent to Companion unless the learner explicitly attaches an inquiry there.
- **Teach Avenra:** stores only explicit profile selections in browser localStorage. It does not infer traits.
- **Model Library and Knowledge Library:** display static catalogue/reference material; no personal connector is active.
- **Connectors:** prototype only; no OAuth or imported personal history.
- **Live:** browser preview/capture only after explicit user action; Avenra does not record or upload a capture in this V1 implementation.

## 5. Security controls and limitations

- Companion request validation enforces same-origin browser requests when Origin/Fetch Metadata is present, bounded body size, message count and text length, allowlisted model IDs, and allowlisted preference/mode values.
- Provider error logs redact raw upstream messages because provider responses may echo learner-submitted content.
- API responses use no-store headers for disabled account/memory endpoints and safe provider error mapping for Companion.
- Provider credentials remain server-side; never commit .env files, database URLs, auth secrets or provider credentials.
- D-013: no analytics, advertising, third-party trackers, session replay or heatmaps.
- Hosting, Gateway/provider processing, and static assets still involve third parties. Publisher links open only after learner action. Fonts use Next.js font handling.
- Privacy and Terms pages remain starter copy and require qualified review before public launch. This is an engineering data-flow description, not legal advice or a compliance certification.

## 6. Release requirements before public student use

1. Verify the current Gateway/provider terms, retention, training settings, processing region, subprocessors and age eligibility; document them in plain language.
2. Complete an age-appropriate privacy/consent review with a qualified adult and obtain any required guardian/school approvals.
3. Human-review English and Indonesian privacy, safety and product copy.
4. Test the actual deployed routes, browser storage behavior, capture permissions, CSP/security headers and provider failure modes.
5. Do not enable accounts, persistent memory, databases, sync or connectors until D-006/D-018/D-020 and the related privacy/security work are separately approved.
