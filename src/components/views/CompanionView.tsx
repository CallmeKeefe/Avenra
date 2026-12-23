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
  Laptop,
  LoaderCircle,
  Mic,
  Paperclip,
  Plus,
  Send,
  Server,
  ShieldCheck,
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
import { Skeleton } from '@/components/Skeleton'
import { Textarea } from '@/components/Textarea'
import { ActivityPanel } from '@/components/companion/ActivityPanel'
import { ContextPanel } from '@/components/companion/ContextPanel'
import {
  AGENT_SEQUENCE,
  currentAgentStep,
  isFinalStep,
  isPermissionStep,
  type PreviewPhase,
} from '@/lib/companion'
import { getMostRecentSession } from '@/lib/db'
import { deriveSessionTitle, getSessionDisplayTitle } from '@/lib/session-utils'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import type { LearningSession } from '@/types/session'

interface CompanionMessage {
  id: string
  role: 'user' | 'system'
  text?: string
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

export default function CompanionView() {
  const { t } = useTranslation()

  const [threads, setThreads] = useState<CompanionThread[]>([])
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null)
  const [composer, setComposer] = useState('')

  const [sessionStatus, setSessionStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [session, setSession] = useState<LearningSession | undefined>(undefined)
  const [attached, setAttached] = useState(false)

  const [threadsOpen, setThreadsOpen] = useState(false)
  const [modelOpen, setModelOpen] = useState(false)

  const [phase, setPhase] = useState<PreviewPhase>('idle')
  const [stepIndex, setStepIndex] = useState(0)

  const logRef = useRef<HTMLDivElement>(null)
  const composerRef = useRef<HTMLTextAreaElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const activeThread = threads.find((thread) => thread.id === activeThreadId) ?? null
  const messages = activeThread?.messages ?? []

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
        console.error('[v0] Companion could not read the current inquiry:', error)
        if (!cancelled) setSessionStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (phase !== 'running') return
    const step = currentAgentStep(stepIndex)
    if (step.id === 'waiting') {
      setPhase('waiting')
      return
    }
    if (isFinalStep(stepIndex)) {
      const timer = window.setTimeout(() => setPhase('completed'), 650)
      return () => window.clearTimeout(timer)
    }
    const delay = step.id === 'thinking' ? 1050 : 850
    const timer = window.setTimeout(() => {
      setStepIndex((index) => Math.min(index + 1, AGENT_SEQUENCE.length - 1))
    }, delay)
    return () => window.clearTimeout(timer)
  }, [phase, stepIndex])

  useEffect(() => {
    const log = logRef.current
    if (!log) return
    log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' })
  }, [messages.length, phase, stepIndex])

  const runPreview = useCallback(() => {
    setStepIndex(0)
    setPhase('running')
  }, [])

  const stopPreview = useCallback(() => {
    setPhase('idle')
    setStepIndex(0)
  }, [])

  const allowPreview = useCallback(() => {
    setPhase('running')
    setStepIndex(AGENT_SEQUENCE.findIndex((step) => step.id === 'reading'))
  }, [])

  const denyPreview = useCallback(() => {
    setPhase('failed')
  }, [])

  const sendMessage = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (!text) return
      const newMessages: CompanionMessage[] = [
        { id: crypto.randomUUID(), role: 'user', text },
        { id: crypto.randomUUID(), role: 'system' },
      ]
      const hasActive = activeThreadId !== null && threads.some((thread) => thread.id === activeThreadId)
      if (hasActive) {
        setThreads((current) =>
          current.map((thread) =>
            thread.id === activeThreadId
              ? { ...thread, messages: [...thread.messages, ...newMessages] }
              : thread
          )
        )
      } else {
        const id = crypto.randomUUID()
        const created: CompanionThread = {
          id,
          title: deriveSessionTitle(text, t('companion.threadUntitled')),
          messages: newMessages,
        }
        setThreads((current) => [created, ...current])
        setActiveThreadId(id)
      }
      setComposer('')
      composerRef.current?.focus()
    },
    [activeThreadId, threads, t]
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendMessage(composer)
  }

  const handleComposerKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey) return
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    event.preventDefault()
    formRef.current?.requestSubmit()
  }

  const clearActiveThread = () => {
    if (!activeThreadId) return
    setThreads((current) => current.filter((thread) => thread.id !== activeThreadId))
    setActiveThreadId(null)
  }

  const applyStarter = (text: string) => {
    setComposer(text)
    composerRef.current?.focus()
  }

  const openVoice = () => {
    window.dispatchEvent(new Event('avenra:open-voice'))
  }

  const previewBusy = phase === 'running' || phase === 'waiting'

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
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-3 text-[12.5px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Boxes className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span className="max-w-[9.5rem] truncate">{t('companion.modelNone')}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setThreadsOpen(true)}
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
              role="log"
              aria-live="polite"
              aria-label={t('companion.logLabel')}
              className="max-h-[540px] min-h-[340px] overflow-y-auto px-4 py-5 sm:px-6"
            >
              {messages.length === 0 && !previewBusy ? (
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
                              className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                  <p className="mt-4 text-[11.5px] leading-relaxed text-ink-muted">
                    {t('companion.previewFootnote')}
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {messages.map((message) =>
                    message.role === 'user' ? (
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
                    ) : (
                      <li key={message.id} className="flex items-start gap-3">
                        <span
                          className="mt-6 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground"
                          aria-hidden="true"
                        >
                          <BrandMark className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 max-w-[88%]">
                          <p className="mb-1 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                            {t('companion.companionLabel')}
                            <Badge variant="neutral" size="sm">
                              {t('companion.previewTag')}
                            </Badge>
                          </p>
                          <div className="rounded-[18px] rounded-bl-[6px] border border-border bg-surface-muted/70 px-4 py-3">
                            <p className="text-[13.5px] font-semibold text-foreground">
                              {t('companion.systemReplyTitle')}
                            </p>
                            <p className="mb-0 mt-1 text-[13px] leading-relaxed text-muted-foreground">
                              {t('companion.systemReplyBody')}
                            </p>
                          </div>
                        </div>
                      </li>
                    )
                  )}

                  {previewBusy ? (
                    <li className="flex items-start gap-3">
                      <span
                        className="mt-6 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground"
                        aria-hidden="true"
                      >
                        <BrandMark className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 max-w-[88%] flex-1">
                        <p className="mb-1 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                          {t('companion.companionLabel')}
                          <Badge variant="sand" size="sm">
                            {t('companion.previewTag')}
                          </Badge>
                        </p>
                        <div className="rounded-[18px] rounded-bl-[6px] border border-border bg-surface-muted/70 px-4 py-3.5">
                          <p className="flex items-center gap-2 text-[12px] font-semibold text-accent-strong">
                            <LoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                            {t(currentAgentStep(stepIndex).labelKey)}
                          </p>
                          <div className="mt-3 space-y-2" aria-hidden="true">
                            <Skeleton className="h-3.5 w-full" />
                            <Skeleton className="h-3.5 w-11/12" />
                            <Skeleton className="h-3.5 w-2/3" />
                          </div>
                          <p className="mb-0 mt-3 text-[12px] leading-relaxed text-muted-foreground">
                            {t('companion.streamingLine1')} {t('companion.streamingLine2')}
                          </p>

                          {isPermissionStep(stepIndex) && phase === 'waiting' ? (
                            <div className="mt-4 rounded-[14px] border border-[hsl(var(--evidence-mixed-border))] bg-[hsl(var(--evidence-mixed-bg))] p-4 text-[hsl(var(--evidence-mixed-text))]">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                                {t('companion.permissionPreview')}
                              </p>
                              <p className="mt-1.5 text-[14px] font-semibold">
                                {t('companion.permissionTitle')}
                              </p>
                              <p className="mt-1 text-[12.5px] leading-relaxed">
                                {t('companion.permissionBody')}
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                <Button size="sm" variant="primary" onClick={allowPreview}>
                                  {t('companion.permissionAllow')}
                                </Button>
                                <Button size="sm" variant="secondary" onClick={denyPreview}>
                                  {t('companion.permissionDeny')}
                                </Button>
                              </div>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  ) : null}
                </ul>
              )}
            </div>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="border-t border-border bg-surface px-4 py-4 sm:px-6"
            >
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
                  <Button type="submit" size="md" disabled={!composer.trim()}>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {t('companion.send')}
                  </Button>
                </div>
              </div>
            </form>
          </section>

          <aside aria-label={t('companion.openContext')} className="space-y-6">
            <ActivityPanel phase={phase} stepIndex={stepIndex} onRun={runPreview} onStop={stopPreview} />
            <ContextPanel
              status={sessionStatus}
              session={session}
              attached={attached}
              onToggle={() => setAttached((value) => !value)}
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
          onClick={() => {
            setActiveThreadId(null)
            setThreadsOpen(false)
            window.setTimeout(() => composerRef.current?.focus(), 0)
          }}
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
              return (
                <li key={thread.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveThreadId(thread.id)
                      setThreadsOpen(false)
                    }}
                    aria-current={active ? 'true' : undefined}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-[12px] border px-3.5 py-3 text-left text-[13.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active
                        ? 'border-accent bg-violet-tint font-medium text-accent-strong'
                        : 'border-border bg-surface text-foreground hover:bg-surface-muted'
                    )}
                  >
                    <span className="truncate">{thread.title}</span>
                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                      {thread.messages.length}
                    </span>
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
        <ul className="space-y-2.5">
          <li className="flex items-start gap-3 rounded-[14px] border border-border bg-surface-muted/50 p-3.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-muted-foreground" aria-hidden="true">
              <Server className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-2 text-[14px] font-medium text-foreground">
                {t('companion.modelCloud')}
                <Badge variant="neutral" size="sm">
                  {t('settings.planned')}
                </Badge>
              </p>
              <p className="mt-1 text-[12.5px] text-muted-foreground">{t('companion.modelCloudNote')}</p>
            </div>
          </li>
          <li className="flex items-start gap-3 rounded-[14px] border border-border bg-surface-muted/50 p-3.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-muted-foreground" aria-hidden="true">
              <Laptop className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-2 text-[14px] font-medium text-foreground">
                {t('companion.modelLocal')}
                <Badge variant="neutral" size="sm">
                  {t('settings.planned')}
                </Badge>
              </p>
              <p className="mt-1 text-[12.5px] text-muted-foreground">{t('companion.modelLocalNote')}</p>
            </div>
          </li>
        </ul>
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
