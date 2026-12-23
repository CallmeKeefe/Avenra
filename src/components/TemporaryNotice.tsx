'use client'

import { Info } from 'lucide-react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface TemporaryNoticeProps {
  className?: string
  compact?: boolean
  title?: string
}

export function TemporaryNotice({ className, compact = false, title }: TemporaryNoticeProps) {
  const { t } = useTranslation()

  if (compact) {
    return (
      <p
        role="note"
        className={cn(
          'flex items-start gap-2 text-xs leading-relaxed text-muted-foreground',
          className
        )}
      >
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{t('common.temporaryNote')}</span>
      </p>
    )
  }

  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 rounded-2xl border border-sand-deep bg-sand px-4 py-3.5 text-sm leading-relaxed text-foreground',
        className
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
      <div>
        <p className="font-medium">{title ?? t('common.temporary')}</p>
        <p className="mt-0.5 text-muted-foreground">{t('common.temporaryNote')}</p>
      </div>
    </div>
  )
}
