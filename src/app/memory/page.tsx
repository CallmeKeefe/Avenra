'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { Database } from 'lucide-react'

export default function MemoryPage() {
  const { t } = useTranslation()

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="mb-4 text-2xl font-bold">{t('memory.title')}</h1>
      <p className="mb-6 text-muted-foreground">{t('memory.description')}</p>

      <div className="rounded-lg border p-6 mb-6">
        <h2 className="text-lg font-medium mb-3">{t('memory.status')}</h2>
        <p className="text-muted-foreground">{t('memory.unavailable')}</p>
      </div>

      <div className="flex gap-3">
        <Button variant="primary" onClick={() => {}}>
          <Database className="mr-2 h-4 w-4" />
          Enable Memory
        </Button>
        <Button variant="secondary" onClick={() => {}} disabled>
          View Sessions
        </Button>
      </div>
    </section>
  )
}