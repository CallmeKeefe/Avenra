'use client'

import { useCallback, useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
import { ConfidenceMeter } from '@/components/ConfidenceMeter'
import { LoadingState } from '@/components/EmptyState'
import { InquiryForm } from '@/components/InquiryForm'
import { PageHeader } from '@/components/PageHeader'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { ReflectionForm } from '@/components/stage/ReflectionForm'
import { getMostRecentSession, updateSession } from '@/lib/db'
import { EVIDENCE_LABEL_CLASS } from '@/lib/evidence'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getSessionDisplayTitle } from '@/lib/session-utils'
import { cn } from '@/lib/utils'
import type { LearningSession, ReflectStage } from '@/types/session'

function ComparisonItem({
  label,
  emphasized = false,
  children,
}: {
  label: string
  emphasized?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </dt>
      <dd
        className={cn(
          'mt-1.5 whitespace-pre-wrap break-words text-foreground',
          emphasized ? 'font-serif text-[1.35rem] leading-[1.3]' : 'text-[14px] leading-relaxed'
        )}
      >
        {children}
      </dd>
    </div>
  )
}

export default function ReflectView() {
  const { t, tList } = useTranslation()
  const [session, setSession] = useState<LearningSession | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  const loadSession = useCallback(async () => {
    setStatus('loading')
    try {
      setSession((await getMostRecentSession()) ?? null)
      setStatus('ready')
    } catch (error) {
      console.error('[v0] Failed to load current session:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    void loadSession()
  }, [loadSession])

  useEffect(() => {
    if (session) void updateSession(session.id, session)
  }, [session])

  const updateReflection = useCallback((updates: Partial<ReflectStage>) => {
    setSession((current) => {
      if (!current) return current
      return {
        ...current,
        reflect: { ...current.reflect, ...updates, stage: 'reflect' },
        updatedAt: new Date().toISOString(),
      }
    })
  }, [])

  const initialConfidence = session ? session.think.confidence : ''
  const finalConfidence = session ? session.reflect.finalConfidence : ''
  const hasStartingPoint = session
    ? Boolean(
        session.think.initialPosition?.trim() ||
          session.think.rationale?.trim() ||
          session.think.confidence !== ''
      )
    : false

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1120px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader
          eyebrow={t('reflectPage.eyebrow')}
          title={t('reflectPage.title')}
          description={t('reflectPage.lead')}
        />

        {status === 'loading' ? (
          <LoadingState label={t('common.loading')} rows={3} className="mt-10 max-w-3xl" />
        ) : status === 'error' ? (
          <div className="mt-10 max-w-xl rounded-[18px] border border-border bg-surface p-6 text-center shadow-paper">
            <p className="text-[14px] text-muted-foreground">{t('common.errorTitle')}</p>
            <button
              type="button"
              onClick={() => void loadSession()}
              className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
            >
              {t('common.retry')}
            </button>
          </div>
        ) : !session ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <div className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-8">
              <h2 className="text-[1.8rem] leading-tight text-foreground">
                {t('reflectPage.requiresSession')}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground">
                {t('reflectPage.requiresSessionBody')}
              </p>
              <InquiryForm
                afterCreate="reflect"
                className="mt-6"
                onCreated={(created) => {
                  setSession(created)
                  setStatus('ready')
                }}
              />
            </div>
            <aside className="rounded-[22px] bg-ink p-6 text-ink-foreground shadow-desk sm:p-8">
              <h2 className="font-serif text-[1.8rem] leading-tight text-ink-foreground">
                {t('reflectPage.formTitle')}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {tList('reflect.prompts').map((prompt) => (
                  <li key={prompt} className="flex gap-3 text-[14px] leading-relaxed text-ink-foreground/90">
                    <span
                      className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--stage-reflect))]"
                      aria-hidden="true"
                    />
                    <span>{prompt}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-col gap-5 border-y border-border py-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {t('reflectPage.sessionLabel')}
                </p>
                <p className="mt-2 break-words font-serif text-[1.8rem] leading-[1.12] text-foreground sm:text-[2.25rem]">
                  {getSessionDisplayTitle(session)}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                <Link
                  href={`/workspace/${session.id}#reflect`}
                  className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                >
                  {t('reflectPage.openJourney')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <TemporaryNotice compact className="max-w-xs sm:text-right" />
              </div>
            </div>

            {session.completed ? (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-[16px] border border-[hsl(var(--evidence-supported-border))] bg-[hsl(var(--evidence-supported-bg))] p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <div>
                  <p className="font-serif text-[1.35rem] leading-tight text-[hsl(var(--evidence-supported-text))]">
                    {t('reflectPage.completedTitle')}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[hsl(var(--evidence-supported-text))]/85">
                    {t('reflectPage.completedBody')}
                  </p>
                </div>
              </div>
            ) : null}

            {/* Then / now spread */}
            <section
              className="mt-8 overflow-hidden rounded-[20px] border border-border bg-surface shadow-paper"
              aria-label={`${t('reflectPage.comparisonTitle')} → ${t('reflectPage.comparisonFinal')}`}
            >
              <div className="grid md:grid-cols-2">
                <div className="p-5 sm:p-7">
                  <p className="flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    <span className="h-px w-5 bg-border-strong" aria-hidden="true" />
                    {t('reflectPage.comparisonTitle')}
                  </p>
                  {hasStartingPoint ? (
                    <dl className="mt-5 space-y-5">
                      <ComparisonItem label={t('reflectPage.initialPosition')} emphasized>
                        {session.think.initialPosition?.trim() || '—'}
                      </ComparisonItem>
                      <ComparisonItem label={t('reflectPage.initialRationale')}>
                        {session.think.rationale?.trim() || '—'}
                      </ComparisonItem>
                      <ComparisonItem label={t('reflectPage.initialConfidence')}>
                        {initialConfidence === ''
                          ? t('reflectPage.noConfidence')
                          : `${initialConfidence} / 100`}
                      </ComparisonItem>
                    </dl>
                  ) : (
                    <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                      {t('reflectPage.comparisonEmpty')}
                    </p>
                  )}
                </div>

                <div className="border-t border-border bg-violet-tint/50 p-5 sm:p-7 md:border-l md:border-t-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
                      <span className="h-px w-5 bg-accent" aria-hidden="true" />
                      {t('reflectPage.comparisonFinal')}
                    </p>
                    {session.verify.claimLabel ? (
                      <span
                        className={cn(
                          'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium',
                          EVIDENCE_LABEL_CLASS[session.verify.claimLabel]
                        )}
                      >
                        {t(`verify.labels.${session.verify.claimLabel}.title`)}
                      </span>
                    ) : null}
                  </div>
                  <dl className="mt-5 space-y-5">
                    <ComparisonItem label={t('reflectPage.finalPositionLabel')} emphasized>
                      {session.reflect.finalPosition?.trim() || '—'}
                    </ComparisonItem>
                    <ComparisonItem label={t('reflect.finalRationale')}>
                      {session.reflect.finalRationale?.trim() || '—'}
                    </ComparisonItem>
                    <ComparisonItem label={t('reflectPage.finalConfidenceLabel')}>
                      {finalConfidence === '' ? t('reflectPage.noConfidence') : `${finalConfidence} / 100`}
                    </ComparisonItem>
                  </dl>
                </div>
              </div>

              <ConfidenceMeter initial={initialConfidence} final={finalConfidence} />
            </section>

            <section className="mt-12" aria-labelledby="reflection-form-heading">
              <div className="flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
                <h2
                  id="reflection-form-heading"
                  className="text-[2rem] leading-[1.05] text-foreground sm:text-[2.4rem]"
                >
                  {t('reflectPage.formTitle')}
                </h2>
                <p className="text-[12.5px] leading-relaxed text-muted-foreground sm:max-w-xs sm:text-right">
                  {t('reflectPage.formHelp')}
                </p>
              </div>
              <div className="mt-6">
                <ReflectionForm reflect={session.reflect} onUpdate={updateReflection} />
              </div>
            </section>

            <div className="mt-8">
              <Link
                href={`/workspace/${session.id}#reflect`}
                className={buttonStyles({ variant: 'secondary', size: 'md' })}
              >
                {t('reflectPage.openGuided')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </div>
    </AppShell>
  )
}
