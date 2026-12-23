'use client'

import { useCallback, useEffect, useId, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Info, PenLine } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
import { Input } from '@/components/Input'
import { PageHeader } from '@/components/PageHeader'
import { Textarea } from '@/components/Textarea'
import { InquiryForm } from '@/components/InquiryForm'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { EvidenceLabelPicker } from '@/components/stage/EvidenceLabelPicker'
import { ListEditor } from '@/components/stage/ListEditor'
import { NotesEditor } from '@/components/stage/NotesEditor'
import { SourceListEditor } from '@/components/stage/SourceListEditor'
import { getMostRecentSession, updateSession } from '@/lib/db'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getSessionDisplayTitle } from '@/lib/session-utils'
import type { LearningSession } from '@/types/session'

type EditableStage = 'encounter' | 'investigate' | 'challenge' | 'verify'

function SectionCard({
  title,
  help,
  children,
}: {
  title: string
  help?: string
  children: ReactNode
}) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6">
      <h2 className="font-serif text-2xl leading-snug text-foreground">{title}</h2>
      {help ? <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{help}</p> : null}
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  )
}

export default function InvestigateView() {
  const { t } = useTranslation()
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
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
        <PageHeader
          eyebrow={t('investigatePage.eyebrow')}
          title={t('investigatePage.title')}
          description={t('investigatePage.lead')}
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
              <h2 className="text-2xl text-foreground">{t('investigatePage.requiresSession')}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {t('investigatePage.requiresSessionBody')}
              </p>
              <InquiryForm afterCreate="investigate" className="mt-6" />
            </div>
            <aside className="rounded-3xl bg-sand p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-foreground">{t('investigatePage.title')}</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground">
                {[
                  'investigatePage.questionsTitle',
                  'investigatePage.sourcesTitle',
                  'investigatePage.claimsTitle',
                  'investigatePage.verifyTitle',
                  'investigatePage.reflectionTitle',
                ].map((key) => (
                  <li key={key} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{t(key)}</span>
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
                  {t('investigatePage.sessionLabel')}
                </p>
                <p className="mt-1 break-words font-serif text-2xl leading-snug text-foreground">
                  {getSessionDisplayTitle(session)}
                </p>
              </div>
              <Link
                href={`/workspace/${session.id}#investigate`}
                className={buttonStyles({ variant: 'secondary', size: 'sm' })}
              >
                {t('investigatePage.openJourney')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <TemporaryNotice compact className="mt-4" />

            <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
              <div className="min-w-0 space-y-6">
                <SectionCard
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
                </SectionCard>

                <SectionCard
                  title={t('investigatePage.sourcesTitle')}
                  help={t('investigatePage.sourcesHelp')}
                >
                  <p className="flex items-start gap-2 rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
                    <span>{t('investigate.manualNote')}</span>
                  </p>
                  <SourceListEditor
                    sources={session.investigate.sources ?? []}
                    onChange={(sources) => patchStage('investigate', { sources })}
                  />
                </SectionCard>

                <SectionCard title={t('investigatePage.claimsTitle')}>
                  <div>
                    <label
                      htmlFor={`${baseId}-claim`}
                      className="block text-sm font-medium text-foreground"
                    >
                      {t('investigatePage.narrowClaim')}
                    </label>
                    <p className="mt-1 mb-2.5 text-sm leading-relaxed text-muted-foreground">
                      {t('investigatePage.narrowClaimHelp')}
                    </p>
                    <Input
                      id={`${baseId}-claim`}
                      value={claimValue}
                      onChange={(event) => patchStage('verify', { claim: event.target.value })}
                      placeholder={t('verify.claimPlaceholder')}
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-foreground">
                      {t('investigatePage.counterarguments')}
                    </h3>
                    <p className="mt-1 mb-2.5 text-sm leading-relaxed text-muted-foreground">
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
                    <h3 className="text-sm font-medium text-foreground">
                      {t('investigatePage.alternatives')}
                    </h3>
                    <p className="mt-1 mb-2.5 text-sm leading-relaxed text-muted-foreground">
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
                </SectionCard>

                <SectionCard
                  title={t('investigate.notes')}
                  help={t('investigate.notesHelp')}
                >
                  <NotesEditor
                    notes={session.investigate.notes ?? []}
                    onChange={(notes) => patchStage('investigate', { notes })}
                  />
                </SectionCard>
              </div>

              <aside className="min-w-0">
                <div className="space-y-6 lg:sticky lg:top-6">
                  <SectionCard
                    title={t('investigatePage.verifyTitle')}
                    help={t('investigatePage.verifyHelp')}
                  >
                    <div>
                      <h3 id={claimHeadingId} className="text-sm font-medium text-foreground">
                        {t('verify.label')}
                      </h3>
                      <p
                        id={claimHintId}
                        className="mt-1 mb-3 text-sm leading-relaxed text-muted-foreground"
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

                    <div>
                      <label
                        htmlFor={`${baseId}-justification`}
                        className="block text-sm font-medium text-foreground"
                      >
                        {t('verify.justify')}
                      </label>
                      <Textarea
                        id={`${baseId}-justification`}
                        value={session.verify.justification ?? ''}
                        onChange={(event) =>
                          patchStage('verify', { justification: event.target.value })
                        }
                        placeholder={t('verify.justifyPlaceholder')}
                        rows={3}
                        className="mt-2.5 min-h-[96px]"
                      />
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-foreground">
                        {t('verify.sourcesVerified')}
                      </h3>
                      <p className="mt-1 mb-2.5 text-sm leading-relaxed text-muted-foreground">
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
                  </SectionCard>

                  <div className="rounded-2xl border border-border bg-violet-tint p-5">
                    <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-strong">
                      <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                      {t('investigatePage.reflectionTitle')}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">
                      {t('investigatePage.reflectionBody')}
                    </p>
                    <Link
                      href="/reflect"
                      className={buttonStyles({ variant: 'primary', size: 'sm', className: 'mt-4' })}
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
