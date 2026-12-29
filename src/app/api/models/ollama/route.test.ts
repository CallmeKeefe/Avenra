import { GET } from './route'

describe('GET /api/models/ollama', () => {
  const originalFetch = global.fetch

  afterEach(() => {
    global.fetch = originalFetch
    jest.restoreAllMocks()
  })

  it('returns only listed models supported by the Ollama API', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify({
      data: [
        { id: 'gemma4:31b', created: 123, owned_by: 'ollama' },
        { id: 'hidden-model', created: 123, owned_by: 'ollama' },
      ],
      models: [
        { slug: 'gemma4:31b', display_name: 'Gemma 4', visibility: 'list', supported_in_api: true, context_window: 262144, input_modalities: ['text', 'image'], supported_reasoning_levels: [{ effort: 'medium' }], experimental_supported_tools: [] },
        { slug: 'hidden-model', visibility: 'hide', supported_in_api: false },
      ],
    }))) as jest.Mock

    const response = await GET()
    const body = await response.json()

    expect(response.status).toBe(200)
    expect(body.models).toHaveLength(1)
    expect(body.models[0]).toMatchObject({
      id: 'gemma4:31b',
      displayName: 'Gemma 4',
      contextWindow: 262144,
      inputModalities: ['text', 'image'],
      reasoningLevels: ['medium'],
      tools: false,
    })
  })

  it('returns a safe gateway error when the upstream catalogue fails', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response('unavailable', { status: 503 })) as jest.Mock

    const response = await GET()
    const body = await response.json()

    expect(response.status).toBe(502)
    expect(body.error).toContain('HTTP 503')
  })

  it('rejects malformed upstream data', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify({ data: [] }))) as jest.Mock

    const response = await GET()

    expect(response.status).toBe(502)
  })
})
