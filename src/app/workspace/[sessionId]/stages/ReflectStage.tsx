'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type LearningSession } from '@/types/session'

interface ReflectStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['reflect']>) => void
  onComplete: () => void
}

export default function ReflectStage({ session, onUpdate, onComplete }: ReflectStageProps) {
  const { t } = useTranslation()
  const [keyInsights, setKeyInsights] = useState(
    session.reflect.keyInsights?.join('\n') || ''
  )
  const [transferOpportunities, setTransferOpportunities] = useState(
    session.reflect.transferOpportunities?.join('\n') || ''
  )

  const isValid = keyInsights.trim() || transferOpportunities.trim()

  const handleFinish = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('reflect.title')}</h2>
        <p className="text-secondary mb-4">{t('reflect.description')}</p>
      </div>

      <div className="space-y-4">
        {/* Key Insights */}
        <div>
          <label htmlFor="keyInsights" className="block text-sm font-medium mb-1.5">
            {t('reflect.keyInsights')}
          </label>
          <textarea
            id="keyInsights"
            value={keyInsights}
            onChange={(e) => {
              setKeyInsights(e.target.value)
              onUpdate({ keyInsights: e.target.value.split('\n').filter(i => i.trim()) })
            }}
            placeholder={t('reflect.keyInsightsPlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={4}
          />
        </div>

        {/* Transfer Opportunities */}
        <div>
          <label htmlFor="transferOpportunities" className="block text-sm font-medium mb-1.5">
            {t('reflect.transferOpportunities')}
          </label>
          <textarea
            id="transferOpportunities"
            value={transferOpportunities}
            onChange={(e) => {
              setTransferOpportunities(e.target.value)
              onUpdate({ transferOpportunities: e.target.value.split('\n').filter(t => t.trim()) })
            }}
            placeholder={t('reflect.transferOpportunitiesPlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={3}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={handleFinish}
          disabled={!isValid}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {t('buttons.finish')}
        </button>
      </div>
    </section>
  )
}