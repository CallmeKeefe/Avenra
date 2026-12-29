import { LOCAL_RUNTIME_FETCH_OPTIONS, normalizeOllamaBaseUrl } from '../lib/local-model-hub'

describe('local model hub Ollama endpoint policy', () => {
  it.each([
    'https://example.com',
    'http://192.168.1.10:11434',
    'http://localhost:11434/admin',
    'http://user:pass@localhost:11434',
    'http://localhost:11434?target=remote',
    'file:///tmp/ollama',
  ])('rejects non-loopback or malformed endpoint %s', (value) => {
    expect(() => normalizeOllamaBaseUrl(value)).toThrow()
  })

  it.each([
    ['http://localhost:11434', 'http://localhost:11434'],
    ['http://127.0.0.1:11434/', 'http://127.0.0.1:11434'],
    ['http://[::1]:11434', 'http://[::1]:11434'],
  ])('accepts local endpoint %s', (value, expected) => {
    expect(normalizeOllamaBaseUrl(value)).toBe(expected)
  })

  it('does not send credentials, referrers, cached responses, or follow redirects', () => {
    expect(LOCAL_RUNTIME_FETCH_OPTIONS).toMatchObject({
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      redirect: 'error',
    })
  })
})
