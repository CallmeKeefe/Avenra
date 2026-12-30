'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { Textarea } from '@/components/Textarea'
import { ConfidenceSelector } from '@/components/ConfidenceSelector'
import { Brain, Save, Sparkles } from 'lucide-react'

export default function ThinkPage() {
  const { t } = useTranslation()
  const [position, setPosition] = useState('')
  const [rationale, setRationale] = useState('')
  const [confidence, setConfidence] = useState<number | ''>('')
  const [evidenceForChange, setEvidenceForChange] = useState('')

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Brain className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">{t('think.title')}</h1>
      </div>

      <p className="text-muted-foreground mb-6">{t('think.description')}</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">{t('think.position')}</label>
          <Textarea
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder={t('think.positionPlaceholder')}
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">{t('think.rationale')}</label>
          <Textarea
            value={rationale}
            onChange={(e) => setRationale(e.target.value)}
            placeholder={t('think.rationalePlaceholder')}
            rows={4}
          />
        </div>

        <ConfidenceSelector
          value={confidence}
          onChange={setConfidence}
        />

        <div>
          <label className="block text-sm font-medium mb-2">{t('think.evidenceForChangeLabel')}</label>
          <Textarea
            value={evidenceForChange}
            onChange={(e) => setEvidenceForChange(e.target.value)}
            placeholder={t('think.evidenceForChangePlaceholder')}
            rows={3}
          />
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <Button variant="primary" size="lg">
          <Save className="h-4 w-4 mr-2" />
          Save Position
        </Button>
        <Button variant="secondary" size="lg">
          <Sparkles className="h-4 w-4 mr-2" />
          Get AI Questions
        </Button>
      </div>
    </section>
  )
}