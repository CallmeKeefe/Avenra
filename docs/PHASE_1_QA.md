# Avenra — Phase 1 QA & Testing Record

**Date:** 2026-12-24 (historical pre-remediation snapshot) · **Branch:** `feature/warm-editorial-redesign` (PR #8; the branch was later committed and changed by the 2026-12-25 guest-first remediation).
**Environment:** Vercel Sandbox workspace, Node v24.16.0, Next.js 15.5.31 dev server on `http://localhost:3000`; in-workspace `agent-browser` Chrome 153.

## 1. Automated checks (actually executed)

| Check | Command | Result |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | **Pass** — no diagnostics |
| ESLint | `npm run lint` (`eslint . --max-warnings=0`) | **Pass** — 0 warnings |
| Jest | `npx jest --ci` | **Pass** — 10 suites, **146 tests** (5 existing suites / 78 tests + 5 new suites / 68 tests) |
| Production build | `npm run build` | **Pass** — Next.js 15.5.31 compiled, 27 static pages generated; `/api/companion` and `/workspace/[sessionId]` dynamic. New routes in the output: `/arena` (28.2 kB, 211 kB First Load JS), `/detective` (27.1 kB, 206 kB), `/dashboard` (7.92 kB), `/personalise` (7.12 kB), `/memory`, `/connectors`, `/account`. |

New test files: `src/__tests__/opinion-arena.test.ts`, `media-detective.test.ts`, `companion-preferences.test.ts`, `dashboard.test.ts`, `connectors.test.ts`. They cover: case/data integrity and citation traceability, session mapping (verbatim learner text, sources only for examined cards cited), Ledger integration (labelled notes, revisits, suspended judgement), claim extraction determinism, honest exports, preference sanitising against malformed/adversarial input, prompt construction and mode precedence, Companion request parsing with preferences/mode, dashboard derivations, and connector/memory prototype honesty.

**Note:** Running `npm run build` rewrote `.next`, which disrupted the running dev server (`/arena` returned 500 afterwards). The named `preview` service was restarted with `Workspace.stop_service` / `start_service`; all routes returned 200 again and a fresh browser session showed no console errors. No production build artifacts are committed.

## 2. Browser QA (sandbox Chrome against localhost)

### Full flows verified

**Opinion Arena → Thinking Ledger (recorded; see `phase-1/opinion-arena-to-ledger.mp4`)**
- Opened Question 1 "Is popularity evidence of quality?" in Independent First mode.
- Continue was disabled before a position was typed; after typing position + rationale it advanced through all six steps (assumptions checkbox, two evidence cards marked examined, evidence notes, perspectives, challenge response, decision "Refine it", final position/rationale, confidence).
- "Record in my Thinking Ledger" created a session; confirmation screen showed the recorded position/rationale.
- Opened `/workspace/<id>#ledger`: verified "My thinking before", the learner's evidence notes and counterargument response verbatim, the cited source "Studies of independence and conformity", final position, "It became more precise" shift, 4/7 stages recorded.
- Returned to `/arena` via sidebar (client navigation, in-memory session preserved): Belief Revision listed the conclusion and "Revisit this conclusion" opened a form; saving appended "Added to the Thinking Ledger."

**Media Detective**
- Opened Case 1 "The Viral Claim"; revealed an evidence card (finding + Insufficient Evidence chip + source citation); checked the source; selected "Misleading statistics" and "Cherry-picking"; "Check my reading" showed feedback with matched/missed explanations; filled investigation fields and label "Insufficient Evidence"; "Save to Thinking Ledger" showed the recorded notice and Ledger link; Ledger showed the case title, label, reasoning and evidence notes.
- Claim workbench: pasted a mixed paragraph → 2 candidate claims; "Investigate this claim" populated the focal claim; saved with an evidence label and reasoning → "Saved in the Thinking Ledger."
- Spot the technique: selected "Misleading statistics" on Example 1 → "Matches the teaching reading" and explanation shown.
- Tabs, technique library, synthetic-media guide rendered; no horizontal overflow.

**Teach Avenra + Companion**
- `/personalise`: toggled goal "Think critically", changed response depth to Concise, explanation style to Direct, typed a note; summary and generated instruction preview updated ("keep answers short and focused", "explain plainly and directly", note text); selecting preview mode "Explain Clearly" added the temporary-mode wording; profile persisted in `localStorage` key `avenra-companion-profile`.
- `/companion`: style selector showed saved preferences; selecting "Explain Clearly" changed the hint to the temporary-mode text; sending a message produced the assistant message with the style badge ("STYLE: EXPLAIN CLEARLY · STYLE FOR THIS CHAT"). The Gateway call failed as expected with the friendly "The AI provider didn't answer" error and Try again; **no live model reply was obtained** (Gateway billing still disabled → 502 `provider_unavailable`).

**Dashboard**
- After the Arena, case-file and workbench sessions existed in the same tab, `/dashboard` showed: 3 sessions, 3 with recorded thinking, 12 stages with thinking, 1 session with assumptions, position refined: 1, real active inquiries (Claim investigation / The Viral Claim / Is popularity evidence of quality?), written open questions, recent investigations, personalisation status "differ from the starting profile", and memory status "No long-term memory exists in this build."
- Fresh-page (empty) state: continue card with three honest next actions; no fake numbers.

**Prototypes**
- `/memory`: prototype badge, "no memory is stored, read or sent to Companion" notice, 6 layers, illustrative record labelled as not real, all six controls marked "Not implemented in this build."
- `/connectors`: prototype badge, 10+ cards with capability chips/status/methods/limitation lists, 11 disabled buttons, "No connector is authorised or active" notice; WhatsApp/WeChat show "No supported path for personal content in V1."
- `/account`: prototype badge; "Sign in" preview switches the panel to Email/Password fields (both disabled) with "Preview only — this form is disabled on purpose"; guest CTA present.

### Responsive, theme and locale checks

| Viewport / theme | Pages checked | Result |
|---|---|---|
| 1366×900 light | Arena, Dashboard, Personalise, Detective case, Companion | No horizontal overflow; layouts intact |
| 749×549 dark | Arena, Dashboard, Connectors (+ Companion smoke after restart) | No overflow; dark contrast consistent; mobile/tabs usable |
| 390×844 light | Arena, Personalise, Detective case | No overflow (`scrollWidth = 390`); stacked layout, 4-tab + More bottom nav, no clipped controls |
| Indonesian locale (`avenra-language=id`) | Arena, Detective | Indonesian headings/tabs/mode labels render; English-content note shown; no raw translation keys or "undefined" observed |

Screenshots saved under `/vercel/share/artifacts/phase-1/` (desktop/tablet-dark/mobile-light views).

### Keyboard and accessibility observations
- Tab order starts with the skip link → brand → Quick jump → nav; focused controls show a visible ring/shadow (`focus-visible` tokens verified on skip link and Quick jump button; links/buttons reachable in order).
- Opinion Arena uses a real `<fieldset>/<legend>` mode radio group, labelled fields, checkbox/label pairs, `aria-current="step"` stepper, and a button with `aria-describedby` pointing to the explanation shown while disabled.
- Media Detective uses `aria-expanded`/`aria-controls` for evidence reveal and technique feedback, real `<label>`-wrapped checkboxes and selects, `role="tabpanel"` panels controlled by the shared keyboard-operable `Tabs`; feedback uses `role="status"`.
- Personalise uses `fieldset`/`legend` groups with real radio inputs and `sr-only` inputs inside focus-ring labels; Companion's temporary mode is a labelled native `<select>` with `aria-describedby`.
- Prototypes label disabled controls and use `aria-current` on the account screen list.
- **Not done:** screen-reader session (NVDA/VoiceOver), automated axe/Pa11y scan, colour-contrast measurement of every token pair, reduced-motion walkthrough of new animations (new pages only reuse existing fade/rise transitions). These remain open.

### Console / errors
- No console errors were logged in the tested flows. After the dev server restart the error buffer showed one ambiguous `Event` from the interrupted connection; a fresh browser session loading `/detective` and `/personalise` returned an empty `errors` output.
- Known expected network failure: `POST /api/companion` returns 502 `provider_unavailable` because Gateway billing is not enabled. Unit tests cover request validation and prompt construction; the successful streaming path still relies on the previously verified stub, not a live billed reply.

## 3. Privacy and security review (this pass)

- No analytics, trackers, third-party scripts, cookies or server storage were added.
- New localStorage usage is only the explicit Companion profile (`avenra-companion-profile`), sanitised on read and on server receipt; no inferred traits.
- Companion still validates structure (`parseCompanionRequest`), re-sanitises preferences/mode from allowlists, appends settings after the escaped `<inquiry_context>`, and keeps the allowlisted model check and rate limit. Invalid preference shape → 400; invalid mode → 400; unknown values → safe defaults.
- Opinion Arena and Media Detective make **no AI request** and no network call beyond normal page loads. Pasted text stays in page memory; export uses the clipboard only on click.
- Source links use `target="_blank" rel="noreferrer noopener"` and https URLs only; unverifiable items (journalist account, book, working paper, Allen et al. 2020) have no URL.
- Prototypes cannot submit forms or start OAuth. No credentials/keys were added or exposed; environment variables unchanged.
- `next.config.js` headers unchanged; no dependencies added.

## 4. Actual limitations / incomplete items

- Sessions are still temporary (in-memory) — Arena/Detective work and belief-revision notes disappear on reload; this is stated on the pages.
- Live Companion generation remains unverified due to AI Gateway billing; the new preference-aware prompt has only unit-test coverage plus the provider-unavailable browser path.
- Curated case content and long-form technique/library copy are English-only; Indonesian interface chrome is AI-drafted and awaits human review (D-010). A notice explains this when the UI is Indonesian.
- Practice examples and the "missing context" social post are constructed teaching examples, labelled as such; only sources and quoted study findings are real.
- Allen et al. (2020) and Bastani et al. (2024) are cited without links/DOIs (no verified URL captured); Bastani is a working paper.
- No automated component/DOM tests (no React Testing Library installed); no Playwright E2E suite; no screen-reader audit.
- This QA snapshot describes the pre-remediation state. On 2026-12-25, account and memory runtime routes were disabled and the Memory/Account pages were changed to prototypes; this changed runtime requires fresh browser verification.

## 5. QA video
- Raw: `/tmp/v0-workspace/browser/screenshots/phase1-flow.mp4` (24.8 s) + `.qa.json`.
- Edited/presented: `/vercel/share/artifacts/phase-1/opinion-arena-to-ledger.mp4` + `.qa.json` (4 checks, all passed).


## 6. Post-remediation verification status (2026-12-25)

The guest-first remediation was verified on PR #11 after the earlier browser QA snapshot. GitHub Actions passed ESLint, TypeScript, 168 Jest tests across 11 suites, and the production build; the Vercel preview reached READY. Smoke checks confirmed the home, workspace, Think, Arena, Detective, Reflect, Dashboard, Companion, Live, Models, Library, Preferences, Memory and Account routes returned HTTP 200; auth and memory API GET checks returned HTTP 410; sign-in/sign-up emitted redirects to /account. This is route/build verification, not a full interactive browser, accessibility, or live-provider test. Do not reuse the earlier screenshots as evidence for the new runtime.
