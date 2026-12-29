# Avenra — Product Brief

## Definition

Avenra is an AI-powered learning companion that guides students through independent reasoning, evidence evaluation, and metacognitive reflection instead of simply supplying answers.

## User problem

Students need to make sense of online information and school topics while developing the ability to reason independently. Answer-first AI tools can short-circuit that process. Avenra should make the student's thinking visible and help improve it.

## Primary user

A middle- or high-school student who wants to understand a topic, evaluate a claim, or develop a reasoned position.

## Intended outcomes

Learners should become better able to explain their position, identify assumptions, distinguish evidence from interpretation, evaluate sources, express uncertainty, reflect on changes in understanding, and apply the process with less AI assistance.

## Core experience: Independent Thinking Mode

1. **Encounter:** enter a topic, question, claim, or short piece of material.
2. **Think:** record an initial position, rationale, confidence from 0–100%, and what evidence might change their mind.
3. **Attempt:** make a first attempt at a reasoning step and identify where it is uncertain.
4. **Investigate:** turn the topic into investigable questions and inspect original sources.
5. **Challenge:** examine assumptions, definitions, missing evidence, contradictions, and alternative explanations.
6. **Verify:** assess claims against traceable evidence. Use Supported, Contradicted, Mixed / Contested (one label), or Insufficient Evidence as provisional labels, not absolute truth labels.
7. **Reflect and Transfer:** record final position, confidence, reasoning, evidence that mattered, remaining uncertainty, and next questions; apply the process to a new task without AI.

**Stage-model note:** Avenra uses these seven conceptual stages.

## MVP acceptance criteria

- Start a learning session.
- Record initial position, rationale, and confidence.
- Receive relevant, stage-aware questioning.
- Inspect a traceable source or clearly see when source retrieval is unavailable.
- Consider a counterargument or alternative explanation.
- Record final position and reflection.
- Compare initial and final reasoning.
- Complete the workflow on a mobile-sized screen.
- Recover gracefully from loading, network, and model errors.
- Use the workflow without being forced to create an account.
- Local-first session persistence is proposed; the storage technology remains undecided.

## Non-goals

Native mobile apps, always-on background agents, social networks, model marketplaces, definitive AI/bot detection, psychological diagnosis, and claims of proven long-term educational improvement.

## Success measures

Reasoning quality, evidence evaluation, confidence calibration, quality of reflection, and transfer to a new task without AI. A small hackathon pilot can demonstrate feasibility, not long-term causal impact.

## Guardrails

- Do not reward changing one's mind by itself; the initial position may be correct.
- Do not equate confidence with correctness.
- Do not treat popularity or engagement as proof.
- Do not label people or accounts as bots based on weak signals.
- Do not invent sources, quotations, or research findings.
- Show uncertainty and abstain when evidence is inadequate.
- Do not steer students toward a predetermined opinion.

## Privacy-first V1 (accepted decisions)

Avenra is built for minors and privacy by design:

- **No accounts required.** A student can start and complete a core session without an account (D-008). Guest mode is a first-class path, not a degraded mode.
- **No analytics or trackers in V1.** The default is no analytics, advertising, or third-party trackers. Any future metric requires a documented need, minimization, and disclosure (D-013).
- **Local-first by default (proposed).** Local session storage is the intended direction; the storage technology, retention, export, and deletion behavior remain open under D-006/OQ-4. Cloud sync and accounts remain deferred and require explicit consent.
- **No bot/AI-content detection.** Avenra must not label accounts or content as AI-generated/bot-operated without strong, validated evidence (D-007).


## Dare to Start — learning that transfers into action

Avenra must help learners turn understanding into appropriate real-world practice. For suitable situations, the learner should leave with one small, concrete, safe, ethical, proportionate next step—not another long plan. Critical thinking should identify what evidence and caution the decision actually requires, without turning ordinary low-stakes choices into endless analysis.

The working term **preparation trap** describes repeated research, hypotheticals, and perfectionistic preparation that displace practice. It is not a clinical diagnosis or an established named bias. Mistakes are information, feedback should be assessed rather than automatically accepted or dismissed, and the learner retains control over whether and when to act. Never use streaks, guilt, pressure, or time spent in Avenra as measures of improvement. See [Dare to Start](docs/DARE_TO_START.md) for the full product contract.
