import { buildDashboardData, collectOpenQuestions } from '../lib/dashboard'
import { DEFAULT_COMPANION_PROFILE, type CompanionProfile } from '../lib/companion-preferences'
import type { LearningSession } from '../types/session'

function makeSession(id: string, overrides: Partial<LearningSession> = {}): LearningSession {
  return {
    id,
    title: `Session ${id}`,
    createdAt: '2026-12-24T00:00:00.000Z',
    updatedAt: '2026-12-24T00:00:00.000Z',
    language: 'en',
    completed: false,
    currentStage: 'encounter',
    encounter: { stage: 'encounter' },
    think: { stage: 'think', confidence: '' },
    attempt: { stage: 'attempt' },
    investigate: { stage: 'investigate', sources: [] },
    challenge: { stage: 'challenge' },
    verify: { stage: 'verify' },
    reflect: { stage: 'reflect', finalConfidence: '' },
    ...overrides,
  }
}

function profile(overrides: Partial<CompanionProfile> = {}): CompanionProfile {
  return { ...DEFAULT_COMPANION_PROFILE, goals: [], note: '', ...overrides }
}

describe('dashboard building', () => {
  it('returns honest empty data with no sessions', () => {
    const data = buildDashboardData([], profile())
    expect(data.activeInquiries).toEqual([])
    expect(data.openQuestions).toEqual([])
    expect(data.recentInvestigations).toEqual([])
    expect(data.recentLearning).toEqual([])
    expect(data.thinking).toEqual({
      totalSessions: 0,
      sessionsWithRecordedThinking: 0,
      stagesRecorded: 0,
      assumptionsRecorded: 0,
      positionCounts: { changed: 0, refined: 0, retained: 0, suspended: 0 },
    })
    expect(data.personalisation.customised).toBe(false)
    expect(data.memoryPreference).toBe('off')
  })

  it('derives counts only from what was actually recorded', () => {
    const sessions = [
      makeSession('a', {
        updatedAt: '2026-12-24T10:00:00.000Z',
        origin: 'inquiry',
        currentStage: 'think',
        encounter: { stage: 'encounter', topic: 'Does homework help?', assumptions: ['Practice always helps.'] },
        think: { stage: 'think', confidence: 60, initialPosition: 'Yes, mostly.' },
      }),
      makeSession('b', {
        updatedAt: '2026-12-24T11:00:00.000Z',
        origin: 'opinion-arena',
        caseId: 'popularity-quality',
        encounter: { stage: 'encounter', question: 'Is popularity evidence of quality?' },
        think: { stage: 'think', confidence: 50, initialPosition: 'Not really.' },
        reflect: {
          stage: 'reflect',
          finalConfidence: 70,
          finalPosition: 'Popularity is a clue, not evidence.',
          positionShift: 'refined',
          nextQuestions: ['When do rating systems work?'],
        },
      }),
      makeSession('c', {
        updatedAt: '2026-12-24T12:00:00.000Z',
        origin: 'media-detective',
        caseId: 'missing-context',
        completed: true,
        encounter: { stage: 'encounter', topic: 'The Missing Context' },
        verify: { stage: 'verify', claimLabel: 'Contradicted', justification: 'The result was positive.' },
      }),
    ]

    const data = buildDashboardData(sessions, profile({ goals: ['think-critically'], memory: 'selected' }))

    expect(data.activeInquiries.map((item) => item.id)).toEqual(['b', 'a'])
    expect(data.recentLearning.map((item) => item.id)).toEqual(['c', 'b', 'a'])
    expect(data.thinking.totalSessions).toBe(3)
    expect(data.thinking.sessionsWithRecordedThinking).toBe(3)
    expect(data.thinking.assumptionsRecorded).toBe(1)
    expect(data.thinking.positionCounts).toEqual({ changed: 0, refined: 1, retained: 0, suspended: 0 })
    expect(data.thinking.stagesRecorded).toBeGreaterThan(0)
    expect(data.recentInvestigations.map((item) => item.id)).toEqual(['c', 'b'])
    expect(data.recentInvestigations[0].evidenceLabel).toBe('Contradicted')
    expect(data.recentInvestigations[1].positionShift).toBe('refined')
    expect(data.openQuestions).toEqual([
      {
        text: 'When do rating systems work?',
        sessionId: 'b',
        sessionTitle: 'Is popularity evidence of quality?',
        kind: 'next',
      },
    ])
    expect(data.personalisation.customised).toBe(true)
    expect(data.personalisation.goals).toEqual(['think-critically'])
    expect(data.memoryPreference).toBe('selected')
  })
})

describe('open question collection', () => {
  it('keeps the learner’s wording and removes duplicates and trailing punctuation', () => {
    const sessions = [
      makeSession('a', {
        updatedAt: '2026-12-24T10:00:00.000Z',
        investigate: { stage: 'investigate', sources: [], investigableQuestions: ['Why do ratings work?'] },
      }),
      makeSession('b', {
        updatedAt: '2026-12-24T11:00:00.000Z',
        reflect: {
          stage: 'reflect',
          finalConfidence: '',
          nextQuestions: ['Why do ratings work', 'What makes a sample independent?'],
        },
      }),
    ]

    const questions = collectOpenQuestions(sessions)
    expect(questions.map((item) => item.text)).toEqual(['Why do ratings work', 'What makes a sample independent?'])
    expect(questions[0].sessionId).toBe('b')
  })

  it('ignores blank entries and caps the list at eight', () => {
    const many = Array.from({ length: 12 }, (_, index) => `Question number ${index}?`)
    const sessions = [
      makeSession('a', {
        investigate: { stage: 'investigate', sources: [], investigableQuestions: ['', '   '] },
        reflect: { stage: 'reflect', finalConfidence: '', nextQuestions: many },
      }),
    ]
    const questions = collectOpenQuestions(sessions)
    expect(questions).toHaveLength(8)
  })
})
