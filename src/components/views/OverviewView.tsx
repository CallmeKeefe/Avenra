'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { buttonStyles } from '@/components/Button'
import { LoadingState } from '@/components/EmptyState'
import { InquiryDesk } from '@/components/InquiryDesk'
import { SectionIntro } from '@/components/SectionIntro'
import { StageJourney } from '@/components/StageJourney'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { getAllSessions } from '@/lib/db'
import { formatRelative } from '@/lib/format'
import { STAGE_TONE } from '@/lib/stage-tones'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import type { SessionMetadata } from '@/types/session'

const PRACTICES = [
  {
    tone: STAGE_TONE.encounter.color,
    titleKey: 'overview.outcomeIndependentTitle',
    bodyKey: 'overview.outcomeIndependentBody',
  },
  {
    tone: STAGE_TONE.investigate.color,
    titleKey: 'overview.outcomeEvidenceTitle',
    bodyKey: 'overview.outcomeEvidenceBody',
  },
  {
    tone: STAGE_TONE.challenge.color,
    titleKey: 'overview.outcomeReflectTitle',
    bodyKey: 'overview.outcomeReflectBody',
  },
] as const

const PILLARS = [
  {
    number: '01',
    titleKey: 'overview.pillarThinkingTitle',
    bodyKey: 'overview.pillarThinkingBody',
    actionKey: 'overview.pillarThinkingAction',
    href: '/think',
  },
  {
    number: '02',
    titleKey: 'overview.pillarMediaTitle',
    bodyKey: 'overview.pillarMediaBody',
    actionKey: 'overview.pillarMediaAction',
    href: '/detective',
  },
  {
    number: '03',
    titleKey: 'overview.pillarLearningTitle',
    bodyKey: 'overview.pillarLearningBody',
    actionKey: 'overview.pillarLearningAction',
    href: '/dashboard',
  },
  {
    number: '04',
    titleKey: 'overview.pillarAiTitle',
    bodyKey: 'overview.pillarAiBody',
    actionKey: 'overview.pillarAiAction',
    href: '/companion',
  },
  {
    number: '05',
    titleKey: 'overview.pillarKnowledgeTitle',
    bodyKey: 'overview.pillarKnowledgeBody',
    actionKey: 'overview.pillarKnowledgeAction',
    href: '/reflect',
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
      <div className="mx-auto w-full max-w-[1180px] px-4 pb-10 pt-6 sm:px-7 sm:pt-10 lg:px-12 lg:pb-16 lg:pt-14">
        {/* Hero: editorial statement opposite the ink inquiry desk */}
        <section
          className="grid gap-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12 xl:gap-16"
          aria-labelledby="overview-headline"
        >
          <div className="rise">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
              <span className="h-px w-6 bg-accent" aria-hidden="true" />
              {t('overview.eyebrow')}
            </p>
            <h1
              id="overview-headline"
              className="mt-5 text-balance font-serif text-[2.45rem] leading-[0.97] text-foreground min-[380px]:text-[3rem] sm:text-[3.8rem] xl:text-[4.5rem]"
            >
              {t('overview.headline')}
            </h1>
            <p className="mt-6 max-w-[34rem] text-pretty text-[16.5px] leading-relaxed text-muted-foreground sm:text-[17.5px]">
              {t('overview.lead')}
            </p>
          </div>

          <InquiryDesk className="rise rise-1" />
        </section>

        {/* The five connected areas — editorial, not a row of feature tiles */}
        <section className="mt-14 sm:mt-16 lg:mt-20" aria-labelledby="pillars-heading">
          <SectionIntro
            eyebrow={t('overview.pillarsEyebrow')}
            headingId="pillars-heading"
            title={t('overview.pillarsTitle')}
            description={t('overview.pillarsSubtitle')}
          />
          <div className="mt-7 grid border-y border-border-strong sm:grid-cols-2 xl:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <article
                key={pillar.number}
                className={cn(
                  'flex min-w-0 flex-col py-6 sm:px-5',
                  index % 2 === 1 && 'sm:border-l sm:border-border',
                  index > 1 && 'sm:border-t sm:border-border',
                  index === 2 && 'xl:border-l-0',
                  index === 3 && 'xl:border-l xl:border-border',
                  index === 4 && 'xl:border-l xl:border-border'
                )}
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-strong">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-serif text-[1.55rem] leading-[1.12] text-foreground">
                  {t(pillar.titleKey)}
                </h3>
                <p className="mt-2.5 max-w-[34rem] text-[14.5px] leading-relaxed text-muted-foreground">
                  {t(pillar.bodyKey)}
                </p>
                <Link
                  href={pillar.href}
                  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-3 text-[13px] font-semibold text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {t(pillar.actionKey)}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* The seven-stage method */}
        <section className="mt-16 sm:mt-20 lg:mt-28" aria-labelledby="journey-heading">
          <SectionIntro
            eyebrow={t('overview.methodEyebrow')}
            headingId="journey-heading"
            title={t('overview.journeyTitle')}
            description={t('overview.journeySubtitle')}
            action={
              <Link href="/think" className={buttonStyles({ variant: 'quiet', size: 'sm', className: '-ml-3' })}>
                {t('overview.journeyAction')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
          <StageJourney className="mt-9" />
        </section>

        {/* What the practice builds — an editorial triptych, not icon cards */}
        <section className="mt-16 sm:mt-20 lg:mt-28" aria-labelledby="outcomes-heading">
          <SectionIntro
            eyebrow={t('overview.practicesEyebrow')}
            headingId="outcomes-heading"
            title={t('overview.outcomesTitle')}
            description={t('overview.outcomesSubtitle')}
          />
          <div className="mt-8 grid border-t border-border-strong sm:grid-cols-3">
            {PRACTICES.map((item, index) => (
              <article
                key={item.titleKey}
                className={cn(
                  'flex flex-col py-6 sm:py-8',
                  index > 0 && 'border-t border-border sm:border-l sm:border-t-0',
                  index === 0 && 'sm:pr-7',
                  index === 1 && 'sm:px-7',
                  index === 2 && 'sm:pl-7'
                )}
              >
                <span
                  className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: item.tone }}
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.tone }} />
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3.5 text-balance font-serif text-[1.55rem] leading-[1.12] text-foreground">
                  {t(item.titleKey)}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground">
                  {t(item.bodyKey)}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Recent sessions as a ledger */}
        <section className="mt-16 sm:mt-20 lg:mt-28" aria-labelledby="recent-heading">
          <SectionIntro
            eyebrow={t('overview.recentEyebrow')}
            headingId="recent-heading"
            title={t('overview.recentTitle')}
            description={t('overview.recentSubtitle')}
            action={
              <Link href="/library" className={buttonStyles({ variant: 'ghost', size: 'sm' })}>
                {t('common.viewAll')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-8">
            {status === 'loading' ? (
              <LoadingState label={t('common.loading')} rows={2} />
            ) : status === 'error' ? (
              <div className="rounded-[18px] border border-border bg-surface px-5 py-8 text-center shadow-paper">
                <p className="text-[14px] text-muted-foreground">{t('common.errorTitle')}</p>
                <button
                  type="button"
                  onClick={() => void loadSessions()}
                  className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
                >
                  {t('common.retry')}
                </button>
              </div>
            ) : recentSessions.length === 0 ? (
              <div className="relative overflow-hidden rounded-[22px] bg-ink px-6 py-9 text-ink-foreground shadow-desk sm:px-10 sm:py-11">
                <p className="max-w-xl text-balance font-serif text-[1.75rem] leading-[1.14] text-ink-foreground sm:text-[2.2rem]">
                  {t('overview.recentEmpty')}
                </p>
                <Link
                  href="/workspace/new"
                  className={buttonStyles({ variant: 'primary', size: 'lg', className: 'mt-7' })}
                >
                  {t('overview.recentStart')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <ul className="overflow-hidden rounded-[20px] border border-border bg-surface shadow-paper">
                {recentSessions.map((session, index) => {
                  const tone = STAGE_TONE[session.currentStage]
                  return (
                    <li key={session.id} className={cn(index > 0 && 'border-t border-border')}>
                      <Link
                        href={`/workspace/${session.id}`}
                        className="group flex items-center gap-3.5 px-4 py-4 transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:gap-4 sm:px-6 sm:py-5"
                      >
                        <span
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-[14px] tabular-nums"
                          style={{ backgroundColor: tone.soft, color: tone.color }}
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[15px] font-medium text-foreground sm:text-[16px]">
                            {session.title}
                          </span>
                          <span className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80">
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: tone.color }}
                                aria-hidden="true"
                              />
                              {t(`stages.${session.currentStage}`)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{formatRelative(session.updatedAt, language)}</span>
                            {session.completed ? (
                              <Badge variant="teal" size="sm">
                                {t('common.completed')}
                              </Badge>
                            ) : null}
                          </span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-accent-strong">
                          <span className="hidden sm:inline">{t('overview.recentResume')}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <TemporaryNotice className="mt-6" />
        </section>
      </div>
    </AppShell>
  )
}
