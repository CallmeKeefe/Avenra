import {
  buildThinkingLedger,
  countStageRecords,
  getLedgerProgress,
  getTransferPromptKey,
  getTransferPromptKind,
  type LedgerEntry,
} from '../lib/ledger'
import { getStageCompletion } from '../lib/session-utils'
import { STAGE_ORDER, type LearningSession, type StageId } from '../types/session'

function makeSession(overrides: Partial<LearningSession> = {}): LearningSession {
  return {
    id: 'ledger-session',
    title: 'Does homework improve learning?',
    createdAt: '2026-12-24T00:00:00.000Z',
    updatedAt: '2026-12-24T00:00:00.000Z',
    language: 'en',
    completed: false,
    currentStage: 'encounter',
    encounter: { stage: 'encounter' },
    think: { stage: 'think', confidence: '' },
    attempt: { stage: 'attempt' },
    investigate: { stage: 'investigate', sources: [], notes: [] },
    challenge: { stage: 'challenge' },
    verify: { stage: 'verify' },
    reflect: { stage: 'reflect', finalConfidence: '' },
    ...overrides,
  }
}

function makeFullSession(): LearningSession {
  return makeSession({
    currentStage: 'reflect',
    completed: true,
    encounter: {
      stage: 'encounter',
      topic: 'Does homework improve learning?',
      question: 'Does homework help students learn?',
      claim: 'Purposeful homework improves learning outcomes.',
      source: 'Class discussion',
      understanding: 'I think homework helps mainly because teachers check it.',
      assumptions: ['Homework always means extra practice.', 'More time on task means more learning.'],
      confidence: 35,
    },
    think: {
      stage: 'think',
      initialPosition: 'Homework helps, but only a little.',
      rationale: 'I remember doing worksheets after school.',
      confidence: 40,
      whatWouldChangeMind: 'Evidence that homework has no effect on learning.',
    },
    attempt: {
      stage: 'attempt',
      attempt: 'Homework gives students repetition, which strengthens memory.',
      uncertainty: 'I am unsure whether this is true in primary school.',
    },
    investigate: {
      stage: 'investigate',
      investigableQuestions: ['What does research say about primary school homework?'],
      sources: [
        {
          id: 's1',
          title: 'Homework review study',
          url: 'https://example.org/study',
          publisher: 'Education Lab',
          date: '2019',
          excerpt: 'The benefit depends on the quality and purpose of the task.',
          relevance: 'It separates purposeful practice from busywork.',
          limitations: 'It covers secondary school only.',
        },
        {
          id: 's2',
          url: 'https://example.org/primary',
          excerpt: 'Primary-school homework shows little measurable effect.',
        },
        { id: 's3', title: '   ' },
      ],
      notes: [
        { id: 'n1', content: 'Check the sample size before trusting the headline.' },
        { id: 'n2', content: '   ' },
      ],
    },
    challenge: {
      stage: 'challenge',
      counterarguments: ['Busywork can crowd out sleep and free time.'],
      alternativeExplanations: ['Teaching quality matters more than homework.'],
    },
    verify: {
      stage: 'verify',
      claim: 'Purposeful homework improves learning outcomes.',
      claimLabel: 'Mixed/Contested',
      justification: 'The studies disagree once you separate primary and secondary school.',
      sourcesVerified: ['Education Lab review', 'Primary school summary'],
    },
    reflect: {
      stage: 'reflect',
      finalPosition: 'Homework helps only when it is purposeful and short.',
      finalRationale: 'The studies distinguished deliberate practice from busywork.',
      finalConfidence: 68,
      assumptionsChanged: ['More time on task means more learning.'],
      keyInsights: ['Quality matters more than quantity.'],
      transferOpportunities: ['Science fair projects'],
      decisiveEvidence: 'The primary-school studies in the Education Lab review.',
      remainingUncertainty: 'Long-term effects are still unclear.',
      nextQuestions: ['How much homework is too much?'],
      positionShift: 'refined',
      transferResponse: 'I would check who carried out the research first.',
      transferSafetyCheck: 'Use a public source and do not share personal information.',
      transferOutcome: 'I compared two sources and found different methods.',
      transferAdjustment: 'Next time I will check the publication date first.',
    },
  })
}

function entry<T extends LedgerEntry['kind']>(
  entries: LedgerEntry[],
  key: string,
  kind?: T
): Extract<LedgerEntry, { kind: T }> | undefined {
  const found = entries.find((item) => item.key === key)
  if (!found) return undefined
  if (kind && found.kind !== kind) return undefined
  return found as Extract<LedgerEntry, { kind: T }>
}

describe('Thinking Ledger derivation', () => {
  it('renders an empty ledger for a session with no ledger content', () => {
    const session = makeSession()
    const ledger = buildThinkingLedger(session)

    expect(ledger.hasContent).toBe(false)
    expect(ledger.before).toEqual([])
    expect(ledger.discovered).toEqual([])
    expect(ledger.now).toEqual([])
    expect(ledger.sources).toEqual([])
    expect(ledger.assumptions).toEqual({ initial: [], revised: [] })
    expect(ledger.transfer).toEqual({ promptKind: 'default', opportunities: [] })
    expect(ledger.confidence).toEqual({ initial: '', final: '' })
    expect(ledger.progress.recordedStages).toBe(0)
    expect(ledger.progress.totalStages).toBe(7)
  })

  it('treats a bare inquiry topic as no ledger content yet', () => {
    const session = makeSession({
      encounter: { stage: 'encounter', topic: 'Does homework improve learning?' },
    })
    const ledger = buildThinkingLedger(session)

    expect(ledger.hasContent).toBe(false)
    expect(ledger.progress.recordedStages).toBe(0)
  })

  it('assembles before, discovered and now across all seven stages', () => {
    const ledger = buildThinkingLedger(makeFullSession())

    expect(ledger.before.map((item) => item.key)).toEqual([
      'understanding',
      'understandingConfidence',
      'initialPosition',
      'rationale',
      'confidence',
      'whatWouldChangeMind',
      'attempt',
      'uncertainty',
    ])
    expect(ledger.discovered.map((item) => item.key)).toEqual([
      'investigableQuestions',
      'notes',
      'counterarguments',
      'alternativeExplanations',
      'claim',
      'evidenceLabel',
      'justification',
      'sourcesVerified',
      'decisiveEvidence',
    ])
    expect(ledger.now.map((item) => item.key)).toEqual([
      'finalPosition',
      'finalRationale',
      'finalConfidence',
      'positionShift',
      'keyInsights',
      'remainingUncertainty',
      'nextQuestions',
    ])

    expect(entry(ledger.before, 'initialPosition', 'text')?.emphasis).toBe(true)
    expect(entry(ledger.before, 'initialPosition', 'text')?.text).toBe('Homework helps, but only a little.')
    expect(entry(ledger.before, 'confidence', 'confidence')?.value).toBe(40)
    expect(entry(ledger.before, 'understandingConfidence', 'confidence')?.value).toBe(35)

    expect(entry(ledger.discovered, 'evidenceLabel', 'evidence')?.label).toBe('Mixed/Contested')
    expect(entry(ledger.discovered, 'notes', 'list')?.items).toEqual([
      'Check the sample size before trusting the headline.',
    ])
    expect(entry(ledger.discovered, 'counterarguments', 'list')?.items).toEqual([
      'Busywork can crowd out sleep and free time.',
    ])
    expect(entry(ledger.discovered, 'alternativeExplanations', 'list')?.items).toEqual([
      'Teaching quality matters more than homework.',
    ])

    expect(entry(ledger.now, 'finalPosition', 'text')?.emphasis).toBe(true)
    expect(entry(ledger.now, 'positionShift', 'positionShift')?.value).toBe('refined')
    expect(entry(ledger.now, 'finalConfidence', 'confidence')?.value).toBe(68)
    expect(entry(ledger.now, 'keyInsights', 'list')?.items).toEqual(['Quality matters more than quantity.'])

    expect(ledger.sources).toHaveLength(2)
    expect(ledger.sources[0]).toMatchObject({
      title: 'Homework review study',
      publisher: 'Education Lab',
      limitations: 'It covers secondary school only.',
    })
    expect(ledger.sources[1]).toEqual({
      title: '',
      url: 'https://example.org/primary',
      excerpt: 'Primary-school homework shows little measurable effect.',
    })

    expect(ledger.assumptions).toEqual({
      initial: ['Homework always means extra practice.', 'More time on task means more learning.'],
      revised: ['More time on task means more learning.'],
    })
    expect(ledger.transfer).toEqual({
      promptKind: 'claim',
      response: 'I would check who carried out the research first.',
      opportunities: ['Science fair projects'],
      safetyCheck: 'Use a public source and do not share personal information.',
      outcome: 'I compared two sources and found different methods.',
      adjustment: 'Next time I will check the publication date first.',
    })
    expect(ledger.confidence).toEqual({ initial: 40, final: 68 })
    expect(ledger.progress.recordedStages).toBe(7)
    expect(ledger.hasContent).toBe(true)
  })

  it('keeps learner-authored notes verbatim and never mutates the session', () => {
    const session = makeSession({
      encounter: {
        stage: 'encounter',
        understanding: '  My first guess\nsecond line  ',
        assumptions: ['  an assumption with spaces  '],
      },
      think: {
        stage: 'think',
        initialPosition: 'Line one\nLine two',
        confidence: 25,
      },
      reflect: {
        stage: 'reflect',
        finalPosition: 'Line one\nLine two, revised',
        finalConfidence: 55,
        transferResponse: '  still thinking… ',
      },
    })
    const snapshot = JSON.parse(JSON.stringify(session))

    const ledger = buildThinkingLedger(session)

    expect(entry(ledger.before, 'understanding', 'text')?.text).toBe('  My first guess\nsecond line  ')
    expect(entry(ledger.before, 'initialPosition', 'text')?.text).toBe('Line one\nLine two')
    expect(entry(ledger.now, 'finalPosition', 'text')?.text).toBe('Line one\nLine two, revised')
    expect(ledger.assumptions.initial).toEqual(['  an assumption with spaces  '])
    expect(ledger.transfer.response).toBe('  still thinking… ')
    expect(session).toEqual(snapshot)
  })

  it('allows an unfinished reflection while keeping earlier thinking visible', () => {
    const session = makeSession({
      encounter: { stage: 'encounter', understanding: 'My initial understanding.' },
      think: { stage: 'think', initialPosition: 'My hypothesis.', confidence: 50 },
      investigate: {
        stage: 'investigate',
        sources: [{ title: 'A source' }],
        notes: [],
      },
    })
    const ledger = buildThinkingLedger(session)

    expect(ledger.hasContent).toBe(true)
    expect(ledger.before.map((item) => item.key)).toEqual([
      'understanding',
      'initialPosition',
      'confidence',
    ])
    expect(ledger.discovered.map((item) => item.key)).toEqual([])
    expect(ledger.now).toEqual([])
    expect(ledger.sources).toHaveLength(1)
    expect(ledger.progress.recordedStages).toBe(3)
    expect(ledger.progress.stages.find((item) => item.stage === 'reflect')?.recorded).toBe(false)
    expect(ledger.confidence).toEqual({ initial: 50, final: '' })
  })
})

describe('Thinking Ledger progress across stages', () => {
  it('records one stage at a time from real learner fields', () => {
    const stageSeeds: Record<StageId, Partial<LearningSession>> = {
      encounter: { encounter: { stage: 'encounter', understanding: 'What I understand.' } },
      think: { think: { stage: 'think', initialPosition: 'My hypothesis.', confidence: '' } },
      attempt: { attempt: { stage: 'attempt', attempt: 'My first attempt.' } },
      investigate: {
        investigate: { stage: 'investigate', sources: [{ title: 'A source' }], notes: [] },
      },
      challenge: {
        challenge: { stage: 'challenge', counterarguments: ['A serious counterargument.'] },
      },
      verify: {
        verify: {
          stage: 'verify',
          claimLabel: 'Supported',
          justification: 'Because the evidence points that way.',
        },
      },
      reflect: {
        reflect: {
          stage: 'reflect',
          finalConfidence: '',
          finalPosition: 'Where I landed.',
        },
      },
    }

    for (const stage of STAGE_ORDER) {
      const progress = getLedgerProgress(makeSession(stageSeeds[stage]))
      expect(progress.stages.find((item) => item.stage === stage)?.recorded).toBe(true)
      expect(progress.recordedStages).toBe(1)
    }
  })

  it('counts records per stage independently', () => {
    const counts = countStageRecords(makeFullSession())
    expect(counts).toEqual({
      encounter: 3,
      think: 4,
      attempt: 2,
      investigate: 3,
      challenge: 2,
      verify: 4,
      reflect: 14,
    })
  })

  it('aligns stage completion marks with the new optional fields', () => {
    const session = makeSession({
      encounter: { stage: 'encounter', understanding: 'My understanding.', confidence: 30 },
    })
    const completion = getStageCompletion(session)

    expect(completion.encounter).toBe(true)
    expect(completion.think).toBe(false)
    expect(getStageCompletion(makeFullSession())).toEqual({
      encounter: true,
      think: true,
      attempt: true,
      investigate: true,
      challenge: true,
      verify: true,
      reflect: true,
    })
  })
})

describe('Thinking Ledger transfer prompt', () => {
  it('prefers the claim, then the topic, then a general prompt', () => {
    expect(getTransferPromptKind(makeFullSession())).toBe('claim')
    expect(getTransferPromptKey('claim')).toBe('ledger.transfer.promptClaim')

    const topicOnly = makeSession({ encounter: { stage: 'encounter', topic: 'Homework' } })
    expect(getTransferPromptKind(topicOnly)).toBe('topic')
    expect(getTransferPromptKey('topic')).toBe('ledger.transfer.promptTopic')

    const empty = makeSession()
    expect(getTransferPromptKind(empty)).toBe('default')
    expect(getTransferPromptKey('default')).toBe('ledger.transfer.promptDefault')
  })

  it('treats a verify claim as the transfer anchor when no encounter claim exists', () => {
    const session = makeSession({
      verify: { stage: 'verify', claim: 'A narrow verified claim.' },
    })
    expect(getTransferPromptKind(session)).toBe('claim')
  })
})
