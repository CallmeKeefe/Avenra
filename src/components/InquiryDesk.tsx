'use client'

import { PenLine } from 'lucide-react'
import { InquiryForm } from '@/components/InquiryForm'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface InquiryDeskProps {
  detailed?: boolean
  className?: string
}

/**
 * The signature ink "inquiry desk": a dark writing surface stacked over two
 * paper sheets, holding the notebook-ruled inquiry field.
 */
export function InquiryDesk({ detailed = false, className }: InquiryDeskProps) {
  const { t } = useTranslation()

  return (
    <div className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden translate-x-2.5 translate-y-2.5 rounded-[26px] bg-sand sm:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden translate-x-[5px] translate-y-[5px] rounded-[26px] border border-border bg-violet-tint sm:block"
      />
      <div className="relative overflow-hidden rounded-[22px] bg-ink p-5 text-ink-foreground shadow-desk sm:rounded-[26px] sm:p-7">
        <p className="flex items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
          <PenLine className="h-3.5 w-3.5 text-[hsl(var(--stage-verify))]" aria-hidden="true" />
          {t('navigation.newInquiry')}
        </p>
        <InquiryForm detailed={detailed} tone="ink" className="mt-5" />
      </div>
    </div>
  )
}
