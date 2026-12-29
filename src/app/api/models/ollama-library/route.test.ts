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
