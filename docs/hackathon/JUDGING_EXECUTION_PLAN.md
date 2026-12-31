# Cosmo Hacks judging execution plan

**Purpose:** improve Avenra's evidence and presentation against the five published 20-point categories. No plan can guarantee a prize.

## Competitive thesis

**Avenra helps students practise thinking before asking AI for answers.** It guides a learner through initial reasoning, independent attempt, evidence investigation, counterargument, claim verification, and reflection/transfer.

The strongest submission is not the longest feature list. It demonstrates a clear student problem, a complete working experience, thoughtful engineering, credible usefulness evidence, and a memorable explanation.

## 1. Rubric-to-evidence map

| Criterion | Weight | What judges need to see | Evidence to prepare |
|---|---:|---|---|
| Creativity | 20 | Distinct approach from answer-first chatbots | Short comparison showing the learner remains the decision-maker |
| Functionality | 20 | Complete, reliable user journey | One real session from topic entry to reflection/transfer; show errors honestly |
| Technical implementation | 20 | Deliberate engineering | Architecture/data-flow diagram, browser Worker + Transformers.js/ONNX path, IndexedDB persistence, disabled hosted route, tests/CI, privacy/security trade-offs, and known limits |
| Impact and theme fit | 20 | A real student/community context and a plausible, differentiated benefit | Bandung/West Java published evidence (with counterevidence and study limits); one truthful founder observation if available; supervised, consent-aware formative feedback; no unverified impact claim |
| Presentation | 20 | Clear, concise, credible communication | 2–3 minute demo, captions, stable deployed build, narration, matching Devpost copy |


## 2. Local problem narrative and product differentiation

Use [Local Problem Evidence: Bandung and West Java](LOCAL_PROBLEM_EVIDENCE.md) and the competition plan's evidence table. A defensible claim is that schools and researchers in Bandung/West Java are actively addressing student digital/media literacy; it is not defensible to say that all local students lack fact-checking ability or that Avenra has already improved outcomes.

The demonstration should make the distinction visible:
- Existing media-literacy/fact-checking programmes teach useful information-verification skills.
- Avenra does not declare whether a post is true. It gives the learner a repeatable, learner-owned reasoning sequence and preserves the difference between a source, a claim, evidence, interpretation, and uncertainty.
- The intended benefit is practice and reflection across topics; durable transfer remains to be evaluated.

**Suggested demonstration inquiry:** “Does structured fact-checking practice help students evaluate online claims?” Use the Bandung and West Java publications as actual source material. Show the learner's first view, the source details and study limitations, a counterargument (for example, a good Bandung Raya aggregate result), one narrow verification judgment, and a reflection about what would be needed to test transfer at the learner's own school. The inquiry topic is a demo scenario, not evidence of a school partnership.

Keep the two-minute-thirty structure:
1. **0:00–0:08:** say “Middle/High School” first.
2. **0:08–0:25:** explain the Bandung/West Java context and qualify it with study limits.
3. **0:25–1:40:** demonstrate a real guest session through the seven-stage flow; do not use prefilled/simulated actions as though a learner just performed them.
4. **1:40–2:05:** show the final Ledger comparison and how Avenra retains uncertainty rather than scoring a person.
5. **2:05–2:22:** explain the guest-first architecture, IndexedDB and optional browser-local model boundary; do not describe the Companion as a source or claim model/speech capabilities that have not been device-verified.
6. **2:22–2:30:** state the limitation and the next local validation step.


## 3. Formative student usability protocol

Avenra is intended for students, including minors. Do not recruit, record, or collect identifiable information from minors without appropriate adult/school approval and informed consent.

- Recruit 5–8 voluntary students through an adult/school-approved route. This is formative usability feedback, not a representative study.
- Do not collect names, contact details, school IDs, private reflections, or sensitive topics.
- Do not record faces, voices, screens, or sessions by default.
- Give participants the same age-appropriate, low-risk claim and a neutral explanation.
- Ask each participant to complete one session without coaching.
- Observe completion, hesitation, understanding of evidence labels, counterargument identification, and whether they can describe a next step.
- Ask neutral questions: "What did you expect here?", "What was confusing?", "Which part helped you examine the claim?", and "What would you change?"
- Let participants stop at any time. Do not treat changing one's mind as success.
- Report sample size, recruitment limits, task, completion count, themes, and limitations. Do not claim statistically significant or causal learning gains.

Record only aggregated/anonymised observations: number who voluntarily participated, started/completed, could explain evidence versus opinion, identified a counterargument/unresolved question, and described a transfer step; plus the three most common confusions and requested improvements. State facilitator influence and study limitations.

## 4. Suggested 2:30 demo

The project rules recorded in the repository require saying **"Middle/High School" at the beginning**. Omission may make the entry ineligible.

- **0:00–0:08 — Eligibility and hook:** state "Middle/High School"; explain students need to evaluate claims, not just receive answers.
- **0:08–0:25 — Differentiation:** "AI should strengthen human thinking, not replace it." Contrast answer-first output with Avenra's learner-first method.
- **0:25–1:35 — Product:** fresh guest session; enter a non-sensitive claim; record initial reasoning; show independent attempt; examine a source; challenge an assumption; verify one narrow claim; reflect.
- **1:35–1:55 — Outcome:** show Thinking Ledger comparison and one transfer prompt; explain that changing one's opinion is not required.
- **1:55–2:15 — Technical credibility:** browser-local model worker, model download/inference boundary, IndexedDB session storage, disabled hosted /api/companion route, automated tests, and privacy trade-offs.
- **2:15–2:30 — Impact and honesty:** cite only real user-test findings, disclose limitations and AI use, and end with student/community value.

Record the actual deployed build. Do not splice simulated interactions and present them as one live workflow. If a provider is unavailable, show the verified non-AI path and disclose the limitation.

## 5. Submission package

- Public repository with current README and truthful feature-status table.
- Live URL tested against the exact deployment commit.
- 2–3 minute demo opening with "Middle/High School".
- Accurate English captions if the narration is not English; clear narration that actively explains the product while it is being demonstrated.
- Devpost description: problem, target user, solution, workflow, technology, challenges, learning, future work.
- Accurate AI-use disclosure and external asset/API/library credits.
- Prior-work disclosure: distinguish pre-event work from work produced during the official build window.
- Confirm division, country, team size, eligibility, links, and submission status.
- Re-check official rules and workshop bonus requirements on submission day.

## 6. Workshop bonus

The live organiser page currently lists seven confirmed workshops. The base score is 100 points; each qualifying workshop can add 3 points per team when verified through the organiser's attendance form, for a current maximum of **21 bonus points**. This affects the main division ranking; sponsor/track prizes may apply different rules.

Use the exact seven-session schedule and WIB conversions in [the competition plan](COMPETITION_PLAN.md). The repository does not currently contain proof of the participant's attendance or accepted takeaways. Check the actual organiser attendance form/Discord records—do not infer eligibility from a session being listed or from a calendar reminder. For a time-zone conflict, follow the published alternative route: explain the conflict on the form, watch the recording, and submit the required short takeaway by the project deadline.


## 7. Credibility risks

- Claiming one million users supported without load tests.
- Claiming learning improvement without evaluation.
- Claiming Gemini Live, durable memory, accounts, offline mode, universal model compatibility, or integrations that are not verified.
- Showing only a landing page or feature montage instead of a complete student journey.
- Fabricating testimonials, partnerships, or impact statistics.
- Omitting division, prior-work, or AI disclosure.
- Overloading the demo with jargon without connecting engineering to student value.

**Final principle:** make every important claim verifiable. A smaller, complete, honest experience is more competitive than a larger collection of unproven features.


## 8. Public winner examples reviewed

These examples were inspected for presentation and repository practices. Their awards are at different events and award levels; they are not evidence that Avenra will win Cosmo Hacks.

| Year | Project and award context | What is worth learning | What is not established |
|---|---|---|---|
| 2026 | [Proofline](https://devpost.com/software/proofline-pudvg8) — Ryze Hacks 2026 Junior Winner. | A crisp problem statement, one visible working workflow, a narrow AI role (handwriting recognition), deterministic checks after inference, clear offline/online boundaries, measured recognition results, and explicit limitations. | The Ryze organiser winner page exposes a GitHub action/link for this project, but the link target was not resolved in this repository inspection; its source tree is therefore not assessed here. |
| 2026 | [MistakeMap](https://devpost.com/software/mistakemap-tmwdjv) — Ryze Hacks 2026 High School winner (per organiser winner listing). | A clear loop from student mistake → diagnosis → one actionable correction → scheduled review; strict validation of AI output; a transparent rules fallback; tests for time-based behaviour; a no-sign-up explanation. | The Ryze organiser winner page exposes a GitHub action/link for this project, but the link target was not resolved in this inspection; no source-tree claims are made. |
| 2026 | [StudyMirror AI](https://devpost.com/software/studymirror-ai) — listed as a Ryze Hacks 2026 High School third-place project; its public repository is [VSB-code/studymirror-ai](https://github.com/VSB-code/studymirror-ai). | Its inspected 184-file repository has a clear top-level split across `backend/`, `frontend/`, `docs/`, and `storage/`, plus Compose/Render config, README, migrations, tests, evaluation samples, and `.env.example`. Its README begins with a one-sentence product promise and problem, explains the complete diagnostic study loop, architecture, stack, screenshots, setup, configuration, routes, testing, deployment, and limitations. Its AI disclosure separates AI inside the product (Gemini) from AI used in development (coding assistants) and describes human review. | The repo was created 15 Dec 2026 and last updated 17 Dec 2026, before the Cosmo Hacks build window. It is a repository/documentation benchmark only, not a Cosmo Hacks project or evidence of Cosmo eligibility. It has no root `AI_USAGE.md` in the inspected tree; the explicit disclosure is on its Devpost submission. Its tree also contains backup files and a TypeScript build-info file, so it is not a spotless template. |
| 2025 | [EcoAI](https://github.com/aaditisinghal/ecoai-hackmit) — HackMIT 2025 first prize in the Infosys Diamond Sponsor track, not an overall event title. | The repository uses a legible root layout with `.github/workflows`, application package, migrations, SDK, tests, README, REPORT, CONTRIBUTING, SECURITY, licence, and `.env.example`. The README explains setup, API/SDK usage, evidence, limitations, and the difference between the hackathon prototype and later development. | It is a post-hackathon repository that evolved after the event; its current structure should not be represented as a frozen 24-hour submission. It has no dedicated AI_USAGE.md visible in the inspected root. |
| 2024 | [Open Context](https://devpost.com/software/open-context) — HackHarvard 2024 Best AI Application built with Cloudflare (track award). | Its project narrative follows problem → solution → how it was built → challenges → accomplishments/learning → next steps, with the sponsor technology tied to the use case. | The public Devpost page did not expose a GitHub repo link in the inspected submission, so use it as a presentation example, not a repository template. |

### Transferable rules for Avenra

1. Open with one concrete student/community problem and explain why it matters in the intended school/community. The local problem and its relevance to the theme must be explicit; product mission statements alone are not impact evidence.
2. Demonstrate one complete learner journey rather than a feature tour: initial reasoning → independent attempt → source examination → counterargument → narrow claim evaluation → reflection.
3. State exactly where AI is used and where it is not. A model response is not evidence; human reasoning and source checking remain the learner's responsibility.
4. Use measured evidence only where it exists: real tests, device results, or consent-aware usability observations. Do not invent student outcomes, testimonials, accuracy, speed, or scale.
5. Keep the README navigable and the codebase understandable. Do not delete working code or documentation merely to imitate another project's file count. The 2026 winner submissions did not provide public GitHub trees for structural comparison.
6. Label future work separately from working V1 functionality, and preserve a visible AI disclosure and third-party credits.

The current Avenra README and documentation branch is already more substantial than a simple weekend prototype. The remaining competitive risk is not a shortage of folders; it is proving a real local student need, a reliable end-to-end journey, and honest device/runtime behaviour in the final demo. The exact school/community need and local evidence for Avenra have not yet been supplied in the project materials inspected here; do not invent a survey, statistic, teacher endorsement, or student outcome. The owner must name the actual community problem and add authentic, consent-aware evidence before submission.

## 9. Multi-year winner research and reusable method

See [Hackathon Winner Benchmark 2024–2026](HACKATHON_WINNER_BENCHMARK_2024_2026.md) for a curated, source-linked set of 61 project/award records across 2024–2026. It separates global, overall, division, track, sponsor, and honourable-mention results; distinguishes event dates from announcement dates; and identifies which repositories were inspected versus merely linked.

The reusable workflow is [Hackathon Winner Research Skill](../../.claude/skills/hackathon-winner-research/SKILL.md). Apply it to future projects by checking the event's exact rubric, collecting a representative sample, inspecting project pages/repositories, auditing the target product and demo, and writing a source-backed gap list.

Patterns worth testing—not treating as winning formulas:
- Explain a specific problem for a specific local user before discussing the model.
- Demonstrate one full workflow rather than a menu of unfinished features.
- Give AI a bounded task and show the human/deterministic checks around its output.
- Make accessibility and privacy part of the user journey.
- Show what actually runs, what is a prototype, and what was tested on a real device.
- Separate product AI from AI used in development and identify human review accurately.

The sample is not exhaustive and does not prove causation. Do not claim that a characteristic guarantees a prize or assign Avenra a fabricated win probability.
