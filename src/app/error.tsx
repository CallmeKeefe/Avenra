'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import AppShell from '@/components/AppShell'
import { Button, buttonStyles } from '@/components/Button'
import { useTranslation } from '@/lib/i18n/use-translation'

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const { t } = useTranslation()

  useEffect(() => {
    console.error('[v0] Route error:', error)
  }, [error])

  return (
    <AppShell>
      <div className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="text-balance text-3xl leading-tight text-foreground">
          {t('errors.errorBoundaryTitle')}
        </h1>
        <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
          {t('errors.errorBoundaryBody')}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={() => reset()}>
            {t('errors.tryAgain')}
          </Button>
          <Link href="/" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
            {t('errors.backHome')}
          </Link>
        </div>
      </div>
    </AppShell>
  )
}
