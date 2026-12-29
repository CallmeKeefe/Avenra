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
| Technical implementation | 20 | Deliberate engineering | Architecture/data-flow diagram, bounded server-side AI route, tests, CI, privacy/security trade-offs, known limits |
| Impact and theme fit | 20 | Real student/community need and plausible benefit | Local problem evidence, supervised student feedback, specific school/community use case, narrow impact claims |
| Presentation | 20 | Clear, concise, credible communication | 2–3 minute demo, captions, stable deployed build, narration, matching Devpost copy |

## 2. Formative student usability protocol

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

## 3. Suggested 2:30 demo

The project rules recorded in the repository require saying **"Middle/High School" at the beginning**. Omission may make the entry ineligible.

- **0:00–0:08 — Eligibility and hook:** state "Middle/High School"; explain students need to evaluate claims, not just receive answers.
- **0:08–0:25 — Differentiation:** "AI should strengthen human thinking, not replace it." Contrast answer-first output with Avenra's learner-first method.
- **0:25–1:35 — Product:** fresh guest session; enter a non-sensitive claim; record initial reasoning; show independent attempt; examine a source; challenge an assumption; verify one narrow claim; reflect.
- **1:35–1:55 — Outcome:** show Thinking Ledger comparison and one transfer prompt; explain that changing one's opinion is not required.
- **1:55–2:15 — Technical credibility:** bounded server-side AI route, provider boundary, automated tests, and privacy trade-offs.
- **2:15–2:30 — Impact and honesty:** cite only real user-test findings, disclose limitations and AI use, and end with student/community value.

Record the actual deployed build. Do not splice simulated interactions and present them as one live workflow. If a provider is unavailable, show the verified non-AI path and disclose the limitation.

## 4. Submission package

- Public repository with current README and truthful feature-status table.
- Live URL tested against the exact deployment commit.
- 2–3 minute demo opening with "Middle/High School".
- Captions/subtitles where useful; clear narration.
- Devpost description: problem, target user, solution, workflow, technology, challenges, learning, future work.
- Accurate AI-use disclosure and external asset/API/library credits.
- Prior-work disclosure: distinguish pre-event work from work produced during the official build window.
- Confirm division, country, team size, eligibility, links, and submission status.
- Re-check official rules and workshop bonus requirements on submission day.

## 5. Workshop bonus

The competition plan records 3 bonus points per team per qualifying workshop, subject to organiser attendance or recording/takeaway verification. Keep evidence of workshop, attendance/recording route, date, takeaway, and confirmation. Do not assume a fixed maximum; re-check the live organiser list and deadline.

## 6. Credibility risks

- Claiming one million users supported without load tests.
- Claiming learning improvement without evaluation.
- Claiming Gemini Live, durable memory, accounts, offline mode, universal model compatibility, or integrations that are not verified.
- Showing only a landing page or feature montage instead of a complete student journey.
- Fabricating testimonials, partnerships, or impact statistics.
- Omitting division, prior-work, or AI disclosure.
- Overloading the demo with jargon without connecting engineering to student value.

**Final principle:** make every important claim verifiable. A smaller, complete, honest experience is more competitive than a larger collection of unproven features.
