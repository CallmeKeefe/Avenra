import {
  ARENA_CASES,
  ARENA_DECISIONS,
  ARENA_EVIDENCE_LABEL_BY_STANCE,
  ARENA_MODES,
  appendArenaRevisit,
  buildArenaSessionUpdate,
  createEmptyArenaDraft,
  getArenaCase,
  getArenaReading,
  positionShiftFromDecision,
  type ArenaCase,
  type ArenaDraft,
} from '../lib/opinion-arena'
import { buildThinkingLedger } from '../lib/ledger'
import { getStageCompletion } from '../lib/session-utils'
import type { LearningSession } from '../types/session'

const FALLBACK_CASE = ARENA_CASES[0]

function exampleDraft(overrides: Partial<ArenaDraft> = {}): ArenaDraft {
  return {
    ...createEmptyArenaDraft('independent-first'),
    initialPosition: 'I think popularity is a weak signal of quality. I want to see the actual evidence.',
    rationale: 'Because marketing can make weak work look popular, and my friends and I share the same feeds.',
    confidence: 55,
    whatWouldChangeMind: 'If independent ratings from people who tried it agreed with the popular view.',
    assumptionIds: ['many-cannot-be-wrong'],
    ownAssumptions: ['I assume my friends check things as carefully as I do.'],
    examinedEvidenceIds: ['pop-asch', 'pop-feeds', 'pop-heuristic'],
    evidenceNotes: 'Asch shows agreement can override what people can see. The feed experiment shows ranking changes what is visible.',
    counterResponse: 'Popular things still sometimes spread because they are genuinely good, so I should check the product itself.',
    decision: 'refine',
    finalPosition: 'Popularity is a clue worth checking, not evidence of quality.',
    finalRationale: 'The conformity and feed research changed how much weight I give to votes and view counts.',
    finalConfidence: 70,
    transferResponse: 'Choosing study materials by download counts instead of checking the content.',
    ...overrides,
  }
}

function expectValidSession(session: Partial<LearningSession>) {
  expect(session.origin).toBe('opinion-arena')
  expect(session.currentStage).toBe('reflect')
  expect(session.encounter?.stage).toBe('encounter')
  expect(session.think?.stage).toBe('think')
  expect(session.reflect?.stage).toBe('reflect')
}

describe('Opinion Arena case library', () => {
  it('contains ten unique, well-formed questions', () => {
    expect(ARENA_CASES).toHaveLength(10)
    expect(new Set(ARENA_CASES.map((item) => item.id)).size).toBe(ARENA_CASES.length)
    expect(new Set(ARENA_CASES.map((item) => item.question)).size).toBe(ARENA_CASES.length)
    expect(ARENA_MODES).toHaveLength(4)
    expect(ARENA_DECISIONS).toHaveLength(4)
  })

  it('gives every case a learning objective, assumptions, evidence, perspectives and further reading', () => {
    for (const item of ARENA_CASES) {
      expect(item.learningObjective.length).toBeGreaterThan(20)
      expect(item.framing.length).toBeGreaterThan(40)
      expect(item.assumptions.length).toBeGreaterThanOrEqual(3)
      expect(item.evidence.length).toBeGreaterThanOrEqual(3)
      expect(item.perspectives.length).toBeGreaterThanOrEqual(3)
      expect(item.challenges.ifAgree.length).toBeGreaterThan(20)
      expect(item.challenges.ifDisagree.length).toBeGreaterThan(20)
      expect(item.furtherReading.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('links every research card and further-reading entry to a known publication', () => {
    for (const item of ARENA_CASES) {
      for (const readingId of item.furtherReading) {
        expect(getArenaReading(readingId)).toBeDefined()
      }
      for (const card of item.evidence) {
        if (card.basis === 'research') {
          expect(card.readingId).toBeTruthy()
        }
        if (card.readingId) {
          expect(getArenaReading(card.readingId)).toBeDefined()
          expect(item.furtherReading).toContain(card.readingId)
        }
      }
    }
  })

  it('only uses https links and never invents a URL for a book or working paper', () => {
    for (const item of ARENA_CASES) {
      for (const readingId of item.furtherReading) {
        const reading = getArenaReading(readingId)
        if (reading?.url) expect(reading.url.startsWith('https://')).toBe(true)
      }
    }
    expect(getArenaReading('kahneman2011')?.url).toBeUndefined()
    expect(getArenaReading('bastani2024')?.url).toBeUndefined()
  })

  it('labels each evidence stance with an existing four-state evidence label', () => {
    expect(ARENA_EVIDENCE_LABEL_BY_STANCE).toEqual({
      supports: 'Supported',
      challenges: 'Contradicted',
      complicates: 'Mixed/Contested',
    })
  })

  it('finds cases by id', () => {
    expect(getArenaCase('popularity-quality')?.question).toBe('Is popularity evidence of quality?')
    expect(getArenaCase('missing')).toBeUndefined()
  })
})

describe('Arena draft mapping', () => {
  it('copies the learner’s words verbatim into the session', () => {
    const arenaCase = FALLBACK_CASE
    const draft = exampleDraft()
    const update = buildArenaSessionUpdate(arenaCase, draft)

    expectValidSession(update)
    expect(update.caseId).toBe(arenaCase.id)
    expect(update.title).toBe(arenaCase.question)
    expect(update.think?.initialPosition).toBe(draft.initialPosition)
    expect(update.think?.rationale).toBe(draft.rationale)
    expect(update.think?.confidence).toBe(55)
    expect(update.think?.whatWouldChangeMind).toBe(draft.whatWouldChangeMind)
    expect(update.reflect?.finalPosition).toBe(draft.finalPosition)
    expect(update.reflect?.finalRationale).toBe(draft.finalRationale)
    expect(update.reflect?.finalConfidence).toBe(70)
    expect(update.reflect?.positionShift).toBe('refined')
    expect(update.reflect?.transferResponse).toBe(draft.transferResponse)
  })

  it('keeps curated case content out of learner fields', () => {
    const arenaCase = FALLBACK_CASE
    const draft = exampleDraft({ whatWouldChangeMind: '', transferResponse: '' })
    const update = buildArenaSessionUpdate(arenaCase, draft)

    expect(update.encounter?.assumptions).toEqual([
      'Many people cannot all be wrong.',
      'I assume my friends check things as carefully as I do.',
    ])
    expect(update.attempt).toEqual({ stage: 'attempt' })
    expect(update.challenge).toEqual({ stage: 'challenge' })
    expect(update.verify).toEqual({ stage: 'verify' })
    expect(update.think?.whatWouldChangeMind).toBeUndefined()
    expect(update.reflect?.transferResponse).toBeUndefined()
  })

  it('only adds sources for evidence cards the learner examined, without duplicates', () => {
    const arenaCase = FALLBACK_CASE
    const draft = exampleDraft({
      examinedEvidenceIds: ['pop-asch', 'pop-feeds', 'pop-feeds', 'pop-heuristic'],
    })
    const update = buildArenaSessionUpdate(arenaCase, draft)
    const sources = update.investigate?.sources ?? []

    expect(sources).toHaveLength(2)
    expect(sources.map((source) => source.id)).toEqual(['asch1956', 'guess2023'])
    const asch = sources[0]
    expect(asch.title).toContain('Studies of independence and conformity')
    expect(asch.url).toBe('https://doi.org/10.1037/h0093718')

    const none = buildArenaSessionUpdate(arenaCase, exampleDraft({ examinedEvidenceIds: [] }))
    expect(none.investigate?.sources).toEqual([])
  })

  it('labels the learner’s notes so the Ledger keeps their context', () => {
    const update = buildArenaSessionUpdate(FALLBACK_CASE, exampleDraft())
    const notes = update.investigate?.notes ?? []
    expect(notes).toHaveLength(2)
    expect(notes[0]).toMatchObject({ label: 'My notes on the evidence', content: exampleDraft().evidenceNotes })
    expect(notes[1]).toMatchObject({
      label: 'My response to the counterargument',
      content: exampleDraft().counterResponse,
    })
  })

  it('adds mode-specific notes only for the active mode', () => {
    const steelman = buildArenaSessionUpdate(
      ARENA_CASES[0],
      exampleDraft({ mode: 'steelman', steelmanResponse: 'A supporter would say crowds aggregate real experience.' })
    )
    expect(steelman.investigate?.notes?.some((note) => note.label === 'Strongest opposing view')).toBe(true)

    const fomo = buildArenaSessionUpdate(
      ARENA_CASES[0],
      exampleDraft({ mode: 'fomo-lab', fomoWant: 'To learn at my own pace.', fomoFear: 'Being left behind.' })
    )
    expect(fomo.investigate?.notes?.map((note) => note.label)).toEqual(
      expect.arrayContaining(['What I want', 'What I fear missing'])
    )
    expect(fomo.investigate?.notes?.some((note) => note.label === 'Strongest opposing view')).toBe(false)

    const pressure = buildArenaSessionUpdate(
      ARENA_CASES[0],
      exampleDraft({ mode: 'social-pressure', pressureResponse: 'Agreement does not change what counts as evidence.' })
    )
    expect(pressure.investigate?.notes?.some((note) => note.label?.includes('my response'))).toBe(true)
  })

  it.each([
    ['retain', 'retained'],
    ['refine', 'refined'],
    ['change', 'changed'],
    ['suspend', 'suspended'],
  ] as const)('maps the %s decision to the %s position shift', (decision, shift) => {
    expect(positionShiftFromDecision(decision)).toBe(shift)
    const update = buildArenaSessionUpdate(FALLBACK_CASE, exampleDraft({ decision }))
    expect(update.reflect?.positionShift).toBe(shift)
  })
})

describe('Arena output in the Thinking Ledger', () => {
  function toSession(arenaCase: ArenaCase, draft: ArenaDraft): LearningSession {
    const update = buildArenaSessionUpdate(arenaCase, draft)
    return {
      id: 'arena-session',
      title: arenaCase.question,
      createdAt: '2026-12-24T00:00:00.000Z',
      updatedAt: '2026-12-24T00:00:00.000Z',
      language: 'en',
      completed: false,
      currentStage: 'reflect',
      encounter: { stage: 'encounter' },
      think: { stage: 'think', confidence: '' },
      attempt: { stage: 'attempt' },
      investigate: { stage: 'investigate', sources: [], notes: [] },
      challenge: { stage: 'challenge' },
      verify: { stage: 'verify' },
      reflect: { stage: 'reflect', finalConfidence: '' },
      ...update,
    }
  }

  it('surfaces before, discovered and now from an Arena session', () => {
    const session = toSession(FALLBACK_CASE, exampleDraft())
    const ledger = buildThinkingLedger(session)

    expect(ledger.hasContent).toBe(true)
    expect(ledger.before.some((entry) => entry.kind === 'text' && entry.text === exampleDraft().initialPosition)).toBe(true)
    expect(ledger.discovered.some((entry) => entry.kind === 'list' && entry.key === 'notes')).toBe(true)
    expect(ledger.sources).toHaveLength(2)
    expect(ledger.now.some((entry) => entry.kind === 'positionShift' && entry.value === 'refined')).toBe(true)
    expect(ledger.now.some((entry) => entry.kind === 'text' && entry.text === exampleDraft().finalPosition)).toBe(true)
    expect(ledger.transfer.response).toBe(exampleDraft().transferResponse)
  })

  it('includes labeled notes in the Ledger list exactly once each', () => {
    const session = toSession(FALLBACK_CASE, exampleDraft())
    const ledger = buildThinkingLedger(session)
    const notesEntry = ledger.discovered.find((entry) => entry.kind === 'list' && entry.key === 'notes')
    expect(notesEntry && notesEntry.kind === 'list' ? notesEntry.items : []).toEqual([
      `My notes on the evidence: ${exampleDraft().evidenceNotes}`,
      `My response to the counterargument: ${exampleDraft().counterResponse}`,
    ])
  })

  it('shows a suspended judgment in the Ledger and counts it as a reflected stage', () => {
    const update = buildArenaSessionUpdate(FALLBACK_CASE, exampleDraft({ decision: 'suspend' }))
    expect(update.reflect?.positionShift).toBe('suspended')
    const session = toSession(FALLBACK_CASE, exampleDraft({ decision: 'suspend' }))
    const ledger = buildThinkingLedger(session)
    expect(ledger.now.some((entry) => entry.kind === 'positionShift' && entry.value === 'suspended')).toBe(true)
    expect(getStageCompletion(session).reflect).toBe(true)
  })

  it('appends revisit notes without touching earlier writing', () => {
    const session = toSession(FALLBACK_CASE, exampleDraft())
    const first = appendArenaRevisit(session.reflect, 'A new meta-analysis changed my mind about rating sites.', '2027-01-02T00:00:00.000Z')
    const second = appendArenaRevisit(first, 'Second thought: the sample was tiny.', '2027-02-03T00:00:00.000Z')

    expect(first.finalPosition).toBe(session.reflect.finalPosition)
    expect(first.finalRationale).toBe(session.reflect.finalRationale)
    expect(first.revisits).toHaveLength(1)
    expect(second.revisits).toHaveLength(2)
    expect(second.revisits?.[0].at).toBe('2027-01-02T00:00:00.000Z')

    const ledger = buildThinkingLedger({ ...session, reflect: second })
    const revisits = ledger.now.find((entry) => entry.kind === 'list' && entry.key === 'revisits')
    expect(revisits && revisits.kind === 'list' ? revisits.items : []).toEqual([
      'A new meta-analysis changed my mind about rating sites.',
      'Second thought: the sample was tiny.',
    ])
  })

  it('ignores a blank revisit note', () => {
    const session = toSession(FALLBACK_CASE, exampleDraft())
    expect(appendArenaRevisit(session.reflect, '   ')).toBe(session.reflect)
  })
})
