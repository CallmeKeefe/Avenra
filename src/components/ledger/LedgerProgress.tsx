'use client'

import { STAGE_TONE } from '@/lib/stage-tones'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { LedgerProgress as LedgerProgressData } from '@/lib/ledger'
import { cn } from '@/lib/utils'

interface LedgerProgressProps {
  progress: LedgerProgressData
  className?: string
}

/**
 * Compact seven-segment progress strip for the Thinking Ledger. A stage is
 * marked when the learner has actually recorded thinking there, not when they
 * have merely visited it. The written summary carries the same information.
 */
export function LedgerProgress({ progress, className }: LedgerProgressProps) {
  const { t } = useTranslation()
  const summary = t('ledger.progressLabel', {
    count: progress.recordedStages,
    total: progress.totalStages,
  })

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="text-[12.5px] leading-relaxed text-muted-foreground">{summary}</p>
        <p className="font-serif text-[1.1rem] leading-none tabular-nums text-foreground" aria-hidden="true">
          {progress.recordedStages}
          <span className="text-muted-foreground"> / {progress.totalStages}</span>
        </p>
      </div>

      <ol className="mt-3 grid grid-cols-7 gap-1.5" aria-label={summary}>
        {progress.stages.map(({ stage, recorded }, index) => {
          const stageName = t(`stages.${stage}`)
          return (
            <li key={stage} className="flex min-w-0 flex-col gap-1.5">
              <span
                aria-hidden="true"
                className={cn('h-1.5 rounded-full', recorded ? '' : 'bg-border')}
                style={recorded ? { backgroundColor: STAGE_TONE[stage].color } : undefined}
              />
              <span
                aria-hidden="true"
                className={cn(
                  'text-[10px] tabular-nums text-muted-foreground sm:hidden',
                  recorded && 'text-foreground'
                )}
              >
                {index + 1}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'hidden truncate text-[10px] font-medium uppercase tracking-[0.08em] sm:block',
                  recorded ? 'text-foreground' : 'text-muted-foreground'
                )}
              >
                {stageName}
              </span>
              <span className="sr-only">
                {recorded
                  ? t('ledger.stageRecorded', { stage: stageName })
                  : t('ledger.stageNotRecorded', { stage: stageName })}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
