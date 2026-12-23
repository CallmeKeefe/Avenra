'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Info } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
import { InquiryForm } from '@/components/InquiryForm'
import { PageHeader } from '@/components/PageHeader'
import { StageJourney } from '@/components/StageJourney'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { getMostRecentSession } from '@/lib/db'
import { useTranslation } from '@/lib/i18n/use-translation'
import {
  countFilledStages,
  getSessionDisplayTitle,
  getStageIndex,
} from '@/lib/session-utils'
import { STAGE_ORDER, type LearningSession } from '@/types/session'

export default function ThinkView() {
  const { t } = useTranslation()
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

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
        <PageHeader
          eyebrow={t('thinkPage.eyebrow')}
          title={t('thinkPage.title')}
          description={t('thinkPage.lead')}
        />

        <div className="mt-10">
          {status === 'loading' ? (
            <p role="status" className="text-sm text-muted-foreground">
              {t('common.loading')}
            </p>
          ) : status === 'error' ? (
            <div className="max-w-2xl rounded-2xl border border-border bg-surface p-6 text-center">
              <p className="text-sm text-muted-foreground">{t('common.errorTitle')}</p>
              <button
                type="button"
                onClick={() => void loadSession()}
                className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
              >
                {t('common.retry')}
              </button>
            </div>
          ) : session ? (
            <div className="max-w-3xl rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent-strong">
                {t('thinkPage.continueTitle')}
              </p>
              <p className="mt-3 break-words font-serif text-3xl leading-snug text-foreground">
                {getSessionDisplayTitle(session)}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                {t('common.stageOf', {
                  current: getStageIndex(session.currentStage) + 1,
                  total: STAGE_ORDER.length,
                })}
                {' · '}
                {t('thinkPage.progressLabel', {
                  filled: countFilledStages(session),
                  total: STAGE_ORDER.length,
                })}
              </p>
              {session.completed ? (
                <p className="mt-3 inline-flex items-center rounded-full border border-[hsl(var(--evidence-supported-border))] bg-teal-tint px-2.5 py-1 text-xs font-medium text-teal">
                  {t('common.completed')}
                </p>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/workspace/${session.id}`}
                  className={buttonStyles({ variant: 'primary', size: 'lg' })}
                >
                  {t('thinkPage.continueAction')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/workspace/new"
                  className={buttonStyles({ variant: 'secondary', size: 'lg' })}
                >
                  {t('navigation.newInquiry')}
                </Link>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl rounded-3xl border border-border bg-surface p-6 shadow-lift sm:p-8">
              <h2 className="text-2xl text-foreground">{t('thinkPage.startTitle')}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t('thinkPage.startSubtitle')}
              </p>
              <InquiryForm detailed className="mt-6" />
              <TemporaryNotice className="mt-6" />
            </div>
          )}
        </div>

        <section className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14" aria-labelledby="how-heading">
          <div>
            <h2 id="how-heading" className="text-2xl text-foreground sm:text-3xl">
              {t('thinkPage.howTitle')}
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
              {t('thinkPage.howSubtitle')}
            </p>
          </div>
          <StageJourney currentStage={session?.currentStage} />
        </section>

        <div className="mt-12 flex max-w-3xl items-start gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-4 text-sm leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
          <p className="mb-0">{t('thinkPage.aiNote')}</p>
        </div>
      </div>
    </AppShell>
  )
}
