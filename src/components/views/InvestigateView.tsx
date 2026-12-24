'use client'

import { useCallback, useEffect, useId, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Info, PenLine } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
import { LoadingState } from '@/components/EmptyState'
import { Field } from '@/components/Field'
import { Input } from '@/components/Input'
import { InquiryForm } from '@/components/InquiryForm'
import { PageHeader } from '@/components/PageHeader'
import { Textarea } from '@/components/Textarea'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { EvidenceLabelPicker } from '@/components/stage/EvidenceLabelPicker'
import { ListEditor } from '@/components/stage/ListEditor'
import { NotesEditor } from '@/components/stage/NotesEditor'
import { SourceListEditor } from '@/components/stage/SourceListEditor'
import { getMostRecentSession, updateSession } from '@/lib/db'
import { useFeatureText, useTranslation } from '@/lib/i18n/use-translation'
import { getSessionDisplayTitle } from '@/lib/session-utils'
import { cn } from '@/lib/utils'
import type { LearningSession } from '@/types/session'

type EditableStage = 'encounter' | 'investigate' | 'challenge' | 'verify'

const NOTEBOOK_POINTS = [
  'investigatePage.questionsTitle',
  'investigatePage.sourcesTitle',
  'investigatePage.claimsTitle',
  'investigatePage.verifyTitle',
  'investigatePage.reflectionTitle',
] as const

function NotebookSection({
  title,
  help,
  children,
  className,
}: {
  title: string
  help?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn('border-t border-border pt-7 first:border-t-0 first:pt-0', className)}>
      <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">{title}</h2>
      {help ? (
        <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{help}</p>
      ) : null}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  )
}

export default function InvestigateView() {
  const { t } = useTranslation()
  const { copy: feature } = useFeatureText()
  const baseId = useId()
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

  const patchStage = useCallback(
    <T extends EditableStage>(stage: T, updates: Partial<LearningSession[T]>) => {
      setSession((current) => {
        if (!current) return current
        return {
          ...current,
          [stage]: {
            ...(current[stage] as unknown as Record<string, unknown>),
            ...(updates as Record<string, unknown>),
            stage,
          },
          updatedAt: new Date().toISOString(),
        } as LearningSession
      })
    },
    []
  )

  const claimHeadingId = `${baseId}-verify-label`
  const claimHintId = `${baseId}-verify-label-hint`

  const claimValue = session
    ? session.verify.claim ?? session.encounter.claim ?? ''
    : ''

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1120px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader
          eyebrow={t('investigatePage.eyebrow')}
          title={t('investigatePage.title')}
          description={t('investigatePage.lead')}
        >
          <Link
            href="/detective"
            className={buttonStyles({ variant: 'secondary', size: 'md', className: 'mt-5' })}
          >
            {feature.dashboard.openDetective}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </PageHeader>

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
                {t('investigatePage.requiresSession')}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground">
                {t('investigatePage.requiresSessionBody')}
              </p>
              <InquiryForm
                afterCreate="investigate"
                className="mt-6"
                onCreated={(created) => {
                  setSession(created)
                  setStatus('ready')
                }}
              />
            </div>
            <aside className="rounded-[22px] bg-ink p-6 text-ink-foreground shadow-desk sm:p-8">
              <p className="flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                <PenLine className="h-3.5 w-3.5 text-[hsl(var(--stage-investigate))]" aria-hidden="true" />
                {t('investigatePage.eyebrow')}
              </p>
              <h2 className="mt-4 font-serif text-[1.8rem] leading-tight text-ink-foreground">
                {t('investigatePage.title')}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {NOTEBOOK_POINTS.map((key) => (
                  <li key={key} className="flex gap-3 text-[14px] leading-relaxed text-ink-foreground/90">
                    <span
                      className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--stage-investigate))]"
                      aria-hidden="true"
                    />
                    <span>{t(key)}</span>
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
                  {t('investigatePage.sessionLabel')}
                </p>
                <p className="mt-2 break-words font-serif text-[1.8rem] leading-[1.12] text-foreground sm:text-[2.25rem]">
                  {getSessionDisplayTitle(session)}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                <Link
                  href={`/workspace/${session.id}#investigate`}
                  className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                >
                  {t('investigatePage.openJourney')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <TemporaryNotice compact className="max-w-xs sm:text-right" />
              </div>
            </div>

            <div className="mt-9 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
              <div className="min-w-0 space-y-8">
                <NotebookSection
                  title={t('investigatePage.questionsTitle')}
                  help={t('investigatePage.questionsHelp')}
                >
                  <ListEditor
                    items={session.investigate.investigableQuestions ?? []}
                    onChange={(items) => patchStage('investigate', { investigableQuestions: items })}
                    placeholder={t('investigate.questionsPlaceholder')}
                    addLabel={t('common.add')}
                    itemLabel={t('investigatePage.questionsTitle')}
                  />
                </NotebookSection>

                <NotebookSection
                  title={t('investigatePage.sourcesTitle')}
                  help={t('investigatePage.sourcesHelp')}
                >
                  <p className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
                    <span>{t('investigate.manualNote')}</span>
                  </p>
                  <SourceListEditor
                    sources={session.investigate.sources ?? []}
                    onChange={(sources) => patchStage('investigate', { sources })}
                  />
                </NotebookSection>

                <NotebookSection title={t('investigatePage.claimsTitle')}>
                  <Field
                    label={t('investigatePage.narrowClaim')}
                    help={t('investigatePage.narrowClaimHelp')}
                    htmlFor={`${baseId}-claim`}
                  >
                    <Input
                      id={`${baseId}-claim`}
                      value={claimValue}
                      onChange={(event) => patchStage('verify', { claim: event.target.value })}
                      placeholder={t('verify.claimPlaceholder')}
                    />
                  </Field>

                  <div>
                    <h3 className="font-sans text-[13px] font-semibold text-foreground">
                      {t('investigatePage.counterarguments')}
                    </h3>
                    <p className="mt-1.5 mb-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
                      {t('investigatePage.counterargumentsHelp')}
                    </p>
                    <ListEditor
                      items={session.challenge.counterarguments ?? []}
                      onChange={(items) => patchStage('challenge', { counterarguments: items })}
                      placeholder={t('challenge.counterargumentsPlaceholder')}
                      addLabel={t('challenge.addCounterargument')}
                      itemLabel={t('investigatePage.counterarguments')}
                    />
                  </div>

                  <div>
                    <h3 className="font-sans text-[13px] font-semibold text-foreground">
                      {t('investigatePage.alternatives')}
                    </h3>
                    <p className="mt-1.5 mb-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
                      {t('investigatePage.alternativesHelp')}
                    </p>
                    <ListEditor
                      items={session.challenge.alternativeExplanations ?? []}
                      onChange={(items) =>
                        patchStage('challenge', { alternativeExplanations: items })
                      }
                      placeholder={t('challenge.alternativesPlaceholder')}
                      addLabel={t('challenge.addAlternative')}
                      itemLabel={t('investigatePage.alternatives')}
                    />
                  </div>
                </NotebookSection>

                <NotebookSection title={t('investigate.notes')} help={t('investigate.notesHelp')}>
                  <NotesEditor
                    notes={session.investigate.notes ?? []}
                    onChange={(notes) => patchStage('investigate', { notes })}
                  />
                </NotebookSection>
              </div>

              <aside className="min-w-0">
                <div className="space-y-6 lg:sticky lg:top-8">
                  <section className="relative overflow-hidden rounded-[18px] border border-border bg-surface shadow-paper">
                    <span aria-hidden="true" className="block h-[3px] bg-[hsl(var(--stage-verify))]" />
                    <div className="p-5">
                      <h2 className="font-serif text-[1.5rem] leading-tight text-foreground">
                        {t('investigatePage.verifyTitle')}
                      </h2>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                        {t('investigatePage.verifyHelp')}
                      </p>

                      <div className="mt-5 space-y-5">
                        <div>
                          <h3 id={claimHeadingId} className="font-sans text-[13px] font-semibold text-foreground">
                            {t('verify.label')}
                          </h3>
                          <p
                            id={claimHintId}
                            className="mt-1.5 mb-3 text-[12.5px] leading-relaxed text-muted-foreground"
                          >
                            {t('verify.labelHint')}
                          </p>
                          <EvidenceLabelPicker
                            compact
                            value={session.verify.claimLabel}
                            onChange={(label) => patchStage('verify', { claimLabel: label })}
                            labelId={claimHeadingId}
                            describedBy={claimHintId}
                          />
                        </div>

                        <Field label={t('verify.justify')} htmlFor={`${baseId}-justification`}>
                          <Textarea
                            id={`${baseId}-justification`}
                            ruled
                            value={session.verify.justification ?? ''}
                            onChange={(event) =>
                              patchStage('verify', { justification: event.target.value })
                            }
                            placeholder={t('verify.justifyPlaceholder')}
                            rows={3}
                          />
                        </Field>

                        <div>
                          <h3 className="font-sans text-[13px] font-semibold text-foreground">
                            {t('verify.sourcesVerified')}
                          </h3>
                          <p className="mt-1.5 mb-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
                            {t('verify.sourcesVerifiedHelp')}
                          </p>
                          <ListEditor
                            items={session.verify.sourcesVerified ?? []}
                            onChange={(items) => patchStage('verify', { sourcesVerified: items })}
                            placeholder={t('verify.sourcesVerifiedPlaceholder')}
                            addLabel={t('verify.addSourceVerified')}
                            itemLabel={t('verify.sourcesVerified')}
                          />
                        </div>
                      </div>
                    </div>
                  </section>

                  <div className="rounded-[18px] bg-ink p-5 text-ink-foreground sm:p-6">
                    <p className="flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                      <PenLine className="h-3.5 w-3.5 text-[hsl(var(--stage-reflect))]" aria-hidden="true" />
                      {t('investigatePage.reflectionTitle')}
                    </p>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-ink-muted">
                      {t('investigatePage.reflectionBody')}
                    </p>
                    <Link
                      href="/reflect"
                      className={buttonStyles({ variant: 'primary', size: 'sm', className: 'mt-5' })}
                    >
                      {t('investigatePage.openReflection')}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </AppShell>
  )
}
