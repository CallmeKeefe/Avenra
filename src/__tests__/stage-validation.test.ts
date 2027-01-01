import { canCompleteInvestigate, canCompleteVerify } from '@/lib/stage-validation'

describe('canCompleteInvestigate', () => {
  const question = 'Where is the original announcement?'
  const notes = [{ content: 'No official source was found; the author and date remain unknown.' }]

  it('allows a real source with a title or URL', () => {
    expect(canCompleteInvestigate({
      sources: [{ title: 'Official notice' }],
    })).toBe(true)
    expect(canCompleteInvestigate({
      sources: [{ url: 'https://school.example/notice' }],
    })).toBe(true)
  })

  it('does not allow an empty investigation to continue', () => {
    expect(canCompleteInvestigate({ sources: [] })).toBe(false)
    expect(canCompleteInvestigate({
      sources: [],
      noRelevantSourcesFound: true,
      questions: ['  '],
      notes,
    })).toBe(false)
  })

  it('allows an explicit no-source outcome only with a question and working note', () => {
    expect(canCompleteInvestigate({
      sources: [],
      noRelevantSourcesFound: true,
      questions: [question],
      notes,
    })).toBe(true)
  })

  it('rejects a no-source outcome if either the question or note is missing', () => {
    expect(canCompleteInvestigate({
      sources: [],
      noRelevantSourcesFound: true,
      questions: [question],
      notes: [],
    })).toBe(false)
    expect(canCompleteInvestigate({
      sources: [],
      noRelevantSourcesFound: true,
      questions: [],
      notes,
    })).toBe(false)
  })
})

describe('canCompleteVerify', () => {
  const justification = 'No reliable, dated source was found to assess the claim.'
  const sourcesVerified = ['Official school channel checked; no announcement was found.']

  it('requires a label and reasoning', () => {
    expect(canCompleteVerify({ justification })).toBe(false)
    expect(canCompleteVerify({ claimLabel: 'Insufficient Evidence' })).toBe(false)
  })

  it('allows a checked source with any evidence label', () => {
    expect(canCompleteVerify({
      claimLabel: 'Supported',
      justification: 'The official source confirms the narrow claim.',
      sourcesVerified,
    })).toBe(true)
  })

  it('allows an explicit no-source outcome only for Insufficient Evidence', () => {
    expect(canCompleteVerify({
      claimLabel: 'Insufficient Evidence',
      justification,
      noSourcesVerified: true,
    })).toBe(true)
    expect(canCompleteVerify({
      claimLabel: 'Supported',
      justification,
      noSourcesVerified: true,
    })).toBe(false)
  })

  it('does not allow an empty source list without an explicit no-source acknowledgement', () => {
    expect(canCompleteVerify({
      claimLabel: 'Insufficient Evidence',
      justification,
      sourcesVerified: [],
    })).toBe(false)
  })
})
