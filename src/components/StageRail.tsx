'use client'

import { Check } from 'lucide-react'
import { STAGE_TONE } from '@/lib/stage-tones'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import { STAGE_ORDER, type StageId } from '@/types/session'

interface StageRailProps {
  currentStage: StageId
  completedStages?: StageId[]
  onSelectStage: (stage: StageId) => void
  className?: string
}

/**
 * Revisitable stage navigation for the learning workspace. Every stage is a
 * button; completion marks come from what the learner has actually recorded.
 */
export function StageRail({ currentStage, completedStages = [], onSelectStage, className }: StageRailProps) {
  const { t } = useTranslation()
  const completed = new Set(completedStages)

  return (
    <nav aria-label={t('stage.journeyNav')} className={className}>
      {/* Phone: compact seven-node rail */}
      <div className="sm:hidden">
        <ol className="grid grid-cols-7">
          {STAGE_ORDER.map((stage, index) => {
            const active = stage === currentStage
            const done = completed.has(stage)
            return (
              <li key={stage} className="relative flex justify-center">
                {index < STAGE_ORDER.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-[13px] h-px w-full bg-border-strong/60"
                  />
                ) : null}
                <button
                  type="button"
                  onClick={() => onSelectStage(stage)}
                  aria-current={active ? 'step' : undefined}
                  aria-label={t('stage.goTo', { stage: t(`stages.${stage}`) })}
                  className="relative z-10 flex h-11 w-full items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <span
                    className={cn(
                      'flex h-7 w-7 items-center justify-center rounded-full border font-serif text-[12px] tabular-nums transition-colors',
                      active
                        ? 'border-ink bg-ink text-ink-foreground ring-4 ring-violet-soft'
                        : done
                          ? 'border-transparent text-ink-foreground'
                          : 'border-border bg-surface text-muted-foreground'
                    )}
                    style={active ? undefined : done ? { backgroundColor: STAGE_TONE[stage].color } : undefined}
                  >
                    {done && !active ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : index + 1}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      {/* Tablet and desktop: labeled rail */}
      <ol className="hidden sm:grid sm:grid-cols-7">
        {STAGE_ORDER.map((stage, index) => {
          const active = stage === currentStage
          const done = completed.has(stage)
          return (
            <li key={stage} className="relative">
              {index < STAGE_ORDER.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-8 right-0 top-[15px] h-px bg-border-strong/60"
                />
              ) : null}
              <button
                type="button"
                onClick={() => onSelectStage(stage)}
                aria-current={active ? 'step' : undefined}
                aria-label={t('stage.goTo', { stage: t(`stages.${stage}`) })}
                className="group relative z-10 flex w-full flex-col items-start gap-2 rounded-lg pr-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <span
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full border font-serif text-[13px] tabular-nums transition-colors',
                    active
                      ? 'border-ink bg-ink text-ink-foreground ring-4 ring-violet-soft'
                      : done
                        ? 'border-transparent text-ink-foreground'
                        : 'border-border bg-surface text-muted-foreground group-hover:border-border-strong group-hover:text-foreground'
                  )}
                  style={active ? undefined : done ? { backgroundColor: STAGE_TONE[stage].color } : undefined}
                >
                  {done && !active ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : index + 1}
                </span>
                <span
                  className={cn(
                    'text-[12.5px] leading-tight transition-colors',
                    active
                      ? 'font-semibold text-ink'
                      : done
                        ? 'text-foreground/80 group-hover:text-foreground'
                        : 'text-muted-foreground group-hover:text-foreground'
                  )}
                >
                  {t(`stages.${stage}`)}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
