import { GET } from './route'

describe('GET /api/models/huggingface', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('returns model metadata and an opaque next-page cursor', async () => {
    const models = [{
      id: 'onnx-community/Qwen2.5-0.5B-Instruct',
      pipeline_tag: 'text-generation',
      library_name: 'transformers.js',
      downloads: 1234,
      likes: 12,
      lastModified: '2026-12-28T00:00:00Z',
      tags: ['license:apache-2.0', 'onnx'],
      safetensors: { total: 456 },
    }]
    const next = 'https://huggingface.co/api/models?search=qwen&limit=30&cursor=opaque%2Bcursor'
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify(models), {
      headers: { Link: `<${next}>; rel="next"` },
    }))

    const response = await GET(new Request('https://avenra.test/api/models/huggingface?search=qwen'))
    const body = await response.json()

    expect(response.status).toBe(200)
    expect(body.models).toEqual(models)
    expect(body.nextCursor).toBe('opaque+cursor')
  })

  it('rejects an invalid upstream pagination origin', async () => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify([{ id: 'test/model' }]), {
      headers: { Link: '<https://attacker.example/api/models?cursor=x>; rel="next"' },
    }))

    const response = await GET(new Request('https://avenra.test/api/models/huggingface'))
    const body = await response.json()

    expect(response.status).toBe(502)
    expect(body.error).toContain('temporarily unavailable')
  })

  it('validates search and cursor lengths before requesting the Hub', async () => {
    const fetchMock = jest.spyOn(globalThis, 'fetch')
    const tooLongSearch = await GET(new Request(`https://avenra.test/api/models/huggingface?search=${'x'.repeat(101)}`))
    const tooLongCursor = await GET(new Request(`https://avenra.test/api/models/huggingface?cursor=${'x'.repeat(4097)}`))

    expect(tooLongSearch.status).toBe(400)
    expect(tooLongCursor.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('returns a safe error for malformed upstream data', async () => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ models: [] })))

    const response = await GET(new Request('https://avenra.test/api/models/huggingface'))
    const body = await response.json()

    expect(response.status).toBe(502)
    expect(body.error).toContain('unexpected model-list response')
  })
})
