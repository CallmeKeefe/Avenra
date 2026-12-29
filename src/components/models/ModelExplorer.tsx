'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import AppShell from '@/components/AppShell'
import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Notice } from '@/components/Notice'

type Source = 'huggingface' | 'ollama'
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
  'conversational': ['chat'],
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

function capabilitiesFor(model: HuggingFaceModel): Capability[] {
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

function sizeBand(bytes: number | null): SizeBand | 'unknown' {
  if (bytes === null) return 'unknown'
  const gb = bytes / 1024 ** 3
  if (gb < 4) return 'under4'
  if (gb <= 12) return '4to12'
  return 'over12'
}

function formatSize(bytes: number | null): string {
  if (bytes === null) return 'Size not reported by Hub API'
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(0)} MB`
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-pressed={active} onClick={onClick} className={`rounded-full border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${active ? 'border-accent bg-violet-tint text-accent-strong' : 'border-border bg-surface text-foreground/80 hover:bg-surface-muted'}`}>{children}</button>
}

export default function ModelExplorer() {
  const [query, setQuery] = useState('')
  const [capability, setCapability] = useState<Capability | 'all'>('all')
  const [size, setSize] = useState<SizeBand>('all')
  const [source, setSource] = useState<'all' | Source>('all')
  const [page, setPage] = useState(0)
  const [models, setModels] = useState<ModelRecord[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle')
  const [error, setError] = useState('')
  const [hardwareConsent, setHardwareConsent] = useState(false)
  const [hardware, setHardware] = useState<{ cores: number | null; memoryGb: number | null } | null>(null)

  const load = useCallback(async () => {
    if (source === 'ollama') {
      setModels([])
      setStatus('ready')
      setError('Ollama public catalogue discovery is not exposed by the local runtime API. Open Local Model Hub to discover installed local models and pull a named Ollama model.')
      return
    }
    setStatus('loading')
    setError('')
    try {
      const params = new URLSearchParams({ search: query.trim(), limit: '30', sort: 'downloads', direction: '-1', full: 'true', config: 'true' })
      const response = await fetch(`https://huggingface.co/api/models?${params.toString()}`, { headers: { Accept: 'application/json' }, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' })
      if (!response.ok) throw new Error(`Hugging Face Hub returned HTTP ${response.status}.`)
      const data = await response.json() as HuggingFaceModel[]
      const next = data.map((model) => ({
        id: model.id,
        source: 'huggingface' as const,
        capabilities: capabilitiesFor(model),
        sizeBytes: typeof model.safetensors?.total === 'number' ? model.safetensors.total : null,
        downloads: model.downloads,
        likes: model.likes,
        updated: model.lastModified,
        pipeline: model.pipeline_tag,
        license: model.tags?.find((tag) => tag.startsWith('license:'))?.slice(8),
        url: `https://huggingface.co/${model.id}`,
      }))
      setModels(next)
      setStatus('ready')
    } catch (caught) {
      setStatus('error')
      setError(caught instanceof Error ? caught.message : 'Could not load the Hugging Face catalogue.')
    }
  }, [query, source])

  useEffect(() => { void load() }, [load])

  useEffect(() => {
    if (!hardwareConsent) return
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

  const pageCount = Math.max(1, Math.ceil(filtered.length / 10))
  const visible = filtered.slice(page * 10, page * 10 + 10)

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-[1120px] px-4 pb-12 pt-6 sm:px-7 lg:px-12 lg:pt-10">
        <PageHeader eyebrow="MODEL DISCOVERY" title="Find a model that fits" description="Search Hugging Face model metadata, compare declared tasks, and inspect what is known before downloading. This is a searchable catalogue, not a guarantee that every repository runs in Avenra." />
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/models/local" className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-ink-foreground">Local Model Hub</Link>
          <Link href="/models/local/speech" className="rounded-full border border-border px-4 py-2 text-sm font-medium">Local Speech Studio</Link>
        </div>

        <section className="mt-7 rounded-2xl border border-border bg-surface p-4 sm:p-5">
          <label className="mb-2 block text-sm font-semibold" htmlFor="model-search">Search models</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input id="model-search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(0) }} placeholder="Search model names, e.g. Qwen, Whisper, Llama…" />
            <Button onClick={() => { setPage(0); void load() }} disabled={status === 'loading'}>Search</Button>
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
            <p className="mt-2 text-xs text-muted-foreground">Size filtering uses the Hub's reported Safetensors total where available. Unknown sizes are excluded from size-specific results, not treated as zero. Actual download size depends on the chosen files and quantization.</p>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Source</span>
            <FilterButton active={source === 'all' || source === 'huggingface'} onClick={() => { setSource('huggingface'); setPage(0) }}>Hugging Face Hub</FilterButton>
            <FilterButton active={source === 'ollama'} onClick={() => { setSource('ollama'); setPage(0) }}>Ollama local</FilterButton>
          </div>
        </section>

        <section className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{status === 'loading' ? 'Loading live catalogue…' : status === 'error' ? 'Catalogue unavailable' : `${filtered.length} matching result(s) on this page of Hub results`}</p>
          <Button variant="secondary" onClick={() => { setQuery(''); setCapability('all'); setSize('all'); setSource('huggingface'); setPage(0) }}>Reset filters</Button>
        </section>
        {error && <Notice tone={status === 'error' ? 'warning' : 'info'} className="mt-4" title={status === 'error' ? 'Catalogue request failed' : 'Ollama catalogue scope'}>{error}</Notice>}
        {status === 'loading' && <p className="py-10 text-center text-sm text-muted-foreground">Fetching public model metadata…</p>}
        {status === 'ready' && source === 'huggingface' && <div className="mt-4 grid gap-3">
          {visible.map((model) => <article key={model.id} className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="min-w-0">
                <h2 className="break-all text-sm font-semibold">{model.id}</h2>
                <p className="mt-1 text-xs text-muted-foreground">{model.pipeline || 'Task not declared'} · {model.license || 'License metadata unavailable'} · {formatSize(model.sizeBytes)}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{model.capabilities.length ? model.capabilities.map((item) => <span key={item} className="rounded-full bg-surface-muted px-2 py-1 text-[11px]">{item.toUpperCase()}</span>) : <span className="text-xs text-muted-foreground">Capabilities not confidently classified</span>}</div>
              </div>
              <a href={model.url} target="_blank" rel="noreferrer" className="shrink-0 text-sm font-medium text-accent-strong underline">Model card ↗</a>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Downloads: {typeof model.downloads === 'number' ? model.downloads.toLocaleString() : 'Unknown'} · Updated: {model.updated ? new Date(model.updated).toLocaleDateString() : 'Unknown'}</p>
          </article>)}
          {!visible.length && <p className="rounded-xl border border-border p-6 text-sm text-muted-foreground">No models match these filters. Try another capability or size band.</p>}
        </div>}
        {status === 'ready' && source === 'huggingface' && <div className="mt-5 flex items-center justify-between">
          <Button variant="secondary" disabled={page === 0} onClick={() => setPage((value) => Math.max(0, value - 1))}>Previous</Button>
          <span className="text-xs text-muted-foreground">Page {page + 1} of {pageCount}</span>
          <Button variant="secondary" disabled={page + 1 >= pageCount} onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))}>Next</Button>
        </div>}

        <section className="mt-8 rounded-2xl border border-border p-4 sm:p-5">
          <h2 className="text-sm font-semibold">Check device information (optional)</h2>
          <p className="mt-1 text-xs text-muted-foreground">Avenra can read browser-reported logical CPU threads and approximate device memory only after permission. Browsers do not reliably expose total system RAM or dedicated GPU VRAM. These values cannot guarantee a model will run.</p>
          <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={hardwareConsent} onChange={(event) => setHardwareConsent(event.target.checked)} /> Allow this page to inspect available browser hardware hints</label>
          {hardware && <p className="mt-2 text-xs text-muted-foreground">Logical CPU threads: {hardware.cores ?? 'Not exposed'} · Approximate device memory: {hardware.memoryGb ? `about ${hardware.memoryGb} GB` : 'Not exposed'}. Treat this as a rough hint, not a compatibility verdict.</p>}
        </section>

        <Notice tone="info" className="mt-6" title="Discovery is not installation">The public Hugging Face catalogue contains many model formats and tasks that cannot run in a browser. Avenra's current Hugging Face installer supports only its explicitly curated ONNX models. Ollama installation requires the Ollama application running on the same device. Do not assume a model shown here can be installed or executed by Avenra.</Notice>
      </main>
    </AppShell>
  )
}
