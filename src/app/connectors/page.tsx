'use client'

import { useEffect, useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'

interface Connector {
  id: string
  name: string
  type: string
  modelId?: string
  endpoint?: string
  isActive: boolean
  usageCount: number
  lastUsed?: string
}

const initialConnectors: Connector[] = []

interface ConnectorsPageProps {}

export default function ConnectorsPage() {
  const { t } = useTranslation()
  const [connectors, setConnectors] = useState<Connector[]>(initialConnectors)
  const [newConnectorName, setNewConnectorName] = useState('')
  const [newConnectorType, setNewConnectorType] = useState('ollama')
  const [newModelId, setNewModelId] = useState('')
  const [newApiKey, setNewApiKey] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<string>('')

  // Load connectors from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('avenra:connectors')
      if (stored) {
        setConnectors(JSON.parse(stored))
      }
    } catch (e) {
      console.warn('[connectors] Failed to load from localStorage', e)
    }
  }, [])

  // Save connectors to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('avenra:connectors', JSON.stringify(connectors))
    } catch (e) {
      console.warn('[connectors] Failed to save to localStorage', e)
    }
  }, [connectors])

  const addConnector = () => {
    if (!newConnectorName.trim()) return

    setIsLoading(true)
    setStatus('')

    const newConnector: Connector = {
      id: `conn_${Date.now()}`,
      name: newConnectorName.trim(),
      type: newConnectorType,
      modelId: newModelId || undefined,
      endpoint: (newConnectorType === 'custom' || newConnectorType === 'mcp') && newModelId ? newModelId : undefined,
      apiKey: newConnectorType === 'custom' ? newApiKey || undefined : undefined,
      isActive: true,
      usageCount: 0,
      lastUsed: undefined,
    }

    setConnectors(prev => [...prev, newConnector])
    setNewConnectorName('')
    setNewModelId('')

    // Persist to localStorage
    const allConnectors = [...connectors, newConnector]
    try {
      localStorage.setItem('avenra:connectors', JSON.stringify(allConnectors))
      setConnectors(allConnectors)
      setStatus('Connector added successfully')
    } catch (e) {
      console.error('[connectors] Failed to add connector', e)
      setStatus('Failed to add connector')
    } finally {
      setIsLoading(false)
    }
  }

  const removeConnector = (id: string) => {
    setConnectors(prev => prev.filter(c => c.id !== id))
  }

  return (
    <section className="p-4 md:p-6">
      <h1 className="mb-4 text-2xl font-bold">{t('connectors.title')}</h1>

      {/* Status message */}
      {status && (
        <div className={`mb-4 p-3 rounded ${
          status.includes('successfully') ? 'bg-green-100 text-green-800' :
          status.includes('Failed') ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {status}
        </div>
      )}

      {/* Add new connector form */}
      <div className="mb-6 p-4 rounded border">
        <h2 className="mb-3 text-sm font-medium">{t('connectors.add_new')}</h2>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">{t('connectors.name')}</label>
            <input
              type="text"
              value={newConnectorName}
              onChange={(e) => setNewConnectorName(e.target.value)}
              placeholder={t('connectors.connector_name')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">{t('connectors.type')}</label>
            <select
              value={newConnectorType}
              onChange={(e) => setNewConnectorType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="ollama">{t('connectors.ollama')}</option>
              <option value="huggingface">{t('connectors.huggingface')}</option>
              <option value="custom">{t('connectors.custom')}</option>
              <option value="mcp">{t('connectors.mcp')}</option>
            </select>
          </div>

          {newConnectorType === 'custom' && (
            <div>
              <label className="block text-sm font-medium mb-1">{t('connectors.model_id')}</label>
              <input
                type="text"
                value={newModelId}
                onChange={(e) => setNewModelId(e.target.value)}
                placeholder={t('connectors.model_id_placeholder')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g. http://localhost:11434 or custom endpoint"
              />
              <label className="block text-sm font-medium mt-2 mb-1">{t('connectors.api_key')}</label>
              <input
                type="password"
                value={newConnectorName}  // Reusing temporarily, will fix
                onChange={(e) => setStatus('API key input mode not fully implemented')}
                placeholder="API key (optional for local models)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={true}
              />

          <button
            onClick={addConnector}
            disabled={isLoading || !newConnectorName.trim()}
            className={`w-full py-2 px-3 rounded-md font-medium ${isLoading ? 'opacity-50 cursor-not-allowed' : 'bg-primary text-white hover:bg-primary-dark'}`}
          >
            {isLoading ? t('connectors.saving') : t('connectors.add_connector')}
          </button>
        </div>
      </div>

      {/* Connectors list */}
      <div>
        <h2 className="mb-4 text-sm font-medium">{t('connectors.your_connectors')}</h2>

        {connectors.length === 0 ? (
          <p className="text-muted-foreground">{t('connectors.no_connectors')}</p>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {connectors.map((connector) => (
              <div
                key={connector.id}
                className={`p-3 rounded border ${connector.isActive ? 'bg-primary-50' : 'bg-gray-100'} ${!connector.isActive ? 'opacity-50' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{connector.name}</h3>
                    <p className="text-xs text-muted-foreground">{t('connectors.type', { type: connector.type })}</p>
                    {connector.modelId && (
                      <p className="text-xs text-muted-foreground">
                        {t('connectors.model', { model: connector.modelId })}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => removeConnector(connector.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                    aria-label={t('connectors.remove', { name: connector.name })}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}