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
- Persist sessions locally using IndexedDB (Dexie.js).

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