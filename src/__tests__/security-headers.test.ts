const nextConfig = require('../../next.config.js') as {
  headers: () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>>
}

describe('Content Security Policy response headers', () => {
  it('applies a restrictive baseline to every route without unsafe-eval', async () => {
    const rules = await nextConfig.headers()
    const allRoutes = rules.find((rule) => rule.source === '/(.*)')
    const csp = allRoutes?.headers.find((header) => header.key === 'Content-Security-Policy')?.value

    expect(csp).toBeDefined()
    expect(csp).toContain("default-src 'self'")
    expect(csp).toContain("script-src 'self' 'unsafe-inline'")
    expect(csp).toContain("script-src-attr 'none'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).toContain("frame-ancestors 'self'")
    expect(csp).toContain('https://api.github.com')
    expect(csp).toContain('http://localhost:*')
    expect(csp).not.toContain("'unsafe-eval'")
  })
})
