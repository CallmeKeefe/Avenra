'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { ShieldCheck } from 'lucide-react'

export default function PrivacyPage() {
  const { t } = useTranslation()

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="mb-4 text-2xl font-bold">{t('privacy.title')}</h1>
      <p className="mb-6 text-muted-foreground">{t('privacy.description')}</p>

      <div className="rounded-lg border p-6 mb-6">
        <h2 className="text-lg font-medium mb-3">{t('privacy.status')}</h2>
        <p className="text-muted-foreground">{t('privacy.preview_note')}</p>
      </div>

      <div className="space-y-3">
        <div className="p-4 rounded border">
          <h3 className="font-medium">Data Collection</h3>
          <p className="text-sm text-muted-foreground mt-1">Minimal data collection, local-first storage</p>
        </div>
        <div className="p-4 rounded border">
          <h3 className="font-medium">Privacy by Design</h3>
          <p className="text-sm text-muted-foreground mt-1">No analytics, no third-party trackers</p>
        </div>
      </div>
    </section>
  )
}