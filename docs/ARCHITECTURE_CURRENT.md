# Architecture — Current Implementation

**Status:** V1 Guest-First Prototype  
**Last updated:** 2026-12-25

---

## Overview

This document describes the **current, implemented** architecture of Avenra. It complements the accepted architectural principles in [`ARCHITECTURE.md`](../ARCHITECTURE.md).

---

## Application Shape

One responsive web application:

```
Browser Client (React 19, Next.js 15 App Router)
    │
    ├── Public routes: /, /about, /privacy, /terms
    ├── Auth/Memory: HTTP 410 (disabled prototypes)
    └── Guest routes: /workspace/*, /arena, /detective, /dashboard, /companion, /live, /models, /library, /preferences
```

---

## Data Flow Diagram

```mermaid
graph TD
    A[Browser: Learner Interaction] -->|/POST /api/companion| B[Server: /api/companion route]
    B -->|Request validation| C[Rate Limiter: per-client IP]
    C -->|Allowlisted models| D[Vercel AI Gateway]
    D -->|Streaming NDJSON| B
    B -->|Response| A
    
    E[Browser localStorage] -->|Preferences| A
    F[In-memory Map: Sessions] -->|Workspace state| A
    
    G[Auth API] -->|HTTP 410| A
    H[Memory API] -->|HTTP 410| A
```

---

## Storage Layers

### Client-Side

| Data | Storage | Lifecycle |
|------|---------|-----------|
| Learning sessions | JavaScript `Map` | Lost on reload/close |
| Preferences (theme, language) | `localStorage` | Until cleared |
| Companion profile | `localStorage` (`avenra-companion-profile`) | Until reset |
| Messages | In-tab memory | Lost on reload/close |

### Server-Side

| Component | Storage | Notes |
|-----------|---------|-------|
| Rate limiter | In-process `Map` | Best-effort per-instance |
| Sessions | None | Ephemeral only |
| Auth | Disabled | HTTP 410 |
| Memory | Disabled | HTTP 410 |

---

## API Endpoints

### Active: `/api/companion`

**POST** `/api/companion`

- **Validation:** content-type, body size (64KB), model allowlist, message format
- **Rate limiting:** 30 requests / 5 minutes per client IP
- **Model routing:** Vercel AI Gateway with allowlisted models only
- **Response format:** `application/x-ndjson` (newline-delimited events)
- **Timeout:** 28 seconds with 1 retry

**Stream events:**
```json
{"type": "delta", "text": "..."}
{"type": "done"}
{"type": "error", "error": "..."}
```

### Disabled (HTTP 410)

| Route | Purpose |
|-------|---------|
| `/api/auth/[...all]` | Account sign-in (disabled) |
| `/api/memories` | Persistent memory CRUD (disabled) |
| `/api/memories/[id]` | Memory retrieval (disabled) |
| `/api/memories/links` | Memory relationships (disabled) |
| `/api/memories/export` | Memory export (disabled) |

---

## Model Configuration

### Allowlist (`src/lib/companion.ts`)

| Model ID | Label | Default |
|----------|-------|---------|
| `anthropic/claude-haiku-5.5` | Claude Haiku 5.5 | ✓ Yes |
| `anthropic/claude-sonnet-5.5` | Claude Sonnet 5.5 | |
| `openai/gpt-5.4-mini` | GPT 5.4 Mini | |

### Provider Flow
```
Client → /api/companion → gateway(modelId) → Vercel AI Gateway → Model Provider
```

---

## Rate Limiter (`src/lib/rate-limit.ts`)

- **Type:** Fixed-window counter with overflow bucket
- **Default limit:** 30 requests per 5 minutes
- **Max keys:** 1000 clients (overflow bucket for new keys)
- **Expiry:** Automatic pruning when window resets

**Design decision:** Per-instance only. Not a global quota. Future: shared store required for cluster.

---

## Companion Request Context (`src/lib/companion-ai.ts`)

### Whitelisted Inquiry Fields

Only these fields are sent to the AI:

| Field | Source |
|-------|--------|
| title | Session display title |
| stage | Current stage ID |
| topic | Initial question topic |
| question | Initial inquiry question |
| claim | The claim under examination |
| understanding | Learner's initial understanding |
| initialPosition | Learner's stance |
| rationale | Why the position |
| whatWouldChangeMind | Conditions for position change |
| attempt | First reasoning attempt |
| uncertainty | Where stuck |
| counterarguments | Considered alternatives |
| alternativeExplanations | Different perspectives |
| finalPosition | Current position |
| decisiveEvidence | Key supporting info |
| keyInsights | What was learned |
| remainingUncertainty | Unresolved questions |

### Excluded

- `source` URLs (not shared)
- `assumptions` (text only, not source)
- `sources` array
- Session ID, timestamps, metadata

---

## Component Architecture

### Workspace Stages (`/workspace/[sessionId]/stages/`)

Each stage is a controlled component with:
- Form inputs for stage-specific data
- Validation against TypeScript types
- Integration with workspace context
- Connection to Thinking Ledger

### Companion Client (`/components/companion/`)

- **ActivityPanel:** Shows AI generation status
- **AssistantMarkdown:** Safe Markdown rendering
- **ContextPanel:** Inquiry context display
- **MemoryPanel:** Links to architecture preview

### Seven-Stage Flow

The stages are defined in `src/types/session.ts`:

```
encounter → think → attempt → investigate → challenge → verify → reflect
```

---

## Decision Gates

Several decisions are recorded as **Approved Conceptually** but **Not Implemented**:

| ID | Decision | Status |
|----|----------|--------|
| D-006 | Local-first persistence | Proposed |
| D-018 | Accounts/database/sync | Proposed |
| D-019 | Personal memory architecture | Accepted (conceptual) |
| D-020 | Connector OAuth/retention | Proposed |

**No code paths initialize these systems.** Routes return 410 or use in-memory alternatives.

---

## Security Controls

### Input Validation

- Body size: 64KB max
- Message count: 1-60
- Message text: 1-4000 chars each
- Model ID: Allowlisted only
- Preferences: Sanitized against schema
- Context: Whitelisted fields, truncated

### Headers

| Header | Value | Purpose |
|--------|-------|---------|
| `X-Content-Type-Options` | `nosniff` | MIME sniffing prevention |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Privacy |
| `Strict-Transport-Security` | `max-age=63072000` | HTTPS enforcement |
| `X-Frame-Options` | `SAMEORIGIN` | Clickjacking prevention |
| `Cache-Control` | `no-store` | No sensitive data cached |

### CSP (planned)

Current deployment may strip CSP headers for preview compatibility. Production should enforce strict CSP.

---

## Build Configuration

### Next.js (`next.config.js`)

- ESLint disabled during build (run separately)
- TypeScript provides type checking via `tsc --noEmit`
- Security headers configured
- Dev indicators disabled

### TypeScript (`tsconfig.json`)

- Target: ES2022
- Strict mode: enabled
- Module: ESNext
- Types: Node + Jest

### ESLint (`eslint.config.js`)

- Flat config (ESLint 9)
- JavaScript configuration files only
- TypeScript files excluded (typed separately)

---

## Known Limitations

1. **Sessions are ephemeral** — lost on reload/close
2. **No live AI generation** — requires Gateway billing
3. **No data export** — nothing to export yet
4. **No synchronization** — single device only
5. **Rate limiter is per-instance** — no global quota
6. **ESLint lacks TypeScript rules** — type-checking is separate