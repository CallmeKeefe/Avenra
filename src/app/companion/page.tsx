'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { VoiceControls } from '@/components/VoiceControls'

export default function CompanionPage() {
  const { t } = useTranslation()

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="mb-4 text-2xl font-bold">{t('companion.title')}</h1>
      <p className="mb-6 text-muted-foreground">{t('companion.description')}</p>

      <div className="rounded-lg border p-6 mb-6">
        <h2 className="text-lg font-medium mb-3">{t('companion.status')}</h2>
        <p className="text-muted-foreground">{t('companion.unavailable')}</p>
      </div>

      <div className="flex gap-3">
        <Button variant="primary" onClick={() => {}}>
          {t('buttons.start')}
        </Button>
        <Button variant="secondary" onClick={() => {}} disabled>
          {t('buttons.continue')}
        </Button>
      </div>

      <VoiceControls />
    </section>
  )
}