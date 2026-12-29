# One-million-DAU scale readiness plan

**Status: planning only. Not implemented, load-tested, or a capacity certification.**

## Executive decision

Avenra is not currently architected or tested for one million daily active users (DAU). Learning sessions are stored in browser IndexedDB on each learner's device; this is local persistence, not cloud backup or cross-device sync. Companion rate limiting is process-local, not a global quota. A successful live Companion provider path and production load capacity have not been verified.

Do not claim one-million-DAU support. Reaching that target requires an approved, funded production programme. This document does not provision or select a database, Redis-compatible store, queue, telemetry vendor, AI provider, or paid hosting tier. Those choices affect privacy, student data processing, recurring costs, and operations and require explicit approval.

## 1. Workload model

DAU alone is not a capacity specification. Measure request mix, sessions per learner, AI requests per session, token distributions (p50/p95/p99), stream duration, concurrent streams, peak-to-average ratio, regional mix, retries, cancellation, and static asset bandwidth before sizing.

Illustrative arithmetic for 1,000,000 DAU (not forecasts):

| AI requests per DAU/day | Requests/day | Average requests/second | Illustrative 10× peak |
|---:|---:|---:|---:|
| 0.5 | 500,000 | 5.8 | 58 |
| 1 | 1,000,000 | 11.6 | 116 |
| 2 | 2,000,000 | 23.1 | 231 |
| 5 | 5,000,000 | 57.9 | 579 |

A 10× peak is only an assumption. At two AI requests per DAU/day and a 20-second mean stream, the illustrative peak implies about 4,620 concurrent streams (231 × 20). Actual concurrency must come from measured arrivals and stream durations.

At two million requests/day, an assumed 1,000 input and 500 output tokens per request implies 2 billion input and 1 billion output tokens/day. This is token volume, not a cost estimate. Provider pricing, caching, model choice, retries, and actual distributions are unknown. A production launch needs per-user/global spend ceilings, hard-stop behavior, and a tested degraded mode.

Do not collect learner reflections, prompts, source text, media, or identifying profiles just to build capacity dashboards. Operational telemetry must be minimised and reviewed against the no-tracking product decision.

## 2. Target architecture after approval

### Edge and application
- Serve versioned static assets through a CDN with immutable cache headers.
- Make page rendering and API handlers stateless; learner state must not depend on a warm server process.
- Cache only public, non-personal catalogue metadata with bounded TTLs and freshness rules.
- Add regional deployment only after latency, data residency, and operational requirements are known.

### Session data
- Preserve a useful guest-first path without mandatory accounts.
- D-006 is implemented as browser-local IndexedDB with JSON export and clear controls. Browser storage is not encryption, backup, or cross-device sync; no server-side session repository exists.
- If cloud persistence is approved under D-018, require durable storage, tenant isolation, ownership checks, migrations, deletion/export, retention limits, backup/restore, and tested guest migration.
- Never use process memory as the source of truth in a multi-instance deployment.

### AI orchestration
- Use a stateless provider adapter with bounded input/output, timeouts, cancellation, and provider-specific concurrency controls.
- Replace process-local rate limiting with distributed quota/abuse controls.
- Queue only asynchronous work; interactive streams must preserve cancellation and bounded waiting.
- Enforce per-user (when identity exists), per-IP, per-session, and global spend ceilings. Do not trust client-supplied identity headers.
- Define circuit breaking, bounded retries, backpressure, provider outage behavior, and a useful non-AI path.
- Do not send student data to a new provider without disclosure and age/privacy review.

### Reliability, security, and operations
- Define SLOs for availability, latency, error rate, and data durability before load tests.
- Separate application health from AI-provider health.
- Protect secrets server-side with rotation; never expose them in client bundles or logs.
- Validate origin/CSRF expectations, request size, content type, schema, output size, and timeouts.
- Apply least privilege, dependency review, incident response, backup restore drills, and vulnerability handling.
- Exclude learner content and secrets from logs; redact provider errors and define retention/access controls.

## 3. Capacity gates

A one-million-DAU claim requires all of the following on the exact production architecture:

1. Measured workload, token distributions, stream duration, regional mix, and peak profile.
2. Synthetic stepped load tests at 1×, 2×, 5×, and 10× agreed peak, plus soak, burst, and recovery tests.
3. Expected concurrent streams without memory growth, event-loop saturation, connection exhaustion, or unbounded queues.
4. p50/p95/p99 latency under load, including AI first-token and completion time.
5. Provider 429/5xx, timeout, disconnect, cancellation, cold-start, database, and cache-failure tests.
6. Distributed abuse controls, cost alarms, hard budget ceilings, bypass tests, and safe degradation.
7. Concurrent update, tenant isolation, backup restore, deletion/export, migration, and zero cross-user-read tests.
8. Independent deployed security/privacy review, including minor-user obligations.
9. On-call ownership, alert routing, runbooks, rollback, capacity headroom, and recovery drills.
10. Published test scripts, assumptions, deployment SHA, environment shape, results, and limitations. Never publish student data.

## 4. Phased programme

| Phase | Work | Exit gate |
|---|---|---|
| 0 — Baseline | Verify deployment, provider, routes, limits, cost exposure | Reproducible baseline and approved requirements |
| 1 — Statelessness | Implement an approved persistence model; remove production dependence on process state | Multi-instance consistency tests pass |
| 2 — Global controls | Shared quotas, spend/concurrency caps, circuit breaker | Distributed abuse and budget tests pass |
| 3 — Operations | Minimal operational metrics, redacted logs, alerts, runbooks | Privacy review and incident drill pass |
| 4 — Performance | CDN/cache, query/index tuning, streaming/backpressure, bundle optimisation | Benchmarks meet approved SLOs |
| 5 — Scale tests | Load, soak, burst, recovery, restore | All agreed capacity gates pass |
| 6 — Rollout | Small opt-in pilot and gradual traffic increase | No unresolved critical security/privacy/reliability issues |

## 5. Current blockers

- Device-local session storage is not backed up or synchronized; browser storage can be cleared or evicted.
- Per-instance Companion rate limiter, not global.
- Successful live Companion provider generation unverified.
- No recorded production load, soak, burst, or failover tests.
- No approved production SLO, on-call plan, global AI spend budget, or backup/restore process.
- CI verifies code and automated tests, not deployed capacity.
- Vercel quota previously blocked preview deployment; exact deployment SHA needs verification.

## 6. Owner decisions before infrastructure work

- D-006 is accepted for browser-local IndexedDB only; approve/reject cloud persistence and sync separately under D-018.
- Approve/reject accounts, cloud database, and sync (D-018), including provider and data residency.
- Decide whether identifiable student data will ever be stored.
- Approve monthly infrastructure/AI spend ceilings, hard-stop behavior, and payer.
- Approve minimal operational telemetry compatible with no analytics/tracking.
- Approve public pilot age range, consent model, provider eligibility, and qualified privacy/legal review.

**Release statement:** the current baseline is a competition-stage web prototype with automated CI. It is not certified, load-tested, or provisioned for one million DAU.
