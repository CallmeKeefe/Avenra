import { POST } from '../app/api/companion/route'
import en from '../lib/i18n/dictionaries/en.json'
import id from '../lib/i18n/dictionaries/id.json'
import enExtra from '../lib/i18n/dictionaries/en.extra.json'
import idExtra from '../lib/i18n/dictionaries/id.extra.json'

describe('V1 hosted Companion endpoint boundary', () => {
  it('does not expose hosted AI inference in V1', async () => {
    const response = await POST()
    expect(response.status).toBe(410)
    await expect(response.json()).resolves.toMatchObject({ error: 'disabled_for_v1' })
    expect(response.headers.get('cache-control')).toBe('no-store')
  })
})


describe('V1 Companion user-facing disclosure', () => {
  it('keeps both languages aligned with the browser-local runtime', () => {
    const visibleCopy = [
      en.preferencesPage.storageBody,
      en.preferencesPage.privacyBody,
      en.preferencesPage.aiBody,
      en.about.privacyBody,
      en.about.aiUsageBody,
      en.thinkPage.aiNote,
      enExtra.settings.companionBody,
      enExtra.settings.privacyBody,
      enExtra.ledger.companion.body,
      id.preferencesPage.storageBody,
      id.preferencesPage.privacyBody,
      id.preferencesPage.aiBody,
      id.about.privacyBody,
      id.about.aiUsageBody,
      id.thinkPage.aiNote,
      idExtra.settings.companionBody,
      idExtra.settings.privacyBody,
      idExtra.ledger.companion.body,
    ].join('\n')

    expect(en.preferencesPage.aiBody).toContain('browser Web Worker')
    expect(en.preferencesPage.aiBody).toContain('HTTP 410')
    expect(id.preferencesPage.aiBody).toContain('Web Worker peramban')
    expect(id.preferencesPage.aiBody).toContain('HTTP 410')
    expect(visibleCopy).not.toMatch(/Vercel AI Gateway|HTTP 403|configured external AI provider|configured AI provider/i)
  })

  it('distinguishes the curated browser catalogue from separately installed local runtimes', () => {
    expect(enExtra.settings.modelsNote).toContain('Selected Hugging Face ONNX text models')
    expect(enExtra.settings.modelsNote).toContain('Ollama and LM Studio require separate installation')
    expect(idExtra.settings.modelsNote).toContain('Model teks Hugging Face ONNX tertentu')
    expect(idExtra.settings.modelsNote).toContain('Ollama dan LM Studio perlu dipasang secara terpisah')
  })
})
