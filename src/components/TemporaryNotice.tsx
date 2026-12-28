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
          'flex items-start gap-2 text-[12.5px] leading-relaxed text-muted-foreground',
          className
        )}
      >
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
        <span>{t('common.temporaryNote')}</span>
      </p>
    )
  }

  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 border-t border-border pt-4 text-[13px] leading-relaxed text-muted-foreground',
        className
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
      <p className="mb-0">
        <span className="font-medium text-foreground">{title ?? t('common.temporary')}.</span>{' '}
        {t('common.temporaryNote')}
      </p>
    </div>
  )
}
