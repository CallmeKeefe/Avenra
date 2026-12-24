'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  Brain,
  CircleHelp,
  Compass,
  Database,
  LayoutDashboard,
  Lightbulb,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { buttonStyles } from '@/components/Button'
import { LoadingState } from '@/components/EmptyState'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { buildDashboardData } from '@/lib/dashboard'
import { getAllSessionsDetailed } from '@/lib/db'
import { formatRelative } from '@/lib/format'
import { useFeatureText, useTranslation } from '@/lib/i18n/use-translation'
import {
  readStoredCompanionProfile,
  type CompanionProfile,
} from '@/lib/companion-preferences'
import type { LearningSession } from '@/types/session'

function emptyProfile(): CompanionProfile {
  return readStoredCompanionProfile()
}

export default function DashboardView() {
  const { copy: text, language } = useFeatureText()
  const copy = text.dashboard
  const { t } = useTranslation()
  const [sessions, setSessions] = useState<LearningSession[]>([])
  const [profile, setProfile] = useState<CompanionProfile>(() => ({
    ...emptyProfile(),
  }))
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  const load = useCallback(async () => {
    setStatus('loading')
    try {
      setProfile(readStoredCompanionProfile())
      setSessions(await getAllSessionsDetailed())
      setStatus('ready')
    } catch (error) {
      console.error('[v0] Failed to load dashboard data:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const data = useMemo(() => buildDashboardData(sessions, profile), [sessions, profile])

  const originLabel = (origin: string) => copy.origin[origin as keyof typeof copy.origin] ?? origin

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1180px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.lead} />

        <div className="mt-6 flex max-w-3xl flex-wrap items-center gap-3">
          <TemporaryNotice compact className="max-w-md" />
        </div>

        {status === 'loading' ? (
          <LoadingState label={t('common.loading')} rows={3} className="mt-10 max-w-3xl" />
        ) : status === 'error' ? (
          <Notice tone="warning" className="mt-8 max-w-2xl">
            {t('common.errorTitle')}
          </Notice>
        ) : (
          <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
            <div className="min-w-0 space-y-10">
              <section aria-labelledby="dashboard-continue-heading">
                <div className="flex items-end justify-between gap-3">
                  <h2 id="dashboard-continue-heading" className="font-serif text-[1.8rem] leading-tight text-foreground">
                    {copy.continueTitle}
                  </h2>
                  <Link href="/workspace/new" className={buttonStyles({ variant: 'quiet', size: 'sm', className: '-mr-2' })}>
                    {copy.startInquiry}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {data.activeInquiries.length > 0 ? (
                  <ul className="mt-4 space-y-3">
                    {data.activeInquiries.map((item) => (
                      <li key={item.id}>
                        <article className="rounded-[18px] border border-border bg-surface p-5 shadow-paper">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant={item.origin === 'inquiry' ? 'neutral' : 'violet'} size="sm">
                              {originLabel(item.origin)}
                            </Badge>
                            <span className="text-[12px] text-muted-foreground">
                              {t(`stages.${item.stage}`)} · {copy.progress.replace('{filled}', String(item.filledStages)).replace('{total}', String(item.totalStages))}
                            </span>
                          </div>
                          <h3 className="mt-2 break-words font-serif text-[1.35rem] leading-snug text-foreground">
                            {item.title}
                          </h3>
                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                            <Link
                              href={`/workspace/${item.id}`}
                              className={buttonStyles({ variant: 'primary', size: 'sm' })}
                            >
                              {copy.openWorkspace}
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                            <Link
                              href={`/workspace/${item.id}#ledger`}
                              className="rounded-sm text-[13px] font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              {copy.openLedger}
                            </Link>
                            <span className="text-[12px] text-muted-foreground">{formatRelative(item.updatedAt, language)}</span>
                          </div>
                        </article>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-4 rounded-[20px] border border-dashed border-border bg-surface-muted/40 p-5 sm:p-6">
                    <p className="max-w-xl text-[14px] leading-relaxed text-muted-foreground">{copy.continueEmpty}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link href="/workspace/new" className={buttonStyles({ variant: 'primary', size: 'sm' })}>
                        {copy.startInquiry}
                      </Link>
                      <Link href="/arena" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                        {copy.openArena}
                      </Link>
                      <Link href="/detective" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                        {copy.openDetective}
                      </Link>
                    </div>
                  </div>
                )}

                {data.activeInquiries.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link href="/arena" className={buttonStyles({ variant: 'quiet', size: 'sm', className: '-ml-2' })}>
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {copy.openArena}
                    </Link>
                    <Link href="/detective" className={buttonStyles({ variant: 'quiet', size: 'sm' })}>
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      {copy.openDetective}
                    </Link>
                  </div>
                ) : null}
              </section>

              <section aria-labelledby="dashboard-questions-heading">
                <h2 id="dashboard-questions-heading" className="flex items-center gap-2 font-serif text-[1.8rem] leading-tight text-foreground">
                  <CircleHelp className="h-5 w-5 text-accent-strong" aria-hidden="true" />
                  {copy.questionsTitle}
                </h2>
                {data.openQuestions.length > 0 ? (
                  <ul className="mt-4 space-y-2.5">
                    {data.openQuestions.map((question, index) => (
                      <li key={`${question.sessionId}-${index}`}>
                        <article className="rounded-[14px] border border-border bg-surface p-4">
                          <p className="text-[14px] leading-relaxed text-foreground">{question.text}</p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted-foreground">
                            <span>{copy.questionFrom.replace('{title}', question.sessionTitle)}</span>
                            <Link
                              href={`/workspace/${question.sessionId}#ledger`}
                              className="font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              {copy.openLedger}
                            </Link>
                          </div>
                        </article>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 rounded-[16px] border border-dashed border-border bg-surface-muted/40 p-4 text-[13.5px] leading-relaxed text-muted-foreground">
                    {copy.questionsEmpty}
                  </p>
                )}
              </section>

              <section aria-labelledby="dashboard-investigations-heading">
                <h2 id="dashboard-investigations-heading" className="flex items-center gap-2 font-serif text-[1.8rem] leading-tight text-foreground">
                  <LayoutDashboard className="h-5 w-5 text-accent-strong" aria-hidden="true" />
                  {copy.investigationsTitle}
                </h2>
                {data.recentInvestigations.length > 0 ? (
                  <ul className="mt-4 space-y-2.5">
                    {data.recentInvestigations.map((item) => (
                      <li key={item.id}>
                        <article className="flex flex-wrap items-start justify-between gap-3 rounded-[14px] border border-border bg-surface p-4">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant="violet" size="sm">
                                {originLabel(item.origin)}
                              </Badge>
                              {item.positionShift ? (
                                <span className="text-[12px] text-muted-foreground">
                                  {copy.positions[item.positionShift]}
                                </span>
                              ) : null}
                              {item.evidenceLabel ? (
                                <span className="text-[12px] text-muted-foreground">
                                  {copy.evidenceLabel.replace('{label}', item.evidenceLabel)}
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-1.5 break-words text-[14px] leading-snug text-foreground">{item.title}</p>
                            <p className="mt-1 text-[12px] text-muted-foreground">{formatRelative(item.updatedAt, language)}</p>
                          </div>
                          <Link
                            href={`/workspace/${item.id}#ledger`}
                            className="rounded-sm text-[13px] font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {copy.openLedger}
                          </Link>
                        </article>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 rounded-[16px] border border-dashed border-border bg-surface-muted/40 p-4 text-[13.5px] leading-relaxed text-muted-foreground">
                    {copy.investigationsEmpty}
                  </p>
                )}
              </section>
            </div>

            <div className="min-w-0 space-y-6">
              <section aria-labelledby="dashboard-thinking-heading" className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
                <h2 id="dashboard-thinking-heading" className="flex items-center gap-2 font-serif text-[1.5rem] leading-tight text-foreground">
                  <Brain className="h-5 w-5 text-accent-strong" aria-hidden="true" />
                  {copy.thinkingTitle}
                </h2>
                {data.thinking.totalSessions === 0 ? (
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{copy.thinkingEmpty}</p>
                ) : (
                  <>
                    <dl className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-[12px] bg-surface-muted/60 p-3">
                        <dt className="text-[11.5px] leading-snug text-muted-foreground">{copy.stats.totalSessions}</dt>
                        <dd className="mt-1 font-serif text-[1.9rem] leading-none tabular-nums text-foreground">
                          {data.thinking.totalSessions}
                        </dd>
                      </div>
                      <div className="rounded-[12px] bg-surface-muted/60 p-3">
                        <dt className="text-[11.5px] leading-snug text-muted-foreground">{copy.stats.withThinking}</dt>
                        <dd className="mt-1 font-serif text-[1.9rem] leading-none tabular-nums text-foreground">
                          {data.thinking.sessionsWithRecordedThinking}
                        </dd>
                      </div>
                      <div className="rounded-[12px] bg-surface-muted/60 p-3">
                        <dt className="text-[11.5px] leading-snug text-muted-foreground">{copy.stats.stagesRecorded}</dt>
                        <dd className="mt-1 font-serif text-[1.9rem] leading-none tabular-nums text-foreground">
                          {data.thinking.stagesRecorded}
                        </dd>
                      </div>
                      <div className="rounded-[12px] bg-surface-muted/60 p-3">
                        <dt className="text-[11.5px] leading-snug text-muted-foreground">{copy.stats.assumptions}</dt>
                        <dd className="mt-1 font-serif text-[1.9rem] leading-none tabular-nums text-foreground">
                          {data.thinking.assumptionsRecorded}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 border-t border-border pt-4">
                      <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {copy.stats.positions}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {(['changed', 'refined', 'retained', 'suspended'] as const).map((shift) => (
                          <li key={shift}>
                            <Badge variant={data.thinking.positionCounts[shift] > 0 ? 'violet' : 'neutral'} size="sm">
                              {copy.positions[shift]}: {data.thinking.positionCounts[shift]}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </section>

              <section aria-labelledby="dashboard-personal-heading" className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
                <h2 id="dashboard-personal-heading" className="flex items-center gap-2 font-serif text-[1.5rem] leading-tight text-foreground">
                  <Lightbulb className="h-5 w-5 text-accent-strong" aria-hidden="true" />
                  {copy.personalTitle}
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                  {data.personalisation.customised
                    ? copy.personalCustomised.replace(
                        '{count}',
                        String(
                          Math.max(
                            1,
                            data.personalisation.changedKeys.length +
                              (data.personalisation.hasNote ? 1 : 0) +
                              (data.personalisation.goals.length > 0 ? 1 : 0)
                          )
                        )
                      )
                    : copy.personalDefault}
                </p>
                {data.personalisation.goals.length > 0 ? (
                  <p className="mt-2 text-[13px] leading-relaxed text-foreground/85">
                    {copy.personalGoals.replace(
                      '{goals}',
                      data.personalisation.goals
                        .map((goal) => text.personalise.goals[goal])
                        .join(', ')
                    )}
                  </p>
                ) : null}
                {data.personalisation.hasNote ? (
                  <p className="mt-1 text-[12.5px] text-muted-foreground">{copy.personalNote}</p>
                ) : null}
                <Link
                  href="/personalise"
                  className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-4' })}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.openPersonalise}
                </Link>
              </section>

              <section aria-labelledby="dashboard-memory-heading" className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
                <h2 id="dashboard-memory-heading" className="flex items-center gap-2 font-serif text-[1.5rem] leading-tight text-foreground">
                  <Database className="h-5 w-5 text-accent-strong" aria-hidden="true" />
                  {copy.memoryTitle}
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/85">
                  {copy.memoryValues[data.memoryPreference]}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{copy.memoryBody}</p>
                <Link href="/memory" className={buttonStyles({ variant: 'quiet', size: 'sm', className: 'mt-3 -ml-2' })}>
                  {copy.openMemory}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </section>

              <section aria-labelledby="dashboard-learning-heading">
                <h2 id="dashboard-learning-heading" className="font-serif text-[1.5rem] leading-tight text-foreground">
                  {copy.learningTitle}
                </h2>
                {data.recentLearning.length > 0 ? (
                  <ul className="mt-3 divide-y divide-border border-y border-border">
                    {data.recentLearning.map((item) => (
                      <li key={item.id} className="py-3">
                        <Link
                          href={`/workspace/${item.id}`}
                          className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <p className="break-words text-[13.5px] font-medium leading-snug text-foreground group-hover:text-accent-strong">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[12px] text-muted-foreground">
                            {originLabel(item.origin)} · {copy.stagesRecorded.replace('{count}', String(item.recordedStages)).replace('{total}', String(item.totalStages))}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{copy.learningEmpty}</p>
                )}
              </section>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}
