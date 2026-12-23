'use client'

import { useCallback, useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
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

function ComparisonItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-foreground">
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

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
        <PageHeader
          eyebrow={t('reflectPage.eyebrow')}
          title={t('reflectPage.title')}
          description={t('reflectPage.lead')}
        />

        {status === 'loading' ? (
          <p role="status" className="mt-10 text-sm text-muted-foreground">
            {t('common.loading')}
          </p>
        ) : status === 'error' ? (
          <div className="mt-10 max-w-xl rounded-2xl border border-border bg-surface p-6 text-center">
            <p className="text-sm text-muted-foreground">{t('common.errorTitle')}</p>
            <button
              type="button"
              onClick={() => void loadSession()}
              className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
            >
              {t('common.retry')}
            </button>
          </div>
        ) : !session ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8">
              <h2 className="text-2xl text-foreground">{t('reflectPage.requiresSession')}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t('reflectPage.requiresSessionBody')}
              </p>
              <InquiryForm afterCreate="reflect" className="mt-6" />
            </div>
            <aside className="rounded-3xl bg-sand p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-foreground">{t('reflectPage.formTitle')}</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground">
                {tList('reflect.prompts').map((prompt) => (
                  <li key={prompt} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{prompt}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent-strong">
                  {t('reflectPage.sessionLabel')}
                </p>
                <p className="mt-1 break-words font-serif text-2xl leading-snug text-foreground">
                  {getSessionDisplayTitle(session)}
                </p>
              </div>
              <Link
                href={`/workspace/${session.id}#reflect`}
                className={buttonStyles({ variant: 'secondary', size: 'sm' })}
              >
                {t('reflectPage.openJourney')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <TemporaryNotice compact className="mt-4" />

            {session.completed ? (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-2xl border border-[hsl(var(--evidence-supported-border))] bg-teal-tint p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <div>
                  <p className="font-serif text-xl text-foreground">{t('reflectPage.completedTitle')}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {t('reflectPage.completedBody')}
                  </p>
                </div>
              </div>
            ) : null}

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <section className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6">
                <h2 className="font-serif text-xl text-foreground">{t('reflectPage.comparisonTitle')}</h2>
                {session.think.initialPosition?.trim() ||
                session.think.rationale?.trim() ||
                initialConfidence !== '' ? (
                  <dl className="mt-4 space-y-4">
                    <ComparisonItem label={t('reflectPage.initialPosition')}>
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
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t('reflectPage.comparisonEmpty')}
                  </p>
                )}
              </section>

              <section className="rounded-2xl border border-accent/30 bg-violet-tint p-5 shadow-soft sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-serif text-xl text-foreground">{t('reflectPage.comparisonFinal')}</h2>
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
                <dl className="mt-4 space-y-4">
                  <ComparisonItem label={t('reflectPage.finalPositionLabel')}>
                    {session.reflect.finalPosition?.trim() || '—'}
                  </ComparisonItem>
                  <ComparisonItem label={t('reflect.finalRationale')}>
                    {session.reflect.finalRationale?.trim() || '—'}
                  </ComparisonItem>
                  <ComparisonItem label={t('reflectPage.finalConfidenceLabel')}>
                    {finalConfidence === ''
                      ? t('reflectPage.noConfidence')
                      : `${finalConfidence} / 100`}
                  </ComparisonItem>
                </dl>
              </section>
            </div>

            <section className="mt-10" aria-labelledby="reflection-form-heading">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 id="reflection-form-heading" className="text-2xl text-foreground sm:text-3xl">
                  {t('reflectPage.formTitle')}
                </h2>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {t('reflectPage.formHelp')}
                </p>
              </div>
              <ReflectionForm reflect={session.reflect} onUpdate={updateReflection} />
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
