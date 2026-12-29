'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AudioLines, ExternalLink, Mic, Pause, Play, Radio, Square, Volume2 } from 'lucide-react'
import { Button, buttonStyles } from '@/components/Button'
import { Dialog } from '@/components/Dialog'
import { useAudioLevel } from '@/hooks/useAudioLevel'
import {
  classifyMediaError,
  isMediaSupported,
  isSecureMediaContext,
  stopStream,
  type MediaErrorKind,
} from '@/lib/media'
import { useTranslation } from '@/lib/i18n/use-translation'
import { createSpeechRecognition } from '@/lib/stt'
import { createTextToSpeech } from '@/lib/tts'
import { cn } from '@/lib/utils'

type MicPhase = 'idle' | 'requesting' | 'listening' | 'paused' | 'error'

const ERROR_KEYS: Record<MediaErrorKind, { title: string; body: string }> = {
  denied: { title: 'voice.permissionDeniedTitle', body: 'voice.permissionDeniedBody' },
  unavailable: { title: 'voice.unavailableTitle', body: 'voice.unavailableBody' },
  busy: { title: 'voice.busyTitle', body: 'voice.busyBody' },
  insecure: { title: 'voice.insecureTitle', body: 'voice.unavailableBody' },
  unsupported: { title: 'voice.unsupportedTitle', body: 'voice.unsupportedBody' },
  ended: { title: 'voice.unavailableTitle', body: 'voice.unavailableBody' },
}

const sttService = createSpeechRecognition()
const ttsService = createTextToSpeech()

/** Persistent voice entry point: a floating mic that opens a push-to-talk panel with real STT/TTS. */
export function VoiceControls() {
  const pathname = usePathname()
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [phase, setPhase] = useState<MicPhase>('idle')
  const [errorKind, setErrorKind] = useState<MediaErrorKind>('denied')
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [transcript, setTranscript] = useState('')
  const [ttsText, setTtsText] = useState('')
  const streamRef = useRef<MediaStream | null>(null)
  const requestRef = useRef(0)
  const stopListeningRef = useRef<(() => void) | null>(null)
  const level = useAudioLevel(phase === 'listening' || phase === 'paused' ? stream : null)

  const setActiveStream = useCallback((next: MediaStream | null) => {
    stopStream(streamRef.current)
    streamRef.current = next
    setStream(next)
  }, [])

  const stop = useCallback(() => {
    requestRef.current += 1
    if (stopListeningRef.current) {
      stopListeningRef.current()
      stopListeningRef.current = null
    }
    setActiveStream(null)
    setPhase('idle')
  }, [setActiveStream])

  const start = useCallback(async () => {
    const ticket = requestRef.current + 1
    requestRef.current = ticket
    setPhase('requesting')
    if (!isMediaSupported()) {
      setErrorKind('unsupported')
      setPhase('error')
      return
    }
    if (!isSecureMediaContext()) {
      setErrorKind('insecure')
      setPhase('error')
      return
    }
    try {
      const next = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      })
      if (ticket !== requestRef.current) {
        stopStream(next)
        return
      }
      setActiveStream(next)
      next.getAudioTracks().forEach((track) => {
        track.addEventListener('ended', () => {
          if (ticket === requestRef.current) {
            setActiveStream(null)
            setPhase('idle')
          }
        })
      })
      setPhase('listening')

      // Start real STT
      if (sttService.isSupported()) {
        const stopFn = sttService.startListening(
          (text) => setTranscript(text),
          (err) => {
            setErrorKind('unavailable')
            setPhase('error')
          },
          'en-US'
        )
        stopListeningRef.current = stopFn
      }
    } catch (caught) {
      if (ticket !== requestRef.current) return
      console.warn('[v0] Voice microphone unavailable:', caught)
      setErrorKind(classifyMediaError(caught))
      setActiveStream(null)
      setPhase('error')
    }
  }, [setActiveStream])

  const togglePause = useCallback(() => {
    const tracks = streamRef.current?.getAudioTracks() ?? []
    if (tracks.length === 0) return
    setPhase((current) => {
      const nextEnabled = current === 'paused'
      tracks.forEach((track) => {
        track.enabled = nextEnabled
      })
      return nextEnabled ? 'listening' : 'paused'
    })
  }, [])

  const handleSpeak = useCallback(() => {
    if (!ttsText.trim()) return
    ttsService.speak(ttsText, 'en-US')
  }, [ttsText])

  useEffect(() => {
    if (!open) stop()
  }, [open, stop])

  useEffect(() => {
    stop()
  }, [pathname, stop])

  useEffect(() => {
    const onOpenRequest = () => setOpen(true)
    window.addEventListener('avenra:open-voice', onOpenRequest)
    return () => window.removeEventListener('avenra:open-voice', onOpenRequest)
  }, [])

  useEffect(() => {
    const onPageHide = () => stop()
    window.addEventListener('pagehide', onPageHide)
    return () => {
      window.removeEventListener('pagehide', onPageHide)
      requestRef.current += 1
      stopStream(streamRef.current)
      streamRef.current = null
    }
  }, [stop])

  if (pathname.startsWith('/live')) return null

  const active = phase === 'listening' || phase === 'paused'
  const errorCopy = ERROR_KEYS[errorKind]
  const statusKey =
    phase === 'requesting'
      ? 'voice.statusRequesting'
      : phase === 'listening'
        ? 'voice.statusListening'
        : phase === 'paused'
          ? 'voice.statusPaused'
          : 'voice.statusIdle'

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t('voice.fab')}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="group fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-ink text-ink-foreground shadow-lift ring-1 ring-ink-line transition-transform duration-150 hover:scale-[1.04] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:bottom-6 lg:right-6"
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-0 rounded-full bg-accent/25',
            active && 'live-ring'
          )}
        />
        <AudioLines className="relative h-[22px] w-[22px]" aria-hidden="true" />
      </button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={t('voice.title')}
        description={t('voice.description')}
        variant="panel"
        closeLabel={t('common.close')}
      >
        <div className="overflow-hidden rounded-[18px] bg-ink p-4 text-ink-foreground shadow-desk">
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
              <Radio className="h-3.5 w-3.5 text-[hsl(var(--stage-verify))]" aria-hidden="true" />
              {t('voice.title')}
            </p>
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium',
                active ? 'bg-[hsl(var(--stage-investigate))]/25 text-ink-foreground' : 'bg-ink-soft text-ink-muted'
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  phase === 'listening' ? 'bg-[hsl(var(--stage-investigate))]' : phase === 'requesting' ? 'bg-[hsl(var(--stage-challenge))]' : 'bg-ink-muted'
                )}
              />
              {t(statusKey)}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3">
            {phase === 'idle' || phase === 'error' ? (
              <Button
                variant="primary"
                size="md"
                className="flex-1"
                onClick={() => void start()}
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
                {t('voice.startListening')}
              </Button>
            ) : (
              <>
                {phase === 'listening' || phase === 'paused' ? (
                  <Button variant="secondary" size="md" className="flex-1" onClick={togglePause}>
                    {phase === 'paused' ? (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    )}
                    {t(phase === 'paused' ? 'voice.resume' : 'voice.pause')}
                  </Button>
                ) : null}
                <Button variant="secondary" size="md" className="flex-1" onClick={stop}>
                  <Square className="h-4 w-4" aria-hidden="true" />
                  {t('voice.stop')}
                </Button>
              </>
            )}
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              <span id="voice-level-label">{t('voice.levelLabel')}</span>
              <span className="font-mono tabular-nums">{Math.round(level * 100)}</span>
            </div>
            <div
              role="meter"
              aria-labelledby="voice-level-label"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(level * 100)}
              className="mt-2 flex h-3 items-center gap-1"
            >
              {Array.from({ length: 18 }).map((_, index) => {
                const filled = level * 18 >= index + 0.5
                return (
                  <span
                    key={index}
                    aria-hidden="true"
                    className={cn(
                      'h-full flex-1 rounded-full transition-colors duration-75',
                      filled
                        ? phase === 'paused'
                          ? 'bg-ink-muted'
                          : 'bg-[hsl(var(--stage-challenge))]'
                        : 'bg-ink-soft'
                    )}
                  />
                )
              })}
            </div>
          </div>
        </div>

        <p role="status" className="sr-only">
          {t(statusKey)}
        </p>

        {phase === 'error' ? (
          <div
            role="alert"
            className="mt-4 rounded-[14px] border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] px-4 py-3 text-[hsl(var(--evidence-contradicted-text))]"
          >
            <p className="text-[13.5px] font-semibold">{t(errorCopy.title)}</p>
            <p className="mt-1 text-[12.5px] leading-relaxed">{t(errorCopy.body)}</p>
            <Button variant="ghost" size="sm" className="mt-2 text-current" onClick={() => void start()}>
              {t('voice.tryAgain')}
            </Button>
          </div>
        ) : null}

        <section className="mt-5 rounded-[16px] border border-dashed border-border-strong bg-surface-muted/50 p-4">
          <h3 className="font-sans text-[13px] font-semibold text-foreground">{t('voice.transcriptTitle')}</h3>
          <p className="mt-2 font-serif text-[1.15rem] leading-snug text-foreground">
            {transcript || t('voice.transcriptEmptyTitle')}
          </p>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
            {t('voice.transcriptEmptyBody')}
          </p>
        </section>

        {/* TTS Section */}
        <section className="mt-5 rounded-[16px] border border-dashed border-border-strong bg-surface-muted/50 p-4">
          <h3 className="font-sans text-[13px] font-semibold text-foreground flex items-center gap-2">
            <Volume2 className="h-4 w-4" /> Text-to-Speech
          </h3>
          <textarea
            value={ttsText}
            onChange={(e) => setTtsText(e.target.value)}
            placeholder="Enter text to speak..."
            className="w-full mt-2 rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring text-sm"
            rows={2}
          />
          <div className="mt-2 flex gap-2">
            <Button variant="primary" size="sm" onClick={handleSpeak} disabled={!ttsText.trim()}>
              <Volume2 className="h-3.5 w-3.5" />
              Speak
            </Button>
            <Button variant="secondary" size="sm" onClick={() => ttsService.stop()}>
              Stop
            </Button>
          </div>
        </section>

        <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">{t('voice.privacyNote')}</p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <span className="text-[11.5px] text-muted-foreground">{t('voice.keyboardHint')}</span>
          <Link
            href="/live"
            onClick={() => setOpen(false)}
            className={buttonStyles({ variant: 'quiet', size: 'sm', className: '-mr-2' })}
          >
            {t('voice.openLive')}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Dialog>
    </>
  )
}
