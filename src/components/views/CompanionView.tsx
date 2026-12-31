'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  ChevronDown,
  History,
  LoaderCircle,
  Mic,
  Paperclip,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Square,
  Trash2,
  X,
} from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { Dialog } from '@/components/Dialog'
import { BrandMark } from '@/components/Logo'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { Textarea } from '@/components/Textarea'
import { ActivityPanel } from '@/components/companion/ActivityPanel'
import { AssistantMarkdown } from '@/components/companion/AssistantMarkdown'
import { ContextPanel } from '@/components/companion/ContextPanel'
import type { CompanionMemoryOption } from '@/components/companion/MemoryPanel'
import { type CompanionActivityPhase } from '@/lib/companion'
import {
  BROWSER_MODEL_CATALOG,
  DEFAULT_BROWSER_MODEL_ID,
  getBrowserModelLabel,
} from '@/lib/browser-model-catalog'
import { buildLocalCompanionPrompt, buildLocalWorkspaceContext } from '@/lib/local-companion'
import { detectWebGpuCapability } from '@/lib/webgpu-capability'
import {
  COMPANION_MAX_MESSAGE_CHARS,
  buildCompanionContext,
  trimCompanionHistory,
  type CompanionChatTurn,
  type CompanionErrorCode,
} from '@/lib/companion-ai'
import {
  COMPANION_MODES,
  DEFAULT_COMPANION_PROFILE,
  readStoredCompanionProfile,
  type CompanionMode,
  type CompanionProfile,
} from '@/lib/companion-preferences'
import { getAllSessionsDetailed } from '@/lib/db'
import { deriveSessionTitle, getSessionDisplayTitle } from '@/lib/session-utils'
import { useFeatureText, useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import type { LearningSession } from '@/types/session'

interface CompanionMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  status: 'complete' | 'streaming' | 'error'
  modelId?: string
  errorCode?: CompanionErrorCode
  stopped?: boolean
  /** Which explicit style setting was sent with this reply (saved profile or temporary mode). */
  appliedStyle?: string
}

interface CompanionThread {
  id: string
  title: string
  messages: CompanionMessage[]
}

const STARTER_KEYS = [
  'companion.starter1',
  'companion.starter2',
  'companion.starter3',
  'companion.starter4',
] as const

const ERROR_COPY: Record<CompanionErrorCode, { title: string; body: string }> = {
  invalid_request: { title: 'companion.errorInvalidTitle', body: 'companion.errorInvalidBody' },
  rate_limited: { title: 'companion.errorRateTitle', body: 'companion.errorRateBody' },
  provider_unavailable: { title: 'companion.errorProviderTitle', body: 'companion.errorProviderBody' },
  network: { title: 'companion.errorNetworkTitle', body: 'companion.errorNetworkBody' },
}

function newId(): string {
  return crypto.randomUUID()
}

function toChatHistory(messages: CompanionMessage[]): CompanionChatTurn[] {
  return trimCompanionHistory(
    messages
      .filter((message) => message.text.length > 0 && message.status === 'complete')
      .map((message) => ({ role: message.role, text: message.text }))
  )
}

interface CompanionViewProps {
  signedIn?: boolean
  memoryOptions?: CompanionMemoryOption[]
}

export default function CompanionView({ signedIn: _signedIn = false, memoryOptions: _memoryOptions = [] }: CompanionViewProps) {
  const { t, language } = useTranslation()
  const { copy: feature } = useFeatureText()
  const [profile, setProfile] = useState<CompanionProfile>(() => ({
    ...DEFAULT_COMPANION_PROFILE,
    goals: [],
  }))
  const [modeOverride, setModeOverride] = useState<CompanionMode | ''>('')

  useEffect(() => {
    const sync = () => setProfile(readStoredCompanionProfile())
    sync()
    window.addEventListener('avenra:profile-changed', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('avenra:profile-changed', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const [threads, setThreads] = useState<CompanionThread[]>([])
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null)
  const [composer, setComposer] = useState('')
  const [modelId, setModelId] = useState<string>(DEFAULT_BROWSER_MODEL_ID)
  const [localModelStatus, setLocalModelStatus] = useState('Choose and load a downloaded model')
  const [localModelLoaded, setLocalModelLoaded] = useState(false)
  const [workerReady, setWorkerReady] = useState(false)
  const [sessionStatus, setSessionStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [session, setSession] = useState<LearningSession | undefined>(undefined)
  const [workspaceSessions, setWorkspaceSessions] = useState<LearningSession[]>([])
  const [attached, setAttached] = useState(false)
  const [workspaceAttached, setWorkspaceAttached] = useState(false)

  const [threadsOpen, setThreadsOpen] = useState(false)
  const [modelOpen, setModelOpen] = useState(false)

  const workerRef = useRef<Worker | null>(null)
  const selectedModelIdRef = useRef(modelId)
  const activeWorkerRequestRef = useRef<{ threadId: string; assistantId: string } | null>(null)
  const followRef = useRef(true)
  const logRef = useRef<HTMLDivElement>(null)
  const composerRef = useRef<HTMLTextAreaElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const activeThread = threads.find((thread) => thread.id === activeThreadId) ?? null
  const messages = activeThread?.messages ?? []

  const streamingMessage = messages.find((message) => message.status === 'streaming') ?? null
  const busy = Boolean(streamingMessage)
  const lastAssistant = [...messages].reverse().find((message) => message.role === 'assistant') ?? null

  const activityPhase: CompanionActivityPhase = streamingMessage
    ? streamingMessage.text
      ? 'generating'
      : 'thinking'
    : lastAssistant?.status === 'error'
      ? 'error'
      : lastAssistant?.stopped
        ? 'stopped'
        : lastAssistant
          ? 'complete'
          : 'idle'

  const selectedModel = { label: getBrowserModelLabel(modelId) }
  const activityModel = { label: getBrowserModelLabel(streamingMessage?.modelId ?? lastAssistant?.modelId ?? modelId) }

  useEffect(() => {
    let cancelled = false
    setSessionStatus('loading')
    getAllSessionsDetailed()
      .then((allSessions) => {
        if (cancelled) return
        setWorkspaceSessions(allSessions)
        setSession(allSessions[0])
        setSessionStatus('ready')
      })
      .catch((error) => {
        console.error('[companion] Companion could not read the current inquiry:', error)
        if (!cancelled) setSessionStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    selectedModelIdRef.current = modelId
  }, [modelId])

  useEffect(() => {
    const storedModel = window.localStorage.getItem('avenra:local-model:selected')
    if (storedModel && BROWSER_MODEL_CATALOG.some((model) => model.id === storedModel)) {
      setModelId(storedModel)
    }
    const worker = new Worker('/workers/local-model.worker.js', { type: 'module' })
    workerRef.current = worker
    worker.onmessage = (event: MessageEvent<{ type: string; message?: string; text?: string; modelId?: string; device?: string }>) => {
      const data = event.data
      if (data.type === 'status') {
        if (data.message === 'Browser model worker ready.') setWorkerReady(true)
        else setLocalModelStatus(data.message || 'Preparing local model…')
        return
      }
      if (data.type === 'loaded') {
        if (data.modelId !== selectedModelIdRef.current) {
          setLocalModelLoaded(false)
          setLocalModelStatus('A different model finished loading. Load the currently selected model again.')
          return
        }
        setLocalModelLoaded(true)
        setLocalModelStatus(`Ready on ${data.device || 'this device'}`)
        return
      }
      const active = activeWorkerRequestRef.current
      if (!active) {
        if (data.type === 'error') {
          setLocalModelStatus(data.message || 'Model could not be loaded')
        }
        return
      }
      const patch = (updater: (message: CompanionMessage) => CompanionMessage) => {
        setThreads((current) => current.map((thread) =>
          thread.id === active.threadId
            ? { ...thread, messages: thread.messages.map((message) =>
                message.id === active.assistantId ? updater(message) : message
              ) }
            : thread
        ))
      }
      if (data.type === 'token' && data.text) {
        patch((message) => ({ ...message, text: message.text + data.text }))
      } else if (data.type === 'result') {
        patch((message) => ({ ...message, status: 'complete' }))
        activeWorkerRequestRef.current = null
      } else if (data.type === 'error') {
        patch((message) => ({ ...message, status: 'error', errorCode: 'provider_unavailable' }))
        setLocalModelStatus(data.message || 'Local inference failed')
        activeWorkerRequestRef.current = null
      }
    }
    worker.onerror = () => {
      setWorkerReady(false)
      setLocalModelLoaded(false)
      setLocalModelStatus('Browser model worker failed to start')
    }
    return () => {
      activeWorkerRequestRef.current = null
      worker.terminate()
      workerRef.current = null
    }
  }, [])

  useEffect(() => {
    const log = logRef.current
    if (!log || !followRef.current) return
    log.scrollTop = log.scrollHeight
  }, [messages, activeThreadId, activityPhase])

  const handleLogScroll = () => {
    const log = logRef.current
    if (!log) return
    followRef.current = log.scrollHeight - log.scrollTop - log.clientHeight < 96
  }

  const streamReply = useCallback(
    (params: {
      threadId: string
      assistantId: string
      history: CompanionChatTurn[]
      replyModelId: string
      context: ReturnType<typeof buildCompanionContext> | undefined
      workspaceContext?: string
      preferences: CompanionProfile
      mode: CompanionMode | null
    }) => {
      const { threadId, assistantId, history, replyModelId, context, workspaceContext, preferences, mode } = params
      const worker = workerRef.current
      if (!worker || !workerReady || !localModelLoaded) {
        setThreads((current) => current.map((thread) => thread.id === threadId
          ? { ...thread, messages: thread.messages.map((message) => message.id === assistantId
              ? { ...message, status: 'error', errorCode: 'provider_unavailable' }
              : message) }
          : thread))
        setLocalModelStatus('Load a downloaded browser model before sending a message')
        return
      }

      const prompt = buildLocalCompanionPrompt({
        history,
        context,
        workspaceContext,
        preferences,
        mode,
        modelId: replyModelId,
      })

      activeWorkerRequestRef.current = { threadId, assistantId }
      worker.postMessage({ type: 'generate', prompt, maxNewTokens: 160 })
    },
    [workerReady, localModelLoaded]
  )

  const sendMessage = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (!text || busy) return
      if (!localModelLoaded) { setModelOpen(true); setLocalModelStatus('Load a downloaded model before starting a conversation'); return }

      const history = trimCompanionHistory([
        ...toChatHistory(activeThread?.messages ?? []),
        { role: 'user', text },
      ])
      const userMessage: CompanionMessage = {
        id: newId(),
        role: 'user',
        text,
        status: 'complete',
      }
      const appliedStyle = modeOverride
        ? `${feature.modes[modeOverride]} · ${feature.companionStyle.label}`
        : feature.companionStyle.savedDefault
      const assistantMessage: CompanionMessage = {
        id: newId(),
        role: 'assistant',
        text: '',
        status: 'streaming',
        modelId,
        appliedStyle,
      }

      let threadId = activeThreadId
      if (activeThread && threadId) {
        setThreads((current) =>
          current.map((thread) =>
            thread.id === threadId
              ? { ...thread, messages: [...thread.messages, userMessage, assistantMessage] }
              : thread
          )
        )
      } else {
        threadId = newId()
        const created: CompanionThread = {
          id: threadId,
          title: deriveSessionTitle(text, t('companion.threadUntitled')),
          messages: [userMessage, assistantMessage],
        }
        setThreads((current) => [created, ...current])
        setActiveThreadId(threadId)
      }

      followRef.current = true
      setComposer('')
      composerRef.current?.focus()

      const context = attached && session ? buildCompanionContext(session) : undefined
      const workspaceContext = workspaceAttached ? buildLocalWorkspaceContext(workspaceSessions) : undefined
      void streamReply({
        threadId,
        assistantId: assistantMessage.id,
        history,
        replyModelId: modelId,
        context,
        workspaceContext,
        preferences: profile,
        mode: modeOverride || null,
      })
    },
    [
      activeThread,
      activeThreadId,
      attached,
      busy,
      feature.companionStyle.label,
      feature.companionStyle.savedDefault,
      feature.modes,
      modeOverride,
      modelId,
      localModelLoaded,
      profile,
      session,
      workspaceSessions,
      workspaceAttached,
      streamReply,
      t,
    ]
  )

  const stopReply = useCallback(() => {
    if (!activeThread) return
    const streaming = activeThread.messages.find((message) => message.status === 'streaming')
    if (!streaming) return
    workerRef.current?.postMessage({ type: 'cancel' })
    activeWorkerRequestRef.current = null
    setThreads((current) =>
      current.map((thread) =>
        thread.id === activeThread.id
          ? {
              ...thread,
              messages: thread.messages.map((message) =>
                message.id === streaming.id ? { ...message, status: 'complete', stopped: true } : message
              ),
            }
          : thread
      )
    )
  }, [activeThread])

  const retryReply = useCallback(
    (failed: CompanionMessage) => {
      if (!activeThread || busy) return
      const index = activeThread.messages.findIndex((message) => message.id === failed.id)
      if (index < 1) return

      const before = activeThread.messages.slice(0, index)
      const lastTurn = before[before.length - 1]
      if (!lastTurn || lastTurn.role !== 'user') return

      const history = toChatHistory(before)
      if (history[history.length - 1]?.role !== 'user') return

      const replyModelId = modelId
      if (!localModelLoaded) { setModelOpen(true); return }
      const replacement: CompanionMessage = {
        id: newId(),
        role: 'assistant',
        text: '',
        status: 'streaming',
        modelId: replyModelId,
        appliedStyle: modeOverride
          ? `${feature.modes[modeOverride]} · ${feature.companionStyle.label}`
          : feature.companionStyle.savedDefault,
      }
      const context = attached && session ? buildCompanionContext(session) : undefined
      const workspaceContext = workspaceAttached ? buildLocalWorkspaceContext(workspaceSessions) : undefined

      followRef.current = true
      setThreads((current) =>
        current.map((thread) =>
          thread.id === activeThread.id ? { ...thread, messages: [...before, replacement] } : thread
        )
      )
      void streamReply({
        threadId: activeThread.id,
        assistantId: replacement.id,
        history,
        replyModelId,
        context,
        workspaceContext,
        preferences: profile,
        mode: modeOverride || null,
      })
    },
    [
      activeThread,
      attached,
      busy,
      localModelLoaded,
      feature.companionStyle.label,
      feature.companionStyle.savedDefault,
      feature.modes,
      modeOverride,
      modelId,
      profile,
      session,
      workspaceSessions,
      workspaceAttached,
      streamReply,
    ]
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy) return
    sendMessage(composer)
  }

  const handleComposerKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey) return
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    event.preventDefault()
    formRef.current?.requestSubmit()
  }

  const openThread = (threadId: string | null) => {
    setActiveThreadId(threadId)
    followRef.current = true
    setThreadsOpen(false)
    window.setTimeout(() => composerRef.current?.focus(), 0)
  }

  const clearActiveThread = () => {
    if (!activeThreadId) return
    const target = threads.find((thread) => thread.id === activeThreadId)
    target?.messages.forEach((message) => {
      if (message.status !== 'streaming') return
      workerRef.current?.postMessage({ type: 'cancel' })
      activeWorkerRequestRef.current = null
    })
    setThreads((current) => current.filter((thread) => thread.id !== activeThreadId))
    setActiveThreadId(null)
    followRef.current = true
  }

  const applyStarter = (text: string) => {
    setComposer(text)
    composerRef.current?.focus()
  }

  const openVoice = () => {
    window.dispatchEvent(new Event('avenra:open-voice'))
  }

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1240px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-10 lg:pb-16 lg:pt-11">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <PageHeader
            eyebrow={t('companion.eyebrow')}
            title={t('companion.title')}
            description={t('companion.lead')}
          />
          <Badge
            variant="sand"
            icon={<ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
            className="w-fit shrink-0"
          >
            {t('companion.badge')}
          </Badge>
        </div>

        <Notice className="mt-6 max-w-4xl" title={t('companion.noticeTitle')}>
          {t('companion.noticeBody')}
        </Notice>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <section
            aria-labelledby="conversation-heading"
            className="overflow-hidden rounded-[22px] border border-border bg-surface shadow-paper"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-6">
              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
                  {t('companion.threadsTitle')}
                </p>
                <h2
                  id="conversation-heading"
                  className="mt-0.5 truncate font-serif text-[1.35rem] leading-snug text-foreground"
                >
                  {activeThread ? activeThread.title : t('companion.threadUntitled')}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setModelOpen(true)}
                  aria-haspopup="dialog"
                  aria-label={`${t('companion.modelLabel')}: ${selectedModel.label}`}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-3 text-[12.5px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Boxes className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span className="max-w-[9.5rem] truncate">{selectedModel.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setThreadsOpen(true)}
                  aria-haspopup="dialog"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-[12.5px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <History className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  {t('companion.threadsTitle')}
                  {threads.length > 0 ? (
                    <span className="rounded-full bg-violet-tint px-1.5 py-0.5 font-mono text-[10.5px] leading-none text-accent-strong">
                      {threads.length}
                    </span>
                  ) : null}
                </button>
                {activeThread ? (
                  <button
                    type="button"
                    onClick={clearActiveThread}
                    aria-label={t('companion.clearThread')}
                    title={t('companion.clearThread')}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>

            <div
              ref={logRef}
              onScroll={handleLogScroll}
              role="log"
              aria-live="polite"
              aria-label={t('companion.logLabel')}
              className="max-h-[540px] min-h-[340px] overflow-y-auto px-4 py-5 sm:px-6"
            >
              {messages.length === 0 ? (
                <div className="relative overflow-hidden rounded-[20px] bg-ink px-5 py-6 text-ink-foreground shadow-desk sm:px-7 sm:py-7">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                    {t('companion.startersTitle')}
                  </p>
                  <h3 className="mt-2.5 max-w-md text-balance font-serif text-[1.7rem] leading-[1.1] text-ink-foreground sm:text-[2rem]">
                    {t('companion.emptyHeading')}
                  </h3>
                  <ul className="mt-5 grid gap-2">
                    {STARTER_KEYS.map((key) => {
                      const text = t(key)
                      return (
                        <li key={key}>
                          <button
                            type="button"
                            onClick={() => applyStarter(text)}
                            className="group flex w-full items-center justify-between gap-3 rounded-[12px] border border-ink-line bg-ink-soft/60 px-3.5 py-3 text-left text-[13.5px] leading-snug text-ink-foreground transition-colors hover:border-[hsl(var(--stage-challenge))]/60 hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                          >
                            <span>{text}</span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                  <p className="mt-4 text-[11.5px] leading-relaxed text-ink-muted">
                    {t('companion.emptyFootnote', { model: selectedModel.label })}
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {messages.map((message) => {
                    if (message.role === 'user') {
                      return (
                        <li key={message.id} className="flex justify-end gap-2">
                          <div className="max-w-[86%]">
                            <p className="mb-1 text-right text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                              {t('companion.youLabel')}
                            </p>
                            <div className="rounded-[18px] rounded-br-[6px] bg-violet-tint px-4 py-3">
                              <p className="mb-0 whitespace-pre-wrap break-words text-[14.5px] leading-relaxed text-foreground">
                                {message.text}
                              </p>
                            </div>
                          </div>
                        </li>
                      )
                    }

                    const errorCopy = message.errorCode ? ERROR_COPY[message.errorCode] : null
                    return (
                      <li key={message.id} className="flex items-start gap-3">
                        <span
                          className="mt-6 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground"
                          aria-hidden="true"
                        >
                          <BrandMark className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 max-w-[88%] flex-1">
                          <p className="mb-1 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                            {t('companion.companionLabel')}
                            {message.modelId ? (
                              <Badge variant="neutral" size="sm">
                                {getBrowserModelLabel(message.modelId)}
                              </Badge>
                            ) : null}
                            {message.appliedStyle ? (
                              <Badge variant="outline" size="sm">
                                {feature.companionStyle.appliedStyle.replace('{style}', message.appliedStyle)}
                              </Badge>
                            ) : null}
                          </p>
                          <div
                            aria-busy={message.status === 'streaming'}
                            className="rounded-[18px] rounded-bl-[6px] border border-border bg-surface-muted/70 px-4 py-3"
                          >
                            {message.status === 'streaming' && !message.text ? (
                              <p
                                role="status"
                                className="flex items-center gap-2 text-[12.5px] font-semibold text-accent-strong"
                              >
                                <LoaderCircle
                                  className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none"
                                  aria-hidden="true"
                                />
                                {t('companion.thinking')}
                              </p>
                            ) : null}

                            {message.text ? <AssistantMarkdown text={message.text} /> : null}

                            {message.stopped ? (
                              <p
                                className={cn(
                                  'text-[12px] leading-relaxed text-muted-foreground',
                                  message.text && 'mt-3 border-t border-border pt-2.5'
                                )}
                              >
                                {message.text ? t('companion.stoppedNote') : t('companion.stoppedEmptyNote')}
                              </p>
                            ) : null}

                            {message.status === 'error' ? (
                              <div
                                role="alert"
                                className={cn(
                                  'rounded-[14px] border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] px-3.5 py-3 text-[hsl(var(--evidence-contradicted-text))]',
                                  message.text && 'mt-3'
                                )}
                              >
                                <p className="text-[13px] font-semibold">
                                  {t(errorCopy?.title ?? 'companion.errorProviderTitle')}
                                </p>
                                <p className="mt-1 text-[12.5px] leading-relaxed">
                                  {t(errorCopy?.body ?? 'companion.errorProviderBody')}
                                </p>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="secondary"
                                  className="mt-3"
                                  onClick={() => retryReply(message)}
                                  disabled={busy}
                                >
                                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                  {t('companion.retry')}
                                </Button>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="border-t border-border bg-surface px-4 py-4 sm:px-6"
            >
              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                <label
                  htmlFor="companion-mode"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                >
                  {feature.companionStyle.label}
                </label>
                <select
                  id="companion-mode"
                  value={modeOverride}
                  onChange={(event) => setModeOverride(event.target.value as CompanionMode | '')}
                  aria-describedby="companion-mode-hint"
                  className="h-8 rounded-[8px] border border-border bg-surface px-2.5 text-[12.5px] text-foreground hover:border-border-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">{feature.companionStyle.savedDefault}</option>
                  {COMPANION_MODES.map((mode) => (
                    <option key={mode} value={mode}>
                      {feature.modes[mode]}
                    </option>
                  ))}
                </select>
                <span id="companion-mode-hint" className="text-[11.5px] text-muted-foreground">
                  {modeOverride ? feature.companionStyle.hint : feature.companionStyle.usingSaved}
                </span>
                <Link
                  href="/personalise"
                  className="inline-flex items-center gap-1 rounded-sm text-[12px] font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  {feature.companionStyle.editPreferences}
                </Link>
              </div>

              {attached && session ? (
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-violet-tint px-3 py-1.5 text-[12px] font-medium text-accent-strong">
                    <Paperclip className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{getSessionDisplayTitle(session)}</span>
                    <button
                      type="button"
                      onClick={() => setAttached(false)}
                      aria-label={t('companion.contextRemove')}
                      className="-mr-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full hover:bg-violet-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </span>
                </div>
              ) : null}

              <label htmlFor="companion-composer" className="sr-only">
                {t('companion.composerLabel')}
              </label>
              <Textarea
                ref={composerRef}
                id="companion-composer"
                rows={3}
                value={composer}
                maxLength={COMPANION_MAX_MESSAGE_CHARS}
                onChange={(event) => setComposer(event.target.value)}
                onKeyDown={handleComposerKeyDown}
                placeholder={t('companion.composerPlaceholder')}
                aria-describedby="companion-composer-hint"
                className="min-h-[96px]"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setAttached((value) => !value)}
                    disabled={sessionStatus !== 'ready' || !session}
                    aria-pressed={attached}
                    aria-label={t('companion.attach')}
                    title={session ? t('companion.attach') : t('companion.contextNoInquiry')}
                  >
                    <Paperclip className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{t('companion.attach')}</span>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={openVoice}
                    aria-label={t('companion.voice')}
                    title={t('companion.voice')}
                  >
                    <Mic className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{t('companion.voice')}</span>
                  </Button>
                </div>
                <div className="flex items-center gap-3">
                  <span id="companion-composer-hint" className="hidden text-[11.5px] text-muted-foreground sm:inline">
                    {t('companion.sendHint')}
                  </span>
                  {busy ? (
                    <Button type="button" variant="secondary" size="md" onClick={stopReply}>
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                      {t('companion.stop')}
                    </Button>
                  ) : (
                    <Button type="submit" size="md" disabled={!composer.trim() || !localModelLoaded}>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {t('companion.send')}
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </section>

          <aside aria-label={t('companion.openContext')} className="space-y-6">
            <ActivityPanel
              phase={activityPhase}
              modelLabel={`${activityModel.label} · on this device`}
              attached={attached && Boolean(session)}
            />
            <ContextPanel
              status={sessionStatus}
              session={session}
              attached={attached}
              onToggle={() => setAttached((value) => !value)}
            />
            <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper">
              <h2 className="font-serif text-[1.3rem]">Dashboard & saved Avenra work</h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                {language === 'id'
                  ? 'Opsional: lampirkan ringkasan Dashboard dan pekerjaan tersimpan dari New Inquiry, Think, Investigate, Reflect, Opinion Arena, dan Media Detective. Companion hanya membaca data lokal; catatan asli tidak akan diubah.'
                  : 'Optional: attach the Dashboard summary and saved work from New Inquiry, Think, Investigate, Reflect, Opinion Arena, and Media Detective. Companion reads local records only; original notes are never changed.'}
              </p>
              <label className="mt-3 flex items-start gap-2.5 text-sm">
                <input
                  type="checkbox"
                  checked={workspaceAttached}
                  disabled={sessionStatus !== 'ready' || workspaceSessions.length === 0}
                  onChange={(event) => {
                    const enabled = event.target.checked
                    setWorkspaceAttached(enabled)
                    if (enabled) void getAllSessionsDetailed().then(setWorkspaceSessions).catch(() => setWorkspaceAttached(false))
                  }}
                  className="mt-1"
                />
                <span>
                  {language === 'id' ? 'Lampirkan Dashboard & pekerjaan tersimpan ke pesan Companion' : 'Attach Dashboard & saved Avenra work to Companion messages'}
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {language === 'id'
                      ? String(workspaceSessions.length) + ' sesi tersimpan di perangkat ini; detail hingga 8 sesi terbaru, ringkasan mencakup semua sesi.'
                      : String(workspaceSessions.length) + ' saved sessions on this device; details for up to 8 recent sessions, aggregates across all sessions.'}
                  </span>
                </span>
              </label>
              <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">
                {language === 'id'
                  ? 'Batas: AI tidak dapat mengklik atau menjalankan fitur, mengubah catatan, melihat media, atau mencari web. Untuk audio, transkripsikan rekaman terlebih dahulu.'
                  : 'Boundary: the AI cannot click or operate features, edit notes, inspect media, or browse the web. Transcribe recordings before asking it to review their contents.'}
              </p>
              {sessionStatus === 'error' ? <p className="mt-2 text-xs text-red-700">{language === 'id' ? 'Data lokal tidak dapat dibaca.' : 'Local workspace data could not be read.'}</p> : null}
              {workspaceAttached ? <p className="mt-3 text-xs text-foreground">{language === 'id' ? 'Konteks lokal akan dilampirkan ke pesan keluar.' : 'Local workspace context will be attached to outgoing messages.'}</p> : null}
            </section>
            <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper"><h2 className="font-serif text-[1.3rem]">Privacy boundary</h2><p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">This V1 Companion runs the selected model in your browser. Conversation threads stay in this page session; no hosted AI provider, cloud memory, or automatic cloud fallback is used.</p></section>
          </aside>
        </div>
      </div>

      <Dialog
        open={threadsOpen}
        onClose={() => setThreadsOpen(false)}
        variant="sheet"
        title={t('companion.threadsTitle')}
        description={t('companion.threadsNotice')}
        closeLabel={t('common.close')}
      >
        <Button
          variant="primary"
          size="md"
          className="w-full justify-between"
          onClick={() => openThread(null)}
        >
          <span className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('companion.newThread')}
          </span>
          <ArrowRight className="h-4 w-4 opacity-70" aria-hidden="true" />
        </Button>

        {threads.length === 0 ? (
          <div className="mt-5 rounded-[16px] border border-dashed border-border-strong bg-surface-muted/40 px-4 py-5">
            <p className="font-serif text-[1.25rem] leading-snug text-foreground">
              {t('companion.threadEmptyTitle')}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              {t('companion.threadEmptyBody')}
            </p>
          </div>
        ) : (
          <ul className="mt-5 space-y-2">
            {threads.map((thread) => {
              const active = thread.id === activeThreadId
              const threadBusy = thread.messages.some((message) => message.status === 'streaming')
              return (
                <li key={thread.id}>
                  <button
                    type="button"
                    onClick={() => openThread(thread.id)}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-[12px] border px-3.5 py-3 text-left text-[13.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active
                        ? 'border-accent bg-violet-tint font-medium text-accent-strong'
                        : 'border-border bg-surface text-foreground hover:bg-surface-muted'
                    )}
                  >
                    <span className="truncate">{thread.title}</span>
                    {threadBusy ? (
                      <LoaderCircle
                        className="h-3.5 w-3.5 shrink-0 animate-spin motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                    ) : (
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                        {thread.messages.filter((message) => message.role === 'user').length}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </Dialog>

      <Dialog
        open={modelOpen}
        onClose={() => setModelOpen(false)}
        variant="dialog"
        title={language === 'id' ? 'Pilih model pembelajaran di perangkat' : 'Choose your on-device learning model'}
        description={language === 'id' ? 'Avenra V1 hanya menggunakan model Hugging Face yang berjalan di browser. Tidak ada penyedia AI ter-host atau fallback cloud otomatis.' : 'Avenra V1 uses browser-local Hugging Face models only. No hosted AI provider or automatic cloud fallback is used.'}
        closeLabel={t('common.close')}
      >
        <div className="rounded-[14px] border border-border bg-surface-muted/50 p-3.5">
          <p className="text-sm font-medium text-foreground">{language === 'id' ? 'Status model lokal' : 'Local model status'}</p>
          <p role="status" className="mt-1 text-[12.5px] text-muted-foreground">{localModelStatus}</p>
          <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">
            {language === 'id' ? 'Unduh model terlebih dahulu di Local Model Hub. Halaman ini memuat model yang dipilih ke worker browser terpisah. Jika cache browser dihapus, berkas model mungkin perlu diunduh kembali.' : 'Download a model first in Local Model Hub. This page loads the selected model into a separate browser worker; if browser cache was cleared, the runtime may need to retrieve model files again.'}
          </p>
        </div>
        <label className="mt-4 block text-sm font-medium" htmlFor="companion-local-model">{language === 'id' ? 'Model Hugging Face' : 'Hugging Face model'}</label>
        <select
          id="companion-local-model"
          value={modelId}
          onChange={(event) => {
            setModelId(event.target.value)
            window.localStorage.setItem('avenra:local-model:selected', event.target.value)
            setLocalModelLoaded(false)
            setLocalModelStatus('Model changed · load it before chatting')
          }}
          className="mt-2 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
        >
          {BROWSER_MODEL_CATALOG.map((model) => (
            <option key={model.id} value={model.id}>{model.name} · {model.size}</option>
          ))}
        </select>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {BROWSER_MODEL_CATALOG.find((model) => model.id === modelId)?.note}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            disabled={!workerReady}
            onClick={() => {
              setLocalModelLoaded(false)
              setLocalModelStatus('Loading selected model on this device…')
              void detectWebGpuCapability().then((capability) => {
                const device = capability.hardwareAccelerated ? 'webgpu' : 'wasm'
                setLocalModelStatus(capability.hardwareAccelerated ? 'Loading with hardware WebGPU…' : 'Hardware WebGPU unavailable; loading with CPU/WASM…')
                workerRef.current?.postMessage({ type: 'load', modelId, device })
              })
            }}
          >
            {language === 'id' ? 'Muat model yang dipilih' : 'Load selected model'}
          </Button>
          <Link
            href="/models/local"
            onClick={() => setModelOpen(false)}
            className={buttonStyles({ variant: 'secondary', size: 'md' })}
          >
            {language === 'id' ? 'Unduh / kelola model' : 'Download / manage models'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">
          {language === 'id' ? 'Inferensi lokal dibatasi memori perangkat, browser, dukungan GPU, dan kualitas model. Model kecil dapat menjawab lebih cepat tetapi tetap bisa keliru; periksa klaim penting secara mandiri.' : 'Local inference is limited by this device’s available memory, browser, GPU support, and model quality. Small models may answer quickly but can make reasoning mistakes; verify important claims independently.'}
        </p>
      </Dialog>
    </AppShell>
  )
}
