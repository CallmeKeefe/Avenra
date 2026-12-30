'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { Boxes, Database, HardDrive } from 'lucide-react'

export default function ModelsPage() {
  const { t } = useTranslation()

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="mb-4 text-2xl font-bold">{t('models.title')}</h1>
      <p className="mb-6 text-muted-foreground">{t('models.description')}</p>

      <div className="rounded-lg border p-6 mb-6">
        <h2 className="text-lg font-medium mb-3">{t('models.available')}</h2>
        <p className="text-muted-foreground">{t('models.preview_note')}</p>
      </div>

      <div className="space-y-3">
        <div className="p-4 rounded border">
          <h3 className="font-medium flex items-center gap-2">
            <Boxes className="h-4 w-4" />
            Cloud Models
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Ollama, Hugging Face, and other providers</p>
        </div>
        <div className="p-4 rounded border">
          <h3 className="font-medium flex items-center gap-2">
            <Database className="h-4 w-4" />
            Local Models
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Models stored on your device</p>
        </div>
        <div className="p-4 rounded border">
          <h3 className="font-medium flex items-center gap-2">
            <HardDrive className="h-4 w-4" />
            Connectors
          </h3>
          <p className="text-sm text-muted-foreground mt-1">Custom model integrations</p>
        </div>
      </div>
    </section>
  )
}