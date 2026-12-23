'use client'

import { Check } from 'lucide-react'
import { EVIDENCE_LABEL_CLASS } from '@/lib/evidence'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import { EVIDENCE_LABELS, type EvidenceLabel } from '@/types/session'

interface EvidenceLabelPickerProps {
  value?: EvidenceLabel
  onChange: (label: EvidenceLabel) => void
  labelId: string
  describedBy?: string
  compact?: boolean
}

export function EvidenceLabelPicker({
  value,
  onChange,
  labelId,
  describedBy,
  compact = false,
}: EvidenceLabelPickerProps) {
  const { t } = useTranslation()

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      aria-describedby={describedBy}
      className={cn('grid gap-3', compact ? 'grid-cols-1' : 'sm:grid-cols-2')}
    >
      {EVIDENCE_LABELS.map((label) => {
        const selected = value === label
        return (
          <button
            key={label}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(label)}
            className={cn(
              'flex items-start gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              selected
                ? cn('shadow-soft', EVIDENCE_LABEL_CLASS[label])
                : 'border-border bg-surface hover:border-border-strong hover:bg-surface-muted'
            )}
          >
            <span
              className={cn(
                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                selected ? 'border-current' : 'border-border-strong text-transparent'
              )}
              aria-hidden="true"
            >
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold">{t(`verify.labels.${label}.title`)}</span>
              <span className={cn('mt-1 block text-sm leading-relaxed', selected ? '' : 'text-muted-foreground')}>
                {t(`verify.labels.${label}.description`)}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
