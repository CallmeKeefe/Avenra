---
name: hackathon-winner-research
description: Research and compare hackathon winners across years and project types, inspect submissions and repositories, extract reusable judging/product/engineering patterns, and turn findings into an evidence-backed strategy and readiness audit. Use for future hackathon preparation and portfolio reviews.
---

# Hackathon Winner Research and Project Readiness

## Mission

Build an evidence-backed, reusable benchmark from real hackathon results. Use it to improve a specific project against its actual judging rubric. Do not turn winner research into a copy catalogue, assume correlation is causation, or guarantee a prize.

## Required inputs

- Target event, theme, division, deadline, and current official rules.
- Exact scoring rubric and demo/submission constraints.
- Project repository and current deployed build, when available.
- User's stated problem, audience, geography, prior work, and development constraints.

If an important input is missing, make a bounded assumption and label it. Do not delay work for optional preferences.

## Research workflow

### 1. Verify the target rules before benchmarking

1. Open the current official event page, rules, judging rubric, builder guide, and submission instructions.
2. Capture the access date and distinguish published rules from Discord, email, or user-supplied organiser messages.
3. Record eligibility, prior-work limits, build window, team/division rules, video duration, required narration/captions, AI disclosure, repository requirements, bonus points, and judging weights.
4. Convert time zones to explicit local dates/times; preserve the organiser's original time zone.
5. Do not assume “AI usage,” “innovation,” or sponsor participation has a score unless the published rubric defines it.

### 2. Assemble a representative winner sample

Use a deliberate stratified sample rather than a huge unverified count.

- **Years:** normally the latest three completed competition years, plus older examples when they add historical context.
- **Project types:** education/learning, accessibility/inclusion, civic/community, climate/sustainability, health/safety, developer tooling, and other relevant domains.
- **Event scale:** global programmes, student hackathons, local/community events, school/college divisions, and sponsor tracks.
- **Geography:** include the target region/country where trustworthy sources exist.
- **Award types:** preserve overall winner, category, division, sponsor, track, finalist, and honourable mention as distinct types.

A smaller number of deeply inspected cases is more useful than 100,000 search-result names. Start with approximately 20–60 relevant award/project records; expand only when the project decision requires it.

### 3. Prefer primary sources and track dates

Evidence hierarchy:
1. Official organiser result pages, official event Devpost updates, award ceremony pages.
2. Universities, schools, public agencies, programme partners, and sponsor announcements.
3. Project submissions and public GitHub repositories.
4. Secondary articles, community lists, or aggregators (discovery only unless corroborated).

For every record capture event year, result-announcement date, organiser/source URL, exact award wording/category, project/problem, target user, solution, AI role, workflow/demo, public repository status, and important caveats.

Never count an organiser update published in a later calendar year as a competition from that later year if the event happened earlier.

### 4. Inspect submissions and repositories

For high-value examples, open the project page and repository. Inspect:

- README title/value proposition, problem/user, demo links, screenshots, setup, architecture, test commands, configuration, limitations, licensing, and credits.
- Root tree: app boundaries, docs, tests, CI, migrations, environment examples, scripts, sample data, and release artefacts.
- Commit history and date boundaries where eligibility matters.
- Test/evaluation reports and whether sample, baseline, metric, and limitations are disclosed.
- AI disclosure: product AI vs development AI; providers/models; human review; user-data path; model limitations; and what was not implemented.

Do not infer quality from repository file count or visual polish alone. Do not claim a repository was inspected when only a linked submission page was read.

### 5. Score patterns without inventing causation

Map evidence to the exact target rubric. Look for observable patterns:

- Specific user, real problem, and credible local context.
- A complete, repeatable user workflow shown in the demo.
- A differentiated approach explained in one sentence.
- A bounded AI contribution connected to the product outcome.
- Validation, deterministic checks, user control, and graceful failure.
- Accessibility and privacy designed into the main task.
- Feasible technical choices and a coherent architecture.
- Clear written setup, demo, testing, limitations, and licensing.
- Accurate product/development AI disclosure and human responsibility.

Treat recurring patterns as hypotheses, not proof that those features caused judges to select the project. Do not infer scores from award status unless judges publish their scoring.

### 6. Build a comparison matrix

For each record include exact award level, source evidence, project/problem, core workflow, AI role, demo narrative, repository status, and caveat. Compare like with like; avoid ranking unrelated events or prize categories as if their judges and scorecards were identical.

At the end summarise recurring observations, one-off ideas worth testing, negative lessons, relevance to the target rubric, and evidence missing from the target project.

## Target-project audit workflow

### 7. Audit the real project, not just its README

1. Read actual source, current branch, open PRs/issues, commit history, tests, workflows, secrets/config templates, and deployment status.
2. Compare live product routes and interactions with source/docs claims.
3. Separate implemented, partially implemented, prototype, disabled, planned, and device-unverified functionality.
4. Verify a feature end-to-end: trigger → execution → expected result → persistence/reload → cancellation/error path.
5. For model products, record exact model/revision, format, runtime, data flow, memory/storage estimates, install/load/inference result, and device. Do not call a catalogue item installable because metadata is displayed.
6. For AI products, inspect prompt/data boundaries, provider behaviour, output validation, untrusted-content handling, privacy disclosures, rate limits, and fallback behaviour.
7. For UI work, inspect responsive sizes, keyboard/focus, semantic labels, contrast, loading/empty/error states, and real button interactions.

### 8. Improve the repository with controlled changes

Prefer small, reviewable PRs. Before editing, identify the base SHA and branch status, inspect relevant files/conventions/tests, and define acceptance criteria.

A polished hackathon repository should have:
- a direct one-sentence project promise and real demo link;
- a locally specific problem and intended user;
- a complete product workflow and truthful capability table;
- a useful architecture/data-flow diagram;
- reproducible setup and verification commands;
- CI/security checks and appropriate tests;
- an environment example with placeholders only;
- licences and third-party/model/asset credits;
- limitations and known issues;
- dated AI disclosure and prior-work/build-window statement;
- a clean docs index and no stale release-status claims.

Do not delete legitimate branches, issues, assets, or history just to make counts zero. Close PRs only with an explicit scope/reason and preserve branches when changes may be reused. Do not merge failed, stale, or unaudited changes.

### 9. AI disclosure standard

Always separate:

**AI inside the shipped product**
- Provider and exact model where known.
- The bounded job in the user workflow.
- Runtime/location (browser, device, local runtime, or server).
- Data sent outside the device and recipient.
- Output validation, human decision points, failure behaviour, and limitations.

**AI used in development**
- Assistant, coding agent, model, designer, or tool actually used.
- Meaningful contribution types: research, code, tests, UI, documentation, debugging, analysis.
- Human requirements, product decisions, code review, and verification.
- PRs/commits/tests when evidence is available.

**Not implemented/not verified**
- Explicitly list unshipped prototype screens, disabled routes, integrations, and untested devices.
- Do not equate an API-key field, model card, preview page, or deployment READY state with verified functionality.
- Never invent human contribution percentages, prompts, manual authorship, or testing.

Template:

| Area | AI/tool contribution | Human responsibility/review | Evidence and limitation |
|---|---|---|---|
| Product AI | Provider/model/task/runtime/data path | Product scope, output review, safety/privacy decisions | Test, model revision, device, failure behaviour |
| Development AI | Tools and concrete code/design/research/documentation contributions | Requirements, selection, review, acceptance | PR, commit, CI, manual validation |
| Not verified | Prototype or planned capability | Owner approval before release | Exact missing test or integration |

### 10. PR audit and release gates

For each PR verify:
- exact base/head and correct base branch;
- diff size and changed-file list;
- duplicate/conflicting work;
- dependency changes and the complete vulnerability audit, not only production dependencies;
- CI: install, lint, typecheck, unit/integration/e2e tests, build, and security checks;
- Vercel preview state and commit SHA;
- secrets, environment variables, permissions, data access, and third-party licences;
- docs and AI disclosure updated;
- human review or explicit owner acceptance for material product/security decisions.

Do not merge if checks fail, required evidence is missing, a deployment is broken, or the PR targets the wrong release branch. Rebase/split/close with a documented reason instead.

### 11. Demo and submission preparation

Design the demo directly from the rubric:
- state required division/eligibility facts at the opening;
- explain the problem, who experiences it, and why the community needs the solution;
- show one genuine end-to-end scenario with real interactions;
- explain AI contribution and technical architecture in plain language;
- connect results to real evidence, not invented metrics;
- acknowledge a meaningful limitation and next validation step;
- stay within time and provide required captions;
- ensure video, README, deployment, and submission description tell the same story.

For research involving minors, require appropriate adult/school approval and informed consent. Collect minimal non-identifying data; do not record or publish student reflections or identifiable media by default.

## Required outputs

1. Source-linked benchmark grouped by event year and project type.
2. Pattern analysis that distinguishes observations from causal claims.
3. Repository/readiness audit citing files, PRs, commits, workflows, and deployment records.
4. Prioritised gap list mapped to the actual judging rubric.
5. Small PRs with acceptance criteria, tests, audit notes, and merge/hold/close decisions.
6. Current AI disclosure with product AI and development AI separated.
7. Maintenance note: access date, next research date, missing categories, and sources to recheck.

## Research integrity and stop conditions

- Never claim to have inspected 100,000 or 1,000,000 winners unless collection, deduplication, and source validation actually support that count.
- Never promise a win or attach a fabricated probability to a submission.
- Never claim a winner's feature caused the win unless judge evidence supports it.
- Never reproduce private or sensitive data from project submissions.
- Never copy competitors' source, branding, written passages, assets, or unreleased ideas; extract general design/engineering principles.
- Do not disclose or add secrets to logs, browser bundles, docs, or commits.
- Stop feature expansion when it risks the complete, reliable demo path. Prefer a smaller verified workflow over a catalogue of unproven capabilities.
