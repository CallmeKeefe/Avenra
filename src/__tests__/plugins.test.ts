import { AVENRA_PLUGINS, getAvenraPlugin } from '../lib/plugins'

describe('first-party plugin registry', () => {
  it('has unique, versioned, enabled first-party bundles', () => {
    const ids = AVENRA_PLUGINS.map((plugin) => plugin.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const plugin of AVENRA_PLUGINS) {
      expect(plugin.version).toMatch(/^\d+\.\d+\.\d+$/)
      expect(plugin.source).toBe('avenra')
      expect(plugin.status).toBe('enabled')
      expect(plugin.route.startsWith('/')).toBe(true)
      expect(plugin.permissions.length).toBeGreaterThan(0)
    }
  })

  it('keeps local model and file access scoped to explicit user actions', () => {
    const plugin = getAvenraPlugin('local-learning-lab')
    expect(plugin?.route).toBe('/models/local/runtime')
    expect(plugin?.connectorIds).toEqual(
      expect.arrayContaining(['ollama-local', 'lm-studio-local', 'local-text-file', 'huggingface-mcp'])
    )
    expect(plugin?.permissions).toEqual(
      expect.arrayContaining(['user-selected text files', 'explicit loopback runtime requests'])
    )
  })

  it('does not expose a third-party code installation mechanism', () => {
    for (const plugin of AVENRA_PLUGINS) {
      expect(plugin.source).toBe('avenra')
      expect('installUrl' in plugin).toBe(false)
      expect('entryPoint' in plugin).toBe(false)
    }
  })
})
