import {
  BROWSER_MODEL_CATALOG,
  DEFAULT_BROWSER_MODEL_ID,
  filterBrowserModels,
} from '../lib/browser-model-catalog'

describe('browser model catalogue', () => {
  it('contains unique browser model IDs and a valid recommended default', () => {
    const ids = BROWSER_MODEL_CATALOG.map((model) => model.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids).toContain(DEFAULT_BROWSER_MODEL_ID)
    expect(BROWSER_MODEL_CATALOG.find((model) => model.id === DEFAULT_BROWSER_MODEL_ID)?.profile).toBe('balanced')
  })

  it('filters lightweight models and model purpose', () => {
    const fast = filterBrowserModels(BROWSER_MODEL_CATALOG, { profile: 'fast' })
    expect(fast.length).toBeGreaterThan(0)
    expect(fast.every((model) => model.profile === 'fast')).toBe(true)
    expect(filterBrowserModels(BROWSER_MODEL_CATALOG, { query: 'coding' }).map((model) => model.id))
      .toContain('onnx-community/Qwen2.5-Coder-0.5B-Instruct')
  })

  it('filters by approximate size without treating unknown sizes as exact', () => {
    expect(filterBrowserModels(BROWSER_MODEL_CATALOG, { size: 'under500' }).every((model) => model.sizeMB !== null && model.sizeMB < 500)).toBe(true)
    expect(filterBrowserModels(BROWSER_MODEL_CATALOG, { size: 'over1000' }).map((model) => model.id))
      .toContain('onnx-community/Qwen2.5-1.5B-Instruct')
  })

  it('combines search, profile, and size filters', () => {
    const result = filterBrowserModels(BROWSER_MODEL_CATALOG, {
      query: 'Qwen',
      profile: 'coding',
      size: '500to1000',
    })
    expect(result.map((model) => model.id)).toEqual(['onnx-community/Qwen2.5-Coder-0.5B-Instruct'])
  })
})
