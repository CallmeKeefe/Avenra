import { LEGAL_CONTENT, type LegalDocument } from '../lib/legal'

function getDocumentText(document: LegalDocument): string {
  return document.sections
    .flatMap((section) => [...(section.paragraphs ?? []), ...(section.bullets ?? [])])
    .join(' ')
}

describe('V1 privacy and AI disclosures', () => {
  it.each(['en', 'id'] as const)('explains the local Companion flow in %s', (language) => {
    const privacy = getDocumentText(LEGAL_CONTENT[language].privacy)
    const terms = getDocumentText(LEGAL_CONTENT[language].terms)

    expect(privacy).toMatch(/Web Worker/)
    expect(privacy).toContain('jsDelivr')
    expect(privacy).toContain('Hugging Face')
    expect(privacy).toMatch(/HTTP 410/)
    expect(terms).toMatch(/Web Worker/)
    expect(terms).toContain('Hugging Face')
  })

  it('does not describe V1 Companion prompts as hosted AI Gateway requests', () => {
    for (const language of ['en', 'id'] as const) {
      const privacy = getDocumentText(LEGAL_CONTENT[language].privacy)
      const terms = getDocumentText(LEGAL_CONTENT[language].terms)
      const combined = `${privacy} ${terms}`

      expect(combined).not.toContain('Vercel AI Gateway')
      expect(combined).not.toContain('configured external AI provider')
      expect(combined).not.toContain('configured AI provider')
    }
  })

  it('discloses that browser-model downloads contact their upstream hosts', () => {
    for (const language of ['en', 'id'] as const) {
      const privacy = getDocumentText(LEGAL_CONTENT[language].privacy)
      expect(privacy).toContain('jsDelivr')
      expect(privacy).toContain('Hugging Face')
    }
  })
})
