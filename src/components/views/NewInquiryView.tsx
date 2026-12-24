'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
import { InquiryDesk } from '@/components/InquiryDesk'
import { PageHeader } from '@/components/PageHeader'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { useTranslation } from '@/lib/i18n/use-translation'

export default function NewInquiryView() {
  const { t } = useTranslation()

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1120px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start lg:gap-14">
          <div className="lg:sticky lg:top-10">
            <PageHeader
              eyebrow={t('newInquiry.eyebrow')}
              title={t('newInquiry.title')}
              description={t('newInquiry.lead')}
            />
            <TemporaryNotice className="mt-8 max-w-md" />
            <Link
              href="/"
              className={buttonStyles({ variant: 'quiet', size: 'sm', className: 'mt-6 -ml-2' })}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t('newInquiry.backToOverview')}
            </Link>
          </div>

          <InquiryDesk detailed className="rise rise-1" />
        </div>
      </div>
    </AppShell>
  )
}
