import {
  buildLearningSkillInstructions,
  getLearningSkill,
  LEARNING_SKILLS,
} from '../lib/learning-skills'

describe('first-party learning skills', () => {
  it('has unique, versioned skills with concrete purposes and stage coverage', () => {
    const ids = LEARNING_SKILLS.map((skill) => skill.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const skill of LEARNING_SKILLS) {
      expect(skill.version).toBe('1.0.0')
      expect(skill.purpose.length).toBeGreaterThan(20)
      expect(skill.instructions.length).toBeGreaterThan(80)
      expect(skill.stages.length).toBeGreaterThan(0)
    }
  })

  it('provides inspectable instructions and preserves global Avenra safeguards', () => {
    const skill = getLearningSkill('evidence-evaluation')
    expect(skill?.name).toBe('Evidence Evaluation')
    const instructions = buildLearningSkillInstructions('evidence-evaluation')
    expect(instructions).toContain('Separate the exact claim from the evidence')
    expect(instructions).toContain('do not invent citations')
    expect(instructions).toContain('protect learner agency')
  })

  it('rejects unknown skill IDs rather than silently choosing another skill', () => {
    expect(() => buildLearningSkillInstructions('untrusted-skill' as never)).toThrow(
      'Unknown Avenra learning skill.'
    )
  })
})
