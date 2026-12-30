'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { Mic, Camera, ScreenShare, Square } from 'lucide-react'

export default function LivePage() {
  const { t } = useTranslation()

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="mb-4 text-2xl font-bold">{t('live.title')}</h1>
      <p className="mb-6 text-muted-foreground">{t('live.description')}</p>

      <div className="rounded-lg border p-6 mb-6">
        <h2 className="text-lg font-medium mb-3">{t('live.status_preview')}</h2>
        <p className="text-muted-foreground">{t('live.preview_note')}</p>
      </div>

      <div className="grid gap-3">
        <Button variant="primary" className="w-full justify-start">
          <Mic className="mr-2 h-4 w-4" />
          Enable Microphone
        </Button>
        <Button variant="secondary" className="w-full justify-start">
          <Camera className="mr-2 h-4 w-4" />
          Enable Camera
        </Button>
        <Button variant="secondary" className="w-full justify-start">
          <ScreenShare className="mr-2 h-4 w-4" />
          Start Screen Share
        </Button>
      </div>
    </section>
  )
}