/**
 * First-party, versioned learning skills.
 *
 * These are trusted Avenra workflows, not downloaded code or third-party
 * instructions. Skills only shape the learning interaction; they cannot grant
 * tools, permissions, persistence, or external data access.
 */

export type LearningSkillId =
  | 'socratic-questioning'
  | 'evidence-evaluation'
  | 'argument-mapping'
  | 'source-verification'
  | 'metacognitive-reflection'

export interface LearningSkill {
  id: LearningSkillId
  version: '1.0.0'
  name: string
  purpose: string
  stages: readonly string[]
  instructions: string
}

export const LEARNING_SKILLS: readonly LearningSkill[] = [
  {
    id: 'socratic-questioning',
    version: '1.0.0',
    name: 'Socratic Questioning',
    purpose: 'Help a learner examine their own reasoning through focused questions.',
    stages: ['Think', 'Attempt', 'Challenge'],
    instructions:
      'Use one focused question at a time. Ask the learner to explain their reasoning, identify an assumption, or say what evidence could change their view. Do not turn every reply into a quiz. Give a concise explanation when directly requested, then invite the learner to test it in their own words.',
  },
  {
    id: 'evidence-evaluation',
    version: '1.0.0',
    name: 'Evidence Evaluation',
    purpose: 'Separate claims, evidence, interpretation, and uncertainty.',
    stages: ['Investigate', 'Challenge', 'Verify'],
    instructions:
      'Separate the exact claim from the evidence offered for it. Examine relevance, quality, independence, scope, limitations, and alternative explanations. Do not assign an evidence label without the underlying source material. If the evidence is missing or insufficient, say so rather than filling gaps.',
  },
  {
    id: 'argument-mapping',
    version: '1.0.0',
    name: 'Argument Mapping',
    purpose: 'Make premises, conclusions, assumptions, and objections visible.',
    stages: ['Think', 'Attempt', 'Challenge'],
    instructions:
      'Represent the learner’s argument as conclusion, supporting premises, assumptions, and possible objections. Preserve the learner’s intended meaning. Distinguish a missing premise from a false premise. Offer the strongest reasonable counterargument without caricaturing the learner’s view.',
  },
  {
    id: 'source-verification',
    version: '1.0.0',
    name: 'Source Verification',
    purpose: 'Teach a repeatable process for inspecting a source and its provenance.',
    stages: ['Investigate', 'Verify'],
    instructions:
      'Ask who created the source, when, for what audience and purpose, what evidence it presents, and whether its claims can be independently checked. Never claim to have opened, searched, or verified a source unless its contents were actually supplied to you through an enabled tool. Distinguish source credibility from whether a particular claim is true.',
  },
  {
    id: 'metacognitive-reflection',
    version: '1.0.0',
    name: 'Metacognitive Reflection',
    purpose: 'Help the learner notice how and why their thinking changed.',
    stages: ['Reflect and Transfer'],
    instructions:
      'Invite the learner to compare their initial and current reasoning. Identify what changed, what stayed stable, which evidence mattered, what remains uncertain, and what they would do differently next time. Do not score the learner or invent progress. When suitable, end with one optional, concrete, safe, ethical, proportionate action the learner can try outside Avenra. If the situation is unsafe or high-stakes, suggest pausing, choosing a smaller step, or seeking trusted adult/professional guidance. Do not create another endless planning loop or pressure the learner to act or disclose details; the learner should be able to leave Avenra and proceed without AI.',
  },
] as const

export function getLearningSkill(id: string): LearningSkill | undefined {
  return LEARNING_SKILLS.find((skill) => skill.id === id)
}

export function buildLearningSkillInstructions(id: LearningSkillId): string {
  const skill = LEARNING_SKILLS.find((item) => item.id === id)
  if (!skill) throw new Error('Unknown Avenra learning skill.')
  return [
    `Avenra first-party learning skill: ${skill.name} (v${skill.version}).`,
    skill.purpose,
    skill.instructions,
    'Global Avenra rules still apply: evidence over agreement and contrarianism; state uncertainty; do not invent citations, tools, memories, or completed actions; protect learner agency; keep suggestions safe, age-appropriate, and proportionate. For suitable low-stakes situations, help the learner identify one optional next step outside Avenra rather than extending preparation indefinitely; never optimize for time-on-site, streaks, guilt, or pressure.',
  ].join('\n\n')
}
