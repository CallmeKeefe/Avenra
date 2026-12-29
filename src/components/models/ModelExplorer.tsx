'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import AppShell from '@/components/AppShell'
import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Notice } from '@/components/Notice'

type Source = 'huggingface' | 'ollama-library' | 'ollama-cloud'
type Capability = 'chat' | 'vision' | 'audio' | 'reasoning' | 'tools' | 'code' | 'embedding' | 'stt' | 'tts'
type SizeBand = 'all' | 'under4' | '4to12' | 'over12'

type HuggingFaceModel = {
  id: string
  pipeline_tag?: string
  tags?: string[]
  downloads?: number
  likes?: number
  lastModified?: string
  library_name?: string
  safetensors?: { total?: number; parameters?: number }
}

type OllamaCatalogModel = {
  id: string
  created: number | null
  ownedBy: string
  displayName: string
  contextWindow: number | null
  inputModalities: string[]
  reasoningLevels: string[]
  tools: boolean
}

type ModelRecord = {
  id: string
  source: Source
  capabilities: Capability[]
  sizeBytes: number | null
  downloads?: number
  likes?: number
  updated?: string
  pipeline?: string
  license?: string
  contextWindow?: number | null
  browserCompatible?: boolean
  url: string
  updatedLabel?: string | null
  tagCount?: number | null
  parameterSizes?: string[]
  description?: string
}

type OllamaLibrarySearchModel = {
  id: string
  updatedLabel: string | null
  updatedTitle: string | null
  capabilities: string[]
  description: string
  downloads: number | null
  tagCount: number | null
  parameterSizes: string[]
  url: string
}

const CAPABILITIES: { id: Capability | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'chat', label: 'Chat' },
  { id: 'vision', label: 'Vision' },
  { id: 'audio', label: 'Audio' },
  { id: 'reasoning', label: 'Reasoning' },
  { id: 'tools', label: 'Tools' },
  { id: 'code', label: 'Code' },
  { id: 'embedding', label: 'Embedding' },
  { id: 'stt', label: 'STT' },
  { id: 'tts', label: 'TTS' },
]

const PIPELINE_CAPABILITIES: Record<string, Capability[]> = {
  'text-generation': ['chat'],
  'text2text-generation': ['chat'],
  conversational: ['chat'],
  'image-text-to-text': ['vision', 'chat'],
  'image-to-text': ['vision'],
  'visual-question-answering': ['vision'],
  'image-classification': ['vision'],
  'automatic-speech-recognition': ['audio', 'stt'],
  'audio-to-audio': ['audio'],
  'text-to-speech': ['audio', 'tts'],
  'text-to-audio': ['audio', 'tts'],
  'feature-extraction': ['embedding'],
  'sentence-similarity': ['embedding'],
  'fill-mask': ['chat'],
}

function capabilitiesForHuggingFace(model: HuggingFaceModel): Capability[] {
  const found = new Set<Capability>(PIPELINE_CAPABILITIES[model.pipeline_tag || ''] || [])
  const tags = (model.tags || []).map((tag) => tag.toLowerCase())
  if (tags.some((tag) => /reasoning|think|math|cot/.test(tag))) found.add('reasoning')
  if (tags.some((tag) => /tool.?calling|function.?calling/.test(tag))) found.add('tools')
  if (tags.some((tag) => /code|coding/.test(tag))) found.add('code')
  if (tags.some((tag) => /automatic-speech-recognition|asr|whisper/.test(tag))) found.add('stt')
  if (tags.some((tag) => /text-to-speech|tts/.test(tag))) found.add('tts')
  if (tags.some((tag) => /vision|image-text-to-text|image-to-text/.test(tag))) found.add('vision')
  if (tags.some((tag) => /audio/.test(tag))) found.add('audio')
  return [...found]
}

function capabilitiesForOllama(model: OllamaCatalogModel): Capability[] {
  const found = new Set<Capability>()
  if (model.inputModalities.includes('text')) found.add('chat')
  if (model.inputModalities.includes('image')) found.add('vision')
  if (model.inputModalities.some((modality) => ['audio', 'video'].includes(modality))) found.add('audio')
  if (model.reasoningLevels.length > 0) found.add('reasoning')
  if (model.tools) found.add('tools')
  return [...found]
}

function sizeBand(bytes: number | null): SizeBand | 'unknown' {
  if (bytes === null) return 'unknown'
  const gb = bytes / 1024 ** 3
  if (gb <= 4) return 'under4'
  if (gb <= 12) return '4to12'
  return 'over12'
}

function formatSize(bytes: number | null): string {
  if (bytes === null) return 'Size not reported by source'
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(0)} MB`
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`
}

function FilterButton({ active, onClick, children, disabled = false }: { active: boolean; onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return <button type="button" aria-pressed={active} disabled={disabled} onClick={onClick} className={`rounded-full border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40 ${active ? 'border-accent bg-violet-tint text-accent-strong' : 'border-border bg-surface text-foreground/80 hover:bg-surface-muted'}`}>{children}</button>
}

export default function ModelExplorer() {
  const [query, setQuery] = useState('')
  const [capability, setCapability] = useState<Capability | 'all'>('all')
  const [size, setSize] = useState<SizeBand>('all')
  const [source, setSource] = useState<Source>('huggingface')
  const [page, setPage] = useState(0)
  const [cursor, setCursor] = useState<string | null>(null)
  const [cursorHistory, setCursorHistory] = useState<(string | null)[]>([])
  const [nextCursor, setNextCursor] = useState<string | null>(null)
  const [models, setModels] = useState<ModelRecord[]>([])
  const [hasNext, setHasNext] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  const [error, setError] = useState('')
  const [hardwareConsent, setHardwareConsent] = useState(false)
  const [hardware, setHardware] = useState<{ cores: number | null; memoryGb: number | null } | null>(null)
  const [catalogNote, setCatalogNote] = useState('')
  const [runtime, setRuntime] = useState<'wasm' | 'webgpu'>('wasm')
  const [workerStatus, setWorkerStatus] = useState('Initializing browser runtime…')
  const [workerError, setWorkerError] = useState('')
  const [workerProgress, setWorkerProgress] = useState('')
  const [workerBusy, setWorkerBusy] = useState(false)
  const [workerAvailable, setWorkerAvailable] = useState(false)
  const [installedModel, setInstalledModel] = useState('')
  const [prompt, setPrompt] = useState('Explain one practical way to check whether an online claim is supported by evidence.')
  const [answer, setAnswer] = useState('')
  const workerRef = useRef<Worker | null>(null)
  const catalogRequestRef = useRef(0)

  const load = useCallback(async () => {
    const requestId = ++catalogRequestRef.current
    setStatus('loading')
    setError('')
    setModels([])
    setCatalogNote('')
    try {
      if (source === 'ollama-library') {
        const params = new URLSearchParams()
        if (query.trim()) params.set('search', query.trim())
        const response = await fetch(`/api/models/ollama-library?${params.toString()}`, { headers: { Accept: 'application/json' }, credentials: 'same-origin', cache: 'no-store' })
        if (!response.ok) {
          const body = await response.json().catch(() => null) as { error?: string } | null
          throw new Error(body?.error || `Ollama Library search failed (HTTP ${response.status}).`)
        }
        const payload = await response.json() as { models?: OllamaLibrarySearchModel[]; hasMore?: boolean }
        if (!Array.isArray(payload.models)) throw new Error('Ollama Library returned an unexpected search response.')
        const libraryModels = payload.models.map((model) => ({
          id: model.id,
          source: 'ollama-library' as const,
          capabilities: model.capabilities.flatMap((item): Capability[] => {
            if (item === 'vision') return ['vision']
            if (item === 'tools') return ['tools']
            if (item === 'thinking') return ['reasoning']
            if (item === 'embedding') return ['embedding']
            if (item === 'audio') return ['audio']
            return []
          }),
          sizeBytes: null,
          downloads: model.downloads ?? undefined,
          updatedLabel: model.updatedLabel,
          tagCount: model.tagCount,
          parameterSizes: model.parameterSizes,
          description: model.description,
          pipeline: 'Ollama Library',
          url: model.url,
        }))
        if (requestId !== catalogRequestRef.current) return
        setModels(libraryModels)
        setHasNext(false)
        if (payload.hasMore) setCatalogNote('Ollama reports additional results beyond this page. Refine your search to discover more model families, or open the official Library search.')
      } else if (source === 'ollama-cloud') {
        const response = await fetch('/api/models/ollama', {
          headers: { Accept: 'application/json' },
          credentials: 'same-origin',
          cache: 'no-store',
        })
        if (!response.ok) {
          const body = await response.json().catch(() => null) as { error?: string } | null
          throw new Error(body?.error || `Ollama catalogue request failed (HTTP ${response.status}).`)
        }
        const payload = await response.json() as { models?: OllamaCatalogModel[] }
        if (!Array.isArray(payload.models)) throw new Error('Ollama returned an unexpected catalogue response.')
        const next = payload.models
          .filter((model) => typeof model.id === 'string' && (!query.trim() || model.id.toLowerCase().includes(query.trim().toLowerCase())))
          .map((model) => ({
            id: model.id,
            source: 'ollama-cloud' as const,
            capabilities: capabilitiesForOllama(model),
            sizeBytes: null,
            updated: model.created ? new Date(model.created * 1000).toISOString() : undefined,
            pipeline: `Ollama Cloud · ${model.inputModalities.join(', ') || 'modality metadata unavailable'}`,
            contextWindow: model.contextWindow,
            url: `https://ollama.com/library/${encodeURIComponent(model.id.split(':')[0])}`,
          }))
        if (requestId !== catalogRequestRef.current) return
        setModels(next)
        setHasNext(false)
      } else {
        const params = new URLSearchParams()
        if (query.trim()) params.set('search', query.trim())
        if (cursor) params.set('cursor', cursor)
        const response = await fetch(`/api/models/huggingface?${params.toString()}`, {
          headers: { Accept: 'application/json' },
          credentials: 'same-origin',
          cache: 'no-store',
        })
        if (!response.ok) {
          const body = await response.json().catch(() => null) as { error?: string } | null
          throw new Error(body?.error || `Hugging Face Hub returned HTTP ${response.status}.`)
        }
        const payload = await response.json() as { models?: HuggingFaceModel[]; nextCursor?: string | null }
        if (!Array.isArray(payload.models)) throw new Error('Hugging Face returned an unexpected model-list response.')
        const data = payload.models
        const pageCursor = typeof payload.nextCursor === 'string' ? payload.nextCursor : null
        const next = data.map((model) => ({
          id: model.id,
          source: 'huggingface' as const,
          capabilities: capabilitiesForHuggingFace(model),
          sizeBytes: typeof model.safetensors?.total === 'number' ? model.safetensors.total : null,
          downloads: model.downloads,
          likes: model.likes,
          updated: model.lastModified,
          pipeline: model.pipeline_tag,
          license: model.tags?.find((tag) => tag.startsWith('license:'))?.slice(8),
          browserCompatible: model.library_name === 'transformers.js' && model.pipeline_tag === 'text-generation',
          url: `https://huggingface.co/${model.id}`,
        }))
        if (requestId !== catalogRequestRef.current) return
        setNextCursor(pageCursor)
        setHasNext(Boolean(pageCursor))
        setModels(next)
      }
      if (requestId !== catalogRequestRef.current) return
      setStatus('ready')
    } catch (caught) {
      if (requestId !== catalogRequestRef.current) return
      setStatus('error')
      setError(caught instanceof Error ? caught.message : 'Could not load the model catalogue.')
    }
  }, [query, source, cursor])

  useEffect(() => { void load() }, [load])

  useEffect(() => {
    let worker: Worker
    try {
      worker = new Worker('/workers/local-model.worker.js', { type: 'module' })
    } catch {
      setWorkerError('The browser model worker could not be created. Check browser support and site security settings.')
      setWorkerStatus('Browser runtime unavailable')
      return
    }
    workerRef.current = worker
    setWorkerAvailable(true)
    worker.onmessage = (event: MessageEvent<{ type: string; message?: string; progress?: number; text?: string; modelId?: string; device?: string }>) => {
      const message = event.data
      if (message.type === 'status') setWorkerStatus(message.message || 'Preparing browser model…')
      if (message.type === 'progress') setWorkerProgress(message.message || (typeof message.progress === 'number' ? `${Math.round(message.progress)}%` : 'Downloading model files…'))
      if (message.type === 'loaded') {
        setInstalledModel(message.modelId || '')
        setWorkerBusy(false)
        setWorkerProgress('')
        setWorkerStatus(`Ready on ${message.device || 'this device'}`)
      }
      if (message.type === 'result') {
        setAnswer(message.text || '')
        setWorkerBusy(false)
        setWorkerStatus('Inference complete')
      }
      if (message.type === 'error') {
        setWorkerError(message.message || 'Browser model operation failed.')
        setWorkerBusy(false)
        setWorkerProgress('')
        setWorkerStatus('Model operation failed')
      }
    }
    worker.onerror = () => {
      setWorkerError('The browser model worker could not start. Check browser support and network access.')
      setWorkerAvailable(false)
      setWorkerBusy(false)
      setWorkerStatus('Browser runtime unavailable')
    }
    return () => {
      worker.terminate()
      workerRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!hardwareConsent) {
      setHardware(null)
      return
    }
    const nav = navigator as Navigator & { deviceMemory?: number }
    setHardware({
      cores: typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : null,
      memoryGb: typeof nav.deviceMemory === 'number' ? nav.deviceMemory : null,
    })
  }, [hardwareConsent])

  const filtered = useMemo(() => models.filter((model) => {
    const capabilityMatch = capability === 'all' || model.capabilities.includes(capability)
    const band = sizeBand(model.sizeBytes)
    const sizeMatch = size === 'all' || band === size
    return capabilityMatch && sizeMatch
  }), [models, capability, size])

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-[1120px] px-4 pb-12 pt-6 sm:px-7 lg:px-12 lg:pt-10">
        <PageHeader eyebrow="MODEL DISCOVERY" title="Find a model that fits" description="Search live Hugging Face metadata, Ollama Library model families, and Ollama Cloud API models. Installation and execution depend on the selected runtime and model format." />
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/models/local" className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-ink-foreground">Local Model Hub</Link>
          <Link href="/models/local/speech" className="rounded-full border border-border px-4 py-2 text-sm font-medium">Local Speech Studio</Link>
        </div>

        <section className="mt-7 rounded-2xl border border-border bg-surface p-4 sm:p-5">
          <label className="mb-2 block text-sm font-semibold" htmlFor="model-search">Search models</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input id="model-search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(0); setCursor(null); setCursorHistory([]); setNextCursor(null) }} placeholder="Search model names, e.g. Qwen, Whisper, Llama…" />
            <Button onClick={() => { void load() }} disabled={status === 'loading'}>Search</Button>
          </div>
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Filter by capability</p>
            <div className="flex flex-wrap gap-2">{CAPABILITIES.map((item) => <FilterButton key={item.id} active={capability === item.id} onClick={() => { setCapability(item.id); setPage(0) }}>{item.label}</FilterButton>)}</div>
          </div>
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Filter by download size</p>
            <div className="flex flex-wrap gap-2">
              <FilterButton active={size === 'all'} onClick={() => setSize('all')}>All</FilterButton>
              <FilterButton active={size === 'under4'} onClick={() => setSize('under4')}>Up to 4 GB</FilterButton>
              <FilterButton active={size === '4to12'} onClick={() => setSize('4to12')}>4–12 GB</FilterButton>
              <FilterButton active={size === 'over12'} onClick={() => setSize('over12')}>Over 12 GB</FilterButton>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Size filtering uses reported Safetensors totals where available. Ollama search exposes parameter-size labels, not a verified download size; Ollama results are excluded from size-specific filters.</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Source</span>
            <FilterButton active={source === 'huggingface'} onClick={() => { setSource('huggingface'); setPage(0); setCursor(null); setCursorHistory([]); setNextCursor(null) }}>Hugging Face Hub</FilterButton>
            <FilterButton active={source === 'ollama-library'} onClick={() => { setSource('ollama-library'); setPage(0); setCursor(null); setCursorHistory([]); setNextCursor(null) }}>Ollama Library</FilterButton>
            <FilterButton active={source === 'ollama-cloud'} onClick={() => { setSource('ollama-cloud'); setPage(0); setCursor(null); setCursorHistory([]); setNextCursor(null) }}>Ollama Cloud API</FilterButton>
          </div>
        </section>

        <section className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{status === 'loading' ? 'Loading live catalogue…' : status === 'error' ? 'Catalogue unavailable' : `${filtered.length} matching result(s)${source === 'huggingface' ? ` on page ${page + 1}` : ''}`}</p>
          <Button variant="secondary" onClick={() => { setQuery(''); setCapability('all'); setSize('all'); setSource('huggingface'); setPage(0); setCursor(null); setCursorHistory([]); setNextCursor(null) }}>Reset filters</Button>
        </section>
        {error && <Notice tone="warning" className="mt-4" title="Catalogue request failed">{error}</Notice>}
        {catalogNote && <Notice tone="info" className="mt-4" title="More Ollama results are available">{catalogNote} <a className="underline" href={`https://ollama.com/search?q=${encodeURIComponent(query)}`} target="_blank" rel="noreferrer">Open Ollama search</a></Notice>}
        {status === 'loading' && <p className="py-10 text-center text-sm text-muted-foreground">Fetching public model metadata…</p>}
        {status === 'ready' && <div className="mt-4 grid gap-3">
          {filtered.map((model) => <article key={model.id} className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="min-w-0">
                <h2 className="break-all text-sm font-semibold">{model.id}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{model.pipeline || 'Task not declared'} · {model.license || 'License metadata unavailable'} · {formatSize(model.sizeBytes)}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{model.capabilities.length ? model.capabilities.map((item) => <span key={item} className="rounded-full bg-surface-muted px-2 py-1 text-[11px]">{item.toUpperCase()}</span>) : <span className="text-xs text-muted-foreground">Capabilities not confidently classified</span>}</div>
                {model.description ? <p className="mt-2 max-w-3xl text-xs leading-relaxed text-muted-foreground">{model.description}</p> : null}
                {model.contextWindow ? <p className="mt-2 text-xs text-muted-foreground">Published context window: {model.contextWindow.toLocaleString()} tokens</p> : null}
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <a href={model.url} target="_blank" rel="noreferrer" className="text-sm font-medium text-accent-strong underline">Model details ↗</a>
                {model.source !== 'huggingface' ? <Link href={`/models/local?model=${encodeURIComponent(model.id)}`} className="text-sm font-medium text-accent-strong underline">Try local pull</Link> : model.browserCompatible ? <Button size="sm" disabled={workerBusy || !workerAvailable || installedModel === model.id} onClick={() => { setWorkerError(''); setAnswer(''); setWorkerBusy(true); setWorkerProgress('Starting model download…'); setWorkerStatus('Downloading and loading model…'); workerRef.current?.postMessage({ type: 'load', modelId: model.id, device: runtime }) }}>{installedModel === model.id ? 'Installed in this tab' : 'Download & install'}</Button> : <Link href="/models/local" className="text-sm font-medium text-accent-strong underline">See supported browser models</Link>}
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              {model.source === 'huggingface'
                ? `Downloads: ${typeof model.downloads === 'number' ? model.downloads.toLocaleString() : 'Unknown'} · Updated: ${model.updated ? new Date(model.updated).toLocaleDateString() : 'Unknown'}`
                : `Downloads: ${typeof model.downloads === 'number' ? model.downloads.toLocaleString() : 'Unknown'} · ${model.tagCount ? `${model.tagCount} tags` : 'Tag count unavailable'} · ${model.parameterSizes?.length ? `Variants: ${model.parameterSizes.join(', ')}` : 'Variants not reported'} · Updated: ${model.updatedLabel || 'Unknown'}`}
            </p>
          </article>)}
          {!filtered.length && <p className="rounded-xl border border-border p-6 text-sm text-muted-foreground">No models match these filters. Try another capability or size band.</p>}
        </div>}
        {status === 'ready' && source === 'huggingface' && <div className="mt-5 flex items-center justify-between">
          <Button variant="secondary" disabled={page === 0} onClick={() => {
            const previous = cursorHistory[cursorHistory.length - 1] ?? null
            setCursor(previous)
            setCursorHistory((history) => history.slice(0, -1))
            setPage((value) => Math.max(0, value - 1))
          }}>Previous</Button>
          <span className="text-xs text-muted-foreground">Page {page + 1} · {filtered.length} results</span>
          <Button variant="secondary" disabled={!hasNext || !nextCursor} onClick={() => {
            if (!nextCursor) return
            setCursorHistory((history) => [...history, cursor])
            setCursor(nextCursor)
            setPage((value) => value + 1)
          }}>Next</Button>
        </div>}

        {source === 'huggingface' && <section className="mt-6 rounded-2xl border border-border bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><h2 className="text-sm font-semibold">Browser model runtime</h2><p className="mt-1 text-xs text-muted-foreground">Only Hugging Face repositories tagged for Transformers.js text generation show the install action above.</p></div>
            <span className="text-xs text-muted-foreground">{workerStatus}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <FilterButton active={runtime === 'wasm'} onClick={() => setRuntime('wasm')}>CPU · WASM</FilterButton>
            <FilterButton active={runtime === 'webgpu'} onClick={() => setRuntime('webgpu')} disabled={typeof navigator !== 'undefined' && !('gpu' in navigator)}>GPU · WebGPU</FilterButton>
          </div>
          {workerProgress ? <p className="mt-3 break-all text-xs text-muted-foreground">{workerProgress}</p> : null}
          {workerError ? <p role="alert" className="mt-3 text-sm text-red-700">{workerError}</p> : null}
          {installedModel ? <div className="mt-4 border-t border-border pt-4">
            <p className="text-xs text-muted-foreground">Installed in this browser tab: <strong>{installedModel}</strong></p>
            <label className="mt-3 block text-sm font-medium" htmlFor="browser-model-prompt">Test prompt</label>
            <textarea id="browser-model-prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} maxLength={2000} className="mt-2 min-h-24 w-full rounded-xl border border-border bg-background p-3 text-sm" />
            <Button className="mt-3" disabled={workerBusy || !prompt.trim()} onClick={() => { setWorkerError(''); setAnswer(''); setWorkerBusy(true); setWorkerStatus('Running inference on this device…'); workerRef.current?.postMessage({ type: 'generate', prompt: prompt.trim() }) }}>Run locally</Button>
            {answer ? <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap rounded-xl border border-border bg-background p-3 text-sm">{answer}</pre> : null}
          </div> : null}
        </section>}

        <section className="mt-8 rounded-2xl border border-border p-4 sm:p-5">
          <h2 className="text-sm font-semibold">Check device information (optional)</h2>
          <p className="mt-1 text-xs text-muted-foreground">Avenra can read browser-reported logical CPU threads and approximate device memory only after permission. Browsers do not reliably expose total system RAM or dedicated GPU VRAM. These values cannot guarantee a model will run.</p>
          <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={hardwareConsent} onChange={(event) => setHardwareConsent(event.target.checked)} /> Allow this page to inspect available browser hardware hints</label>
          {hardware && <p className="mt-2 text-xs text-muted-foreground">Logical CPU threads: {hardware.cores ?? 'Not exposed'} · Approximate device memory: {hardware.memoryGb ? `about ${hardware.memoryGb} GB` : 'Not exposed'}. Treat this as a rough hint, not a compatibility verdict.</p>}
        </section>

        <Notice tone="info" className="mt-6" title="Model compatibility is runtime-specific">
          Hugging Face search includes many formats and tasks; the browser installer is enabled only for repositories declaring Transformers.js text-generation support. Ollama Library search reads its public model-search page (not a documented JSON API) and may return only the first result page; narrow your query to explore more. The Ollama Cloud API list is a separate catalogue. “Try local pull” pre-fills a model ID in Local Model Hub, where the local runtime determines whether that tag can be pulled. No model weights are stored on Avenra or Vercel.
        </Notice>
      </main>
    </AppShell>
  )
}
