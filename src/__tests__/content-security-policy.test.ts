describe('Content Security Policy for browser-local model runtimes', () => {
  it('allows the Transformers.js module CDN and Hugging Face model delivery hosts', async () => {
    const config = require('../../next.config.js')
    const rules = await config.headers()
    const csp = rules[0].headers.find((header: { key: string }) => header.key === 'Content-Security-Policy')?.value as string

    expect(csp).toContain("script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net")
    expect(csp).toContain("'wasm-unsafe-eval'")
    expect(csp).toContain('https://huggingface.co')
    expect(csp).toContain('https://*.huggingface.co')
    expect(csp).toContain('https://hf.co')
    expect(csp).toContain('https://*.hf.co')
    expect(csp).toContain('https://*.xethub.hf.co')
    expect(csp).toContain('https://cdn.jsdelivr.net')
    expect(csp).toContain("worker-src 'self' blob:")
  })

  it('keeps the Ollama local API restricted to loopback hosts', async () => {
    const config = require('../../next.config.js')
    const rules = await config.headers()
    const csp = rules[0].headers.find((header: { key: string }) => header.key === 'Content-Security-Policy')?.value as string

    expect(csp).toContain('http://localhost:*')
    expect(csp).toContain('http://127.0.0.1:*')
    expect(csp).not.toContain('http://192.168.')
    expect(csp).not.toContain('http://*')
  })
})
