import { DEFAULT_COMPANION_PROFILE } from '../lib/companion-preferences'
import { buildLocalCompanionPrompt } from '../lib/local-companion'

describe('local Companion prompt', () => {
  it('includes the Avenra learning mission, inquiry context, and learner language context', () => {
    const prompt = buildLocalCompanionPrompt({
      history: [{ role: 'user', text: 'Tolong bantu saya menilai klaim ini.' }],
      context: { title: 'Media literacy', stage: 'investigate', question: 'Is this source reliable?' },
      preferences: DEFAULT_COMPANION_PROFILE,
      mode: 'independent-first',
      modelId: 'onnx-community/Qwen2.5-0.5B-Instruct',
    })

    expect(prompt).toContain('Coach independent thinking')
    expect(prompt).toContain('seven-stage inquiry context')
    expect(prompt).toContain('Media literacy')
    expect(prompt).toContain('Tolong bantu saya')
    expect(prompt).toContain('independent-first')
    expect(prompt).toContain('Selected local model')
  })

  it('bounds the prompt size and limits conversation history to recent turns', () => {
    const history = Array.from({ length: 20 }, (_, index) => ({
      role: index % 2 === 0 ? 'user' as const : 'assistant' as const,
      text: `Turn ${index} ${'x'.repeat(1600)}`,
    }))
    const prompt = buildLocalCompanionPrompt({
      history,
      preferences: DEFAULT_COMPANION_PROFILE,
      mode: null,
      modelId: 'onnx-community/Qwen2.5-0.5B-Instruct',
    })

    expect(prompt.length).toBeLessThanOrEqual(9000)
    expect(prompt).toContain('Turn 19')
  })

  it('does not instruct the model to fabricate citations or claim web access', () => {
    const prompt = buildLocalCompanionPrompt({
      history: [{ role: 'user', text: 'Find a source for this claim.' }],
      preferences: DEFAULT_COMPANION_PROFILE,
      mode: null,
      modelId: 'onnx-community/Qwen2.5-0.5B-Instruct',
    })
    expect(prompt).toContain('never invent sources')
    expect(prompt).toContain('never invent sources or claim to have browsed')
  })
})
