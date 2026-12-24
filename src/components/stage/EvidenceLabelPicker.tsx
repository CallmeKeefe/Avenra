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
      className={cn('grid gap-2.5', compact ? 'grid-cols-1' : 'sm:grid-cols-2')}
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
              'group flex flex-col rounded-[14px] border p-4 text-left transition-[background-color,border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              selected
                ? cn('shadow-paper', EVIDENCE_LABEL_CLASS[label])
                : 'border-border bg-surface hover:border-border-strong hover:bg-surface-muted'
            )}
          >
            <span className="flex items-start justify-between gap-3">
              <span className="text-[13.5px] font-semibold leading-snug">
                {t(`verify.labels.${label}.title`)}
              </span>
              <span
                className={cn(
                  'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                  selected
                    ? 'border-current'
                    : 'border-border-strong text-transparent group-hover:border-muted-foreground'
                )}
                aria-hidden="true"
              >
                <Check className="h-3 w-3" />
              </span>
            </span>
            <span
              className={cn(
                'mt-1.5 block text-[12.5px] leading-relaxed',
                selected ? 'opacity-90' : 'text-muted-foreground'
              )}
            >
              {t(`verify.labels.${label}.description`)}
            </span>
          </button>
        )
      })}
    </div>
  )
}
