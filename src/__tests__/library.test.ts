import { collectLibraryItems, countLibraryItems, filterLibraryItems } from '../lib/library'
import type { LearningSession } from '../types/session'

function makeSession(overrides: Partial<LearningSession> = {}): LearningSession {
  return {
    id: 'session-1',
    title: 'Test inquiry',
    createdAt: '2026-12-20T10:00:00.000Z',
    updatedAt: '2026-12-20T12:00:00.000Z',
    language: 'en',
    completed: false,
    currentStage: 'investigate',
    encounter: { stage: 'encounter', topic: 'Does homework improve learning?' },
    think: { stage: 'think', confidence: 60 },
    attempt: { stage: 'attempt' },
    investigate: { stage: 'investigate', sources: [], notes: [] },
    challenge: { stage: 'challenge' },
    verify: { stage: 'verify' },
    reflect: { stage: 'reflect', finalConfidence: '' },
    ...overrides,
  }
}

describe('collectLibraryItems', () => {
  it('creates a session record even when nothing else was recorded', () => {
    const items = collectLibraryItems([makeSession()])
    expect(items).toHaveLength(1)
    expect(items[0]).toMatchObject({
      type: 'session',
      title: 'Does homework improve learning?',
      sessionId: 'session-1',
      href: '/workspace/session-1',
    })
  })

  it('collects reflections, notes and sources from their real fields', () => {
    const session = makeSession({
      investigate: {
        stage: 'investigate',
        investigableQuestions: ['What does the research say?'],
        sources: [
          {
            title: 'Homework review study',
            url: 'https://example.org/study',
            publisher: 'Education Lab',
            excerpt: 'A short quoted line.',
          },
          { title: '   ' },
        ],
        notes: [
          { content: 'Check the sample size', timestamp: '2026-12-20T11:00:00.000Z' },
          { content: '   ' },
        ],
      },
      reflect: {
        stage: 'reflect',
        finalPosition: 'Homework helps when it is purposeful.',
        finalRationale: 'The studies distinguish busywork from deliberate practice.',
        finalConfidence: 70,
        keyInsights: ['Quality matters more than quantity'],
      },
    })

    const items = collectLibraryItems([session])
    const types = items.map((item) => item.type).sort()
    expect(types).toEqual(['note', 'reflection', 'session', 'source'])

    const reflection = items.find((item) => item.type === 'reflection')!
    expect(reflection.title).toBe('Homework helps when it is purposeful.')
    expect(reflection.href).toBe('/workspace/session-1#reflect')

    const source = items.find((item) => item.type === 'source')!
    expect(source.title).toBe('Homework review study')
    expect(source.sourceUrl).toBe('https://example.org/study')
    expect(source.body).toContain('Education Lab')

    const note = items.find((item) => item.type === 'note')!
    expect(note.title).toBe('Check the sample size')
    expect(note.sessionTitle).toBe('Does homework improve learning?')
  })

  it('sorts items newest first across sessions', () => {
    const older = makeSession({ id: 'old', updatedAt: '2026-12-19T09:00:00.000Z' })
    const newer = makeSession({ id: 'new', updatedAt: '2026-12-21T09:00:00.000Z' })
    const items = collectLibraryItems([older, newer])
    expect(items.map((item) => item.sessionId)).toEqual(['new', 'old'])
  })

  it('falls back to a key insight when there is no final position', () => {
    const session = makeSession({
      reflect: {
        stage: 'reflect',
        finalConfidence: '',
        keyInsights: ['Uncertainty is part of the answer'],
      },
    })
    const reflection = collectLibraryItems([session]).find((item) => item.type === 'reflection')
    expect(reflection?.title).toBe('Uncertainty is part of the answer')
  })
})

describe('filterLibraryItems and counts', () => {
  const items = collectLibraryItems([
    makeSession({
      id: 'a',
      encounter: { stage: 'encounter', topic: 'Climate policy' },
      investigate: {
        stage: 'investigate',
        sources: [{ title: 'Carbon briefing', url: 'https://example.org/carbon' }],
        notes: [{ content: 'Compare emissions per capita' }],
      },
      reflect: { stage: 'reflect', finalPosition: 'Policy needs both prices and standards.', finalConfidence: 65 },
    }),
  ])

  it('counts every type', () => {
    expect(countLibraryItems(items)).toEqual({ all: 4, session: 1, reflection: 1, note: 1, source: 1 })
  })

  it('filters by type and query across titles, bodies and session titles', () => {
    expect(filterLibraryItems(items, { type: 'source' }).map((item) => item.title)).toEqual(['Carbon briefing'])
    expect(filterLibraryItems(items, { query: 'emissions' }).map((item) => item.type)).toEqual(['note'])
    expect(filterLibraryItems(items, { query: 'policy', type: 'reflection' })).toHaveLength(1)
    expect(filterLibraryItems(items, { query: 'missing term' })).toHaveLength(0)
  })
})
