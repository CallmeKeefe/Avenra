'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface ConfidenceMeterProps {
  initial: number | ''
  final: number | ''
  className?: string
}

function ScaleRow({
  label,
  value,
  tone,
}: {
  label: string
  value: number | ''
  tone: 'violet' | 'teal'
}) {
  const { t } = useTranslation()
  const numeric = typeof value === 'number' ? Math.min(100, Math.max(0, value)) : null

  return (
    <div className="flex items-center gap-3">
      <span className="w-[8.75rem] shrink-0 text-[12.5px] font-medium leading-tight text-muted-foreground sm:w-[11rem]">
        {label}
      </span>
      <div
        className="relative h-2 flex-1 overflow-hidden rounded-full bg-surface-muted"
        role="img"
        aria-label={numeric === null ? `${label}: ${t('reflectPage.noConfidence')}` : `${label}: ${numeric} / 100`}
      >
        {numeric !== null ? (
          <span
            className={cn(
              'absolute inset-y-0 left-0 rounded-full transition-[width] duration-500',
              tone === 'violet' ? 'bg-accent' : 'bg-teal'
            )}
            style={{ width: `${numeric}%` }}
          />
        ) : null}
      </div>
      <span className="w-16 shrink-0 text-right">
        {numeric !== null ? (
          <span className="font-serif text-[18px] leading-none tabular-nums text-foreground">{numeric}</span>
        ) : (
          <span className="text-[11.5px] leading-tight text-muted-foreground">{t('reflectPage.noConfidence')}</span>
        )}
      </span>
    </div>
  )
}

/**
 * Compares the confidence recorded in Think with the final confidence recorded
 * in Reflect. Renders nothing when neither value exists, so it never implies
 * data the learner did not enter.
 */
export function ConfidenceMeter({ initial, final, className }: ConfidenceMeterProps) {
  const { t } = useTranslation()
  const hasInitial = typeof initial === 'number'
  const hasFinal = typeof final === 'number'

  if (!hasInitial && !hasFinal) return null

  const delta = hasInitial && hasFinal ? final - initial : null
  const deltaLabel =
    delta === null
      ? null
      : delta === 0
        ? t('reflectPage.confidenceSame')
        : t('reflectPage.confidenceChange', { delta: `${delta > 0 ? '+' : ''}${delta}` })

  return (
    <div className={cn('border-t border-border bg-violet-tint/40 px-5 py-5 sm:px-7', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {t('reflectPage.confidenceTitle')}
        </h3>
        {deltaLabel ? (
          <span
            className={cn(
              'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium',
              delta !== null && delta > 0
                ? 'border-[hsl(var(--evidence-supported-border))] bg-teal-tint text-teal'
                : delta !== null && delta < 0
                  ? 'border-[hsl(var(--evidence-mixed-border))] bg-[hsl(var(--evidence-mixed-bg))] text-[hsl(var(--evidence-mixed-text))]'
                  : 'border-border bg-surface text-muted-foreground'
            )}
          >
            {deltaLabel}
          </span>
        ) : null}
      </div>
      <div className="mt-4 grid gap-3">
        <ScaleRow label={t('reflectPage.initialConfidence')} value={initial} tone="violet" />
        <ScaleRow label={t('reflectPage.finalConfidenceLabel')} value={final} tone="teal" />
      </div>
    </div>
  )
}
