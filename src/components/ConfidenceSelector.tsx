'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface ConfidenceSelectorProps {
  value: number | ''
  onChange: (value: number | '') => void
  id?: string
  describedBy?: string
}

export function ConfidenceSelector({ value, onChange, id, describedBy }: ConfidenceSelectorProps) {
  const { t } = useTranslation()

  const getBand = (val: number | ''): string => {
    if (val === '') return t('confidence.notSet')
    if (val < 34) return t('confidence.low')
    if (val < 67) return t('confidence.medium')
    return t('confidence.high')
  }

  const handleNumberChange = (raw: string) => {
    if (raw === '') {
      onChange('')
      return
    }
    const next = Number(raw)
    if (!Number.isNaN(next) && next >= 0 && next <= 100) {
      onChange(Math.round(next))
    }
  }

  const band = getBand(value)

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-3xl leading-none text-foreground" aria-hidden="true">
            {value === '' ? '—' : value}
          </span>
          <span className="text-sm text-muted-foreground">/ 100</span>
          <span
            className={cn(
              'ml-2 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
              value === ''
                ? 'border-border bg-surface-muted text-muted-foreground'
                : 'border-border-strong bg-violet-tint text-accent-strong'
            )}
          >
            {band}
          </span>
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="sr-only">{t('confidence.label')}</span>
          <input
            id={id}
            type="number"
            inputMode="numeric"
            min={0}
            max={100}
            step={1}
            value={value}
            onChange={(event) => handleNumberChange(event.target.value)}
            placeholder="0–100"
            aria-describedby={describedBy}
            className="h-10 w-20 rounded-lg border border-border bg-surface px-3 py-2 text-right text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
        </label>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={value === '' ? 50 : value}
        onChange={(event) => onChange(Math.round(Number(event.target.value)))}
        aria-label={t('confidence.label')}
        aria-valuetext={t('confidence.valueLabel', { value: value === '' ? '—' : value, band })}
        className="mt-4 h-2 w-full cursor-pointer accent-accent"
      />
      <div className="mt-1.5 flex justify-between text-xs text-muted-foreground" aria-hidden="true">
        <span>0 · {t('confidence.low')}</span>
        <span>50 · {t('confidence.medium')}</span>
        <span>100 · {t('confidence.high')}</span>
      </div>
    </div>
  )
}
