'use client'

import { useCallback, useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  AudioWaveform,
  BookOpen,
  Camera,
  Check,
  CircleAlert,
  FileText,
  Lightbulb,
  LoaderCircle,
  Mic,
  MicOff,
  MonitorUp,
  Plus,
  ScanEye,
  ShieldCheck,
  Square,
  SwitchCamera,
} from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { Skeleton } from '@/components/Skeleton'
import { VideoPreview } from '@/components/live/VideoPreview'
import { LocalRecorder } from '@/components/live/LocalRecorder'
import { useCapture, type CapturePhase } from '@/components/live/useCapture'
import { useAudioLevel } from '@/hooks/useAudioLevel'
import { getMostRecentSession } from '@/lib/db'
import { STAGE_TONE } from '@/lib/stage-tones'
import { getSessionDisplayTitle } from '@/lib/session-utils'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { MediaErrorKind } from '@/lib/media'
import { cn } from '@/lib/utils'
import type { LearningSession } from '@/types/session'

const ERROR_KEYS: Record<MediaErrorKind, { title: string; body: string }> = {
  denied: { title: 'live.errorDeniedTitle', body: 'live.errorDeniedBody' },
  unavailable: { title: 'live.errorUnavailableTitle', body: 'live.errorUnavailableBody' },
  busy: { title: 'live.errorBusyTitle', body: 'live.errorBusyBody' },
  insecure: { title: 'live.errorInsecureTitle', body: 'live.errorInsecureBody' },
  unsupported: { title: 'live.errorUnsupportedTitle', body: 'live.errorUnsupportedBody' },
  ended: { title: 'live.errorEndedTitle', body: 'live.errorEndedBody' },
}

const ASSIST_KEYS = [
  { key: 'live.assist1', icon: ScanEye },
  { key: 'live.assist2', icon: BookOpen },
  { key: 'live.assist3', icon: FileText },
  { key: 'live.assist4', icon: Lightbulb },
] as const

const PRIVACY_KEYS = [
  'live.privacy1',
  'live.privacy2',
  'live.privacy3',
  'live.privacy4',
  'live.privacy5',
] as const

function LevelWave({ level, muted, label, value }: { level: number; muted: boolean; label: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
        <span>{label}</span>
        <span className="font-mono tabular-nums">{value}</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        className="mt-3 flex h-24 items-center justify-center gap-1.5"
      >
        {Array.from({ length: 30 }).map((_, index) => {
          const pattern = 0.35 + 0.65 * Math.abs(Math.sin(index * 0.55) * Math.cos(index * 0.19 + 0.6))
          const height = muted ? 6 : Math.max(6, Math.round(pattern * (10 + level * 86)))
          return (
            <span
              key={index}
              aria-hidden="true"
              className={cn(
                'w-1.5 rounded-full transition-[height] duration-100',
                muted
                  ? 'bg-ink-muted/45'
                  : level > 0.08
                    ? 'bg-[hsl(var(--stage-challenge))]'
                    : 'bg-ink-muted/40'
              )}
              style={{ height: `${height}px` }}
            />
          )
        })}
      </div>
    </div>
  )
}

function ChannelStatusChip({ phase }: { phase: CapturePhase }) {
  const { t } = useTranslation()
  if (phase === 'active') {
    return (
      <Badge variant="teal" size="sm">
        {t('live.statusActive')}
      </Badge>
    )
  }
  if (phase === 'requesting') {
    return (
      <Badge variant="sand" size="sm">
        {t('live.statusRequesting')}
      </Badge>
    )
  }
  if (phase === 'error') {
    return (
      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] px-2 py-0.5 text-[11px] font-medium leading-none text-[hsl(var(--evidence-contradicted-text))]">
        {t('live.statusError')}
      </span>
    )
  }
  return (
    <Badge variant="neutral" size="sm">
      {t('live.statusIdle')}
    </Badge>
  )
}

interface ChannelCardProps {
  icon: ReactNode
  title: string
  body: string
  permission: string
  startLabel: string
  stopLabel: string
  phase: CapturePhase
  errorKind: MediaErrorKind
  onStart: () => void
  onStop: () => void
  extraControls?: ReactNode
  statusText: string
}

function ChannelCard({
  icon,
  title,
  body,
  permission,
  startLabel,
  stopLabel,
  phase,
  errorKind,
  onStart,
  onStop,
  extraControls,
  statusText,
}: ChannelCardProps) {
  const { t } = useTranslation()
  const errorCopy = ERROR_KEYS[errorKind]
  const active = phase === 'active' || phase === 'requesting'

  return (
    <article
      aria-label={title}
      className={cn(
        'flex flex-col rounded-[18px] border bg-surface p-4 shadow-paper transition-colors sm:p-5',
        phase === 'active' ? 'border-[hsl(var(--evidence-supported-border))]' : 'border-border'
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-violet-tint text-accent-strong" aria-hidden="true">
            {icon}
          </span>
          <h3 className="font-serif text-[1.35rem] leading-none text-foreground">{title}</h3>
        </div>
        <ChannelStatusChip phase={phase} />
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{body}</p>
      <p className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-muted-foreground">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
        {permission}
      </p>
      <p role="status" className="sr-only">
        {statusText}
      </p>

      {phase === 'error' ? (
        <div
          role="alert"
          className="mt-3 rounded-[12px] border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] px-3 py-2.5 text-[hsl(var(--evidence-contradicted-text))]"
        >
          <p className="text-[12.5px] font-semibold">{t(errorCopy.title)}</p>
          <p className="mt-0.5 text-[12px] leading-relaxed">{t(errorCopy.body)}</p>
        </div>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {phase === 'requesting' ? (
          <Button variant="secondary" size="sm" disabled className="flex-1">
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            {t('live.statusRequesting')}
          </Button>
        ) : active ? (
          <Button variant="secondary" size="sm" onClick={onStop} className="flex-1">
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            {stopLabel}
          </Button>
        ) : (
          <Button variant="primary" size="sm" onClick={onStart} className="flex-1">
            {startLabel}
          </Button>
        )}
        {extraControls}
      </div>
    </article>
  )
}

export default function LiveView() {
  const { t } = useTranslation()
  const voice = useCapture('voice')
  const camera = useCapture('camera')
  const screen = useCapture('screen')
  const voiceLevel = useAudioLevel(voice.phase === 'active' ? voice.stream : null)

  const [sessionStatus, setSessionStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [session, setSession] = useState<LearningSession | undefined>(undefined)

  useEffect(() => {
    let cancelled = false
    getMostRecentSession()
      .then((recent) => {
        if (cancelled) return
        setSession(recent)
        setSessionStatus('ready')
      })
      .catch((error) => {
        console.error('[v0] Live view could not read the current inquiry:', error)
        if (!cancelled) setSessionStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const anyActive = voice.phase === 'active' || camera.phase === 'active' || screen.phase === 'active'
  const anyRequesting = voice.phase === 'requesting' || camera.phase === 'requesting' || screen.phase === 'requesting'
  const activeChannels = [
    voice.phase === 'active' ? t('live.voiceTitle') : null,
    camera.phase === 'active' ? t('live.cameraTitle') : null,
    screen.phase === 'active' ? t('live.screenTitle') : null,
  ].filter((value): value is string => Boolean(value))

  const endSession = useCallback(() => {
    window.dispatchEvent(new Event('avenra:stop-recording'))
    voice.stop()
    camera.stop()
    screen.stop()
  }, [voice, camera, screen])

  const voiceLevelValue = voice.muted ? 0 : Math.round(voiceLevel * 100)
  const stageTone = session ? STAGE_TONE[session.currentStage] : null

  const channelStatus = (phase: CapturePhase, activeKey: string) => {
    if (phase === 'active') return t(activeKey)
    if (phase === 'requesting') return t('live.statusRequesting')
    if (phase === 'error') return t('live.statusEnded')
    return t('live.statusIdle')
  }

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1180px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-10 lg:pb-16 lg:pt-11">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <PageHeader eyebrow={t('live.eyebrow')} title={t('live.title')} description={t('live.lead')} />
          <Badge
            variant="sand"
            icon={<ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
            className="w-fit shrink-0"
          >
            {t('live.badge')}
          </Badge>
        </div>

        <Notice tone="warning" className="mt-6 max-w-4xl" title={t('live.noticeTitle')}>
          {t('live.noticeBody')}
        </Notice>

        {/* Session board: every active channel is always visible */}
        <section
          aria-labelledby="live-stage-heading"
          className="mt-8 overflow-hidden rounded-[24px] bg-ink p-5 text-ink-foreground shadow-desk sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
                {t('live.sessionTitle')}
              </p>
              <h2 id="live-stage-heading" className="mt-1.5 font-serif text-[1.6rem] leading-tight text-ink-foreground">
                {anyActive
                  ? activeChannels.join(' · ')
                  : anyRequesting
                    ? t('live.statusRequesting')
                    : t('live.statusIdle')}
              </h2>
              <p className="mt-1 text-[12px] text-ink-muted">
                {t('live.engineLabel')}: {t('live.engineValue')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink-line px-3 py-1.5 text-[11.5px] text-ink-muted">
                <span
                  aria-hidden="true"
                  className={cn('h-1.5 w-1.5 rounded-full', anyActive ? 'bg-[hsl(var(--stage-investigate))]' : 'bg-ink-muted/50')}
                />
                {t('live.captureLabel')}: {activeChannels.length > 0 ? activeChannels.join(', ') : t('live.captureNone')}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={endSession}
                disabled={!anyActive && !anyRequesting}
              >
                {t('live.endSession')}
              </Button>
            </div>
          </div>

          {anyActive ? (
            <div className="mt-5 space-y-4">
              {voice.phase === 'active' ? (
                <div className="rounded-[18px] border border-ink-line bg-ink-soft/50 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-[12.5px] font-medium text-ink-foreground">
                      <Mic className="h-4 w-4 text-[hsl(var(--stage-challenge))]" aria-hidden="true" />
                      {t('live.activeVoice')}
                    </p>
                    {voice.muted ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-ink-muted">
                        <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('live.mute')}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-4">
                    <LevelWave
                      level={voiceLevel}
                      muted={voice.muted}
                      label={t('live.levelLabel')}
                      value={voiceLevelValue}
                    />
                  </div>
                </div>
              ) : null}

              {camera.phase === 'active' || screen.phase === 'active' ? (
                <div className={cn('grid gap-4', camera.phase === 'active' && screen.phase === 'active' && 'md:grid-cols-2')}>
                  {camera.phase === 'active' && camera.stream ? (
                    <VideoPreview
                      stream={camera.stream}
                      kind="camera"
                      mirrored={camera.facing === 'user'}
                      label={t('live.cameraPreviewLabel')}
                      activeLabel={t('live.activeCamera')}
                    />
                  ) : null}
                  {screen.phase === 'active' && screen.stream ? (
                    <VideoPreview
                      stream={screen.stream}
                      kind="screen"
                      label={t('live.screenPreviewLabel')}
                      activeLabel={t('live.activeScreen')}
                    />
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : (
            <div className="mt-5 flex flex-col items-center justify-center rounded-[18px] border border-dashed border-ink-line bg-ink-soft/30 px-5 py-9 text-center">
              <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-ink-soft text-ink-foreground" aria-hidden="true">
                <span className="absolute inset-0 rounded-full border border-ink-line" />
                <AudioWaveform className="h-6 w-6 text-[hsl(var(--stage-challenge))]" />
              </span>
              <p className="mt-4 font-serif text-[1.5rem] leading-tight text-ink-foreground">{t('live.captureTitle')}</p>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-ink-muted">{t('live.privacy4')}</p>
              <ul className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11.5px] text-ink-muted">
                <li className="inline-flex items-center gap-1.5 rounded-full border border-ink-line px-2.5 py-1">
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('live.voiceTitle')}
                </li>
                <li className="inline-flex items-center gap-1.5 rounded-full border border-ink-line px-2.5 py-1">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('live.cameraTitle')}
                </li>
                <li className="inline-flex items-center gap-1.5 rounded-full border border-ink-line px-2.5 py-1">
                  <MonitorUp className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('live.screenTitle')}
                </li>
              </ul>
            </div>
          )}
        </section>

        <LocalRecorder voiceStream={voice.stream} cameraStream={camera.stream} screenStream={screen.stream} voiceMuted={voice.muted} />

        {/* Channel cards */}
        <section className="mt-8" aria-labelledby="capture-heading">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="capture-heading" className="font-serif text-[1.65rem] leading-tight text-foreground sm:text-[1.9rem]">
                {t('live.captureTitle')}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">{t('live.captureBody')}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <ChannelCard
              icon={<Mic className="h-[18px] w-[18px]" />}
              title={t('live.voiceTitle')}
              body={t('live.voiceBody')}
              permission={t('live.voicePermission')}
              startLabel={t('live.startVoice')}
              stopLabel={t('live.stopVoice')}
              phase={voice.phase}
              errorKind={voice.errorKind}
              onStart={() => void voice.start()}
              onStop={voice.stop}
              statusText={channelStatus(voice.phase, 'live.activeVoice')}
              extraControls={
                voice.phase === 'active' ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={voice.toggleMute}
                    aria-pressed={voice.muted}
                    aria-label={voice.muted ? t('live.unmute') : t('live.mute')}
                  >
                    {voice.muted ? (
                      <Mic className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <MicOff className="h-4 w-4" aria-hidden="true" />
                    )}
                    {voice.muted ? t('live.unmute') : t('live.mute')}
                  </Button>
                ) : null
              }
            />
            <ChannelCard
              icon={<Camera className="h-[18px] w-[18px]" />}
              title={t('live.cameraTitle')}
              body={t('live.cameraBody')}
              permission={t('live.cameraPermission')}
              startLabel={t('live.startCamera')}
              stopLabel={t('live.stopCamera')}
              phase={camera.phase}
              errorKind={camera.errorKind}
              onStart={() => void camera.start()}
              onStop={camera.stop}
              statusText={channelStatus(camera.phase, 'live.activeCamera')}
              extraControls={
                camera.phase === 'active' ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => void camera.switchCamera()}
                    disabled={!camera.canSwitchCamera}
                    title={camera.canSwitchCamera ? t('live.switchCamera') : t('live.switchUnavailable')}
                  >
                    <SwitchCamera className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only sm:not-sr-only">{t('live.switchCamera')}</span>
                  </Button>
                ) : null
              }
            />
            <ChannelCard
              icon={<MonitorUp className="h-[18px] w-[18px]" />}
              title={t('live.screenTitle')}
              body={t('live.screenBody')}
              permission={t('live.screenPermission')}
              startLabel={t('live.startScreen')}
              stopLabel={t('live.stopScreen')}
              phase={screen.phase}
              errorKind={screen.errorKind}
              onStart={() => void screen.start()}
              onStop={screen.stop}
              statusText={channelStatus(screen.phase, 'live.activeScreen')}
            />
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <section
            aria-labelledby="transcript-heading"
            className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="transcript-heading" className="font-serif text-[1.45rem] leading-tight text-foreground">
                {t('live.transcriptTitle')}
              </h2>
              <Badge variant="neutral" size="sm">
                {t('live.assistPlanned')}
              </Badge>
            </div>
            <div className="mt-4 rounded-[16px] border border-dashed border-border-strong bg-surface-muted/40 p-4 sm:p-5">
              <p className="font-serif text-[1.2rem] leading-snug text-foreground">
                {t('live.transcriptEmptyTitle')}
              </p>
              <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
                {t('live.transcriptEmptyBody')}
              </p>
              <div className="ruled-paper mt-4 h-20 rounded-[10px] border border-border/70 bg-surface/60" aria-hidden="true" />
            </div>
          </section>

          <aside className="space-y-6" aria-label={t('live.contextTitle')}>
            <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper">
              <h2 className="font-serif text-[1.3rem] leading-tight text-foreground">{t('live.contextTitle')}</h2>
              <div className="mt-3">
                {sessionStatus === 'loading' ? (
                  <div className="space-y-2.5" aria-hidden="true">
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-11 w-full" />
                  </div>
                ) : session ? (
                  <div className="rounded-[16px] border border-border bg-surface-muted/60 p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {t('companion.contextCurrent')}
                    </p>
                    <p className="mt-1.5 break-words font-serif text-[1.1rem] leading-snug text-foreground">
                      {getSessionDisplayTitle(session)}
                    </p>
                    {stageTone ? (
                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: stageTone.color }}
                          aria-hidden="true"
                        />
                        {t('companion.contextStage', { stage: t(`stages.${session.currentStage}`) })}
                      </p>
                    ) : null}
                    <Link
                      href={`/workspace/${session.id}`}
                      className={buttonStyles({ variant: 'quiet', size: 'sm', className: 'mt-2 -ml-2' })}
                    >
                      {t('live.contextOpen')}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                  <div className="rounded-[16px] border border-dashed border-border-strong bg-surface-muted/40 p-4">
                    <p className="text-[13px] leading-relaxed text-muted-foreground">{t('live.contextEmpty')}</p>
                    <Link
                      href="/workspace/new"
                      className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      {t('navigation.newInquiry')}
                    </Link>
                  </div>
                )}
              </div>
            </section>

            <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-serif text-[1.3rem] leading-tight text-foreground">{t('live.assistTitle')}</h2>
                <Badge variant="neutral" size="sm">
                  {t('settings.planned')}
                </Badge>
              </div>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{t('live.assistBody')}</p>
              <ul className="mt-4 space-y-2.5">
                {ASSIST_KEYS.map(({ key, icon: Icon }) => (
                  <li key={key} className="flex items-start gap-2.5 text-[13px] leading-snug text-foreground/85">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    {t(key)}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[20px] border border-[hsl(var(--evidence-supported-border))] bg-[hsl(var(--evidence-supported-bg))] p-5 text-[hsl(var(--evidence-supported-text))]">
              <h2 className="flex items-center gap-2 font-serif text-[1.3rem] leading-tight">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                {t('live.privacyTitle')}
              </h2>
              <ul className="mt-3 space-y-2">
                {PRIVACY_KEYS.map((key) => (
                  <li key={key} className="flex items-start gap-2 text-[12.5px] leading-relaxed">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {t(key)}
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        <p className="mt-8 flex items-start gap-2 text-[12px] leading-relaxed text-muted-foreground">
          <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
          {t('live.noticeBody')}
        </p>
      </div>
    </AppShell>
  )
}
