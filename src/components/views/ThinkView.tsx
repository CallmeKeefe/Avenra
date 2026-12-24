'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, FlaskConical, Info, Sparkles } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { buttonStyles } from '@/components/Button'
import { LoadingState } from '@/components/EmptyState'
import { InquiryDesk } from '@/components/InquiryDesk'
import { PageHeader } from '@/components/PageHeader'
import { SectionIntro } from '@/components/SectionIntro'
import { StageJourney } from '@/components/StageJourney'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { getMostRecentSession } from '@/lib/db'
import { STAGE_TONE } from '@/lib/stage-tones'
import { useFeatureText, useTranslation } from '@/lib/i18n/use-translation'
import {
  countFilledStages,
  getSessionDisplayTitle,
  getStageCompletion,
  getStageIndex,
} from '@/lib/session-utils'
import { STAGE_ORDER, type LearningSession } from '@/types/session'

export default function ThinkView() {
  const { t } = useTranslation()
  const { copy: feature } = useFeatureText()
  const [session, setSession] = useState<LearningSession | undefined>(undefined)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  const loadSession = useCallback(async () => {
    setStatus('loading')
    try {
      setSession(await getMostRecentSession())
      setStatus('ready')
    } catch (error) {
      console.error('[v0] Failed to load current session:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    void loadSession()
  }, [loadSession])

  const completion = session ? getStageCompletion(session) : undefined
  const completedStages = completion
    ? STAGE_ORDER.filter((stage) => completion[stage])
    : []

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1120px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader
          eyebrow={t('thinkPage.eyebrow')}
          title={t('thinkPage.title')}
          description={t('thinkPage.lead')}
        />

        <div className="mt-10">
          {status === 'loading' ? (
            <LoadingState label={t('common.loading')} rows={2} className="max-w-3xl" />
          ) : status === 'error' ? (
            <div className="max-w-2xl rounded-[18px] border border-border bg-surface p-6 text-center shadow-paper">
              <p className="text-[14px] text-muted-foreground">{t('common.errorTitle')}</p>
              <button
                type="button"
                onClick={() => void loadSession()}
                className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
              >
                {t('common.retry')}
              </button>
            </div>
          ) : session ? (
            <div className="relative max-w-4xl overflow-hidden rounded-[22px] border border-border bg-surface shadow-paper">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ backgroundColor: STAGE_TONE[session.currentStage].color }}
              />
              <div className="p-5 sm:p-8">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {t('thinkPage.continueTitle')}
                </p>
                <p className="mt-3 max-w-2xl break-words font-serif text-[1.9rem] leading-[1.12] text-foreground sm:text-[2.4rem]">
                  {getSessionDisplayTitle(session)}
                </p>
                <p className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: STAGE_TONE[session.currentStage].color }}
                      aria-hidden="true"
                    />
                    {t('common.stageOf', {
                      current: getStageIndex(session.currentStage) + 1,
                      total: STAGE_ORDER.length,
                    })}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t('thinkPage.progressLabel', {
                      filled: countFilledStages(session),
                      total: STAGE_ORDER.length,
                    })}
                  </span>
                  {session.completed ? (
                    <Badge variant="teal" size="sm">
                      {t('common.completed')}
                    </Badge>
                  ) : null}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/workspace/${session.id}`}
                    className={buttonStyles({ variant: 'primary', size: 'lg' })}
                  >
                    {t('thinkPage.continueAction')}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/workspace/new" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
                    {t('navigation.newInquiry')}
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12">
              <div>
                <h2 className="text-balance text-[2rem] leading-[1.06] text-foreground sm:text-[2.4rem]">
                  {t('thinkPage.startTitle')}
                </h2>
                <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-muted-foreground">
                  {t('thinkPage.startSubtitle')}
                </p>
                <TemporaryNotice className="mt-7 max-w-md" />
              </div>
              <InquiryDesk />
            </div>
          )}
        </div>

        <section className="mt-16 sm:mt-20" aria-labelledby="how-heading">
          <SectionIntro
            eyebrow={t('overview.methodEyebrow')}
            headingId="how-heading"
            title={t('thinkPage.howTitle')}
            description={t('thinkPage.howSubtitle')}
          />
          <StageJourney
            currentStage={session?.currentStage}
            completedStages={completedStages}
            className="mt-9"
          />
        </section>

        <section className="mt-16 grid gap-4 md:grid-cols-2" aria-label={feature.arena.eyebrow}>
          <Link
            href="/arena"
            className="group flex flex-col rounded-[20px] border border-border bg-surface p-5 shadow-paper transition-shadow hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6"
          >
            <span className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {feature.arena.eyebrow}
            </span>
            <span className="mt-3 text-balance font-serif text-[1.55rem] leading-tight text-foreground">
              {feature.arena.title}
            </span>
            <span className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{feature.arena.lead}</span>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-strong">
              {feature.dashboard.openArena}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
            </span>
          </Link>
          <Link
            href="/detective"
            className="group flex flex-col rounded-[20px] border border-border bg-surface p-5 shadow-paper transition-shadow hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6"
          >
            <span className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              {feature.detective.eyebrow}
            </span>
            <span className="mt-3 text-balance font-serif text-[1.55rem] leading-tight text-foreground">
              {feature.detective.title}
            </span>
            <span className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{feature.detective.lead}</span>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-strong">
              {feature.dashboard.openDetective}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
            </span>
          </Link>
        </section>

        <div className="mt-12 flex max-w-2xl items-start gap-3 border-t border-border pt-4 text-[13px] leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
          <p className="mb-0">{t('thinkPage.aiNote')}</p>
        </div>
      </div>
    </AppShell>
  )
}
