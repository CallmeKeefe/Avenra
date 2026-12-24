'use client'

import {
  Check,
  CircleX,
  Globe2,
  History,
  LoaderCircle,
  MessageSquareText,
  Paperclip,
  Square,
} from 'lucide-react'
import { COMPANION_ACTIVITY_KEYS, type CompanionActivityPhase } from '@/lib/companion'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface ActivityPanelProps {
  phase: CompanionActivityPhase
  modelLabel: string
  attached: boolean
}

const PHASE_STYLES: Record<CompanionActivityPhase, string> = {
  idle: 'border-border bg-surface-muted text-muted-foreground',
  thinking: 'border-accent bg-violet-tint text-accent-strong',
  generating: 'border-accent bg-violet-tint text-accent-strong',
  complete:
    'border-[hsl(var(--evidence-supported-border))] bg-[hsl(var(--evidence-supported-bg))] text-[hsl(var(--evidence-supported-text))]',
  error:
    'border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] text-[hsl(var(--evidence-contradicted-text))]',
  stopped:
    'border-[hsl(var(--evidence-mixed-border))] bg-[hsl(var(--evidence-mixed-bg))] text-[hsl(var(--evidence-mixed-text))]',
}

function StatusIcon({ phase }: { phase: CompanionActivityPhase }) {
  if (phase === 'thinking' || phase === 'generating') {
    return <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
  }
  if (phase === 'complete') return <Check className="h-4 w-4" aria-hidden="true" />
  if (phase === 'error') return <CircleX className="h-4 w-4" aria-hidden="true" />
  if (phase === 'stopped') return <Square className="h-3.5 w-3.5" aria-hidden="true" />
  return <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
}

/** Live request status plus an honest list of what Companion can and cannot use. */
export function ActivityPanel({ phase, modelLabel, attached }: ActivityPanelProps) {
  const { t } = useTranslation()

  return (
    <section
      aria-labelledby="companion-activity-heading"
      className="rounded-[20px] border border-border bg-surface p-5 shadow-paper"
    >
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
        {t('companion.activityEyebrow')}
      </p>
      <h2 id="companion-activity-heading" className="mt-2 font-serif text-[1.3rem] leading-tight text-foreground">
        {t('companion.activityTitle')}
      </h2>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{t('companion.activityBody')}</p>

      <div className={cn('mt-4 rounded-[14px] border px-3.5 py-3', PHASE_STYLES[phase])}>
        <div className="flex items-center gap-2">
          <StatusIcon phase={phase} />
          <p role="status" aria-live="polite" className="text-[13px] font-semibold">
            {t(COMPANION_ACTIVITY_KEYS[phase])}
          </p>
        </div>
        <p className="mt-1.5 text-[12px] leading-relaxed opacity-80">
          {t('companion.activityModel', { model: modelLabel })}
        </p>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {t('companion.activityCapabilitiesTitle')}
        </h3>
        <ul className="mt-2.5 space-y-2">
          <li className="flex items-center gap-2.5 text-[12.5px]">
            <MessageSquareText className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="min-w-0 flex-1 text-foreground/85">{t('companion.capThread')}</span>
            <span className="shrink-0 rounded-full bg-violet-tint px-2 py-0.5 text-[10.5px] font-medium text-accent-strong">
              {t('companion.capThreadStatus')}
            </span>
          </li>
          <li className="flex items-center gap-2.5 text-[12.5px]">
            <Paperclip className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="min-w-0 flex-1 text-foreground/85">{t('companion.capInquiry')}</span>
            <span
              className={cn(
                'shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-medium',
                attached ? 'bg-violet-tint text-accent-strong' : 'bg-surface-muted text-muted-foreground'
              )}
            >
              {attached ? t('companion.capAttached') : t('companion.capNotAttached')}
            </span>
          </li>
          <li className="flex items-center gap-2.5 text-[12.5px]">
            <Globe2 className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="min-w-0 flex-1 text-foreground/85">{t('companion.capTools')}</span>
            <span className="shrink-0 rounded-full bg-surface-muted px-2 py-0.5 text-[10.5px] font-medium text-muted-foreground">
              {t('companion.capToolsStatus')}
            </span>
          </li>
          <li className="flex items-center gap-2.5 text-[12.5px]">
            <History className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="min-w-0 flex-1 text-foreground/85">{t('companion.capMemory')}</span>
            <span className="shrink-0 rounded-full bg-surface-muted px-2 py-0.5 text-[10.5px] font-medium text-muted-foreground">
              {t('companion.capMemoryStatus')}
            </span>
          </li>
        </ul>
      </div>

      <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">
        {t('companion.activityFootnote')}
      </p>
    </section>
  )
}
