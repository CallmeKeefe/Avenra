import {
  MODEL_CATALOG,
  estimateCompatibility,
  estimatedMemoryGb,
  filterModels,
  getDefaultVariant,
  sizeBandFor,
  type ModelEntry,
} from '../lib/models/catalog'

const sample: ModelEntry[] = [
  MODEL_CATALOG.find((model) => model.id === 'llama3.2')!,
  MODEL_CATALOG.find((model) => model.id === 'gpt-oss')!,
  MODEL_CATALOG.find((model) => model.id === 'nomic-embed-text')!,
]

describe('Model catalog integrity', () => {
  it('has unique model ids and at least ten reference entries', () => {
    const ids = MODEL_CATALOG.map((model) => model.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(MODEL_CATALOG.length).toBeGreaterThanOrEqual(10)
  })

  it('gives every model variants, a default variant and a source link', () => {
    for (const model of MODEL_CATALOG) {
      expect(model.variants.length).toBeGreaterThan(0)
      const defaultVariant = getDefaultVariant(model)
      expect(defaultVariant).toBeDefined()
      expect(model.sourceUrl).toMatch(/^https:\/\/ollama\.com\/library\//)
      expect(model.tasks.length).toBeGreaterThan(0)
    }
  })

  it('keeps vision and audio capabilities consistent with task tags', () => {
    for (const model of MODEL_CATALOG) {
      expect(model.tasks.includes('vision')).toBe(model.vision)
      expect(model.tasks.includes('audio')).toBe(model.audio)
    }
  })
})

describe('filterModels', () => {
  it('returns every model when no filters are set', () => {
    expect(filterModels(sample, {})).toHaveLength(3)
    expect(filterModels(sample, { capability: 'all', size: 'all', query: '  ' })).toHaveLength(3)
  })

  it('filters by capability tag', () => {
    expect(filterModels(sample, { capability: 'embedding' }).map((model) => model.id)).toEqual([
      'nomic-embed-text',
    ])
    expect(filterModels(sample, { capability: 'reasoning' }).map((model) => model.id)).toEqual(['gpt-oss'])
  })

  it('filters by download size band', () => {
    expect(filterModels(sample, { size: 'small' }).map((model) => model.id)).toEqual([
      'llama3.2',
      'nomic-embed-text',
    ])
    expect(filterModels(sample, { size: 'large' }).map((model) => model.id)).toEqual(['gpt-oss'])
  })

  it('searches across name, family, provider and summary with multiple terms', () => {
    expect(filterModels(sample, { query: 'meta 3b' }).map((model) => model.id)).toEqual(['llama3.2'])
    expect(filterModels(sample, { query: 'openai reasoning' }).map((model) => model.id)).toEqual(['gpt-oss'])
    expect(filterModels(sample, { query: 'nothing-matches' })).toHaveLength(0)
  })

  it('combines capability, size and search', () => {
    expect(filterModels(sample, { query: 'llama', capability: 'tools', size: 'small' })).toHaveLength(1)
    expect(filterModels(sample, { query: 'llama', capability: 'vision' })).toHaveLength(0)
  })
})

describe('size and compatibility helpers', () => {
  it('assigns size bands at the documented boundaries', () => {
    expect(sizeBandFor(0.27)).toBe('small')
    expect(sizeBandFor(4)).toBe('small')
    expect(sizeBandFor(4.1)).toBe('medium')
    expect(sizeBandFor(12)).toBe('medium')
    expect(sizeBandFor(12.1)).toBe('large')
  })

  it('returns unknown compatibility without a memory estimate', () => {
    expect(estimateCompatibility(sample[0], undefined)).toBe('unknown')
    expect(estimateCompatibility(sample[0], null)).toBe('unknown')
    expect(estimateCompatibility(sample[0], 0)).toBe('unknown')
  })

  it('estimates fit from memory with working overhead', () => {
    // llama3.2 default is 2.0 GB -> needs ~3.4 GB by the rough formula
    expect(estimateCompatibility(sample[0], 8)).toBe('may-fit')
    expect(estimateCompatibility(sample[0], 2)).toBe('too-large')
    // gpt-oss 20b is 14 GB -> needs ~17.8 GB
    expect(estimateCompatibility(sample[1], 8)).toBe('too-large')
    expect(estimateCompatibility(sample[1], 32)).toBe('may-fit')
  })

  it('computes the displayed memory suggestion', () => {
    expect(estimatedMemoryGb(sample[0])).toBe(Math.ceil(2 * 1.2 + 1))
  })
})
