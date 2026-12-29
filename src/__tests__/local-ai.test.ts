import {
  discoverLocalModels,
  downloadLmStudioModel,
  downloadOllamaModel,
  LocalAiError,
  normalizeLocalBaseUrl,
  readLocalTextFile,
  validateLmStudioModelReference,
  validateOllamaModelReference,
  streamLocalChat,
  streamHuggingFaceMcpSearch,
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
      jsonResponse({ models: [{ key: 'local-model', publisher: 'user', size_bytes: 123 }] })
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

  it('falls back to the OpenAI-compatible model list on older LM Studio versions', async () => {
    const fetcher = jest
      .fn()
      .mockResolvedValueOnce(jsonResponse({ message: 'not found' }, 404))
      .mockResolvedValueOnce(jsonResponse({ data: [{ id: 'older-model', owned_by: 'local' }] }))

    await expect(discoverLocalModels({ provider: 'lm-studio' }, fetcher)).resolves.toEqual([
      { id: 'older-model', provider: 'lm-studio', ownedBy: 'local' },
    ])
    expect(fetcher).toHaveBeenNthCalledWith(1, 'http://127.0.0.1:1234/api/v1/models', expect.any(Object))
    expect(fetcher).toHaveBeenNthCalledWith(2, 'http://127.0.0.1:1234/v1/models', expect.any(Object))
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
      text: async () => '# Notes\nA claim needs evidence.',
    }
    await expect(readLocalTextFile(file)).resolves.toEqual({
      name: 'lesson-notes.md',
      text: '# Notes\nA claim needs evidence.',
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

describe('local model download references', () => {
  it('accepts Ollama model identifiers but not arbitrary URLs', () => {
    expect(validateOllamaModelReference('qwen3:0.6b')).toBe('qwen3:0.6b')
    expect(() => validateOllamaModelReference('https://example.com/model')).toThrow(LocalAiError)
  })

  it('accepts LM Studio catalogue IDs and exact Hugging Face repository URLs', () => {
    expect(validateLmStudioModelReference('ibm/granite-4-micro')).toBe('ibm/granite-4-micro')
    expect(validateLmStudioModelReference('https://huggingface.co/lmstudio-community/model-GGUF')).toBe(
      'https://huggingface.co/lmstudio-community/model-GGUF'
    )
  })

  it.each([
    'http://huggingface.co/owner/model',
    'https://huggingface.co.evil.example/owner/model',
    'https://huggingface.co/owner/model/tree/main',
    'https://huggingface.co/owner/model?token=secret',
    'https://example.com/owner/model',
  ])('rejects unsafe Hugging Face model reference %s', (value) => {
    expect(() => validateLmStudioModelReference(value)).toThrow(LocalAiError)
  })
})

describe('local model downloads', () => {
  it('streams Ollama pull progress and requires a success event', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      streamResponse([
        '{"status":"pulling manifest"}\n',
        '{"status":"downloading","completed":50,"total":100}\n',
        '{"status":"success"}\n',
      ])
    )
    const progress: string[] = []

    await downloadOllamaModel(
      { provider: 'ollama' },
      'qwen3:0.6b',
      (event) => progress.push(event.status),
      fetcher
    )

    expect(progress).toEqual(['pulling manifest', 'downloading', 'success'])
    expect(fetcher).toHaveBeenCalledWith(
      'http://127.0.0.1:11434/api/pull',
      expect.objectContaining({
        method: 'POST',
        credentials: 'omit',
        body: JSON.stringify({ model: 'qwen3:0.6b', stream: true }),
      })
    )
  })

  it('downloads a Hugging Face repository through the LM Studio API and polls completion', async () => {
    const fetcher = jest
      .fn()
      .mockResolvedValueOnce(
        jsonResponse({ job_id: 'job_test_1', status: 'downloading', total_size_bytes: 1000 })
      )
      .mockResolvedValueOnce(
        jsonResponse({
          job_id: 'job_test_1',
          status: 'completed',
          downloaded_bytes: 1000,
          total_size_bytes: 1000,
        })
      )
    const progress: string[] = []

    await downloadLmStudioModel(
      { provider: 'lm-studio', apiToken: 'temporary-token' },
      'https://huggingface.co/lmstudio-community/model-GGUF',
      'Q4_K_M',
      (event) => progress.push(event.status),
      fetcher,
      undefined,
      0
    )

    expect(progress).toEqual(['downloading', 'completed'])
    expect(fetcher).toHaveBeenNthCalledWith(
      1,
      'http://127.0.0.1:1234/api/v1/models/download',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({ Authorization: 'Bearer temporary-token' }),
        body: JSON.stringify({
          model: 'https://huggingface.co/lmstudio-community/model-GGUF',
          quantization: 'Q4_K_M',
        }),
      })
    )
    expect(fetcher).toHaveBeenNthCalledWith(
      2,
      'http://127.0.0.1:1234/api/v1/models/download/status/job_test_1',
      expect.objectContaining({ method: 'GET' })
    )
  })

  it('returns immediately when LM Studio reports an existing model', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      jsonResponse({ status: 'already_downloaded' })
    )
    await expect(
      downloadLmStudioModel(
        { provider: 'lm-studio' },
        'publisher/model',
        undefined,
        jest.fn(),
        fetcher,
        undefined,
        0
      )
    ).resolves.toBeUndefined()
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('does not make a request for an untrusted Hugging Face URL', async () => {
    const fetcher = jest.fn()
    await expect(
      downloadLmStudioModel(
        { provider: 'lm-studio' },
        'https://attacker.example/model/repo',
        undefined,
        jest.fn(),
        fetcher
      )
    ).rejects.toMatchObject({ code: 'model_not_found' })
    expect(fetcher).not.toHaveBeenCalled()
  })
})

describe('restricted Hugging Face MCP bridge through LM Studio', () => {
  it('uses only the public model_search tool and streams real MCP events', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      streamResponse([
        'event: chat.start\\n',
        'data: {"type":"chat.start","model_instance_id":"local-model"}\\n\\n',
        'event: tool_call.start\\n',
        'data: {"type":"tool_call.start","tool":"model_search","provider_info":{"type":"ephemeral_mcp","server_label":"huggingface"}}\\n\\n',
        'event: tool_call.success\\n',
        'data: {"type":"tool_call.success","tool":"model_search","output":"public model results","provider_info":{"type":"ephemeral_mcp","server_label":"huggingface"}}\\n\\n',
        'event: message.delta\\n',
        'data: {"type":"message.delta","content":"Found public models."}\\n\\n',
        'event: chat.end\\n',
        'data: {"type":"chat.end","result":{"output":[]}}\\n\\n',
      ])
    )
    const events: string[] = []

    await streamHuggingFaceMcpSearch(
      { provider: 'lm-studio', apiToken: 'temporary-token' },
      'local-model',
      'small multilingual text models',
      (event) => events.push(event.type),
      fetcher
    )

    expect(events).toEqual([
      'chat.start',
      'tool_call.start',
      'tool_call.success',
      'message.delta',
      'chat.end',
    ])
    const request = fetcher.mock.calls[0][1]
    const body = JSON.parse(request.body as string)
    expect(fetcher.mock.calls[0][0]).toBe('http://127.0.0.1:1234/api/v1/chat')
    expect(body.store).toBe(false)
    expect(body.integrations).toEqual([
      {
        type: 'ephemeral_mcp',
        server_label: 'huggingface',
        server_url: 'https://huggingface.co/mcp',
        allowed_tools: ['model_search'],
      },
    ])
    expect(request.credentials).toBe('omit')
    expect(request.headers.Authorization).toBe('Bearer temporary-token')
  })

  it('requires LM Studio and a bounded search query', async () => {
    const fetcher = jest.fn()
    await expect(
      streamHuggingFaceMcpSearch(
        { provider: 'ollama' },
        'model',
        'search',
        jest.fn(),
        fetcher
      )
    ).rejects.toMatchObject({ code: 'request_failed' })
    await expect(
      streamHuggingFaceMcpSearch(
        { provider: 'lm-studio' },
        'model',
        'x'.repeat(201),
        jest.fn(),
        fetcher
      )
    ).rejects.toMatchObject({ code: 'request_failed' })
    expect(fetcher).not.toHaveBeenCalled()
  })

  it('reports MCP connection errors emitted by LM Studio to the event consumer', async () => {
    const fetcher = jest.fn().mockResolvedValue(
      streamResponse([
        'event: error\\n',
        'data: {"type":"error","error":{"type":"mcp_connection_error","message":"MCP server unavailable"}}\\n\\n',
        'event: chat.end\\n',
        'data: {"type":"chat.end","result":{"output":[]}}\\n\\n',
      ])
    )
    const errors: string[] = []

    await streamHuggingFaceMcpSearch(
      { provider: 'lm-studio' },
      'local-model',
      'vision language models',
      (event) => {
        if (event.type === 'error') errors.push(event.error?.message ?? '')
      },
      fetcher
    )
    expect(errors).toEqual(['MCP server unavailable'])
  })
})
