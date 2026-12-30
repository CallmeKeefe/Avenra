'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import AppShell from '@/components/AppShell'
import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/Button'
import { Notice } from '@/components/Notice'
import { LOCAL_RUNTIME_FETCH_OPTIONS, normalizeOllamaBaseUrl } from '@/lib/local-model-hub'
import { consumeOllamaJsonStream } from '@/lib/ollama-stream'
import {
  getBrowserStorageUsage,
  getSavedBrowserModels,
  requestPersistentBrowserStorage,
  saveBrowserModel,
  type SavedBrowserModel,
} from '@/lib/local-model-storage'

type OllamaModel = { name: string; size?: number; details?: { parameter_size?: string; quantization_level?: string } }
type Runtime = 'wasm' | 'webgpu'
type WorkerMessage = { type: string; message?: string; progress?: number; status?: string; text?: string; modelId?: string; device?: string; durationMs?: number; firstTextMs?: number }

type HfModelProfile = 'fast' | 'balanced' | 'reasoning' | 'coding'
type HfModel = { id: string; name: string; size: string; sizeMB: number | null; profile: HfModelProfile; note: string; language: string; license: string }

const HF_CATALOG: HfModel[] = [
  { id: 'onnx-community/Qwen2.5-0.5B-Instruct', name: 'Qwen 2.5 · 0.5B · Recommended', size: 'Approx. 800 MB CPU Q4; varies by backend', sizeMB: 800, profile: 'balanced', note: 'Best starting balance for Avenra: compact, multilingual, and suitable for everyday reasoning practice. Start here on most modest devices.', language: 'Multilingual', license: 'Apache-2.0 · confirm current upstream model card.' },
  { id: 'onnx-community/SmolLM2-135M-Instruct-ONNX-GQA', name: 'SmolLM2 · 135M · Ultra-light', size: 'Approx. 181 MB CPU Q4; backend varies', sizeMB: 181, profile: 'fast', note: 'Smallest option for quick, simple prompts. Limited reasoning and multilingual coverage; do not rely on it for complex study guidance.', language: 'English-first', license: 'Check the converted repository card and base-model license.' },
  { id: 'HuggingFaceTB/SmolLM2-360M-Instruct', name: 'SmolLM2 · 360M · Fast', size: 'Approx. 388 MB CPU Q4 / 273 MB WebGPU Q4F16', sizeMB: 388, profile: 'fast', note: 'A stronger lightweight option for short explanations and summaries. The model card describes it as primarily English; use Qwen for Indonesian-first work.', language: 'Primarily English', license: 'Apache-2.0 · official Hugging Face model card.' },
  { id: 'onnx-community/Qwen2.5-Coder-0.5B-Instruct', name: 'Qwen 2.5 Coder · 0.5B · Coding', size: 'Approx. 862 MB CPU Q4 / 555 MB WebGPU Q4F16', sizeMB: 862, profile: 'coding', note: 'Specialized for programming explanations and code practice. Choose it for coding lessons, not as the default general learning coach.', language: 'Code-focused; multilingual support varies', license: 'Apache-2.0 · official ONNX model card.' },
  { id: 'onnx-community/Qwen2.5-1.5B-Instruct', name: 'Qwen 2.5 · 1.5B · Stronger', size: 'Approx. 1.2–1.8 GB quantized ONNX; backend varies', sizeMB: 1500, profile: 'reasoning', note: 'Higher-capacity general option for more demanding explanations. Much heavier; use only when the device has sufficient free memory.', language: 'Multilingual', license: 'Apache-2.0 · confirm current upstream model card.' },
]

function formatBytes(value?: number) {
  if (!value) return 'Size unavailable'
  if (value < 1024 ** 3) return `${(value / 1024 ** 2).toFixed(0)} MB`
  return `${(value / 1024 ** 3).toFixed(2)} GB`
}

export default function LocalModelHub() {
  const [ollamaUrl, setOllamaUrl] = useState('http://localhost:11434')
  const [ollamaStatus, setOllamaStatus] = useState('Not connected')
  const [ollamaModels, setOllamaModels] = useState<OllamaModel[]>([])
  const [ollamaModel, setOllamaModel] = useState('')
  const [pullName, setPullName] = useState('qwen2.5:0.5b')
  const [pullProgress, setPullProgress] = useState('')
  const [prompt, setPrompt] = useState('Explain how to evaluate whether a source is reliable. Give a short example.')
  const [answer, setAnswer] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [hfModel, setHfModel] = useState(HF_CATALOG[0].id)
  const [runtime, setRuntime] = useState<Runtime>('wasm')
  const [hfStatus, setHfStatus] = useState('Starting browser runtime…')
  const [hfWorkerReady, setHfWorkerReady] = useState(false)
  const [hfProgress, setHfProgress] = useState('')
  const [hfAnswer, setHfAnswer] = useState('')
  const [maxNewTokens, setMaxNewTokens] = useState(64)
  const [modelSearch, setModelSearch] = useState('')
  const [modelProfileFilter, setModelProfileFilter] = useState<'all' | HfModelProfile>('all')
  const [modelSizeFilter, setModelSizeFilter] = useState<'all' | 'under500' | '500to1000' | 'over1000'>('all')
  const [hfGenerationStats, setHfGenerationStats] = useState('')
  const [savedModels, setSavedModels] = useState<SavedBrowserModel[]>([])
  const [storageNote, setStorageNote] = useState('Checking browser storage…')
  const [storageUsage, setStorageUsage] = useState('')
  const workerRef = useRef<Worker | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    let mounted = true
    if ('gpu' in navigator) setRuntime('webgpu')
    const storedSelection = window.localStorage.getItem('avenra:local-model:selected')
    if (storedSelection && HF_CATALOG.some((model) => model.id === storedSelection)) setHfModel(storedSelection)
    getSavedBrowserModels()
      .then((models) => {
        if (!mounted) return
        setSavedModels(models)
        const selectedId = storedSelection && HF_CATALOG.some((model) => model.id === storedSelection) ? storedSelection : HF_CATALOG[0].id
        if (models.some((model) => model.modelId === selectedId)) setHfStatus('Saved on this device · load to use')
      })
      .catch(() => {
        if (mounted) setStorageNote('Local model records are unavailable in this browser.')
      })
    requestPersistentBrowserStorage()
      .then((result) => {
        if (mounted) setStorageNote(result.granted ? 'Persistent browser storage is granted for this site.' : result.supported ? 'Browser storage persistence was not granted; the browser may evict cached model files.' : 'Persistent browser storage is not supported here.')
      })
      .catch(() => {
        if (mounted) setStorageNote('Could not check browser storage persistence.')
      })
    getBrowserStorageUsage()
      .then((estimate) => {
        if (!mounted) return
        if (typeof estimate.usage === 'number' && typeof estimate.quota === 'number') {
          setStorageUsage(`${(estimate.usage / 1024 ** 3).toFixed(2)} GB used of ${(estimate.quota / 1024 ** 3).toFixed(2)} GB browser storage`)
        }
      })
      .catch(() => undefined)
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const requestedModel = params.get('model')
    if (requestedModel && requestedModel.length <= 160 && /^[a-zA-Z0-9][a-zA-Z0-9._:/-]*$/.test(requestedModel)) {
      setPullName(requestedModel)
    }
  }, [])

  useEffect(() => {
    const worker = new Worker('/workers/local-model.worker.js', { type: 'module' })
    workerRef.current = worker
    worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
      const data = event.data
      if (data.type === 'progress') setHfProgress(data.message || (typeof data.progress === 'number' ? `${Math.round(data.progress)}%` : 'Downloading model files…'))
      if (data.type === 'loaded') {
        setHfStatus(`Ready on ${data.device || 'this device'}`)
        setBusy(false)
        setHfProgress('')
        if (data.modelId) {
          const record: SavedBrowserModel = {
            modelId: data.modelId,
            device: data.device === 'webgpu' ? 'webgpu' : 'wasm',
            savedAt: Date.now(),
            lastLoadedAt: Date.now(),
          }
          saveBrowserModel(record)
            .then(() => getSavedBrowserModels())
            .then(setSavedModels)
            .catch(() => setStorageNote('Model loaded, but Avenra could not save its local model record.'))
        }
      }
      if (data.type === 'token') setHfAnswer((current) => current + (data.text || ''))
      if (data.type === 'result') {
        setHfAnswer((current) => current || data.text || '')
        setBusy(false)
        setHfStatus('Ready · generation complete')
        const total = typeof data.durationMs === 'number' ? `${(data.durationMs / 1000).toFixed(1)}s total` : 'Complete'
        const first = typeof data.firstTextMs === 'number' ? ` · first visible text ${(data.firstTextMs / 1000).toFixed(1)}s` : ''
        setHfGenerationStats(`${total}${first}`)
      }
      if (data.type === 'error') { setError(data.message || 'Browser model operation failed.'); setBusy(false); setHfProgress(''); setHfStatus('Not ready') }
      if (data.type === 'status') {
        if (data.message === 'Browser model worker ready.') setHfWorkerReady(true)
        else setHfStatus(data.message || 'Preparing…')
      }
    }
    worker.onerror = (event: ErrorEvent) => {
      setHfWorkerReady(false)
      setHfStatus('Runtime failed to start')
      setError(`Browser worker error: ${event.message || 'The worker could not start.'} Check the browser console for the blocked resource or policy.`,)
      setBusy(false)
    }
    worker.onmessageerror = () => {
      setHfWorkerReady(false)
      setHfStatus('Runtime communication failed')
      setError('The browser worker sent a message the page could not read. Reload and check browser compatibility.')
      setBusy(false)
    }
    return () => { worker.terminate(); workerRef.current = null; abortRef.current?.abort() }
  }, [])

  const connectOllama = useCallback(async () => {
    setError('')
    setOllamaStatus('Connecting…')
    try {
      const base = normalizeOllamaBaseUrl(ollamaUrl)
      const response = await fetch(`${base}/api/tags`, LOCAL_RUNTIME_FETCH_OPTIONS)
      if (!response.ok) throw new Error(`Ollama returned HTTP ${response.status}.`)
      const data = await response.json() as { models?: OllamaModel[] }
      const models = data.models || []
      setOllamaModels(models)
      setOllamaModel((current) => models.some((model) => model.name === current) ? current : models[0]?.name || '')
      setOllamaStatus(`Connected · ${models.length} installed model(s)`)
    } catch (caught) {
      setOllamaStatus('Not connected')
      setError(caught instanceof Error ? caught.message : 'Could not connect to Ollama. Start Ollama and allow localhost browser access.')
    }
  }, [ollamaUrl])

  const pullOllama = async () => {
    setError(''); setPullProgress('Starting download…'); setBusy(true)
    try {
      const base = normalizeOllamaBaseUrl(ollamaUrl)
      const controller = new AbortController(); abortRef.current = controller
      const response = await fetch(`${base}/api/pull`, { ...LOCAL_RUNTIME_FETCH_OPTIONS, method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: pullName.trim(), stream: true }), signal: controller.signal })
      if (!response.ok || !response.body) throw new Error(`Ollama download failed (HTTP ${response.status}).`)
      await consumeOllamaJsonStream(
        response.body,
        (item: { status?: string; completed?: number; total?: number }) => {
          setPullProgress(item.total
            ? `${item.status || 'Downloading'} · ${Math.round((item.completed || 0) / item.total * 100)}%`
            : item.status || 'Downloading…')
        },
        (item: { status?: string }) => item.status === 'success',
      )
      setPullProgress('Download complete.')
      await connectOllama()
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Model download failed.')
      setPullProgress('')
    } finally { setBusy(false); abortRef.current = null }
  }

  const runOllama = async () => {
    if (!ollamaModel || !prompt.trim()) return
    setError(''); setAnswer(''); setBusy(true)
    try {
      const base = normalizeOllamaBaseUrl(ollamaUrl)
      const response = await fetch(`${base}/api/chat`, { ...LOCAL_RUNTIME_FETCH_OPTIONS, method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: ollamaModel, messages: [{ role: 'user', content: prompt }], stream: true }) })
      if (!response.ok || !response.body) throw new Error(`Ollama inference failed (HTTP ${response.status}).`)
      let output = ''
      await consumeOllamaJsonStream(
        response.body,
        (item: { message?: { content?: string }; done?: boolean }) => {
          output += item.message?.content || ''
          setAnswer(output)
        },
        (item: { done?: boolean }) => item.done === true,
      )
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Ollama inference failed.') }
    finally { setBusy(false) }
  }

  const installHf = () => {
    if (!workerRef.current) { setError('The browser worker is unavailable. Reload this page and check browser support.'); return }
    if (!hfWorkerReady) { setError('The browser worker is still starting. Wait until its status says “Browser model worker ready”, then try again.'); return }
    setError('')
    setBusy(true)
    setHfStatus(savedModels.some((item) => item.modelId === hfModel) ? 'Loading saved model from browser cache…' : 'Downloading and loading model…')
    setHfProgress('Starting…')
    void requestPersistentBrowserStorage().then((result) => {
      setStorageNote(result.granted ? 'Persistent browser storage is granted for this site.' : result.supported ? 'Browser may evict cached files under storage pressure.' : 'Persistent browser storage is not supported here.')
    }).catch(() => setStorageNote('Could not request persistent browser storage.'))
    window.localStorage.setItem('avenra:local-model:selected', hfModel)
    workerRef.current?.postMessage({ type: 'load', modelId: hfModel, device: runtime })
  }
  const runHf = () => {
    if (!prompt.trim()) return
    if (!workerRef.current || !hfWorkerReady) { setError('The browser model runtime is not ready yet. Reload this page and check browser/network support.'); return }
    setError(''); setBusy(true); setHfAnswer(''); setHfGenerationStats('')
    workerRef.current.postMessage({ type: 'generate', prompt: prompt.trim(), maxNewTokens })
    setHfStatus('Generating on this device…')
  }
  const cancelHf = () => {
    workerRef.current?.postMessage({ type: 'cancel' })
    setHfStatus('Cancelling inference…')
  }
  const loadSavedModel = (model: SavedBrowserModel) => {
    setHfModel(model.modelId)
    setRuntime(model.device)
    window.localStorage.setItem('avenra:local-model:selected', model.modelId)
    setError('')
    setBusy(true)
    setHfStatus('Loading saved model from browser cache…')
    setHfProgress('Checking cached model files…')
    workerRef.current?.postMessage({ type: 'load', modelId: model.modelId, device: model.device })
  }

  const selected = HF_CATALOG.find((model) => model.id === hfModel) || HF_CATALOG[0]
  const filteredModels = HF_CATALOG.filter((model) => {
    const query = modelSearch.trim().toLowerCase()
    const matchesSearch = !query || [model.name, model.id, model.note, model.language].some((value) => value.toLowerCase().includes(query))
    const matchesProfile = modelProfileFilter === 'all' || model.profile === modelProfileFilter
    const matchesSize = modelSizeFilter === 'all' || (model.sizeMB !== null && (
      modelSizeFilter === 'under500' ? model.sizeMB < 500 :
      modelSizeFilter === '500to1000' ? model.sizeMB >= 500 && model.sizeMB <= 1000 :
      model.sizeMB > 1000
    ))
    return matchesSearch && matchesProfile && matchesSize
  })
  const selectedIsSaved = savedModels.some((model) => model.modelId === hfModel)

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-[1100px] px-4 pb-12 pt-7 sm:px-7 lg:px-12">
        <PageHeader eyebrow="AVENRA LOCAL INTELLIGENCE" title="Local Model Hub" description="Choose a local runtime, install a model, and test it on this device. Ollama uses its desktop runtime; compatible Hugging Face ONNX models run in your browser. Avenra does not proxy these test prompts through its servers." />
        <Notice tone="warning" className="mt-6" title="Local inference has real device costs">
          Model files can be hundreds of megabytes or several gigabytes. Downloads require internet. CPU/GPU support depends on the model, browser, drivers, available memory, and runtime. Start with small models and close other demanding apps. The browser runtime is not a native installer.
        </Notice>
        {error ? <p role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-800">{error}</p> : null}
        <section className="mt-7 rounded-2xl border border-border bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-serif text-xl">1. Ollama · Desktop runtime</h2><p className="mt-1 text-sm text-muted-foreground">Install Ollama separately, start it, then connect here. Avenra sends download and inference requests to that local app; it does not install Ollama for you.</p></div><span className="text-xs text-muted-foreground">{ollamaStatus}</span></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]"><label className="text-sm">Local Ollama address<input value={ollamaUrl} onChange={(event) => setOllamaUrl(event.target.value)} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2" /></label><div className="self-end"><Button onClick={connectOllama} disabled={busy}>Connect / refresh</Button></div></div>
          <p className="mt-2 text-xs text-muted-foreground">Install Ollama separately from ollama.com. If the browser blocks localhost requests, configure Ollama's OLLAMA_ORIGINS to allow the Avenra origin, then restart Ollama. Do not expose the Ollama port to the public internet.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]"><label className="text-sm">Download model tag<input value={pullName} onChange={(event) => setPullName(event.target.value)} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2" placeholder="e.g. qwen2.5:0.5b" /></label><div className="self-end"><Button onClick={pullOllama} disabled={busy || !pullName.trim()}>Download to device</Button></div></div>
          {pullProgress ? <p className="mt-2 text-xs text-muted-foreground">{pullProgress}</p> : null}
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]"><label className="text-sm">Installed model<select value={ollamaModel} onChange={(event) => setOllamaModel(event.target.value)} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"><option value="">Select an installed model</option>{ollamaModels.map((model) => <option key={model.name} value={model.name}>{model.name} · {formatBytes(model.size)}</option>)}</select></label><div className="self-end"><Button onClick={runOllama} disabled={busy || !ollamaModel}>Run on this device</Button></div></div>
          {ollamaModels.length > 0 ? <ul className="mt-3 space-y-1 text-xs text-muted-foreground">{ollamaModels.map((model) => <li key={model.name}>{model.name} · {formatBytes(model.size)} {model.details?.parameter_size ? `· ${model.details.parameter_size}` : ''}</li>)}</ul> : null}
          {answer ? <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap rounded-xl border border-border bg-background p-3 text-sm">{answer}</pre> : null}
        </section>
        <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-serif text-xl">2. Hugging Face · Browser runtime</h2><p className="mt-1 text-sm text-muted-foreground">Different from Ollama: Avenra downloads compatible ONNX weights from the selected public model repository and loads them in a browser worker. It does not install a desktop runtime.</p></div><span className="text-xs text-muted-foreground">{hfStatus}</span></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <label className="text-sm">Find a model<input value={modelSearch} onChange={(event) => setModelSearch(event.target.value)} placeholder="Search name, language, use…" className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2" /></label>
            <label className="text-sm">Best for<select value={modelProfileFilter} onChange={(event) => setModelProfileFilter(event.target.value as 'all' | HfModelProfile)} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"><option value="all">All use cases</option><option value="fast">Fast / lightweight</option><option value="balanced">Balanced learning</option><option value="reasoning">More capable reasoning</option><option value="coding">Coding practice</option></select></label>
            <label className="text-sm">Approx. download size<select value={modelSizeFilter} onChange={(event) => setModelSizeFilter(event.target.value as typeof modelSizeFilter)} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2"><option value="all">All sizes</option><option value="under500">Under 500 MB</option><option value="500to1000">500 MB–1 GB</option><option value="over1000">Over 1 GB</option></select></label>
          </div>
          <label className="mt-3 block text-sm">Model catalogue<select value={hfModel} onChange={(event) => { const next = event.target.value; setHfModel(next); window.localStorage.setItem('avenra:local-model:selected', next); setHfStatus(savedModels.some((model) => model.modelId === next) ? 'Saved on this device · load to use' : 'Not downloaded on this device') }} className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2">{!filteredModels.some((model) => model.id === hfModel) ? <option value={hfModel}>{selected.name} · current selection</option> : null}{filteredModels.map((model) => <option key={model.id} value={model.id}>{model.name} · {model.size}</option>)}</select></label>
          <p className="mt-2 text-sm text-muted-foreground">{selected.note} Estimated download: {selected.size}. Language: {selected.language}. {selected.license}</p>
          <p className="mt-2 text-xs text-muted-foreground">Showing {filteredModels.length} matching choices from {HF_CATALOG.length} curated browser-compatible models. Sizes are approximate weight-file sizes, not guaranteed total downloads; tokenizer and runtime files add overhead. The model must be downloaded once before offline inference.</p>
          <div className="mt-4 flex flex-wrap items-end gap-2"><button type="button" onClick={() => setRuntime('wasm')} aria-pressed={runtime === 'wasm'} className="rounded-full border px-4 py-2 text-sm">CPU · WASM</button><button type="button" onClick={() => setRuntime('webgpu')} aria-pressed={runtime === 'webgpu'} disabled={typeof navigator !== 'undefined' && !('gpu' in navigator)} className="rounded-full border px-4 py-2 text-sm disabled:opacity-40">GPU · WebGPU</button><label className="text-xs text-muted-foreground">Answer length<select value={maxNewTokens} onChange={(event) => setMaxNewTokens(Number(event.target.value))} className="mt-1 block rounded-xl border border-border bg-background px-3 py-2 text-sm"><option value={48}>Quick · 48 tokens</option><option value={64}>Balanced · 64 tokens</option><option value={96}>Detailed · 96 tokens</option><option value={160}>Long · 160 tokens</option></select></label><Button onClick={installHf} disabled={busy}>{selectedIsSaved ? 'Load saved model' : 'Download & load model'}</Button><Button variant="secondary" onClick={runHf} disabled={busy || !hfWorkerReady || hfStatus.indexOf('Ready') !== 0}>Run locally</Button>{hfStatus.startsWith('Generating') || hfStatus.startsWith('Running') ? <Button variant="secondary" onClick={cancelHf}>Cancel inference</Button> : null}</div>
          {hfProgress ? <p className="mt-3 text-xs text-muted-foreground">{hfProgress}</p> : null}
          <div className="mt-3 rounded-xl border border-border bg-background p-3 text-xs text-muted-foreground">
            <p>{storageNote}</p>
            {storageUsage ? <p className="mt-1">{storageUsage}</p> : null}
            <p className="mt-1">Successfully loaded models are remembered in IndexedDB. Transformers.js keeps model files in browser-managed cache so later visits can reuse them without a full download. Browser storage can still be evicted or cleared by the user.</p>
          </div>
          {savedModels.length > 0 ? <div className="mt-4 rounded-xl border border-border p-3"><p className="text-sm font-medium">Saved models on this device</p><ul className="mt-2 space-y-2">{savedModels.map((model) => <li key={model.modelId} className="flex flex-wrap items-center justify-between gap-2 text-xs"><span className="min-w-0 break-all text-muted-foreground">{model.modelId} · {model.device.toUpperCase()}</span><Button size="sm" variant="secondary" disabled={busy} onClick={() => loadSavedModel(model)}>Load saved</Button></li>)}</ul></div> : null}
          {hfGenerationStats ? <p className="mt-3 text-xs text-muted-foreground">Generation timing: {hfGenerationStats}</p> : null}
          {hfAnswer ? <pre className="mt-4 max-h-80 overflow-auto whitespace-pre-wrap rounded-xl border border-border bg-background p-3 text-sm">{hfAnswer}</pre> : null}
          <p className="mt-3 text-xs text-muted-foreground">The sidebar and this page use the same model description. Browser cache is device-local, not cloud storage. Persistent-storage permission reduces eviction risk where supported, but cannot prevent users or browsers from clearing site data. WebGPU is experimental; CPU/WASM is the compatibility fallback.</p>
        </section>
        <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
          <h2 className="font-serif text-xl">Shared test prompt</h2>
          <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} maxLength={4000} className="mt-3 min-h-28 w-full rounded-xl border border-border bg-background p-3 text-sm" />
          <p className="mt-2 text-xs text-muted-foreground">The prompt is sent directly to the selected local runtime. Avoid entering sensitive information on shared devices.</p>
          <div className="mt-3 flex flex-wrap gap-2"><Button variant="secondary" onClick={() => { setAnswer(''); setHfAnswer('') }}>Clear results</Button></div>
        </section>
        <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
          <h2 className="font-serif text-xl">Also available: Local Speech Studio</h2>
          <p className="mt-2 text-sm text-muted-foreground">Speech recognition and speech generation are maintained as a separate browser-local workflow.</p>
          <a className="mt-3 inline-flex text-sm font-medium underline underline-offset-4" href="/models/local/speech">Open Local Speech Studio</a>
        </section>
      </main>
    </AppShell>
  )
}
