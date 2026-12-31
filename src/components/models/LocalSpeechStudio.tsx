'use client'

import { useEffect, useRef, useState } from 'react'
import AppShell from '@/components/AppShell'
import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/Button'
import { Notice } from '@/components/Notice'
import { detectWebGpuCapability } from '@/lib/webgpu-capability'

type WorkerMessage = {
  type: string
  task?: string
  status?: string
  message?: string
  text?: string
  audio?: Float32Array
  samplingRate?: number
  progress?: { status?: string; progress?: number; file?: string }
  modelId?: string
  device?: string
}
type SpeechWorker = Worker

function resample(input: Float32Array, fromRate: number, toRate: number): Float32Array {
  if (fromRate === toRate) return input
  const ratio = fromRate / toRate
  const output = new Float32Array(Math.ceil(input.length / ratio))
  for (let i = 0; i < output.length; i++) {
    const position = i * ratio
    const left = Math.floor(position)
    const right = Math.min(left + 1, input.length - 1)
    const weight = position - left
    output[i] = input[left] * (1 - weight) + input[right] * weight
  }
  return output
}

function toWav(samples: Float32Array, sampleRate: number): Blob {
  const buffer = new ArrayBuffer(44 + samples.length * 2)
  const view = new DataView(buffer)
  const write = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i))
  }
  write(0, 'RIFF'); view.setUint32(4, 36 + samples.length * 2, true)
  write(8, 'WAVE'); write(12, 'fmt '); view.setUint32(16, 16, true)
  view.setUint16(20, 1, true); view.setUint16(22, 1, true)
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true)
  view.setUint16(32, 2, true); view.setUint16(34, 16, true)
  write(36, 'data'); view.setUint32(40, samples.length * 2, true)
  for (let i = 0; i < samples.length; i++) {
    const value = Math.max(-1, Math.min(1, samples[i]))
    view.setInt16(44 + i * 2, value < 0 ? value * 0x8000 : value * 0x7fff, true)
  }
  return new Blob([buffer], { type: 'audio/wav' })
}

export default function LocalSpeechStudio() {
  const workerRef = useRef<SpeechWorker | null>(null)
  const [workerReady, setWorkerReady] = useState(false)
  const [sttReady, setSttReady] = useState(false)
  const [ttsReady, setTtsReady] = useState(false)
  const [ttsModelId, setTtsModelId] = useState('')
  const [device, setDevice] = useState<'wasm' | 'webgpu'>('wasm')
  const [webGpuHardwareAvailable, setWebGpuHardwareAvailable] = useState(false)
  const [webGpuDetail, setWebGpuDetail] = useState('Checking WebGPU hardware…')
  const [progress, setProgress] = useState('')
  const [status, setStatus] = useState('Loading speech runtime…')
  const [error, setError] = useState('')
  const [transcript, setTranscript] = useState('')
  const [text, setText] = useState('Welcome to Avenra. Think independently and learn deeply.')
  const [audioUrl, setAudioUrl] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let mounted = true
    void detectWebGpuCapability().then((capability) => {
      if (!mounted) return
      setWebGpuHardwareAvailable(capability.hardwareAccelerated)
      setWebGpuDetail(capability.detail)
    })
    const worker = new Worker('/workers/local-speech.worker.js', { type: 'module' })
    workerRef.current = worker
    worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
      const message = event.data
      if (message.type === 'ready') { setWorkerReady(true); setStatus('Local runtime ready. Models are not installed yet.') }
      if (message.type === 'status') { setBusy(true); setStatus(message.status === 'loading' ? 'Downloading and preparing model…' : 'Running inference on this device…') }
      if (message.type === 'fallback') setStatus(message.message || 'Switching to CPU/WASM…')
      if (message.type === 'progress') {
        const p = message.progress
        if (p) setProgress(p.file ? `${p.file} — ${Math.round(p.progress || 0)}%` : p.status || 'Preparing model…')
      }
      if (message.type === 'loaded') {
        if (message.task === 'stt') setSttReady(true)
        if (message.task === 'tts') { setTtsReady(true); setTtsModelId(message.modelId || '') }
        setBusy(false); setProgress(''); setStatus(`${message.task === 'stt' ? 'Speech recognition' : 'Speech synthesis'} model ready on ${message.device || 'this device'}.`)
      }
      if (message.type === 'transcript') { setTranscript(message.text || ''); setBusy(false); setStatus('Transcription completed locally.') }
      if (message.type === 'audio' && message.audio) {
        const url = URL.createObjectURL(toWav(message.audio, message.samplingRate || 16000))
        setAudioUrl((previous) => { if (previous) URL.revokeObjectURL(previous); return url })
        setBusy(false); setStatus('Speech generated locally.')
      }
      if (message.type === 'error') { setError(message.message || 'Local inference failed.'); setBusy(false); setProgress(''); setStatus('Model operation failed.') }
    }
    worker.onerror = () => { setError('The local model worker could not start. Check browser support and content-security settings.'); setBusy(false) }
    return () => { mounted = false; worker.terminate(); workerRef.current = null; if (audioUrl) URL.revokeObjectURL(audioUrl) }
  // Worker lifetime is the component lifetime.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const install = (task: 'stt' | 'tts', language: 'en' | 'id' = 'id') => {
    setError(''); setProgress('Starting model download…'); setBusy(true)
    const modelId = task === 'stt' ? 'onnx-community/whisper-tiny' : language === 'id' ? 'payam1394/traxlate-mms-tts-ind' : 'Xenova/mms-tts-eng'
    workerRef.current?.postMessage({ type: 'load', task, modelId, device })
  }

  const transcribe = async (file: File) => {
    if (!workerRef.current || !sttReady) return
    setError(''); setBusy(true); setStatus('Preparing audio…')
    if (file.size > 25 * 1024 * 1024) {
      setError('Choose an audio file smaller than 25 MB.')
      setBusy(false)
      return
    }
    const context = new AudioContext()
    try {
      const decoded = await context.decodeAudioData(await file.arrayBuffer())
      if (decoded.duration > 10 * 60) throw new Error('Audio must be 10 minutes or shorter for this browser-local preview.')
      const mono = new Float32Array(decoded.length)
      for (let channel = 0; channel < decoded.numberOfChannels; channel++) {
        const data = decoded.getChannelData(channel)
        for (let i = 0; i < data.length; i++) mono[i] += data[i] / decoded.numberOfChannels
      }
      const samples = resample(mono, decoded.sampleRate, 16000)
      workerRef.current.postMessage({ type: 'transcribe', audio: samples, samplingRate: 16000 }, [samples.buffer])
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not decode this audio file.')
      setBusy(false)
    } finally {
      await context.close().catch(() => undefined)
    }
  }

  const synthesize = () => {
    if (!text.trim() || !workerRef.current) return
    setError(''); setBusy(true)
    workerRef.current.postMessage({ type: 'synthesize', text: text.trim() })
  }

  return (
    <AppShell>
      <main className="mx-auto w-full max-w-[1040px] px-4 pb-12 pt-7 sm:px-7 lg:px-12">
        <PageHeader eyebrow="AVENRA LOCAL INTELLIGENCE" title="Local Speech Studio" description="Install speech models and run transcription or speech generation directly in this browser. Model files are fetched from their publishers and cached by the browser." />
        <Notice tone="warning" className="mt-6" title="Experimental browser runtime">
          This first implementation uses WebAssembly CPU inference. WebGPU is optional and may fail on unsupported browsers or devices. Model downloads require internet; inference runs on-device after the model loads. Do not upload private recordings unless you are comfortable selecting that file in this browser.
        </Notice>
        <section className="mt-7 rounded-2xl border border-border bg-surface p-5">
          <h2 className="font-serif text-xl">Device runtime</h2>
          <p className="mt-1 text-sm text-muted-foreground">Choose CPU for compatibility. WebGPU is experimental and is not guaranteed to be faster.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => setDevice('wasm')} aria-pressed={device === 'wasm'} className="rounded-full border px-4 py-2 text-sm">CPU · WASM</button>
            <button type="button" onClick={() => setDevice('webgpu')} aria-pressed={device === 'webgpu'} disabled={!webGpuHardwareAvailable} className="rounded-full border px-4 py-2 text-sm disabled:opacity-40">GPU · WebGPU</button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{webGpuDetail} · CPU/WASM remains available as the compatibility path.</p>
          <p className="mt-3 text-xs text-muted-foreground">Runtime status: {status}</p>
          {progress ? <p className="mt-1 break-all text-xs text-muted-foreground">{progress}</p> : null}
          {!workerReady ? <p className="mt-2 text-xs text-muted-foreground">Initializing runtime…</p> : null}
          {error ? <p role="alert" className="mt-3 text-sm text-red-700">{error}</p> : null}
        </section>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between gap-3"><h2 className="font-serif text-xl">Speech to text</h2><span className="text-xs">{sttReady ? 'Installed' : 'Not installed'}</span></div>
            <p className="mt-2 text-sm text-muted-foreground">Whisper Tiny multilingual · ONNX · CPU/GPU runtime selection. First download is approximately model-dependent and may take time.</p>
            <Button className="mt-4" onClick={() => install('stt')} disabled={!workerReady || busy || sttReady}> {sttReady ? 'Model installed' : 'Install speech model'} </Button>
            <label className="mt-5 block text-sm font-medium" htmlFor="stt-audio">Choose an audio recording</label>
            <input id="stt-audio" className="mt-2 block w-full text-sm" type="file" accept="audio/*" disabled={!sttReady || busy} onChange={(event) => { const file = event.target.files?.[0]; if (file) void transcribe(file) }} />
            <label className="mt-4 block text-sm font-medium" htmlFor="stt-transcript">Transcription result</label>
            <textarea id="stt-transcript" readOnly value={transcript} className="mt-2 min-h-28 w-full rounded-xl border border-border bg-background p-3 text-sm" placeholder="Your locally transcribed text will appear here." />
          </section>
          <section className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between gap-3"><h2 className="font-serif text-xl">Text to speech</h2><span className="text-xs">{ttsReady ? 'Installed' : 'Not installed'}</span></div>
            <p className="mt-2 text-sm text-muted-foreground">Indonesian MMS-TTS ONNX model. The model card carries CC-BY-NC-4.0; non-commercial use only. English model is also available.</p>
            <Button className="mt-4" onClick={() => install('tts', 'id')} disabled={!workerReady || busy || ttsModelId === 'payam1394/traxlate-mms-tts-ind'}>{ttsModelId === 'payam1394/traxlate-mms-tts-ind' ? 'Indonesian voice installed' : 'Install Indonesian voice'}</Button>
            <Button className="mt-2" variant="secondary" onClick={() => install('tts', 'en')} disabled={!workerReady || busy || ttsModelId === 'Xenova/mms-tts-eng'}>{ttsModelId === 'Xenova/mms-tts-eng' ? 'English voice installed' : 'Install English voice'}</Button>
            <label className="mt-5 block text-sm font-medium" htmlFor="tts-text">Text to speak</label>
            <textarea id="tts-text" value={text} onChange={(event) => setText(event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-border bg-background p-3 text-sm" maxLength={1200} />
            <Button className="mt-3" onClick={synthesize} disabled={!ttsReady || busy || !text.trim()}>Generate speech locally</Button>
            {audioUrl ? <audio className="mt-4 w-full" controls src={audioUrl}>Audio playback is unavailable.</audio> : null}
          </section>
        </div>
        <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
          <h2 className="font-serif text-xl">How local installation works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
            <li>Select Install. The model weights download from Hugging Face on first use.</li>
            <li>The Transformers.js runtime caches model files using browser storage where supported.</li>
            <li>After loading, audio inference runs in a browser worker; audio is not sent to Avenra's server by this feature.</li>
            <li>To remove cached model files, clear this site's stored data from your browser settings. This also removes other Avenra browser preferences.</li>
          </ol>
        </section>
      </main>
    </AppShell>
  )
}
