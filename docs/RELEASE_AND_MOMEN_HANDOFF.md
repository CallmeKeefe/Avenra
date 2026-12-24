# Avenra — PR #8 Release Gate and Momen Handoff

**Prepared:** 2026-12-24  
**Scope:** Review and remediation plan for `feature/warm-editorial-redesign` (PR #8).  
**Status:** Planning artifact only. This document does not certify the branch as release-ready.

## Executive decision

**Do not merge PR #8 or deploy it yet.** Preserve the warm editorial redesign and the learning features, but resolve the product-decision, privacy, security, and verification gaps below first.

The repository currently contains contradictory status claims:

- `DECISIONS.md` keeps D-018 (accounts/database/sync) and D-006 (local-first persistence) Proposed.
- D-019 (personal memory architecture) is Accepted, but explicitly does not approve a storage provider or implementation.
- `docs/MEMORY_ARCHITECTURE.md` says memory is not built and `/memory` is a prototype.
- `docs/PRIVACY_DATA_FLOW.md` describes a no-account/no-memory-storage build.
- `STATE.md` also contains a later section claiming Better Auth, Neon Postgres, and persistent memory are implemented.

The implementation and documentation must be reconciled against the actual code and approved decisions. A passing build cannot resolve a product-governance or privacy contradiction.

## Release boundary

### Keep in the V1 candidate, subject to QA

- Warm Interactive Editorial / Field Journal visual system and responsive app shell.
- Seven-stage learning journey: Encounter, Think, Attempt, Investigate, Challenge, Verify, Reflect and Transfer.
- Flexible research notebook behavior.
- Opinion Arena and Media Detective.
- Thinking Ledger and Personal Dashboard, provided they use only the approved session data.
- Companion interface and server-side provider integration, with a truthful unavailable state until live provider generation is verified.
- Teach Avenra How You Think, using explicit learner-selected preferences only.
- Model Library, Live, Connectors, Account and Memory as clearly labelled, non-functional prototypes where appropriate.

### Do not treat as approved V1 functionality

- Account creation, sign-in, persistent learner records, cloud sync, or account-backed memory.
- Connector OAuth, imported personal data, or third-party account access.
- Analytics, advertising, trackers, session replay, or usage profiling (D-013 remains Accepted: none in V1).
- Local model inference (D-012 remains deferred from V1).

D-019's architecture approval is not approval to persist data. Keep D-018 and D-006 Proposed until a separate, explicit decision and privacy review are complete. Do not infer approval from code already present in the branch.

## Blocking work before merge

### P0 — Reconcile product decisions and implementation

- [ ] Decide whether V1 is guest-only. Recommended release-safe default: guest-first, no account backend, no persistent memory backend.
- [ ] If account or storage functionality is intended for V1, obtain and record an explicit D-018 decision before treating it as approved.
- [ ] Reconcile `STATE.md`, `DECISIONS.md`, `docs/MEMORY_ARCHITECTURE.md`, `docs/PRIVACY_DATA_FLOW.md`, `AI_USAGE.md`, and the actual routes/services.
- [ ] Ensure prototype badges and disabled states accurately describe every unimplemented control.
- [ ] Keep D-019 accepted as an architecture only; do not mark its storage implementation complete.

### P0 — Privacy and minor-safe data handling

- [ ] Audit English and Indonesian privacy/terms copy against actual runtime behavior.
- [ ] Disclose server-side Companion requests, the configured AI gateway/provider processing, session cookies, database persistence, and any identifiers actually collected.
- [ ] Do not claim that no account, server transmission, cookie, or database exists if the code enables it.
- [ ] If persistent accounts or memory remain in scope, complete a privacy review suitable for a student audience before enabling sign-up or collecting learner data.
- [ ] Define purpose limitation, data minimization, retention, export, verified deletion, account deletion, and support/incident handling.
- [ ] Verify that memory provenance, scope, permission, expiry, and deletion semantics match D-019 before any memory is sent to Companion.
- [ ] Keep analytics and third-party trackers absent (D-013).

### P0 — Authentication and database (only if retained)

- [ ] Select exactly one authentication architecture; remove overlapping or unused auth configuration.
- [ ] Verify email verification, password recovery, session expiry, cookie attributes, trusted origins, CSRF/origin protections, and rate limits.
- [ ] Verify authorization for every read, write, export, and delete route; test cross-user access.
- [ ] Implement and test account deletion and cascading deletion of all account-owned records.
- [ ] Add a reproducible Drizzle migration workflow, checked-in migrations, documented commands, and CI migration validation.
- [ ] Ensure schema constraints and foreign keys match the documented data model; do not claim CHECK constraints unless they exist in the schema/migrations.
- [ ] Verify the actual database connection, migration state, and region without exposing credentials.
- [ ] Never print, commit, or expose environment-variable values or database credentials.

If accounts and persistent memory are deferred, remove or safely disable their runtime routes/services/dependencies and ensure no database credentials are required for the guest V1.

### P0 — Companion provider verification

- [ ] Verify an actual end-to-end generation against the configured provider in a controlled environment.
- [ ] Until billing/provider access is confirmed, preserve a safe, user-readable provider-unavailable state.
- [ ] Test request validation, model allowlisting, streaming, abort/disconnect behavior, timeouts, rate limits, and provider-error redaction.
- [ ] Confirm no provider key or privileged token is exposed to browser bundles or client responses.
- [ ] Update documentation so stubbed streaming tests are not described as live provider verification.

### P1 — Quality and release verification

- [ ] Run clean install from lockfile.
- [ ] Run lint, TypeScript, unit/integration tests, and production build.
- [ ] Run browser tests for guest onboarding, full learning lifecycle, Arena, Detective, Ledger, Dashboard, Companion unavailable/live states, language switching, and error recovery.
- [ ] Check desktop/tablet/mobile layouts, keyboard navigation, focus visibility, reduced motion, and screen-reader labels.
- [ ] Run dependency/security checks and inspect the final diff for secrets, debug routes, test bypasses, and accidental data collection.
- [ ] Verify GitHub Actions checks on the final head SHA and inspect deployment preview smoke tests.
- [ ] Re-review the complete final diff and obtain a human review before merge.

## Evidence required to close the release gate

A checklist item is not complete merely because code exists. Attach evidence in the PR or CI:

| Area | Required evidence |
|---|---|
| Product decisions | Accepted decision record for every enabled persistence/auth capability |
| Privacy | EN/ID copy reviewed against actual data flows |
| Database | Reproducible migrations and verified schema state, if database retained |
| Authorization | Tests covering unauthenticated and cross-user access, if accounts retained |
| Deletion | Tested account and record deletion, if persistence retained |
| Companion | Successful real provider generation or explicit unavailable-state verification |
| Quality | Passing CI, production build, browser QA and responsive/accessibility checks |
| Review | Final diff review and no unresolved blocking comments |

## Momen phase — build after GitHub release gate

**Principle:** the existing Next.js repository remains the source of truth. Use Momen to prototype and refine selected UI surfaces, not to replace the backend, auth, database, routing, or application architecture.

### Recommended build order

1. **Design foundation**
   - Recreate the Avenra visual tokens: warm ivory surfaces, muted violet/soft teal accents, editorial serif/sans typography, spacing, borders, shadows, and focus states.
   - Build reusable buttons, inputs, cards, badges, tabs, dialogs, empty states, and responsive navigation.
   - Match the approved design system rather than inventing a second visual language.

2. **Core app shell**
   - Desktop sidebar, mobile navigation/drawer, page headers, breadcrumbs, command/search affordance, and responsive content widths.
   - Verify keyboard and touch behavior at mobile, tablet, and desktop breakpoints.

3. **Dashboard**
   - Active inquiries, recent learning work, open questions, and clear empty states.
   - Use only real, approved application data; no fake streaks, scores, or engagement metrics.

4. **Seven-stage learning workspace**
   - Stage navigation/progress, learner writing areas, evidence notes, revisits, and reflection.
   - Preserve flexible navigation; do not force rigid stage locks.

5. **Opinion Arena**
   - Case selection, independent-first response, challenge/steelman steps, evidence review, and belief-revision notes.
   - The learner must form an initial position before AI assistance or social-pressure simulation.

6. **Media Detective**
   - Case library, source trail, evidence cards, provisional labels, timeline, and technique practice.
   - Do not add an AI-content detector or unsupported authenticity verdicts.

7. **Thinking Ledger**
   - Clear chronology and links back to learner-authored work.
   - No hidden grading or invented learning scores.

8. **Companion**
   - Chat layout, context attachment, model selection only for verified allowlisted models, streaming states, provider-unavailable state, and learner-controlled preference preview.
   - Do not invent working memory or connector integrations.

9. **Preferences, Privacy, and prototypes**
   - Language/theme/motion preferences, accurate privacy/terms pages, and clearly labelled Memory/Account/Connectors/Live/Model Library previews.
   - Do not wire prototype controls to unapproved services.

### Momen acceptance criteria

- The UI matches the repository design system and product decisions.
- All screens are responsive and keyboard accessible.
- Loading, empty, error, and unavailable states are designed—not just the happy path.
- No fake data is presented as real learner history.
- No new persistence, analytics, auth, OAuth, or AI provider is added by the prototype.
- Exported/generated UI is compared with the running Next.js app before adoption.
- Changes are brought back as small, reviewable commits with tests; Momen is not the production source of truth.

## Git and authorship safeguards

- Preserve existing commits and truthful author/committer identities.
- Do not add Claude Code as a contributor or co-author in any new commit.
- Do not add `Co-Authored-By: Claude Code <noreply@anthropic.com>` trailers.
- Preserve truthful AI-use disclosures such as `AI_USAGE.md`.
- Do not rewrite existing Git history without the owner's explicit authorization.
- Do not delete backup or recovery branches.

## Current status

This file is a release plan and Momen handoff, not proof that the blockers have been fixed. PR #8 remains unmerged until the required implementation and verification evidence exists.
