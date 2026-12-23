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
  const percent = value === '' ? 0 : value

  return (
    <div className="rounded-[14px] border border-border bg-surface p-4 shadow-[0_1px_0_0_hsl(var(--border)/0.5)] sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-end gap-3">
          <span
            className="font-serif text-[2.9rem] leading-[0.85] tabular-nums text-foreground"
            aria-hidden="true"
          >
            {value === '' ? '—' : value}
          </span>
          <div className="pb-0.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground" aria-hidden="true">
              / 100
            </p>
            <p
              className={cn(
                'mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium',
                value === ''
                  ? 'bg-surface-muted text-muted-foreground'
                  : 'bg-violet-tint text-accent-strong'
              )}
              aria-hidden="true"
            >
              {band}
            </p>
          </div>
        </div>
        <label className="flex items-center">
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
            className="h-11 w-[4.9rem] rounded-[10px] border border-border bg-surface px-2.5 text-right font-serif text-[22px] leading-none text-foreground placeholder:font-sans placeholder:text-[13px] placeholder:text-muted-foreground/65 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
        className="confidence-range mt-5"
        style={{
          background: `linear-gradient(to right, hsl(var(--accent)) ${percent}%, hsl(var(--border)) ${percent}%)`,
        }}
      />
      <div
        className="mt-2.5 flex justify-between text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground"
        aria-hidden="true"
      >
        <span>0 · {t('confidence.low')}</span>
        <span>50 · {t('confidence.medium')}</span>
        <span>100 · {t('confidence.high')}</span>
      </div>
    </div>
  )
}
