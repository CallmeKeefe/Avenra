'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { SlidersHorizontal } from 'lucide-react'

export default function PersonalisePage() {
  const { t } = useTranslation()

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="mb-4 text-2xl font-bold">{t('personalise.title')}</h1>
      <p className="mb-6 text-muted-foreground">{t('personalise.description')}</p>

      <div className="rounded-lg border p-6 mb-6">
        <h2 className="text-lg font-medium mb-3">{t('personalise.status')}</h2>
        <p className="text-muted-foreground">{t('personalise.preview_note')}</p>
      </div>

      <div className="space-y-3">
        <div className="p-4 rounded border">
          <h3 className="font-medium">Theme Preference</h3>
          <p className="text-sm text-muted-foreground mt-1">Choose your preferred theme</p>
        </div>
        <div className="p-4 rounded border">
          <h3 className="font-medium">Font Size</h3>
          <p className="text-sm text-muted-foreground mt-1">Adjust text size for readability</p>
        </div>
      </div>
    </section>
  )
}