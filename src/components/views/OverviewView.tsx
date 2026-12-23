'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Brain, PenLine, RotateCcw, Search } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
import { InquiryForm } from '@/components/InquiryForm'
import { StageJourney } from '@/components/StageJourney'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { getAllSessions } from '@/lib/db'
import { formatRelative } from '@/lib/format'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import type { SessionMetadata } from '@/types/session'

const OUTCOMES = [
  {
    icon: Brain,
    tint: 'bg-violet-tint text-accent-strong',
    titleKey: 'overview.outcomeIndependentTitle',
    bodyKey: 'overview.outcomeIndependentBody',
  },
  {
    icon: Search,
    tint: 'bg-teal-tint text-teal',
    titleKey: 'overview.outcomeEvidenceTitle',
    bodyKey: 'overview.outcomeEvidenceBody',
  },
  {
    icon: RotateCcw,
    tint: 'bg-sand text-accent-strong',
    titleKey: 'overview.outcomeReflectTitle',
    bodyKey: 'overview.outcomeReflectBody',
  },
] as const

export default function OverviewView() {
  const { t, language } = useTranslation()
  const [sessions, setSessions] = useState<SessionMetadata[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  const loadSessions = useCallback(async () => {
    setStatus('loading')
    try {
      setSessions(await getAllSessions())
      setStatus('ready')
    } catch (error) {
      console.error('[v0] Failed to load sessions:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    void loadSessions()
  }, [loadSessions])

  const recentSessions = sessions.slice(0, 4)

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
        {/* Hero */}
        <section className="grid gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-14">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-accent-strong">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {t('overview.eyebrow')}
            </p>
            <h1 className="mt-5 text-balance font-serif text-[2.65rem] leading-[1.03] text-foreground sm:text-6xl lg:text-[4.25rem]">
              {t('overview.headline')}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {t('overview.lead')}
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm italic text-muted-foreground">
              <span className="h-px w-10 bg-border-strong" aria-hidden="true" />
              <span className="font-serif text-base">{t('app.tagline')}</span>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden translate-x-3 translate-y-3 rounded-[2rem] bg-sand sm:block"
            />
            <div className="relative rounded-[2rem] border border-border bg-surface p-5 shadow-lift sm:p-7">
              <InquiryForm />
            </div>
          </div>
        </section>

        {/* Learning outcomes */}
        <section className="mt-20" aria-labelledby="outcomes-heading">
          <div className="max-w-2xl">
            <h2 id="outcomes-heading" className="text-2xl text-foreground sm:text-3xl">
              {t('overview.outcomesTitle')}
            </h2>
            <p className="mt-2 text-pretty text-base leading-relaxed text-muted-foreground">
              {t('overview.outcomesSubtitle')}
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {OUTCOMES.map((outcome) => {
              const Icon = outcome.icon
              return (
                <article
                  key={outcome.titleKey}
                  className="rounded-2xl border border-border bg-surface p-6 shadow-soft"
                >
                  <span
                    className={cn('inline-flex h-11 w-11 items-center justify-center rounded-xl', outcome.tint)}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl leading-snug text-foreground">{t(outcome.titleKey)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t(outcome.bodyKey)}
                  </p>
                </article>
              )
            })}
          </div>
        </section>

        {/* Seven-stage journey */}
        <section className="mt-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14" aria-labelledby="journey-heading">
          <div>
            <h2 id="journey-heading" className="text-2xl text-foreground sm:text-3xl">
              {t('overview.journeyTitle')}
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
              {t('overview.journeySubtitle')}
            </p>
            <Link
              href="/think"
              className={buttonStyles({ variant: 'quiet', size: 'sm', className: 'mt-5 -ml-2' })}
            >
              {t('overview.journeyAction')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <StageJourney />
        </section>

        {/* Recent sessions */}
        <section className="mt-20" aria-labelledby="recent-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="recent-heading" className="text-2xl text-foreground sm:text-3xl">
                {t('overview.recentTitle')}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {t('overview.recentSubtitle')}
              </p>
            </div>
            <Link href="/library" className={buttonStyles({ variant: 'ghost', size: 'sm' })}>
              {t('common.viewAll')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5">
            {status === 'loading' ? (
              <p role="status" className="rounded-2xl border border-border bg-surface px-5 py-8 text-center text-sm text-muted-foreground">
                {t('common.loading')}
              </p>
            ) : status === 'error' ? (
              <div className="rounded-2xl border border-border bg-surface px-5 py-8 text-center">
                <p className="text-sm text-muted-foreground">{t('common.errorTitle')}</p>
                <button
                  type="button"
                  onClick={() => void loadSessions()}
                  className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
                >
                  {t('common.retry')}
                </button>
              </div>
            ) : recentSessions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border-strong bg-surface-muted px-5 py-10 text-center">
                <span
                  className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sand text-accent-strong"
                  aria-hidden="true"
                >
                  <PenLine className="h-5 w-5" />
                </span>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {t('overview.recentEmpty')}
                </p>
                <Link
                  href="/workspace/new"
                  className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-5' })}
                >
                  {t('overview.recentStart')}
                </Link>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
                <ul className="divide-y divide-border">
                  {recentSessions.map((session) => (
                    <li key={session.id}>
                      <Link
                        href={`/workspace/${session.id}`}
                        className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-foreground">
                            {session.title}
                          </span>
                          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                            <span>{t(`stages.${session.currentStage}`)}</span>
                            <span aria-hidden="true">·</span>
                            <span>{formatRelative(session.updatedAt, language)}</span>
                            {session.completed ? (
                              <span className="inline-flex items-center rounded-full border border-[hsl(var(--evidence-supported-border))] bg-teal-tint px-2 py-0.5 font-medium text-teal">
                                {t('common.completed')}
                              </span>
                            ) : null}
                          </span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent-strong">
                          {t('overview.recentResume')}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <TemporaryNotice className="mt-5" />
        </section>
      </div>
    </AppShell>
  )
}
