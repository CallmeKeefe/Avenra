'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, CircleAlert, Cpu, ExternalLink, LoaderCircle, Play, PlugZap, Search, Square } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import {
  discoverLocalModels,
  downloadLmStudioModel,
  downloadOllamaModel,
  LocalAiError,
  readLocalTextFile,
  type LocalTextDocument,
  streamLocalChat,
  streamHuggingFaceMcpSearch,
  type LmStudioMcpEvent,
  type LocalModel,
  type LocalModelProvider,
  type LocalModelDownloadProgress,
} from '@/lib/local-ai'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import { getAvenraPlugin } from '@/lib/plugins'
import { buildLearningSkillInstructions, LEARNING_SKILLS, type LearningSkillId } from '@/lib/learning-skills'

type ConnectionState = 'idle' | 'checking' | 'connected' | 'unavailable' | 'error'

const DEFAULT_URL: Record<LocalModelProvider, string> = {
  ollama: 'http://127.0.0.1:11434',
  'lm-studio': 'http://127.0.0.1:1234',
}

export default function LocalAiView() {
  const { language } = useTranslation()
  const plugin = getAvenraPlugin('local-learning-lab')
  const id = language === 'id'
  const [provider, setProvider] = useState<LocalModelProvider>('ollama')
  const [baseUrl, setBaseUrl] = useState(DEFAULT_URL.ollama)
  const [apiToken, setApiToken] = useState('')
  const [models, setModels] = useState<LocalModel[]>([])
  const [selectedModel, setSelectedModel] = useState('')
  const [connection, setConnection] = useState<ConnectionState>('idle')
  const [connectionMessage, setConnectionMessage] = useState('')
  const [selectedSkill, setSelectedSkill] = useState<LearningSkillId>('socratic-questioning')
  const [document, setDocument] = useState<LocalTextDocument | null>(null)
  const [documentError, setDocumentError] = useState('')
  const [downloadReference, setDownloadReference] = useState('')
  const [quantization, setQuantization] = useState('Q4_K_M')
  const [confirmDownload, setConfirmDownload] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [downloadProgress, setDownloadProgress] = useState<LocalModelDownloadProgress | null>(null)
  const [downloadError, setDownloadError] = useState('')
  const downloadController = useRef<AbortController | null>(null)
  const connectionController = useRef<AbortController | null>(null)
  const [prompt, setPrompt] = useState('')
  const [answer, setAnswer] = useState('')
  const [generating, setGenerating] = useState(false)
  const [generationError, setGenerationError] = useState('')
  const [mcpQuery, setMcpQuery] = useState('')
  const [mcpResult, setMcpResult] = useState('')
  const [mcpActivity, setMcpActivity] = useState<string[]>([])
  const [mcpError, setMcpError] = useState('')
  const [mcpSearching, setMcpSearching] = useState(false)
  const mcpController = useRef<AbortController | null>(null)
  const controller = useRef<AbortController | null>(null)

  useEffect(() => () => {
    controller.current?.abort()
    downloadController.current?.abort()
    mcpController.current?.abort()
    connectionController.current?.abort()
  }, [])

  const copy = id
    ? {
        eyebrow: 'AI lokal · Runtime perangkat',
        title: 'Hubungkan model yang berjalan di perangkatmu.',
        lead: 'Avenra dapat mengirim permintaan langsung ke runtime lokal yang kamu pilih. Model, unduhan, dan proses inferensi tetap dikelola oleh Ollama atau LM Studio.',
        privacy: 'Permintaan uji dikirim langsung dari browser ke localhost. Avenra tidak meneruskannya melalui server Avenra dan tidak menyimpan token atau percakapan uji ini.',
        caveat: 'Ini adalah pratinjau playground inferensi lokal dan satu pencarian MCP terbatas melalui LM Studio. Runtime nyata, unduhan, dan koneksi MCP belum diverifikasi pada perangkat/browser langsung. Ini belum mengganti penyedia Companion utama atau menyediakan host MCP umum. Tidak ada fallback cloud otomatis.',
        provider: 'Runtime',
        ollama: 'Ollama',
        lmStudio: 'LM Studio',
        endpoint: 'Alamat lokal',
        token: 'Token API LM Studio (opsional)',
        tokenHint: 'Hanya disimpan di memori halaman ini dan dikirim ke runtime lokal.',
        connect: 'Periksa koneksi',
        checking: 'Memeriksa…',
        connected: 'Terhubung',
        notConnected: 'Belum terhubung',
        unavailable: 'Runtime tidak tersedia',
        model: 'Model yang terpasang',
        chooseModel: 'Pilih model',
        noModels: 'Runtime merespons, tetapi belum ada model yang terdeteksi.',
        skillLabel: 'Keterampilan belajar',
        mcpTitle: 'Pencarian model melalui MCP',
        mcpLead: 'LM Studio 0.4.0+ menjalankan koneksi MCP ke Hugging Face. Avenra membatasi integrasi ini hanya pada alat model_search untuk metadata model publik. Query dikirim ke Hugging Face; jangan masukkan informasi pribadi. Aktifkan Allow per-request MCPs di pengaturan server LM Studio.',
        mcpQueryLabel: 'Cari model publik',
        mcpPlaceholder: 'model teks multibahasa kecil untuk perangkat RAM 12 GB',
        mcpButton: 'Cari melalui MCP',
        mcpSearching: 'Mencari…',
        mcpResult: 'Hasil pencarian MCP',
        mcpNoResult: 'Hasil akan muncul di sini.',
        mcpActivity: 'Aktivitas alat MCP',
        mcpDisabled: 'Pilih LM Studio, hubungkan runtime, dan pilih model terlebih dahulu.',
        mcpDocs: 'Dokumentasi MCP LM Studio',
        downloadTitle: 'Pasang model ke runtime lokal',
        downloadHint: 'Ollama menerima ID model, misalnya qwen3:0.6b. LM Studio menerima publisher/model atau URL repositori Hugging Face yang tepat.',
        downloadInput: 'ID model atau URL Hugging Face',
        quantization: 'Kuantisasi',
        confirmDownloadLabel: 'Saya sudah memeriksa ukuran, lisensi, dan kecocokan perangkat, serta menyetujui unduhan ini.',
        downloadButton: 'Unduh model',
        downloading: 'Mengunduh…',
        downloadComplete: 'Unduhan selesai. Memperbarui daftar model…',
        downloadWarning: 'Model dapat berukuran beberapa gigabita. Avenra tidak dapat memastikan ruang disk atau performa perangkatmu. Periksa ukuran dan lisensi di runtime sebelum mengunduh.',
        downloadFailed: 'Unduhan gagal',
        downloadStarted: 'Permintaan unduhan dikirim ke runtime lokal.',
        downloadUnknown: 'Menunggu status dari runtime…',
        attachFile: 'Lampirkan catatan teks',
        fileHint: 'Pilih satu berkas .txt atau Markdown (maks. 64 KB dan 11.500 karakter). Isinya hanya dikirim ke runtime lokal saat kamu menjalankan model.',
        removeFile: 'Hapus berkas',
        prompt: 'Uji inferensi lokal',
        promptHint: 'Masukkan pertanyaan pembelajaran. Hanya teks ini yang dikirim dalam uji.',
        placeholder: 'Apa perbedaan antara klaim, bukti, dan kesimpulan?',
        run: 'Jalankan model',
        running: 'Menghasilkan…',
        stop: 'Hentikan',
        result: 'Respons model lokal',
        noResult: 'Respons akan muncul di sini.',
        error: 'Terjadi kesalahan',
        setup: 'Persiapan runtime',
        ollamaSetup: 'Pasang Ollama, jalankan server, lalu unduh model yang sesuai. Jika CORS memblokir Avenra, atur OLLAMA_ORIGINS hanya ke https://avenra-learn.vercel.app lalu mulai ulang Ollama. Biarkan server tetap di loopback; jangan buka akses jaringan.',
        lmSetup: 'Buka tab Developer, aktifkan server lokal, aktifkan CORS untuk origin Avenra, dan biarkan Serve on Local Network nonaktif. Aktifkan Allow per-request MCPs hanya jika ingin memakai pencarian MCP.',
        docs: 'Dokumentasi resmi',
        back: 'Kembali ke Model Library',
        capability: 'Yang diimplementasikan di halaman ini: daftar model, unduhan melalui runtime dengan persetujuan, dan inferensi teks streaming. Pencarian MCP Hugging Face terbatas tersedia melalui LM Studio. Kemampuan vision, audio, dan tool calling lainnya tidak diasumsikan.',
        quickStartTitle: 'Mulai di sini · 4 langkah',
        quickStartLead: 'Runtime adalah aplikasi yang menjalankan model di perangkatmu. Model adalah file bobot AI yang perlu diunduh secara terpisah. Avenra menghubungkan keduanya, tetapi tidak memasang aplikasi desktop untukmu.',
        stepOneTitle: '1. Pasang satu runtime',
        stepOneBody: 'Pilih Ollama atau LM Studio, lalu pasang dari situs resminya. Kamu tidak perlu memasang keduanya.',
        stepTwoTitle: '2. Jalankan dan hubungkan',
        stepTwoBody: 'Buka aplikasi runtime dan mulai server lokalnya. Pilih runtime yang sama di bawah, gunakan alamat localhost bawaan, lalu tekan Periksa koneksi.',
        stepThreeTitle: '3. Unduh model',
        stepThreeBody: 'Setelah runtime terhubung, buka bagian Pasang model. Periksa ukuran, lisensi, format, dan kebutuhan perangkat sebelum menyetujui unduhan.',
        stepFourTitle: '4. Jalankan uji singkat',
        stepFourBody: 'Pilih model yang sudah terpasang, tulis pertanyaan sederhana, lalu jalankan. Respons nyata adalah bukti bahwa inferensi teks berhasil pada perangkat ini.',
        statusMeaning: 'Penting: status Terhubung hanya membuktikan Avenra dapat membaca daftar model dari runtime. Itu bukan bukti model sudah terpasang atau inferensi berhasil. Tidak ada fallback cloud otomatis.',
        guideRuntimeLink: 'Panduan resmi Ollama',
        guideLmLink: 'Panduan resmi LM Studio',
        failed: 'Koneksi gagal. Pastikan runtime berjalan dan pengaturan CORS mengizinkan origin Avenra.',
      }
    : {
        eyebrow: 'Local AI · Device runtime',
        title: 'Connect a model running on your device.',
        lead: 'Avenra can send requests directly to a local runtime you choose. Model installation, downloads, and inference remain managed by Ollama or LM Studio.',
        privacy: 'Test requests go directly from your browser to localhost. They are not proxied through Avenra’s server, and this page does not persist your token or test conversation.',
        caveat: 'Preview: this is a local inference playground with one restricted MCP search delegated to LM Studio. Real runtime, downloads, and MCP execution have not yet been verified on a live device/browser. It does not replace the main Companion provider or provide a generic MCP host. There is no automatic cloud fallback.',
        provider: 'Runtime',
        ollama: 'Ollama',
        lmStudio: 'LM Studio',
        endpoint: 'Local address',
        token: 'LM Studio API token (optional)',
        tokenHint: 'Kept only in this page’s memory and sent to the local runtime.',
        connect: 'Check connection',
        checking: 'Checking…',
        connected: 'Connected',
        notConnected: 'Not connected',
        unavailable: 'Runtime unavailable',
        model: 'Installed models',
        chooseModel: 'Choose a model',
        noModels: 'The runtime responded, but no models were detected.',
        skillLabel: 'Learning skill',
        mcpTitle: 'Hugging Face model search via MCP',
        mcpLead: 'LM Studio 0.4.0+ runs a real MCP connection to Hugging Face. Avenra restricts this integration to the model_search tool for public model metadata only. Your query is sent to Hugging Face; do not include private information. Enable Allow per-request MCPs in LM Studio Server Settings.',
        mcpQueryLabel: 'Search public models',
        mcpPlaceholder: 'small multilingual text models for a 12 GB RAM device',
        mcpButton: 'Search via MCP',
        mcpSearching: 'Searching…',
        mcpResult: 'MCP search result',
        mcpNoResult: 'The result will appear here.',
        mcpActivity: 'MCP tool activity',
        mcpDisabled: 'Select LM Studio, connect the runtime, and choose a model first.',
        mcpDocs: 'LM Studio MCP documentation',
        downloadTitle: 'Install a model into the local runtime',
        downloadHint: 'Ollama accepts a model ID such as qwen3:0.6b. LM Studio accepts publisher/model or an exact Hugging Face repository URL.',
        downloadInput: 'Model ID or Hugging Face URL',
        quantization: 'Quantization',
        confirmDownloadLabel: 'I checked the model size, licence, and device compatibility, and I approve this download.',
        downloadButton: 'Download model',
        downloading: 'Downloading…',
        downloadComplete: 'Download complete. Refreshing the model list…',
        downloadWarning: 'Models can be several gigabytes. Avenra cannot verify your free disk space or device performance. Check the size and licence in your runtime before downloading.',
        downloadFailed: 'Download failed',
        downloadStarted: 'Download request sent to the local runtime.',
        downloadUnknown: 'Waiting for runtime status…',
        attachFile: 'Attach a text note',
        fileHint: 'Choose one .txt or Markdown file (max 64 KB and 11,500 characters). Its contents are sent only to the local runtime when you run the model.',
        removeFile: 'Remove file',
        prompt: 'Test local inference',
        promptHint: 'Enter a learning question. Only this text is sent in this test.',
        placeholder: 'What is the difference between a claim, evidence, and a conclusion?',
        run: 'Run model',
        running: 'Generating…',
        stop: 'Stop',
        result: 'Local model response',
        noResult: 'The response will appear here.',
        error: 'Something went wrong',
        setup: 'Runtime setup',
        ollamaSetup: 'Install Ollama, start its server, then download a model that fits your device. If CORS blocks Avenra, set OLLAMA_ORIGINS to https://avenra-learn.vercel.app only and restart Ollama. Keep the server on loopback; do not expose it to your network.',
        lmSetup: 'Open the Developer tab, start the local server, enable CORS for Avenra’s origin, and keep Serve on Local Network disabled. Enable Allow per-request MCPs only if you intend to use MCP search.',
        docs: 'Official documentation',
        back: 'Back to Model Library',
        capability: 'Implemented here: model listing, user-approved runtime downloads, streaming text inference, and a restricted Hugging Face MCP model search through LM Studio. Other vision, audio, and tool-calling capabilities are not assumed.',
        quickStartTitle: 'Start here · 4 steps',
        quickStartLead: 'A runtime is the desktop app that runs a model on your device. A model is the AI weight files it needs. They are separate: Avenra connects to a runtime but does not install the desktop app for you.',
        stepOneTitle: '1. Install one runtime',
        stepOneBody: 'Choose Ollama or LM Studio and install it from its official website. You do not need both.',
        stepTwoTitle: '2. Start it and connect',
        stepTwoBody: 'Open the runtime and start its local server. Select the same runtime below, keep its default localhost address, then choose Check connection.',
        stepThreeTitle: '3. Download a model',
        stepThreeBody: 'After the runtime connects, open Install a model. Check the model size, licence, format, and device requirements before approving the download.',
        stepFourTitle: '4. Run a small test',
        stepFourBody: 'Choose an installed model, enter a simple question, and run it. An actual response is evidence that text inference worked on this device.',
        statusMeaning: 'Important: Connected only means Avenra can read the runtime model list. It does not prove a model is installed or inference works. There is no automatic cloud fallback.',
        guideRuntimeLink: 'Official Ollama guide',
        guideLmLink: 'Official LM Studio guide',
        failed: 'Connection failed. Make sure the runtime is running and its CORS settings allow Avenra’s origin.',
      }

  const connect = async () => {
    connectionController.current?.abort()
    const nextController = new AbortController()
    connectionController.current = nextController
    setConnection('checking')
    setConnectionMessage('')
    setModels([])
    setSelectedModel('')
    try {
      const found = await discoverLocalModels({ provider, baseUrl, apiToken }, fetch, nextController.signal)
      if (connectionController.current !== nextController) return
      setModels(found)
      setSelectedModel(found[0]?.id ?? '')
      setConnection('connected')
      setConnectionMessage(found.length ? copy.connected : copy.noModels)
    } catch (error) {
      if (nextController.signal.aborted || connectionController.current !== nextController) return
      setConnection(error instanceof LocalAiError && error.code === 'unavailable' ? 'unavailable' : 'error')
      setConnectionMessage(error instanceof Error ? error.message : copy.failed)
    } finally {
      if (connectionController.current === nextController) connectionController.current = null
    }
  }

  const download = async () => {
    if (!confirmDownload || !downloadReference.trim() || connection !== 'connected' || downloading) return
    const nextController = new AbortController()
    downloadController.current = nextController
    setDownloading(true)
    setDownloadProgress({ status: 'starting', message: copy.downloadStarted })
    setDownloadError('')
    try {
      const onProgress = (progress: LocalModelDownloadProgress) => setDownloadProgress(progress)
      if (provider === 'ollama') {
        await downloadOllamaModel(
          { provider, baseUrl },
          downloadReference,
          onProgress,
          fetch,
          nextController.signal
        )
      } else {
        await downloadLmStudioModel(
          { provider, baseUrl, apiToken },
          downloadReference,
          quantization,
          onProgress,
          fetch,
          nextController.signal
        )
      }
      setDownloadProgress((current) =>
        current?.status === 'already_downloaded' ? current : { status: 'completed' }
      )
      await connect()
    } catch (error) {
      if (error instanceof LocalAiError && error.code === 'cancelled') return
      setDownloadError(error instanceof Error ? error.message : copy.downloadFailed)
    } finally {
      if (downloadController.current === nextController) {
        downloadController.current = null
        setDownloading(false)
      }
    }
  }

  const searchHuggingFaceMcp = async () => {
    if (provider !== 'lm-studio' || connection !== 'connected' || !selectedModel || mcpQuery.trim().length < 3) return
    mcpController.current?.abort()
    const nextController = new AbortController()
    mcpController.current = nextController
    setMcpSearching(true)
    setMcpResult('')
    setMcpActivity([])
    setMcpError('')
    try {
      await streamHuggingFaceMcpSearch(
        { provider: 'lm-studio', baseUrl, apiToken },
        selectedModel,
        mcpQuery,
        (event: LmStudioMcpEvent) => {
          if (event.type === 'message.delta' && event.content) {
            setMcpResult((current) => current + event.content)
          }
          if (event.type === 'tool_call.start') {
            setMcpActivity((current) => [...current, 'Started: ' + (event.tool || 'MCP tool')].slice(-8))
          }
          if (event.type === 'tool_call.success') {
            setMcpActivity((current) => [...current, 'Completed: ' + (event.tool || 'MCP tool')].slice(-8))
          }
          if (event.type === 'tool_call.failure') {
            setMcpActivity((current) => [...current, 'Failed: ' + (event.tool || 'MCP tool')].slice(-8))
            setMcpError(event.reason || 'MCP tool call failed.')
          }
          if (event.type === 'error') {
            setMcpError(event.error?.message || 'LM Studio reported an MCP error.')
          }
        },
        fetch,
        nextController.signal
      )
    } catch (error) {
      if (error instanceof LocalAiError && error.code === 'cancelled') return
      setMcpError(error instanceof Error ? error.message : copy.failed)
    } finally {
      if (mcpController.current === nextController) {
        mcpController.current = null
        setMcpSearching(false)
      }
    }
  }

  const run = async () => {
    if (!selectedModel || !prompt.trim()) return
    controller.current?.abort()
    const nextController = new AbortController()
    controller.current = nextController
    setGenerating(true)
    setAnswer('')
    setGenerationError('')
    try {
      await streamLocalChat(
        { provider, baseUrl, apiToken },
        selectedModel,
        [
          {
            role: 'system',
            content:
              'You are Avenra, a learning companion. Help the learner reason independently. Ask a focused question or explain a concept clearly when asked. Distinguish facts from uncertainty. Do not invent sources or citations. Do not pretend to have tools, browsing, memory, or capabilities that are not provided.\n\n' + buildLearningSkillInstructions(selectedSkill),
          },
          ...(document ? [{ role: 'user' as const, content: `User-selected local document: ${document.name}\n\n${document.text}` }] : []),
          { role: 'user', content: prompt.trim() },
        ],
        (delta) => setAnswer((current) => current + delta),
        fetch,
        nextController.signal
      )
    } catch (error) {
      if (error instanceof LocalAiError && error.code === 'cancelled') return
      setGenerationError(error instanceof Error ? error.message : copy.failed)
    } finally {
      if (controller.current === nextController) {
        controller.current = null
        setGenerating(false)
      }
    }
  }

  const onDocumentSelected = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setDocumentError('')
    try {
      const parsed = await readLocalTextFile(file)
      setDocument(parsed)
    } catch (error) {
      setDocument(null)
      setDocumentError(error instanceof Error ? error.message : copy.failed)
    }
  }

  const stop = () => {
    controller.current?.abort()
    controller.current = null
    setGenerating(false)
  }

  const cancelDownload = () => downloadController.current?.abort()
  const cancelMcpSearch = () => mcpController.current?.abort()
  const cancelConnection = () => {
    connectionController.current?.abort()
    connectionController.current = null
    setConnection('idle')
    setConnectionMessage('')
  }

  const changeProvider = (next: LocalModelProvider) => {
    controller.current?.abort()
    controller.current = null
    setGenerating(false)
    mcpController.current?.abort()
    mcpController.current = null
    connectionController.current?.abort()
    connectionController.current = null
    setMcpSearching(false)
    setProvider(next)
    setBaseUrl(DEFAULT_URL[next])
    setApiToken('')
    setModels([])
    setSelectedModel('')
    setConnection('idle')
    setConnectionMessage('')
    setAnswer('')
    setGenerationError('')
    setDownloadProgress(null)
    setDownloadError('')
    setMcpResult('')
    setMcpActivity([])
    setMcpError('')
    setMcpQuery('')
    setDownloadReference('')
    setConfirmDownload(false)
  }

  const statusLabel =
    connection === 'connected'
      ? copy.connected
      : connection === 'checking'
        ? copy.checking
        : connection === 'unavailable'
          ? copy.unavailable
          : copy.notConnected

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1040px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.lead}>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="sand" size="sm">{statusLabel}</Badge>
            <Badge variant="outline" size="sm">{plugin?.name ?? (id ? 'Fitur bawaan' : 'Built-in feature')}</Badge>
            <Badge variant="outline" size="sm">{id ? 'Pratinjau · runtime belum diverifikasi' : 'Preview · runtime unverified'}</Badge>
          </div>
        </PageHeader>

        <div className="mt-6 max-w-3xl space-y-3">
          <Notice tone="privacy" icon={<ShieldCheckIcon />}>{copy.privacy}</Notice>
          <Notice tone="warning" icon={<CircleAlert className="h-4 w-4" aria-hidden="true" />}>{copy.caveat}</Notice>
        </div>

        <section className="mt-7 rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7" aria-labelledby="local-quick-start-heading">
          <h2 id="local-quick-start-heading" className="font-serif text-[1.45rem] leading-tight text-foreground">{copy.quickStartTitle}</h2>
          <p className="mt-2 max-w-3xl text-[13px] leading-relaxed text-muted-foreground">{copy.quickStartLead}</p>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              [copy.stepOneTitle, copy.stepOneBody],
              [copy.stepTwoTitle, copy.stepTwoBody],
              [copy.stepThreeTitle, copy.stepThreeBody],
              [copy.stepFourTitle, copy.stepFourBody],
            ].map(([title, body]) => (
              <li key={title} className="rounded-[12px] border border-border bg-background p-4">
                <h3 className="text-[13px] font-semibold text-foreground">{title}</h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-[10px] border border-amber-300/60 bg-amber-50/60 p-3 text-[12px] leading-relaxed text-amber-950">{copy.statusMeaning}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-[12px] font-semibold">
            <a href="https://docs.ollama.com/quickstart" target="_blank" rel="noreferrer noopener" className="text-accent-strong underline underline-offset-4">{copy.guideRuntimeLink}</a>
            <a href="https://lmstudio.ai/docs/developer/core/server" target="_blank" rel="noreferrer noopener" className="text-accent-strong underline underline-offset-4">{copy.guideLmLink}</a>
            <a href="#local-runtime-heading" className="text-accent-strong underline underline-offset-4">{id ? 'Pilih runtime' : 'Choose runtime'}</a>
            <a href="#local-download-heading" className="text-accent-strong underline underline-offset-4">{id ? 'Pasang model' : 'Install a model'}</a>
            <a href="#local-test-heading" className="text-accent-strong underline underline-offset-4">{id ? 'Uji model' : 'Test a model'}</a>
          </div>
        </section>

        <section className="mt-8 rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7" aria-labelledby="local-runtime-heading">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-tint text-accent-strong">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 id="local-runtime-heading" className="font-serif text-[1.55rem] leading-tight text-foreground">{copy.provider}</h2>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{copy.capability}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="local-provider" className="mb-1.5 block text-[12px] font-semibold text-foreground">{copy.provider}</label>
              <select
                id="local-provider"
                value={provider}
                disabled={downloading}
                onChange={(event) => changeProvider(event.target.value as LocalModelProvider)}
                className="h-11 w-full rounded-[10px] border border-border bg-background px-3 text-[13px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="ollama">{copy.ollama}</option>
                <option value="lm-studio">{copy.lmStudio}</option>
              </select>
            </div>
            <div>
              <label htmlFor="local-endpoint" className="mb-1.5 block text-[12px] font-semibold text-foreground">{copy.endpoint}</label>
              <input
                id="local-endpoint"
                type="url"
                disabled={downloading}
                value={baseUrl}
                onChange={(event) => setBaseUrl(event.target.value)}
                autoComplete="off"
                spellCheck={false}
                className="h-11 w-full rounded-[10px] border border-border bg-background px-3 text-[13px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            {provider === 'lm-studio' ? (
              <div className="sm:col-span-2">
                <label htmlFor="local-token" className="mb-1.5 block text-[12px] font-semibold text-foreground">{copy.token}</label>
                <input
                  id="local-token"
                  type="password"
                  disabled={downloading}
                  value={apiToken}
                  onChange={(event) => setApiToken(event.target.value)}
                  autoComplete="off"
                  className="h-11 w-full rounded-[10px] border border-border bg-background px-3 text-[13px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <p className="mt-1 text-[11.5px] text-muted-foreground">{copy.tokenHint}</p>
              </div>
            ) : null}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {connection === 'checking' ? (
              <button type="button" onClick={cancelConnection} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-[13px] font-semibold text-foreground hover:bg-surface-muted">
                {copy.stop}
              </button>
            ) : (
              <button
                type="button"
                onClick={connect}
                disabled={generating || downloading}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-55"
              >
                <PlugZap className="h-4 w-4" />{copy.connect}
              </button>
            )}
            <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground" role="status" aria-live="polite">
              {connection === 'connected' ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : connection === 'unavailable' || connection === 'error' ? <CircleAlert className="h-4 w-4 text-amber-600" /> : null}
              {statusLabel}
            </span>
          </div>

          {connectionMessage ? (
            <p className={cn('mt-3 rounded-[10px] border px-3 py-2 text-[12.5px]', connection === 'connected' ? 'border-border bg-surface-muted text-foreground' : 'border-amber-500/40 bg-amber-500/5 text-foreground')} role={connection === 'error' || connection === 'unavailable' ? 'alert' : 'status'}>
              {connectionMessage}
            </p>
          ) : null}

          {connection === 'connected' ? (
            <div className="mt-6 border-t border-border pt-5">
              <label htmlFor="local-model" className="mb-1.5 block text-[12px] font-semibold text-foreground">{copy.model}</label>
              <select
                id="local-model"
                value={selectedModel}
                onChange={(event) => setSelectedModel(event.target.value)}
                disabled={models.length === 0}
                className="h-11 w-full rounded-[10px] border border-border bg-background px-3 text-[13px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
              >
                <option value="">{copy.chooseModel}</option>
                {models.map((model) => <option key={model.id} value={model.id}>{model.id}</option>)}
              </select>
              <p className="mt-2 text-[11.5px] text-muted-foreground">{models.length} {id ? 'model terdeteksi' : 'model(s) detected'}</p>
            </div>
          ) : null}
        </section>

        <section className="mt-7 rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7" aria-labelledby="local-download-heading">
          <h2 id="local-download-heading" className="font-serif text-[1.55rem] leading-tight text-foreground">{copy.downloadTitle}</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{copy.downloadHint}</p>
          <p className="mt-3 rounded-[10px] border border-amber-500/35 bg-amber-500/5 px-3 py-2.5 text-[12px] leading-relaxed text-foreground">{copy.downloadWarning}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label htmlFor="local-download-reference" className="mb-1.5 block text-[12px] font-semibold text-foreground">{copy.downloadInput}</label>
              <input
                id="local-download-reference"
                type="text"
                disabled={downloading}
                value={downloadReference}
                onChange={(event) => {
                  setDownloadReference(event.target.value)
                  setConfirmDownload(false)
                  setDownloadError('')
                  setDownloadProgress(null)
                }}
                placeholder={provider === 'ollama' ? 'qwen3:0.6b' : 'publisher/model or https://huggingface.co/owner/model'}
                autoComplete="off"
                spellCheck={false}
                className="h-11 w-full rounded-[10px] border border-border bg-background px-3 text-[13px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            {provider === 'lm-studio' && downloadReference.trim().startsWith('https://huggingface.co/') ? (
              <div>
                <label htmlFor="local-quantization" className="mb-1.5 block text-[12px] font-semibold text-foreground">{copy.quantization}</label>
                <select
                  id="local-quantization"
                  value={quantization}
                  disabled={downloading}
                  onChange={(event) => setQuantization(event.target.value)}
                  className="h-11 min-w-32 rounded-[10px] border border-border bg-background px-3 text-[13px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {['Q4_K_M', 'Q5_K_M', 'Q6_K', 'Q8_0', 'F16'].map((value) => <option key={value} value={value}>{value}</option>)}
                </select>
              </div>
            ) : null}
          </div>
          <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[12px] leading-relaxed text-foreground">
            <input
              type="checkbox"
              checked={confirmDownload}
              disabled={downloading}
              onChange={(event) => setConfirmDownload(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--accent))]"
            />
            <span>{copy.confirmDownloadLabel}</span>
          </label>
          {downloading ? (
            <button type="button" onClick={cancelDownload} className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-[13px] font-semibold text-foreground hover:bg-surface-muted">
              <Square className="h-3.5 w-3.5" aria-hidden="true" />{copy.stop}
            </button>
          ) : (
            <button
              type="button"
              onClick={download}
              disabled={connection !== 'connected' || !downloadReference.trim() || !confirmDownload || generating}
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-accent-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span aria-hidden="true">↓</span>{copy.downloadButton}
            </button>
          )}
          {downloadProgress ? (
            <div className="mt-4 rounded-[12px] border border-border bg-background p-3.5" role="status" aria-live="polite">
              <p className="text-[12px] font-semibold text-foreground">
                {downloadProgress.status === 'completed' || downloadProgress.status === 'success' || downloadProgress.status === 'already_downloaded'
                  ? copy.downloadComplete
                  : downloadProgress.status || copy.downloadUnknown}
              </p>
              {downloadProgress.totalBytes && downloadProgress.downloadedBytes !== undefined ? (
                <>
                  <progress
                    className="mt-2 h-2 w-full overflow-hidden rounded-full"
                    max={downloadProgress.totalBytes}
                    value={Math.min(downloadProgress.downloadedBytes, downloadProgress.totalBytes)}
                  />
                  <p className="mt-1.5 text-[11px] text-muted-foreground">
                    {Math.round(downloadProgress.downloadedBytes / 1_048_576)} / {Math.round(downloadProgress.totalBytes / 1_048_576)} MB
                  </p>
                </>
              ) : null}
              {downloadProgress.message ? <p className="mt-1 text-[11px] text-muted-foreground">{downloadProgress.message}</p> : null}
            </div>
          ) : null}
          {downloadError ? <p className="mt-3 text-[12.5px] text-amber-700" role="alert">{copy.downloadFailed}: {downloadError}</p> : null}
        </section>

        {provider === 'lm-studio' ? (
          <section className="mt-7 rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7" aria-labelledby="local-mcp-heading">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="local-mcp-heading" className="font-serif text-[1.55rem] leading-tight text-foreground">{copy.mcpTitle}</h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{copy.mcpLead}</p>
              </div>
              <Badge variant="outline" size="sm">MCP</Badge>
            </div>
            <div className="mt-4">
              <label htmlFor="huggingface-mcp-query" className="mb-1.5 block text-[12px] font-semibold text-foreground">{copy.mcpQueryLabel}</label>
              <input
                id="huggingface-mcp-query"
                type="text"
                value={mcpQuery}
                onChange={(event) => setMcpQuery(event.target.value)}
                maxLength={200}
                placeholder={copy.mcpPlaceholder}
                disabled={mcpSearching}
                className="h-11 w-full rounded-[10px] border border-border bg-background px-3 text-[13px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {mcpSearching ? (
                <button type="button" onClick={cancelMcpSearch} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-[13px] font-semibold text-foreground hover:bg-surface-muted">
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />{copy.stop}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={searchHuggingFaceMcp}
                  disabled={connection !== 'connected' || !selectedModel || mcpQuery.trim().length < 3 || downloading || generating}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-[13px] font-semibold text-foreground hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />{copy.mcpButton}
                </button>
              )}
              <a href="https://lmstudio.ai/docs/developer/core/mcp" target="_blank" rel="noreferrer noopener" className="text-[12px] font-semibold text-accent-strong underline underline-offset-4">{copy.mcpDocs}</a>
              {connection !== 'connected' || !selectedModel ? <span className="text-[11px] text-muted-foreground">{copy.mcpDisabled}</span> : null}
            </div>
            {mcpActivity.length ? (
              <div className="mt-4 rounded-[10px] border border-border bg-background p-3">
                <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">{copy.mcpActivity}</h3>
                <ul className="mt-2 space-y-1">
                  {mcpActivity.map((item, index) => <li key={index} className="text-[11.5px] text-foreground">{item}</li>)}
                </ul>
              </div>
            ) : null}
            <div className="mt-4 rounded-[12px] border border-border bg-background p-4" aria-live="polite">
              <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">{copy.mcpResult}</h3>
              <p className="mt-2 min-h-14 whitespace-pre-wrap break-words text-[13px] leading-relaxed text-foreground">{mcpResult || (mcpSearching ? copy.mcpSearching : copy.mcpNoResult)}</p>
              {mcpError ? <p className="mt-2 text-[12px] text-amber-700" role="alert">{mcpError}</p> : null}
            </div>
          </section>
        ) : null}

        <section className="mt-7 rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7" aria-labelledby="local-test-heading">
          <h2 id="local-test-heading" className="font-serif text-[1.55rem] leading-tight text-foreground">{copy.prompt}</h2>
          <p className="mt-1.5 text-[13px] text-muted-foreground">{copy.promptHint}</p>
          <div className="mt-4 rounded-[12px] border border-border bg-background p-3.5">
            <label htmlFor="local-text-file" className="inline-flex min-h-9 cursor-pointer items-center rounded-full border border-border px-3.5 py-2 text-[12.5px] font-medium text-foreground hover:bg-surface-muted focus-within:ring-2 focus-within:ring-ring">
              {copy.attachFile}
            </label>
            <input
              id="local-text-file"
              type="file"
              accept=".txt,.md,.markdown,text/plain,text/markdown"
              onChange={onDocumentSelected}
              className="sr-only"
            />
            <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">{copy.fileHint}</p>
            {document ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[9px] border border-border px-3 py-2">
                <span className="min-w-0 break-all text-[12px] text-foreground">{document.name} · {document.text.length} chars</span>
                <button type="button" onClick={() => setDocument(null)} className="text-[12px] font-semibold text-accent-strong underline underline-offset-4">{copy.removeFile}</button>
              </div>
            ) : null}
            {documentError ? <p className="mt-2 text-[12px] text-amber-700" role="alert">{documentError}</p> : null}
          </div>
          <div className="mt-4 max-w-lg">
            <label htmlFor="local-learning-skill" className="mb-1.5 block text-[12px] font-semibold text-foreground">{copy.skillLabel}</label>
            <select
              id="local-learning-skill"
              value={selectedSkill}
              onChange={(event) => setSelectedSkill(event.target.value as LearningSkillId)}
              className="h-11 w-full rounded-[10px] border border-border bg-background px-3 text-[13px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {LEARNING_SKILLS.map((skill) => <option key={skill.id} value={skill.id}>{skill.name}</option>)}
            </select>
          </div>
          <label htmlFor="local-test-prompt" className="sr-only">{copy.prompt}</label>
          <textarea
            id="local-test-prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            maxLength={12000}
            rows={3}
            placeholder={copy.placeholder}
            className="mt-4 w-full resize-y rounded-[12px] border border-border bg-background px-3.5 py-3 text-[13.5px] leading-relaxed text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {!generating ? (
              <button
                type="button"
                onClick={run}
                disabled={connection !== 'connected' || !selectedModel || !prompt.trim() || downloading}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-accent-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Play className="h-4 w-4" aria-hidden="true" />{copy.run}
              </button>
            ) : (
              <button type="button" onClick={stop} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-[13px] font-semibold text-foreground hover:bg-surface-muted">
                <Square className="h-3.5 w-3.5" aria-hidden="true" />{copy.stop}
              </button>
            )}
            <span className="text-[11.5px] text-muted-foreground">{prompt.length}/12000</span>
          </div>
          <div className="mt-5 rounded-[14px] border border-border bg-background p-4 sm:p-5" aria-live="polite">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{copy.result}</h3>
            <div className="mt-3 min-h-20 whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-foreground">
              {answer || (generating ? (id ? 'Menghasilkan respons…' : 'Generating response…') : copy.noResult)}
            </div>
            {generationError ? <p className="mt-3 text-[12.5px] text-amber-700" role="alert">{generationError}</p> : null}
          </div>
        </section>

        <section className="mt-7 rounded-[20px] border border-border bg-surface p-5 sm:p-7" aria-labelledby="local-setup-heading">
          <h2 id="local-setup-heading" className="font-serif text-[1.5rem] text-foreground">{copy.setup}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <article className="rounded-[14px] border border-border p-4">
              <h3 className="font-semibold text-foreground">{copy.ollama}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{copy.ollamaSetup}</p>
              <a href="https://docs.ollama.com/quickstart" target="_blank" rel="noreferrer noopener" className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-accent-strong underline underline-offset-4">{copy.docs}<ExternalLink className="h-3 w-3" /></a>
            </article>
            <article className="rounded-[14px] border border-border p-4">
              <h3 className="font-semibold text-foreground">{copy.lmStudio}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{copy.lmSetup}</p>
              <a href="https://lmstudio.ai/docs/developer/core/server" target="_blank" rel="noreferrer noopener" className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-accent-strong underline underline-offset-4">{copy.docs}<ExternalLink className="h-3 w-3" /></a>
            </article>
          </div>
        </section>

        <div className="mt-8 border-t border-border pt-6">
          <Link href="/models" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-[13px] font-medium text-foreground hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />{copy.back}
          </Link>
        </div>
      </div>
    </AppShell>
  )
}

function ShieldCheckIcon() {
  return <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center text-emerald-700">✓</span>
}
