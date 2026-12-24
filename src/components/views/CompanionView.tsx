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
import { MemoryPanel, type CompanionMemoryOption } from '@/components/companion/MemoryPanel'
import {
  COMPANION_MODELS,
  COMPANION_PROVIDER_NAME,
  DEFAULT_COMPANION_MODEL,
  getCompanionModel,
  type CompanionActivityPhase,
  type CompanionModelId,
} from '@/lib/companion'
import {
  COMPANION_MAX_MESSAGE_CHARS,
  buildCompanionContext,
  trimCompanionHistory,
  type CompanionChatTurn,
  type CompanionErrorCode,
  type CompanionStreamEvent,
} from '@/lib/companion-ai'
import {
  COMPANION_MODES,
  DEFAULT_COMPANION_PROFILE,
  readStoredCompanionProfile,
  type CompanionMode,
  type CompanionProfile,
} from '@/lib/companion-preferences'
import { getMostRecentSession } from '@/lib/db'
import { deriveSessionTitle, getSessionDisplayTitle } from '@/lib/session-utils'
import { useFeatureText, useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import type { LearningSession } from '@/types/session'

interface CompanionMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  status: 'complete' | 'streaming' | 'error'
  modelId?: CompanionModelId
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

function errorCodeFromStatus(status: number): CompanionErrorCode {
  if (status === 429) return 'rate_limited'
  if (status === 400 || status === 413) return 'invalid_request'
  return 'provider_unavailable'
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

export default function CompanionView({ signedIn = false, memoryOptions = [] }: CompanionViewProps) {
  const { t } = useTranslation()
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
  const [modelId, setModelId] = useState<CompanionModelId>(DEFAULT_COMPANION_MODEL)
  const [memoryEnabled, setMemoryEnabled] = useState(memoryOptions.length > 0)
  const [selectedMemoryIds, setSelectedMemoryIds] = useState<string[]>(() =>
    memoryOptions.map((memory) => memory.id)
  )

  const toggleMemory = useCallback((id: string) => {
    setSelectedMemoryIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    )
  }, [])

  const includedMemoryIds = useCallback(
    () =>
      memoryEnabled
        ? selectedMemoryIds.filter((id) => memoryOptions.some((memory) => memory.id === id))
        : [],
    [memoryEnabled, memoryOptions, selectedMemoryIds]
  )

  const [sessionStatus, setSessionStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [session, setSession] = useState<LearningSession | undefined>(undefined)
  const [attached, setAttached] = useState(false)

  const [threadsOpen, setThreadsOpen] = useState(false)
  const [modelOpen, setModelOpen] = useState(false)

  const controllersRef = useRef<Map<string, AbortController>>(new Map())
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

  const selectedModel = getCompanionModel(modelId)
  const activityModel = getCompanionModel(streamingMessage?.modelId ?? lastAssistant?.modelId ?? modelId)

  useEffect(() => {
    let cancelled = false
    setSessionStatus('loading')
    getMostRecentSession()
      .then((recent) => {
        if (cancelled) return
        setSession(recent)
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
    const controllers = controllersRef.current
    return () => {
      controllers.forEach((controller) => controller.abort())
      controllers.clear()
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
    async (params: {
      threadId: string
      assistantId: string
      history: CompanionChatTurn[]
      replyModelId: CompanionModelId
      context: ReturnType<typeof buildCompanionContext> | undefined
      preferences: CompanionProfile
      mode: CompanionMode | null
      memoryIds: string[]
    }) => {
      const { threadId, assistantId, history, replyModelId, context, preferences, mode, memoryIds } = params
      const controller = new AbortController()
      controllersRef.current.set(assistantId, controller)

      const patch = (updater: (message: CompanionMessage) => CompanionMessage) => {
        setThreads((current) =>
          current.map((thread) =>
            thread.id === threadId
              ? {
                  ...thread,
                  messages: thread.messages.map((message) =>
                    message.id === assistantId ? updater(message) : message
                  ),
                }
              : thread
          )
        )
      }

      try {
        const response = await fetch('/api/companion', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            modelId: replyModelId,
            messages: trimCompanionHistory(history),
            ...(context ? { context } : {}),
            preferences,
            ...(mode ? { mode } : {}),
            ...(memoryIds.length > 0 ? { memoryIds } : {}),
          }),
          signal: controller.signal,
        })

        if (!response.ok || !response.body) {
          patch((message) => ({
            ...message,
            status: 'error',
            errorCode: errorCodeFromStatus(response.status),
          }))
          return
        }

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''
        let finished = false

        const handleLine = (line: string) => {
          let event: CompanionStreamEvent
          try {
            event = JSON.parse(line) as CompanionStreamEvent
          } catch {
            return
          }
          if (event.type === 'delta') {
            if (!event.text) return
            patch((message) => ({ ...message, text: message.text + event.text }))
          } else if (event.type === 'done') {
            finished = true
            patch((message) => ({ ...message, status: 'complete' }))
          } else if (event.type === 'error') {
            finished = true
            patch((message) => ({ ...message, status: 'error', errorCode: event.error }))
          }
        }

        while (true) {
          const { value, done } = await reader.read()
          if (done) break
          buffer += decoder.decode(value, { stream: true })
          let newlineIndex = buffer.indexOf('\n')
          while (newlineIndex !== -1) {
            const line = buffer.slice(0, newlineIndex).trim()
            buffer = buffer.slice(newlineIndex + 1)
            if (line) handleLine(line)
            newlineIndex = buffer.indexOf('\n')
          }
        }
        buffer += decoder.decode()
        if (buffer.trim()) handleLine(buffer.trim())

        if (!finished && !controller.signal.aborted) {
          patch((message) =>
            message.status === 'streaming'
              ? { ...message, status: 'error', errorCode: 'provider_unavailable' }
              : message
          )
        }
      } catch (error) {
        if (controller.signal.aborted) return
        console.error('[companion] Companion request failed:', error)
        patch((message) => ({ ...message, status: 'error', errorCode: 'network' }))
      } finally {
        controllersRef.current.delete(assistantId)
      }
    },
    []
  )

  const sendMessage = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (!text || busy) return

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
      void streamReply({
        threadId,
        assistantId: assistantMessage.id,
        history,
        replyModelId: modelId,
        context,
        preferences: profile,
        mode: modeOverride || null,
        memoryIds: includedMemoryIds(),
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
      includedMemoryIds,
      modeOverride,
      modelId,
      profile,
      session,
      streamReply,
      t,
    ]
  )

  const stopReply = useCallback(() => {
    if (!activeThread) return
    const streaming = activeThread.messages.find((message) => message.status === 'streaming')
    if (!streaming) return
    controllersRef.current.get(streaming.id)?.abort()
    controllersRef.current.delete(streaming.id)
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

      const replyModelId = failed.modelId ?? modelId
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
        preferences: profile,
        mode: modeOverride || null,
        memoryIds: includedMemoryIds(),
      })
    },
    [
      activeThread,
      attached,
      busy,
      feature.companionStyle.label,
      feature.companionStyle.savedDefault,
      feature.modes,
      includedMemoryIds,
      modeOverride,
      modelId,
      profile,
      session,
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
      controllersRef.current.get(message.id)?.abort()
      controllersRef.current.delete(message.id)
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
                                {getCompanionModel(message.modelId).label}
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
                    <Button type="submit" size="md" disabled={!composer.trim()}>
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
              modelLabel={activityModel.label}
              attached={attached && Boolean(session)}
            />
            <ContextPanel
              status={sessionStatus}
              session={session}
              attached={attached}
              onToggle={() => setAttached((value) => !value)}
            />
            <MemoryPanel
              signedIn={signedIn}
              memories={memoryOptions}
              enabled={memoryEnabled}
              onToggleEnabled={setMemoryEnabled}
              selectedIds={selectedMemoryIds}
              onToggleMemory={toggleMemory}
            />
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
        title={t('companion.modelSheetTitle')}
        description={t('companion.modelSheetBody')}
        closeLabel={t('common.close')}
      >
        <div className="flex items-start gap-3 rounded-[14px] border border-border bg-surface-muted/50 p-3.5">
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-muted-foreground"
            aria-hidden="true"
          >
            <Boxes className="h-[18px] w-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {t('companion.providerLabel')}
            </p>
            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-[14px] font-medium text-foreground">
              {COMPANION_PROVIDER_NAME}
              <Badge variant="violet" size="sm">
                {t('companion.providerConnected')}
              </Badge>
            </p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
              {t('companion.providerNote')}
            </p>
          </div>
        </div>

        <fieldset className="mt-4">
          <legend className="sr-only">{t('companion.modelSheetTitle')}</legend>
          <ul className="space-y-2.5">
            {COMPANION_MODELS.map((model) => {
              const selected = model.id === modelId
              return (
                <li key={model.id}>
                  <label
                    className={cn(
                      'flex cursor-pointer items-start gap-3 rounded-[14px] border p-3.5 transition-colors',
                      selected
                        ? 'border-accent bg-violet-tint'
                        : 'border-border bg-surface hover:bg-surface-muted'
                    )}
                  >
                    <input
                      type="radio"
                      name="companion-model"
                      value={model.id}
                      checked={selected}
                      onChange={() => setModelId(model.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--accent-strong))]"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[14px] font-medium text-foreground">{model.label}</span>
                        <span className="text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                          {model.vendor}
                        </span>
                        {selected ? (
                          <Badge variant="violet" size="sm">
                            {t('companion.modelCurrent')}
                          </Badge>
                        ) : null}
                      </span>
                      <span className="mt-1 block text-[12.5px] leading-relaxed text-muted-foreground">
                        {t(model.noteKey)}
                      </span>
                    </span>
                  </label>
                </li>
              )
            })}
          </ul>
        </fieldset>

        <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">{t('companion.modelChangeNote')}</p>

        <Link
          href="/models"
          onClick={() => setModelOpen(false)}
          className={buttonStyles({ variant: 'secondary', size: 'md', className: 'mt-5 w-full' })}
        >
          {t('companion.modelOpenLibrary')}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Dialog>
    </AppShell>
  )
}
