import {
  CONNECTORS,
  CONNECTOR_CAPABILITIES,
  CONNECTOR_CATEGORY_ORDER,
  getConnector,
} from '../lib/connectors'
import { MEMORY_CONTROLS, MEMORY_LAYERS, MEMORY_RECORD_EXAMPLE } from '../lib/memory-prototype'

describe('connector capability registry', () => {
  it('lists each connector once with a known category and status', () => {
    expect(CONNECTORS.length).toBeGreaterThanOrEqual(8)
    expect(new Set(CONNECTORS.map((connector) => connector.id)).size).toBe(CONNECTORS.length)
    for (const connector of CONNECTORS) {
      expect(CONNECTOR_CATEGORY_ORDER).toContain(connector.category)
      expect(['available', 'preview', 'planned', 'unavailable']).toContain(connector.status)
      expect(connector.summary.length).toBeGreaterThan(20)
      expect(connector.permissions.length).toBeGreaterThan(15)
      expect(connector.limitations.length).toBeGreaterThan(0)
      expect(connector.lastSync).toBeNull()
    }
  })

  it('only advertises capabilities that exist in the connector capability vocabulary', () => {
    for (const connector of CONNECTORS) {
      for (const capability of connector.capabilities) {
        expect(CONNECTOR_CAPABILITIES).toContain(capability)
      }
    }
  })

  it('distinguishes the available file reader from unverified external integrations', () => {
    expect(getConnector('local-text-file')?.status).toBe('available')
    for (const id of ['github-public', 'huggingface-mcp', 'ollama-local', 'lm-studio-local']) {
      expect(getConnector(id)?.status).toBe('preview')
    }
    expect(getConnector('github-public')?.capabilities).toEqual(['read'])
    expect(getConnector('huggingface-mcp')?.method).toBe('mcp-bridge')
    expect(getConnector('huggingface-mcp')?.capabilities).toEqual(['search', 'read'])
    expect(getConnector('ollama-local')?.capabilities).toEqual(expect.arrayContaining(['inference', 'download']))
    expect(getConnector('lm-studio-local')?.capabilities).toEqual(expect.arrayContaining(['inference', 'download']))
    expect(getConnector('local-text-file')?.method).toBe('file-import')
  })

  it('does not promise sync, create, update or delete anywhere in this phase', () => {
    for (const connector of CONNECTORS) {
      expect(connector.capabilities).not.toContain('sync')
      expect(connector.capabilities).not.toContain('create')
      expect(connector.capabilities).not.toContain('update')
      expect(connector.capabilities).not.toContain('delete')
    }
  })

  it('keeps export-based importers limited to import', () => {
    for (const id of ['chatgpt-export', 'claude-export', 'gemini-export', 'obsidian-vault', 'manual-documents']) {
      const connector = getConnector(id)
      expect(connector?.status).toBe('preview')
      expect(connector?.capabilities).toEqual(['import'])
      expect(connector?.method === 'user-export' || connector?.method === 'file-import').toBe(true)
    }
  })

  it('does not claim personal chat-history access for WhatsApp or WeChat', () => {
    for (const id of ['whatsapp-business', 'wechat']) {
      const connector = getConnector(id)
      expect(connector?.status).toBe('unavailable')
      expect(connector?.capabilities).toEqual([])
      expect(connector?.method).toBe('none')
      expect(connector?.limitations.join(' ')).toMatch(/personal (chat|conversation)|person’s chat history|personal chat/i)
    }
  })

  it('documents Discord limits honestly', () => {
    const discord = getConnector('discord')
    expect(discord?.status).toBe('planned')
    expect(discord?.limitations.join(' ')).toMatch(/no access to personal friend chats/i)
    expect(discord?.limitations.join(' ')).toMatch(/scopes/i)
    expect(discord?.docUrl).toBe('https://docs.discord.com/developers/topics/oauth2')
  })

  it('uses only https documentation links', () => {
    for (const connector of CONNECTORS) {
      if (connector.docUrl) expect(connector.docUrl.startsWith('https://')).toBe(true)
    }
  })
})

describe('memory prototype definitions', () => {
  it('describes six layers and keeps every control explicitly unimplemented', () => {
    expect(MEMORY_LAYERS.map((layer) => layer.id)).toEqual([
      'preference',
      'semantic',
      'episodic',
      'project',
      'working',
      'summary',
    ])
    expect(MEMORY_CONTROLS).toHaveLength(6)
    expect(MEMORY_CONTROLS.every((control) => control.implemented === false)).toBe(true)
    expect(MEMORY_RECORD_EXAMPLE.map((field) => field.key)).toEqual(
      expect.arrayContaining([
        'id',
        'content',
        'type',
        'source',
        'sourceReference',
        'createdAt',
        'lastConfirmedAt',
        'status',
        'confidence',
        'scope',
        'permission',
        'expiresAt',
        'relations',
        'correctionHistory',
      ])
    )
  })
})
