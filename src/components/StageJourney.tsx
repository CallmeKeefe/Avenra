'use client'

import { Check } from 'lucide-react'
import { STAGE_TONE } from '@/lib/stage-tones'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import { STAGE_ORDER, type StageId } from '@/types/session'

interface StageJourneyProps {
  currentStage?: StageId
  completedStages?: StageId[]
  className?: string
}

/**
 * The seven-stage journey as an editorial itinerary: a connected horizontal
 * index on wide screens, a ruled spine on tablets and phones. Each stage keeps
 * a tone from the violet → teal → sand progression so the method reads as one
 * thread rather than seven unrelated steps.
 */
export function StageJourney({ currentStage, completedStages = [], className }: StageJourneyProps) {
  const { t } = useTranslation()
  const completed = new Set(completedStages)

  const renderNode = (stage: StageId, index: number, size: 'md' | 'sm') => {
    const active = stage === currentStage
    const done = completed.has(stage)
    const tone = STAGE_TONE[stage]

    return (
      <span
        className={cn(
          'relative z-10 flex shrink-0 items-center justify-center rounded-full border font-serif tabular-nums transition-colors',
          size === 'md' ? 'h-9 w-9 text-[14px]' : 'h-8 w-8 text-[13px]',
          active && 'border-ink bg-ink text-ink-foreground ring-4 ring-violet-soft',
          !active && done && 'border-transparent text-ink-foreground',
          !active && !done && 'border-border bg-surface'
        )}
        style={active ? undefined : done ? { backgroundColor: tone.color } : { color: tone.color }}
        aria-hidden="true"
      >
        {done && !active ? <Check className="h-4 w-4" /> : String(index + 1).padStart(2, '0')}
      </span>
    )
  }

  return (
    <div className={className}>
      {/* Tablet and phone: ruled spine */}
      <ol className="relative xl:hidden">
        {STAGE_ORDER.map((stage, index) => {
          const active = stage === currentStage
          return (
            <li
              key={stage}
              className="relative flex gap-4 pb-6 last:pb-0"
              aria-current={active ? 'step' : undefined}
            >
              {index < STAGE_ORDER.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-border-strong/70"
                />
              ) : null}
              {renderNode(stage, index, 'sm')}
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <p className={cn('font-serif text-xl leading-tight', active ? 'text-ink' : 'text-foreground')}>
                    {t(`stages.${stage}`)}
                  </p>
                  {active ? (
                    <span className="rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-foreground">
                      {t('common.current')}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">
                  {t(`journey.steps.${stage}.short`)}
                </p>
              </div>
            </li>
          )
        })}
      </ol>

      {/* Wide screens: connected editorial index */}
      <ol className="hidden xl:grid xl:grid-cols-7">
        {STAGE_ORDER.map((stage, index) => {
          const active = stage === currentStage
          return (
            <li
              key={stage}
              className="relative flex min-w-0 flex-col pr-4 last:pr-0"
              aria-current={active ? 'step' : undefined}
            >
              {index < STAGE_ORDER.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-9 right-0 top-[17px] h-px bg-border-strong/70"
                />
              ) : null}
              {renderNode(stage, index, 'md')}
              <div className="mt-4">
                <p
                  className={cn(
                    'text-balance font-serif text-[1.15rem] leading-[1.15]',
                    active ? 'text-ink' : 'text-foreground'
                  )}
                >
                  {t(`stages.${stage}`)}
                </p>
                <p className="mt-1.5 pr-1 text-[12.5px] leading-[1.55] text-muted-foreground">
                  {t(`journey.steps.${stage}.short`)}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
