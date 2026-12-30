'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { Badge } from '@/components/Badge'
import { Mic, Camera, ScreenShare, Square, AlertCircle } from 'lucide-react'

export default function LivePage() {
  const { t } = useTranslation()

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-4">
        <h1 className="text-2xl font-bold">{t('live.title')}</h1>
        <Badge variant="ink">Preview</Badge>
      </div>

      <p className="mb-6 text-muted-foreground">{t('live.description')}</p>

      <div className="rounded-lg border border-border bg-card p-6 mb-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
          <div>
            <h2 className="text-base font-medium mb-2">{t('live.status_preview')}</h2>
            <p className="text-muted-foreground text-sm">{t('live.preview_note')}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-3">
        <Button variant="primary" className="w-full justify-start" disabled>
          <Mic className="mr-2 h-4 w-4" />
          Enable Microphone
        </Button>
        <Button variant="secondary" className="w-full justify-start" disabled>
          <Camera className="mr-2 h-4 w-4" />
          Enable Camera
        </Button>
        <Button variant="secondary" className="w-full justify-start" disabled>
          <ScreenShare className="mr-2 h-4 w-4" />
          Start Screen Share
        </Button>
      </div>
    </section>
  )
}