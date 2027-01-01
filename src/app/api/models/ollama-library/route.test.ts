import { GET } from './route'

describe('GET /api/models/ollama-library', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('parses live model cards and declared capabilities', async () => {
    const html = `
      <div data-result-count="1" data-has-more="false"></div>
      <ul role="list">
        <li>
          <a href="https://ollama.com/library/qwen3.8">
            <h2 title="qwen3.8"><span>qwen3.8</span></h2>
            <span title="Updated December 15, 2026">1w</span>
            <div class="order-last mt-3"><span>vision</span><span>tools</span><span>thinking</span></div>
            <p>Qwen model for coding &amp; research.</p>
            <span title="9,822,481 downloads">9.8M</span>
            <span>13 tags</span>
            <span class="inline-flex items-center rounded-md bg-[#ddf4ff]">27b</span>
          </a>
        </li>
      </ul>
    `
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(html))

    const response = await GET(new Request('https://avenra.test/api/models/ollama-library?search=qwen'))
    const body = await response.json()

    expect(response.status).toBe(200)
    expect(body.models).toHaveLength(1)
    expect(body.models[0]).toMatchObject({
      id: 'qwen3.8',
      capabilities: ['vision', 'tools', 'thinking'],
      description: 'Qwen model for coding & research.',
      downloads: 9822481,
      tagCount: 13,
      parameterSizes: ['27b'],
      url: 'https://ollama.com/library/qwen3.8',
    })
  })

  it('parses current Ollama markup with relative library links and flexible size-tag spacing', async () => {
    const html = `
      <div data-result-count="1" data-has-more="true"></div>
      <ul role="list" class="overflow-hidden rounded-3xl border-[0.5px] border-line">
        <li class="border-t-[0.5px] border-line first:border-t-0">
          <a href="/library/llama3.1" class="group grid grid-cols-1">
            <div class="flex min-w-0 items-baseline gap-2.5">
              <h2 class="min-w-0 truncate" title="llama3.1"><span>llama3.1</span></h2>
              <span class="flex-none" title="Updated November 30, 2024">2y</span>
            </div>
            <div class="order-last mt-3 flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center rounded-md">tools</span>
            </div>
            <p>Llama 3.1 is a model with 8B, 70B and 405B parameter sizes.</p>
            <span title="122,339,266 downloads">122.3M</span>
            <span>93 tags</span>
            <span  class="inline-flex items-center rounded-md bg-[#ddf4ff] px-2 py-0.5">8b</span>
            <span  class="inline-flex items-center rounded-md bg-[#ddf4ff] px-2 py-0.5">70b</span>
            <span  class="inline-flex items-center rounded-md bg-[#ddf4ff] px-2 py-0.5">405b</span>
          </a>
        </li>
      </ul>
    `
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(html))

    const response = await GET(new Request('https://avenra.test/api/models/ollama-library?search=llama'))
    const body = await response.json()

    expect(response.status).toBe(200)
    expect(body).toMatchObject({ hasMore: true, resultCount: 1 })
    expect(body.models[0]).toMatchObject({
      id: 'llama3.1',
      capabilities: ['tools'],
      description: 'Llama 3.1 is a model with 8B, 70B and 405B parameter sizes.',
      downloads: 122339266,
      tagCount: 93,
      parameterSizes: ['8b', '70b', '405b'],
      url: 'https://ollama.com/library/llama3.1',
    })
  })

  it('rejects model-card links outside the Ollama Library origin', async () => {
    const html = `
      <div data-result-count="1" data-has-more="false"></div>
      <ul role="list">
        <li><a href="https://example.com/library/fake"><h2 title="fake">fake</h2></a></li>
      </ul>
    `
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(html))

    const response = await GET(new Request('https://avenra.test/api/models/ollama-library?search=fake'))
    const body = await response.json()

    expect(response.status).toBe(502)
    expect(body.models).toBeUndefined()
    expect(body.error).toContain('temporarily unavailable')
  })

  it('validates search length before making an upstream request', async () => {
    const fetchMock = jest.spyOn(globalThis, 'fetch')
    const response = await GET(new Request(`https://avenra.test/api/models/ollama-library?search=${'x'.repeat(101)}`))

    expect(response.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('fails closed if the upstream HTML changes unexpectedly', async () => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('<div data-result-count="1" data-has-more="false"></div><html><body>new page layout</body></html>'))

    const response = await GET(new Request('https://avenra.test/api/models/ollama-library?search=qwen'))
    const body = await response.json()

    expect(response.status).toBe(502)
    expect(body.error).toContain('temporarily unavailable')
  })
})
