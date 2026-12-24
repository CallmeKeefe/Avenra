import {
  DETECTIVE_CASES,
  PRACTICE_ITEMS,
  SYNTHETIC_MEDIA_NOTES,
  TECHNIQUES,
  buildDetectiveSessionUpdate,
  buildWorkbenchSessionUpdate,
  createEmptyDetectiveDraft,
  createEmptyWorkbench,
  extractCandidateClaims,
  formatCaseExport,
  formatWorkbenchExport,
  getDetectiveCase,
  getDetectiveSource,
  getTechniqueName,
} from '../lib/media-detective'
import { EVIDENCE_LABELS } from '../types/session'

describe('Media Detective case files', () => {
  it('contains the four required investigations with unique ids', () => {
    expect(DETECTIVE_CASES).toHaveLength(4)
    expect(DETECTIVE_CASES.map((item) => item.id)).toEqual([
      'viral-claim',
      'missing-context',
      'artificial-internet',
      'popular-opinion',
    ])
    expect(getDetectiveCase('missing-context')?.title).toBe('The Missing Context')
    expect(getDetectiveCase('nope')).toBeUndefined()
  })

  it('gives every case sources, evidence, a timeline, techniques and a balanced assessment', () => {
    for (const item of DETECTIVE_CASES) {
      expect(item.premise.length).toBeGreaterThan(60)
      expect(item.investigationQuestion.endsWith('?')).toBe(true)
      expect(item.whatToCheck.length).toBeGreaterThanOrEqual(3)
      expect(item.sourceIds.length).toBeGreaterThanOrEqual(1)
      expect(item.evidence.length).toBeGreaterThanOrEqual(3)
      expect(item.timeline.length).toBeGreaterThanOrEqual(3)
      expect(item.techniquesAtWork.length).toBeGreaterThanOrEqual(2)
      expect(item.assessment.established.length).toBeGreaterThan(0)
      expect(item.assessment.uncertain.length).toBeGreaterThan(0)
      expect(item.assessment.unsupported.length).toBeGreaterThan(0)
      expect(EVIDENCE_LABELS).toContain(item.suggestedLabel)
    }
  })

  it('keeps every citation traceable to a known source', () => {
    for (const item of DETECTIVE_CASES) {
      for (const sourceId of item.sourceIds) {
        expect(getDetectiveSource(sourceId)).toBeDefined()
      }
      for (const card of item.evidence) {
        if (card.sourceId) expect(item.sourceIds).toContain(card.sourceId)
        expect(EVIDENCE_LABELS).toContain(card.label)
      }
      for (const technique of item.techniquesAtWork) {
        expect(getTechniqueName(technique.techniqueId)).toBeDefined()
      }
    }
  })

  it('only publishes https links and leaves unverifiable items without a URL', () => {
    for (const item of DETECTIVE_CASES) {
      for (const sourceId of item.sourceIds) {
        const source = getDetectiveSource(sourceId)
        if (source?.url) expect(source.url.startsWith('https://')).toBe(true)
      }
    }
    expect(getDetectiveSource('bohannon2015')?.url).toBeUndefined()
    expect(getDetectiveSource('allen2020')?.url).toBeUndefined()
  })

  it('treats the Dead Internet hypothesis as a hypothesis', () => {
    const artificial = getDetectiveCase('artificial-internet')
    expect(artificial?.title).toBe('Is the Internet Becoming Artificial?')
    expect(artificial?.assessment.unsupported.join(' ')).toMatch(/most of the internet/i)
    expect(artificial?.premise).toMatch(/hypothesis, not an established fact/i)
  })
})

describe('Manipulation techniques and synthetic media guidance', () => {
  it('documents each technique with a definition, an example and a check', () => {
    expect(TECHNIQUES.length).toBeGreaterThanOrEqual(12)
    const required = [
      'false-expert',
      'misleading-statistics',
      'emotional-framing',
      'cherry-picking',
      'false-dilemma',
      'out-of-context-media',
      'fabricated-authority',
      'polarisation',
      'bandwagon',
      'false-consensus',
      'impersonation',
      'selective-editing',
      'conspiracy-reasoning',
      'ai-impersonation',
    ]
    for (const id of required) {
      expect(getTechniqueName(id)).toBeTruthy()
    }
    expect(new Set(TECHNIQUES.map((technique) => technique.id)).size).toBe(TECHNIQUES.length)
    for (const technique of TECHNIQUES) {
      expect(technique.whatItIs.length).toBeGreaterThan(20)
      expect(technique.example.length).toBeGreaterThan(15)
      expect(technique.whatToCheck.length).toBeGreaterThan(15)
    }
  })

  it('never claims a detector can prove content is synthetic', () => {
    const text = SYNTHETIC_MEDIA_NOTES.map((note) => `${note.title} ${note.body} ${note.check}`).join(' ')
    expect(text).toMatch(/not proof|proves nothing|not sufficient proof|Probabilistic/i)
    expect(text).not.toMatch(/detector proves/i)
  })

  it('includes constructed practice items with reliable and ambiguous examples, not only manipulation', () => {
    expect(PRACTICE_ITEMS.length).toBeGreaterThanOrEqual(6)
    expect(new Set(PRACTICE_ITEMS.map((item) => item.id)).size).toBe(PRACTICE_ITEMS.length)
    expect(PRACTICE_ITEMS.some((item) => item.answer === 'credible')).toBe(true)
    expect(PRACTICE_ITEMS.some((item) => item.answer === 'unclear')).toBe(true)
    for (const item of PRACTICE_ITEMS) {
      expect(item.answer === 'credible' || item.answer === 'unclear' || getTechniqueName(item.answer)).toBeTruthy()
      expect(item.explanation.length).toBeGreaterThan(30)
    }
  })
})

describe('claim extraction', () => {
  it('returns nothing for empty text', () => {
    expect(extractCandidateClaims('')).toEqual([])
    expect(extractCandidateClaims('   \n  ')).toEqual([])
  })

  it('finds claim-like sentences and marks simple cues', () => {
    const text =
      'I think chocolate is nice. A 2015 study proves that dark chocolate helps weight loss by 20%. Does that mean it works? Researchers say the effect is real and will change everything.'
    const claims = extractCandidateClaims(text)
    const joined = claims.map((claim) => claim.text).join(' | ')

    expect(joined).toContain('A 2015 study proves that dark chocolate helps weight loss by 20%.')
    expect(joined).toContain('Researchers say the effect is real and will change everything.')
    expect(joined).not.toContain('Does that mean it works?')
    expect(joined).not.toContain('I think chocolate is nice.')

    const studyClaim = claims.find((claim) => claim.text.includes('2015 study'))
    expect(studyClaim?.cues).toEqual(expect.arrayContaining(['cites a number or authority', 'makes a causal or evidential claim']))
    expect(studyClaim?.score).toBeGreaterThan(0)
  })

  it('falls back to readable sentences when no obvious claim cue is present', () => {
    const claims = extractCandidateClaims('Markets closed early today across the region because of the storm warnings.')
    expect(claims).toHaveLength(1)
    expect(claims[0].text).toContain('Markets closed early today')
    expect(claims[0].score).toBe(0)
  })

  it('is deterministic for the same input', () => {
    const text = 'A new report says 70% of students feel tired. Is that true? Another survey shows the trend is falling.'
    expect(extractCandidateClaims(text)).toEqual(extractCandidateClaims(text))
  })
})

describe('Media Detective session mapping', () => {
  it('maps a case investigation to the shared session model', () => {
    const caseItem = DETECTIVE_CASES[1]
    const draft = {
      ...createEmptyDetectiveDraft(),
      checkedSourceIds: ['huang2024'],
      evidenceNeeded: 'The full abstract and the exact passage in context.',
      evidenceNotes: 'The overall effect was positive; the caveat is not the study result.',
      contextNotes: 'Published October 2024; the post is a constructed example.',
      alternativeExplanation: 'A reader quoted the discussion in good faith without reading the abstract.',
      selectedTechniqueIds: ['cherry-picking'],
      label: 'Contradicted' as const,
      conclusion: 'The meta-analysis did not find that training backfires.',
      reasoning: 'The reported overall effect is positive (d = 0.60), and the caveat is about possible spill-over.',
      uncertainty: 'I have not read the full paper, only the abstract and excerpt provided.',
      confidence: 80,
    }

    const update = buildDetectiveSessionUpdate(caseItem, draft)
    expect(update.origin).toBe('media-detective')
    expect(update.caseId).toBe('missing-context')
    expect(update.title).toBe('The Missing Context')
    expect(update.currentStage).toBe('verify')
    expect(update.encounter?.claim).toBe(caseItem.focalClaim)
    expect(update.encounter?.question).toBe(caseItem.investigationQuestion)
    expect(update.investigate?.sources?.map((source) => source.id)).toContain('huang2024')
    expect(update.investigate?.sources?.[0].url).toBe('https://doi.org/10.1177/00936502241288103')
    expect(update.investigate?.investigableQuestions).toEqual(['The full abstract and the exact passage in context.'])
    expect(update.verify?.claimLabel).toBe('Contradicted')
    expect(update.verify?.justification).toBe(draft.reasoning)
    expect(update.reflect?.finalPosition).toBe(draft.conclusion)
    expect(update.reflect?.finalConfidence).toBe(80)
    expect(update.reflect?.remainingUncertainty).toBe(draft.uncertainty)
    expect(update.challenge?.alternativeExplanations).toEqual([draft.alternativeExplanation])

    const notes = update.investigate?.notes ?? []
    expect(notes.some((note) => note.label === 'Evidence notes' && note.content === draft.evidenceNotes)).toBe(true)
    expect(notes.some((note) => note.label === 'Date and context')).toBe(true)
    expect(notes.some((note) => note.label === 'Which techniques might be at work' && note.content === 'Cherry-picking')).toBe(true)
  })

  it('omits unselected labels and empty fields', () => {
    const update = buildDetectiveSessionUpdate(DETECTIVE_CASES[0], createEmptyDetectiveDraft())
    expect(update.verify?.claimLabel).toBeUndefined()
    expect(update.verify?.claim).toBe(DETECTIVE_CASES[0].focalClaim)
    expect(update.investigate?.investigableQuestions).toEqual([])
    expect(update.challenge?.alternativeExplanations).toEqual([])
    expect(update.reflect?.remainingUncertainty).toBeUndefined()
    expect(update.investigate?.notes).toEqual([])
  })

  it('keeps the focal claim verbatim even when it is a question of wording', () => {
    const caseItem = DETECTIVE_CASES[2]
    const update = buildDetectiveSessionUpdate(caseItem, createEmptyDetectiveDraft())
    expect(update.encounter?.claim).toBe(caseItem.focalClaim)
    expect(update.verify?.claim).toBe(caseItem.focalClaim)
  })
})

describe('Claim workbench mapping and exports', () => {
  const filled = {
    ...createEmptyWorkbench(),
    pastedText: 'A viral post claims a study proved something. The linked page does not exist.',
    focalClaim: 'A study proved the new drink triples memory.',
    evidenceNeeded: 'The original study and its sample size. No traceable original study was given.',
    sourceFound: '',
    sourceUrl: '',
    corroboration: 'No independent source reports it.',
    contextAndDate: 'The post has no date; the account is three days old.',
    manipulationNotes: 'May be using a fabricated authority.',
    alternativeExplanation: 'A mistranslation of a small pilot.',
    label: 'Insufficient Evidence' as const,
    reasoning: 'I could not find any original study or independent report.',
    unresolved: 'I have not checked whether the drink is sold by the same account.',
  }

  it('builds a session with an honest, mostly empty final position', () => {
    const update = buildWorkbenchSessionUpdate(filled)
    expect(update.origin).toBe('media-detective')
    expect(update.caseId).toBeUndefined()
    expect(update.title).toBe(filled.focalClaim)
    expect(update.encounter?.claim).toBe(filled.focalClaim)
    expect(update.verify?.claimLabel).toBe('Insufficient Evidence')
    expect(update.verify?.justification).toBe(filled.reasoning)
    expect(update.reflect?.finalPosition).toBe('')
    expect(update.reflect?.remainingUncertainty).toBe(filled.unresolved)
    expect(update.investigate?.sources).toEqual([])
    expect(update.investigate?.notes?.length).toBe(4)
  })

  it('adds a source only when the learner provides one', () => {
    const update = buildWorkbenchSessionUpdate({
      ...filled,
      sourceFound: 'Local newspaper report',
      sourceUrl: 'https://example.org/report',
    })
    expect(update.investigate?.sources).toEqual([
      { title: 'Local newspaper report', url: 'https://example.org/report' },
    ])
  })

  it('exports a plain-text summary that states Avenra does not verify claims', () => {
    const text = formatWorkbenchExport(filled, '2026-12-24T00:00:00.000Z')
    expect(text).toContain('Claim under investigation: A study proved the new drink triples memory.')
    expect(text).toContain('Evidence label: Insufficient Evidence')
    expect(text).toContain('Recorded: 2026-12-24T00:00:00.000Z')
    expect(text).toContain('Avenra does not verify claims.')

    const caseText = formatCaseExport(
      DETECTIVE_CASES[0],
      { ...createEmptyDetectiveDraft(), label: 'Insufficient Evidence', conclusion: 'The study was a hoax.' },
      '2026-12-24T00:00:00.000Z'
    )
    expect(caseText).toContain('Avenra — Media Detective: The Viral Claim')
    expect(caseText).toContain('My conclusion: The study was a hoax.')
    expect(caseText).toContain('Avenra does not verify claims.')
  })
})
