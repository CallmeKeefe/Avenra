'use client'

import { STAGE_ORDER, type StageId } from '@/types/session'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface StageJourneyProps {
  currentStage?: StageId
  className?: string
}

/**
 * The seven-stage journey as an editorial index: numbered rows separated by
 * hairlines rather than a cramped seven-column grid.
 */
export function StageJourney({ currentStage, className }: StageJourneyProps) {
  const { t } = useTranslation()

  return (
    <ol className={cn('border-y border-border', className)}>
      {STAGE_ORDER.map((stage, index) => {
        const active = stage === currentStage
        return (
          <li
            key={stage}
            aria-current={active ? 'step' : undefined}
            className={cn(
              'grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-3 border-b border-border px-3 py-4 last:border-b-0 sm:grid-cols-[2.5rem_minmax(0,0.9fr)_minmax(0,1.1fr)] sm:items-center sm:gap-4',
              active && 'bg-violet-tint'
            )}
          >
            <span
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-full border text-xs font-medium tabular-nums',
                active
                  ? 'border-accent bg-accent text-accent-foreground'
                  : 'border-border bg-surface text-muted-foreground'
              )}
            >
              {index + 1}
            </span>
            <span className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'font-serif text-lg leading-snug',
                  active ? 'text-accent-strong' : 'text-foreground'
                )}
              >
                {t(`stages.${stage}`)}
              </span>
              {active ? (
                <span className="rounded-full border border-accent/30 bg-surface px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-accent-strong">
                  {t('common.current')}
                </span>
              ) : null}
            </span>
            <span className="col-start-2 text-sm leading-relaxed text-muted-foreground sm:col-start-3">
              {t(`journey.steps.${stage}.short`)}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
