'use client'

import Link from 'next/link'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
import { useTranslation } from '@/lib/i18n/use-translation'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <AppShell>
      <div className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <p className="font-serif text-6xl leading-none text-accent-strong" aria-hidden="true">
          404
        </p>
        <h1 className="mt-5 text-balance text-3xl leading-tight text-foreground">
          {t('errors.notFoundTitle')}
        </h1>
        <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
          {t('errors.notFoundBody')}
        </p>
        <Link href="/" className={buttonStyles({ variant: 'primary', size: 'lg', className: 'mt-7' })}>
          {t('errors.backHome')}
        </Link>
      </div>
    </AppShell>
  )
}
