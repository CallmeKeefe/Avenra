'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
import { InquiryForm } from '@/components/InquiryForm'
import { PageHeader } from '@/components/PageHeader'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { useTranslation } from '@/lib/i18n/use-translation'

export default function NewInquiryView() {
  const { t } = useTranslation()

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-3xl px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
        <PageHeader
          eyebrow={t('newInquiry.eyebrow')}
          title={t('newInquiry.title')}
          description={t('newInquiry.lead')}
        />

        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden translate-x-3 translate-y-3 rounded-[2rem] bg-sand sm:block"
          />
          <div className="relative rounded-[2rem] border border-border bg-surface p-6 shadow-lift sm:p-8">
            <InquiryForm detailed />
          </div>
        </div>

        <TemporaryNotice className="mt-6" />

        <Link
          href="/"
          className={buttonStyles({ variant: 'quiet', size: 'sm', className: 'mt-6 -ml-2' })}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('newInquiry.backToOverview')}
        </Link>
      </div>
    </AppShell>
  )
}
