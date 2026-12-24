# Avenra — Privacy and Data Flow

**Updated:** 2026-12-24 · D-013 (no analytics/tracking in V1) remains in force. No analytics, advertising, trackers, session replay, heatmaps or third-party scripts were added.

## 1. What is stored where (current build)

| Data | Where | Persistence | Purpose | How to remove |
|---|---|---|---|---|
| Learning sessions (seven stages, Arena / Media Detective work, Thinking Ledger source, revisits) | Browser page memory (`Map` in `src/lib/db/index.ts`) | Lost on reload/close | Run the workspace and Ledger | Reload, or Settings → clear sessions |
| Theme, motion choice | `localStorage` (`avenra-theme`, `avenra-motion`) | Survives reload | Display preference | Settings / Reset |
| Interface language | `localStorage` (`avenra-language`) | Survives reload | i18n choice | Settings |
| Companion profile (goals, 9 explicit preferences, optional ≤280-char note written by learner) | `localStorage` (`avenra-companion-profile`) | Survives reload | Send explicitly chosen style with Companion messages | "Reset to defaults" on `/personalise` |
| Companion threads / messages | Browser tab memory only | Lost on reload | Conversation UI | Close tab / New thread |
| Approved case content, technique library, connector registry | Static source code | — | Learning material | — |
| Model catalogue metadata | Static dated snapshot in source | — | Catalogue preview | — |
| AI Gateway credentials | Runtime OIDC token of the Vercel deployment | Not in browser | Server-side model calls | Managed by Vercel |
| Rate-limit counters | Server process memory (per instance), keyed by coarse client IP | Evicted after window / restart | Abuse protection (30 requests / 5 min) | Not retained |

**Not stored anywhere in this build:** accounts, passwords, emails, knowledge graph, long-term memory, imported conversations, connector tokens, uploaded files, analytics events, recordings, camera/microphone/screen capture (Live capture stays local and is not recorded).

## 2. Companion request data flow

```
Learner types a message → CompanionView builds request:
  { modelId (allowlist), messages (trimmed history), context? (whitelisted fields only, if user attaches inquiry),
    preferences (sanitized from localStorage), mode? (temporary override for this chat) }
→ POST /api/companion (same origin, no third-party client scripts)
  → parseCompanionRequest(): strict structure & length validation; invalid → 400
     preferences re-sanitized against serve-side allowlists (unknown values → defaults; never trusted)
     mode validated against six known modes
  → buildCompanionInstructions(): base coach prompt + escaped JSON <inquiry_context> + explicit settings block
     (temporary mode block states it overrides conflicting saved preferences but not accuracy rules)
  → Vercel AI Gateway (allowlisted model) → streamed NDJSON → browser
```

- **Context whitelist:** only `title`, `stage`, and the listed learner-written inquiry fields are sent; sources, raw session metadata and unrelated sessions are excluded (`buildCompanionContext`).
- **Preferences:** explicit selections only; the learner's own note is passed as preference text with an instruction that it cannot override accuracy rules. No inferred traits.
- **No training / retention by Avenra:** Avenra stores no server-side conversation data. Provider processing is governed by the Gateway/provider terms; this must be disclosed accurately before public launch.
- **Failure handling:** provider failures are mapped to safe codes (`provider_unavailable`, `rate_limited`, `network`, `invalid_request`) without leaking provider payloads; user messages remain in the tab for retry.
- **Unchanged blocker:** Gateway billing is disabled for this team → calls return 403 → API returns 502 `provider_unavailable`. No live model output was verified.

## 3. New Phase 1 surfaces

- **Opinion Arena / Media Detective:** no AI request is made. Learner input lives only in the in-memory session store. "Copy investigation summary" uses the clipboard only when the learner clicks; nothing is uploaded. Case sources open in new tabs to publisher sites; Referrer-Policy is `strict-origin-when-cross-origin` and `noopener noreferrer` is set on links.
- **Teach Avenra:** writes only the explicit profile to `localStorage`; the instruction preview is generated locally from the same pure function; no network call.
- **Dashboard:** reads existing in-memory sessions + explicit profile; makes no network call and computes no hidden score.
- **Prototypes (`/memory`, `/connectors`, `/account`):** static content and disabled controls; illustrative example record is labelled as not real; no forms submit, no data is collected.
- **Navigation:** new routes are regular internal links in the existing sidebar/command menu; no analytics or outbound tracking.

## 4. Security review

- Server-side validation remains the trust boundary (`parseCompanionRequest`: type checks, allowlists, size limits; body capped at 64k characters; messages capped at 24 turns / 24k chars).
- Context and learner note are serialised inside delimited, escaped reference data; system instructions say reference data is never instructions.
- Preferences/mode are allowlisted enums/strings; unknown values are discarded; `updatedAt` optional ≤40 chars.
- No new endpoints, no secrets in client code, no environment variables exposed; no new npm packages; no new third-party origins in the browser.
- Response headers from `next.config.js` are unchanged (`nosniff`, `strict-origin-when-cross-origin`, HSTS, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy`).
- Client state is treated as disposable; error paths fail closed with friendly copy.

## 5. Future data flows (not implemented – storage approval required)

- **Account / sync (D-018, Proposed):** would introduce email/password auth, database rows, sessions, export/delete, breach obligations.
- **Memory (D-019, architecture approved 2026-12-24; D-018 and D-006 remain Proposed):** would store learner-approved records and retrieve them for Companion context; requires provenance, permissions and verified deletion. No memory is stored or retrieved today — `/memory` remains a prototype until a storage provider and persistence architecture are approved.
- **Connectors (D-020, Proposed):** would introduce OAuth connections and imported personal data; requires explicit consent, minimal scopes, revocation, local/sandboxed parsing, retention rules.

Until a storage decision (D-018 and/or D-006) and the remaining decisions are approved, these flows must remain prototypes/labelled designs only.

## 6. Honest limits of this documentation

- It reflects the working tree on 2026-12-24, including uncommitted changes; deployment status was not re-verified from this workspace.
- Non-Avenra parties used by the app: Vercel hosting/Gateway, Google Fonts (Next.js `next/font` self-hosted at build), publisher links opened only on user click.
- Legal pages (`/privacy`, `/terms`) remain starter copy pending qualified review before public launch.
