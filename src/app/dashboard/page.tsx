'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { LayoutDashboard } from 'lucide-react'

export default function DashboardPage() {
  const { t } = useTranslation()

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="mb-4 text-2xl font-bold">{t('dashboard.title')}</h1>
      <p className="mb-6 text-muted-foreground">{t('dashboard.description')}</p>

      <div className="rounded-lg border p-6 mb-6">
        <h2 className="text-lg font-medium mb-3">{t('dashboard.status_preview')}</h2>
        <p className="text-muted-foreground">{t('dashboard.preview_note')}</p>
      </div>

      <Button variant="primary" className="w-full justify-start">
        <LayoutDashboard className="mr-2 h-4 w-4" />
        View Session History
      </Button>
    </section>
  )
}