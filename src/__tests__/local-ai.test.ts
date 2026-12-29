import {
  discoverLocalModels,
  LocalAiError,
  normalizeLocalBaseUrl,
  readLocalTextFile,
  streamLocalChat,
} from '../lib/local-ai'

function jsonResponse(value: unknown, status = 200): Response {
  return new Response(JSON.stringify(value), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function streamResponse(chunks: string[], status = 200): Response {
  const encoder = new TextEncoder()
  return new Response(
    new ReadableStream<Uint8Array>({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(encoder.encode(chunk))
        controller.close()
      },
    }),
    { status }
  )
}

describe('local runtime endpoint policy', () => {
  it('uses provider-specific loopback defaults', () => {
    expect(normalizeLocalBaseUrl('ollama')).toBe('http://127.0.0.1:11434')
    expect(normalizeLocalBaseUrl('lm-studio')).toBe('http://127.0.0.1:1234')
  })

  it.each([
    'https://example.com',
    'http://192.168.1.20:11434',
    'http://localhost:11434/admin',
    'http://user:pass@localhost:11434',
    'file:///tmp/model',
    'http://localhost:11434?proxy=1',
  ])('rejects unsafe endpoint %s', (endpoint) => {
    expect(() => normalizeLocalBaseUrl('ollama', endpoint)).toThrow(LocalAiError)
  })

  it('accepts explicitly configured loopback origins', () => {
    expect(normalizeLocalBaseUrl('ollama', 'http://localhost:11434/')).toBe('http://localhost:11434')
    expect(normalizeLocalBaseUrl('lm-studio', 'http://[::1]:1234')).toBe('http://[::1]:1234')
  })
})

describe('local runtime discovery', () => {
  it('parses installed Ollama model tags', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      jsonResponse({ models: [{ name: 'qwen3:0.6b', size: 400_000_000 }, { model: 'llama3.2:1b' }] })
    )

    await expect(discoverLocalModels({ provider: 'ollama' }, fetcher)).resolves.toEqual([
      { id: 'qwen3:0.6b', provider: 'ollama' },
      { id: 'llama3.2:1b', provider: 'ollama' },
    ])
    expect(fetcher).toHaveBeenCalledWith(
      'http://127.0.0.1:11434/api/tags',
      expect.objectContaining({ credentials: 'omit', cache: 'no-store', mode: 'cors' })
    )
  })

  it('parses LM Studio OpenAI-compatible model listings and keeps the token in the request only', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      jsonResponse({ data: [{ id: 'local-model', owned_by: 'user' }] })
    )

    await expect(
      discoverLocalModels(
        { provider: 'lm-studio', apiToken: 'temporary-token' },
        fetcher
      )
    ).resolves.toEqual([{ id: 'local-model', provider: 'lm-studio', ownedBy: 'user' }])
    expect(fetcher.mock.calls[0][1]?.headers).toEqual({
      Accept: 'application/json',
      Authorization: 'Bearer temporary-token',
    })
  })

  it('reports a clear unavailable error for a stopped runtime', async () => {
    const fetcher = jest.fn().mockRejectedValue(new TypeError('Failed to fetch'))
    await expect(discoverLocalModels({ provider: 'ollama' }, fetcher)).rejects.toMatchObject({
      code: 'unavailable',
    })
  })

  it('rejects malformed provider responses', async () => {
    await expect(
      discoverLocalModels({ provider: 'ollama' }, jest.fn().mockResolvedValue(jsonResponse({})))
    ).rejects.toMatchObject({ code: 'invalid_response' })
  })
})

describe('local inference', () => {
  it('streams Ollama NDJSON content from the local endpoint', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      streamResponse([
        '{"message":{"role":"assistant","content":"Think "},"done":false}\n',
        '{"message":{"role":"assistant","content":"carefully."},"done":true}\n',
      ])
    )
    const chunks: string[] = []

    await streamLocalChat(
      { provider: 'ollama' },
      'qwen3:0.6b',
      [{ role: 'user', content: 'How should I test a claim?' }],
      (chunk) => chunks.push(chunk),
      fetcher
    )

    expect(chunks.join('')).toBe('Think carefully.')
    expect(fetcher).toHaveBeenCalledWith(
      'http://127.0.0.1:11434/api/chat',
      expect.objectContaining({
        method: 'POST',
        credentials: 'omit',
        body: expect.stringContaining('"model":"qwen3:0.6b"'),
      })
    )
  })

  it('streams LM Studio SSE deltas', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      streamResponse([
        'data: {"choices":[{"delta":{"content":"Check "}}]}\n',
        'data: {"choices":[{"delta":{"content":"the evidence."}}]}\n',
        'data: [DONE]\n',
      ])
    )
    const chunks: string[] = []

    await streamLocalChat(
      { provider: 'lm-studio' },
      'local-model',
      [{ role: 'user', content: 'What is a source limitation?' }],
      (chunk) => chunks.push(chunk),
      fetcher
    )

    expect(chunks.join('')).toBe('Check the evidence.')
    expect(fetcher).toHaveBeenCalledWith(
      'http://127.0.0.1:1234/v1/chat/completions',
      expect.objectContaining({ method: 'POST' })
    )
  })

  it('rejects an untrusted remote endpoint before making a request', async () => {
    const fetcher = jest.fn()
    await expect(
      streamLocalChat(
        { provider: 'ollama', baseUrl: 'https://attacker.example' },
        'model',
        [{ role: 'user', content: 'hello' }],
        jest.fn(),
        fetcher
      )
    ).rejects.toMatchObject({ code: 'invalid_endpoint' })
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('bounds message count and size before sending', async () => {
    const fetcher = jest.fn()
    await expect(
      streamLocalChat(
        { provider: 'ollama' },
        'model',
        [{ role: 'user', content: 'x'.repeat(12_001) }],
        jest.fn(),
        fetcher
      )
    ).rejects.toMatchObject({ code: 'request_failed' })
    expect(fetcher).not.toHaveBeenCalled()
  })
})

describe('user-selected local text import', () => {
  it('reads selected Markdown and text files without persisting them', async () => {
    const file = {
      name: 'lesson-notes.md',
      size: 24,
      text: async () => '# Notes\\nA claim needs evidence.',
    }
    await expect(readLocalTextFile(file)).resolves.toEqual({
      name: 'lesson-notes.md',
      text: '# Notes\\nA claim needs evidence.',
      sizeBytes: 24,
    })
  })

  it('rejects unsupported formats and oversized files', async () => {
    await expect(
      readLocalTextFile({ name: 'page.html', size: 10, text: async () => '<script />' })
    ).rejects.toMatchObject({ code: 'request_failed' })
    await expect(
      readLocalTextFile({ name: 'large.txt', size: 65_537, text: async () => 'x' })
    ).rejects.toMatchObject({ code: 'request_failed' })
  })

  it('rejects empty and overlong text', async () => {
    await expect(
      readLocalTextFile({ name: 'empty.txt', size: 0, text: async () => '   ' })
    ).rejects.toMatchObject({ code: 'request_failed' })
    await expect(
      readLocalTextFile({ name: 'long.md', size: 20, text: async () => 'x'.repeat(12_001) })
    ).rejects.toMatchObject({ code: 'request_failed' })
  })
})
