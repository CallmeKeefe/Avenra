'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen, Lock, MessageSquare } from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { ConfidenceMeter } from '@/components/ConfidenceMeter'
import { LedgerProgress } from '@/components/ledger/LedgerProgress'
import { EVIDENCE_LABEL_CLASS } from '@/lib/evidence'
import { useTranslation } from '@/lib/i18n/use-translation'
import { buildThinkingLedger, getTransferPromptKey, type LedgerEntry, type LedgerSource } from '@/lib/ledger'
import { STAGE_TONE } from '@/lib/stage-tones'
import { cn } from '@/lib/utils'
import type { LearningSession, StageId } from '@/types/session'

type LedgerHeadingTag = 'h1' | 'h2'
type ColumnKey = 'before' | 'discovered' | 'now'

const COLUMN_META: Record<
  ColumnKey,
  { tone: string; cardClassName: string; stages: StageId[] }
> = {
  before: {
    tone: 'hsl(var(--border-strong))',
    cardClassName: 'bg-surface',
    stages: ['encounter', 'think', 'attempt'],
  },
  discovered: {
    tone: 'hsl(var(--teal))',
    cardClassName: 'bg-surface',
    stages: ['investigate', 'challenge', 'verify'],
  },
  now: {
    tone: 'hsl(var(--accent))',
    cardClassName: 'bg-violet-tint/40',
    stages: ['reflect'],
  },
}

interface ThinkingLedgerProps {
  session: LearningSession
  /** When provided, stage actions switch the active stage instead of linking. */
  onGoToStage?: (stage: StageId) => void
  headingId?: string
  headingLevel?: LedgerHeadingTag
  /** Anchor or route used by the transfer action when onGoToStage is absent. */
  reflectHref?: string
  className?: string
}

function EntryLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
      {children}
    </p>
  )
}

function LedgerEntryView({ entry }: { entry: LedgerEntry }) {
  const { t } = useTranslation()
  const label = t(`ledger.entries.${entry.key}`)

  switch (entry.kind) {
    case 'text':
      return (
        <div>
          <EntryLabel>{label}</EntryLabel>
          <p
            className={cn(
              'mt-1.5 whitespace-pre-wrap break-words',
              entry.emphasis
                ? 'font-serif text-[1.32rem] leading-[1.32] text-foreground'
                : 'text-[14px] leading-relaxed text-foreground/90'
            )}
          >
            {entry.text}
          </p>
        </div>
      )
    case 'list':
      return (
        <div>
          <EntryLabel>{label}</EntryLabel>
          <ul className="mt-2 space-y-1.5">
            {entry.items.map((item, index) => (
              <li key={index} className="flex gap-2.5 text-[14px] leading-relaxed text-foreground/90">
                <span
                  aria-hidden="true"
                  className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-border-strong"
                />
                <span className="whitespace-pre-wrap break-words">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    case 'confidence':
      return (
        <div>
          <EntryLabel>{label}</EntryLabel>
          <p className="mt-1 font-serif text-[1.35rem] leading-none tabular-nums text-foreground">
            {entry.value}
            <span className="ml-1 font-sans text-[12px] font-medium text-muted-foreground">/ 100</span>
          </p>
        </div>
      )
    case 'evidence':
      return (
        <div>
          <EntryLabel>{label}</EntryLabel>
          <p className="mt-2">
            <span
              className={cn(
                'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium',
                EVIDENCE_LABEL_CLASS[entry.label]
              )}
            >
              {t(`verify.labels.${entry.label}.title`)}
            </span>
          </p>
        </div>
      )
    case 'positionShift':
      return (
        <div>
          <EntryLabel>{label}</EntryLabel>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[12.5px] font-medium text-foreground">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            {t(`ledger.positionShift.${entry.value}`)}
          </p>
        </div>
      )
  }
}

function SourcesList({ sources }: { sources: LedgerSource[] }) {
  const { t } = useTranslation()
  const countLabel =
    sources.length === 1 ? t('ledger.sources.countOne') : t('ledger.sources.count', { count: sources.length })

  return (
    <div className="border-t border-border pt-5">
      <div className="flex items-baseline justify-between gap-3">
        <EntryLabel>{t('ledger.sources.title')}</EntryLabel>
        <span className="text-[11px] text-muted-foreground">{countLabel}</span>
      </div>
      {sources.length === 0 ? (
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{t('ledger.sources.empty')}</p>
      ) : (
        <ol className="mt-3 space-y-3">
          {sources.map((source, index) => (
            <li key={index} className="rounded-[12px] border border-border bg-background/60 p-3.5">
              <p className="break-words text-[13.5px] font-semibold leading-snug text-foreground">
                {source.title.trim() ? source.title : t('ledger.sources.untitled')}
              </p>
              {source.publisher || source.date ? (
                <p className="mt-1 text-[12px] text-muted-foreground">
                  {[source.publisher, source.date].filter(Boolean).join(' · ')}
                </p>
              ) : null}
              {source.url ? (
                <p className="mt-1 break-all text-[12px] text-accent-strong">{source.url}</p>
              ) : null}
              {source.excerpt ? (
                <div className="mt-2.5 border-l-2 border-border-strong pl-3">
                  <p className="whitespace-pre-wrap break-words text-[12.5px] italic leading-relaxed text-foreground/85">
                    {source.excerpt}
                  </p>
                </div>
              ) : null}
              {source.relevance ? (
                <p className="mt-2 text-[12px] leading-relaxed text-foreground/85">
                  <span className="font-semibold text-foreground">{t('ledger.sources.relevanceLabel')}:</span>{' '}
                  {source.relevance}
                </p>
              ) : null}
              {source.limitations ? (
                <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">{t('ledger.sources.limitationsLabel')}:</span>{' '}
                  {source.limitations}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

function StageLinks({
  session,
  stages,
  onGoToStage,
}: {
  session: LearningSession
  stages: StageId[]
  onGoToStage?: (stage: StageId) => void
}) {
  const { t } = useTranslation()
  const linkClass =
    'inline-flex items-center gap-1.5 rounded-sm font-medium text-foreground underline decoration-border-strong underline-offset-[3px] transition-colors hover:text-accent-strong hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

  return (
    <footer className="mt-auto border-t border-border px-5 py-3.5 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11.5px] leading-relaxed text-muted-foreground">
        <span>{t('ledger.editLinks')}</span>
        {stages.map((stage) => {
          const stageName = t(`stages.${stage}`)
          const label = t('ledger.editStage', { stage: stageName })
          const dot = (
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: STAGE_TONE[stage].color }}
            />
          )

          if (onGoToStage) {
            return (
              <button
                key={stage}
                type="button"
                aria-label={label}
                onClick={() => onGoToStage(stage)}
                className={linkClass}
              >
                {dot}
                {stageName}
              </button>
            )
          }

          return (
            <Link
              key={stage}
              href={`/workspace/${session.id}#${stage}`}
              aria-label={label}
              className={linkClass}
            >
              {dot}
              {stageName}
            </Link>
          )
        })}
      </div>
    </footer>
  )
}

function LedgerColumnCard({
  columnKey,
  entries,
  session,
  onGoToStage,
  sectionTag: SectionTag,
  children,
}: {
  columnKey: ColumnKey
  entries: LedgerEntry[]
  session: LearningSession
  onGoToStage?: (stage: StageId) => void
  sectionTag: 'h2' | 'h3'
  children?: ReactNode
}) {
  const { t } = useTranslation()
  const meta = COLUMN_META[columnKey]
  const titleId = `ledger-${columnKey}-title`

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'flex h-full min-w-0 flex-col overflow-hidden rounded-[18px] border border-border shadow-paper',
        meta.cardClassName
      )}
    >
      <span aria-hidden="true" className="block h-[3px] shrink-0" style={{ backgroundColor: meta.tone }} />
      <header className="px-5 pb-4 pt-5 sm:px-6">
        <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          <span aria-hidden="true" className="h-px w-4" style={{ backgroundColor: meta.tone }} />
          {t(`ledger.columns.${columnKey}.eyebrow`)}
        </p>
        <SectionTag
          id={titleId}
          className="mt-2 font-serif text-[1.5rem] leading-[1.1] text-foreground"
        >
          {t(`ledger.columns.${columnKey}.title`)}
        </SectionTag>
      </header>

      <div className="flex flex-1 flex-col gap-5 px-5 pb-5 sm:px-6">
        {entries.length > 0 ? (
          entries.map((entry, index) => <LedgerEntryView key={`${entry.key}-${index}`} entry={entry} />)
        ) : (
          <p className="text-[13.5px] leading-relaxed text-muted-foreground">
            {t(`ledger.columns.${columnKey}.empty`)}
          </p>
        )}
        {children}
      </div>

      <StageLinks session={session} stages={meta.stages} onGoToStage={onGoToStage} />
    </section>
  )
}

function AssumptionList({ items, empty }: { items: string[]; empty: string }) {
  if (items.length === 0) {
    return <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{empty}</p>
  }

  return (
    <ul className="mt-2.5 space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex gap-2.5 text-[14px] leading-relaxed text-foreground">
          <span aria-hidden="true" className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
          <span className="whitespace-pre-wrap break-words">{item}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * The Thinking Ledger: the learner's own reasoning across the seven stages,
 * arranged as a readable comparison — my thinking before, what I discovered,
 * and my thinking now. Learner notes are rendered verbatim and are never
 * generated, edited or replaced here.
 */
export function ThinkingLedger({
  session,
  onGoToStage,
  headingId = 'ledger-title',
  headingLevel = 'h2',
  reflectHref,
  className,
}: ThinkingLedgerProps) {
  const { t } = useTranslation()
  const ledger = buildThinkingLedger(session)
  const Heading = headingLevel
  const SectionHeading = headingLevel === 'h1' ? 'h2' : 'h3'
  const hasConfidence =
    typeof ledger.confidence.initial === 'number' || typeof ledger.confidence.final === 'number'
  const transferActionHref = reflectHref ?? `/workspace/${session.id}#reflect`

  return (
    <section aria-labelledby={headingId} className={cn('min-w-0', className)}>
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            {t('ledger.eyebrow')}
          </p>
          {session.completed ? (
            <Badge variant="teal" size="sm">
              {t('ledger.completed')}
            </Badge>
          ) : null}
        </div>
        <Heading
          id={headingId}
          tabIndex={-1}
          className={cn(
            'mt-3 text-balance leading-[1.03] outline-none',
            headingLevel === 'h1' ? 'text-[2.15rem] sm:text-[2.6rem]' : 'text-[2rem] sm:text-[2.35rem]'
          )}
        >
          {t('ledger.title')}
        </Heading>
        <p className="mt-3 text-pretty text-[15.5px] leading-relaxed text-muted-foreground">
          {t('ledger.lead')}
        </p>
        <p className="mt-4 flex items-start gap-2 text-[12.5px] leading-relaxed text-muted-foreground">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
          <span>{t('ledger.preservedNote')}</span>
        </p>
      </header>

      <div className="mt-6 rounded-[16px] border border-border bg-surface p-4 shadow-paper sm:p-5">
        <LedgerProgress progress={ledger.progress} />
      </div>

      {!ledger.hasContent ? (
        <div className="mt-5 overflow-hidden rounded-[20px] border border-border bg-surface p-6 shadow-paper sm:p-9">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-tint">
            <BookOpen className="h-5 w-5 text-accent-strong" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-balance text-[1.8rem] leading-[1.1] text-foreground">
            {t('ledger.empty.title')}
          </h2>
          <p className="mt-2.5 max-w-2xl text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
            {t('ledger.empty.body')}
          </p>
          {onGoToStage ? (
            <Button variant="secondary" className="mt-6" onClick={() => onGoToStage('encounter')}>
              {t('ledger.empty.action')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Link
              href={`/workspace/${session.id}#encounter`}
              className={buttonStyles({ variant: 'secondary', className: 'mt-6' })}
            >
              {t('ledger.empty.action')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-3">
            <LedgerColumnCard
              columnKey="before"
              entries={ledger.before}
              session={session}
              onGoToStage={onGoToStage}
              sectionTag={SectionHeading}
            />
            <LedgerColumnCard
              columnKey="discovered"
              entries={ledger.discovered}
              session={session}
              onGoToStage={onGoToStage}
              sectionTag={SectionHeading}
            >
              <SourcesList sources={ledger.sources} />
            </LedgerColumnCard>
            <LedgerColumnCard
              columnKey="now"
              entries={ledger.now}
              session={session}
              onGoToStage={onGoToStage}
              sectionTag={SectionHeading}
            />
          </div>

          {hasConfidence ? (
            <div className="mt-5 overflow-hidden rounded-[18px] border border-border shadow-paper">
              <ConfidenceMeter initial={ledger.confidence.initial} final={ledger.confidence.final} />
            </div>
          ) : null}

          <section
            aria-labelledby="ledger-assumptions-title"
            className="mt-5 overflow-hidden rounded-[18px] border border-border bg-surface shadow-paper"
          >
            <header className="border-b border-border px-5 py-4 sm:px-6">
              <SectionHeading
                id="ledger-assumptions-title"
                className="font-serif text-[1.5rem] leading-tight text-foreground"
              >
                {t('ledger.assumptions.title')}
              </SectionHeading>
              <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
                {t('ledger.assumptions.help')}
              </p>
            </header>
            <div className="grid md:grid-cols-2">
              <div className="p-5 sm:p-6">
                <EntryLabel>{t('ledger.assumptions.initial')}</EntryLabel>
                <AssumptionList
                  items={ledger.assumptions.initial}
                  empty={t('ledger.assumptions.initialEmpty')}
                />
              </div>
              <div className="border-t border-border p-5 sm:p-6 md:border-l md:border-t-0">
                <EntryLabel>{t('ledger.assumptions.revised')}</EntryLabel>
                <AssumptionList
                  items={ledger.assumptions.revised}
                  empty={t('ledger.assumptions.revisedEmpty')}
                />
                {ledger.assumptions.initial.length > 0 && ledger.assumptions.revised.length === 0 ? (
                  <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
                    {t('ledger.assumptions.notChallenged')}
                  </p>
                ) : null}
              </div>
            </div>
          </section>

          <section
            aria-labelledby="ledger-transfer-title"
            className="mt-5 rounded-[18px] border border-border bg-surface p-5 shadow-paper sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
                  <span aria-hidden="true" className="h-px w-4 bg-accent" />
                  {t('ledger.transfer.eyebrow')}
                </p>
                <SectionHeading
                  id="ledger-transfer-title"
                  className="mt-2 font-serif text-[1.5rem] leading-tight text-foreground"
                >
                  {t('ledger.transfer.title')}
                </SectionHeading>
              </div>
              <Badge variant="outline" size="sm">
                {t('ledger.transfer.optional')}
              </Badge>
            </div>

            <div className="mt-4 rounded-[14px] border border-border bg-background/60 p-4 sm:p-5">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                <span>{t('ledger.transfer.promptLabel')}</span>
                <span className="font-normal normal-case tracking-normal text-muted-foreground/90">
                  · {t('ledger.transfer.promptNote')}
                </span>
              </p>
              <p className="mt-2 text-pretty font-serif text-[1.35rem] leading-[1.32] text-foreground">
                {t(getTransferPromptKey(ledger.transfer.promptKind))}
              </p>
            </div>

            <div className="mt-4">
              <EntryLabel>{t('ledger.transfer.responseLabel')}</EntryLabel>
              {ledger.transfer.response ? (
                <p className="mt-2 whitespace-pre-wrap break-words text-[14.5px] leading-relaxed text-foreground">
                  {ledger.transfer.response}
                </p>
              ) : (
                <div className="mt-2 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                    {t('ledger.transfer.responseEmpty')}
                  </p>
                  {onGoToStage ? (
                    <Button variant="secondary" size="sm" onClick={() => onGoToStage('reflect')}>
                      {t('ledger.transfer.action')}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Link
                      href={transferActionHref}
                      className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                    >
                      {t('ledger.transfer.action')}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              )}
            </div>

            {ledger.transfer.safetyCheck ? (
              <div className="mt-4 border-t border-border pt-4">
                <EntryLabel>{t('ledger.transfer.safetyCheckLabel')}</EntryLabel>
                <p className="mt-2 whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-foreground">
                  {ledger.transfer.safetyCheck}
                </p>
              </div>
            ) : null}

            {ledger.transfer.outcome ? (
              <div className="mt-4 border-t border-border pt-4">
                <EntryLabel>{t('ledger.transfer.outcomeLabel')}</EntryLabel>
                <p className="mt-2 whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-foreground">
                  {ledger.transfer.outcome}
                </p>
              </div>
            ) : null}

            {ledger.transfer.adjustment ? (
              <div className="mt-4 border-t border-border pt-4">
                <EntryLabel>{t('ledger.transfer.adjustmentLabel')}</EntryLabel>
                <p className="mt-2 whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-foreground">
                  {ledger.transfer.adjustment}
                </p>
              </div>
            ) : null}

            {ledger.transfer.opportunities.length > 0 ? (
              <div className="mt-5 border-t border-border pt-4">
                <EntryLabel>{t('ledger.transfer.opportunitiesLabel')}</EntryLabel>
                <AssumptionList items={ledger.transfer.opportunities} empty="" />
              </div>
            ) : null}
          </section>

          <section
            aria-labelledby="ledger-companion-title"
            className="mt-5 rounded-[18px] bg-ink p-5 text-ink-foreground shadow-desk sm:p-6"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('ledger.companion.eyebrow')}
                </p>
                <SectionHeading
                  id="ledger-companion-title"
                  className="mt-2 font-serif text-[1.5rem] leading-tight text-ink-foreground"
                >
                  {t('ledger.companion.title')}
                </SectionHeading>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-foreground/80">
                  {t('ledger.companion.body')}
                </p>
                <p className="mt-3 text-[11.5px] leading-relaxed text-ink-muted">
                  {t('ledger.companion.learner')} · {t('ledger.companion.ai')}
                </p>
              </div>
              <Link
                href="/companion"
                className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'shrink-0' })}
              >
                {t('ledger.companion.action')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </>
      )}
    </section>
  )
}
