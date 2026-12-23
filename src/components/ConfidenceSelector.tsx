'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'

interface ConfidenceSelectorProps {
  value: number | ''
  onChange: (value: number | '') => void
}

export function ConfidenceSelector({ value, onChange }: ConfidenceSelectorProps) {
  const { t } = useTranslation()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    const num = parseInt(val, 10)
    if (!isNaN(num) && num >= 0 && num <= 100) {
      onChange(num)
    } else if (val === '') {
      onChange('')
    }
  }

  const getConfidenceLabel = (val: number | '') => {
    if (val === '') return ''
    if (val < 33) return t('confidence.low')
    if (val < 67) return t('confidence.medium')
    return t('confidence.high')
  }

  return (
    <div className="flex items-center gap-3">
      <input
        type="number"
        value={value}
        onChange={handleInputChange}
        placeholder="0-100"
        min={0}
        max={100}
        className="w-24 rounded-md bg-subtle border border-border px-3 py-2 text-foreground text-right focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <span className="text-sm text-secondary">
        {getConfidenceLabel(value)}
      </span>
    </div>
  )
}