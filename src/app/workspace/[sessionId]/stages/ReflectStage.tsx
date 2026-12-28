'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type LearningSession, type ReflectionComparison } from '@/types/session'

interface ReflectStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['reflect'] & ReflectionComparison>) => void
  onComplete: () => void
}

export default function ReflectStage({ session, onUpdate, onComplete }: ReflectStageProps) {
  const { t } = useTranslation()

  // Initialize comparison data from ThinkStage initial data
  const [comparison, setComparison] = useState<ReflectionComparison>({
    initialPosition: session.think.initialPosition,
    initialRationale: session.think.rationale,
    initialConfidence: session.think.confidence,
    finalPosition: session.reflect.finalPosition,
    finalRationale: session.reflect.finalRationale,
    finalConfidence: session.reflect.finalConfidence,
  })

  // Sync comparison state with session data when it changes
  useEffect(() => {
    setComparison(prev => ({
      initialPosition: session.think.initialPosition,
      initialRationale: session.think.rationale,
      initialConfidence: session.think.confidence,
      finalPosition: session.reflect.finalPosition,
      finalRationale: session.reflect.finalRationale,
      finalConfidence: session.reflect.finalConfidence,
    }))
  }, [session.think.initialPosition, session.think.rationale, session.think.confidence,
    session.reflect.finalPosition, session.reflect.finalRationale, session.reflect.finalConfidence])

  const hasKeyInsights = comparison.keyInsights && comparison.keyInsights.length > 0
  const hasTransferOpportunities = comparison.transferOpportunities && comparison.transferOpportunities.length > 0
  const hasFinalPosition = typeof comparison.finalPosition === 'string' && comparison.finalPosition.trim().length > 0
  const hasFinalRationale = typeof comparison.finalRationale === 'string' && comparison.finalRationale.trim().length > 0

  const isValid = hasKeyInsights || hasTransferOpportunities || hasFinalPosition || hasFinalRationale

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
            value={comparison.keyInsights || ''}
            onChange={(e) => {
              const val = e.target.value.split('\n').filter(i => i.trim())
              setComparison(prev => ({ ...prev, keyInsights: val }))
              onUpdate?.({ keyInsights: val })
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
            value={comparison.transferOpportunities || ''}
            onChange={(e) => {
              const val = e.target.value.split('\n').filter(t => t.trim())
              setComparison(prev => ({ ...prev, transferOpportunities: val }))
              onUpdate?.({ transferOpportunities: val })
            }}
            placeholder={t('reflect.transferOpportunitiesPlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={3}
          />
        </div>
      </div>

      <div className="rounded-lg bg-subtle p-4 mb-4">
        <h3 className="mb-3 text-sm font-medium text-accent">{t('reflect.comparisonTitle')}</h3>
        <div className="space-y-3">
          {/* Initial Position */}
          <div>
            <p className="text-xs text-secondary mb-1">{t('reflect.initialPositionUnchanged')}</p>
            <div className="text-sm">
              <strong>{t('reflect.finalPositionInitial')}</strong>:
              <span className="break-all">{comparison.initialPosition || '—'}</span>
            </div>
          </div>

          {/* Position Change */}
          <div>
            <p className="text-xs text-secondary mb-1">Changed</p>
            {comparison.initialPosition && comparison.finalPosition && comparison.initialPosition !== comparison.finalPosition ? (
              <>
                {t('reflect.positionChanged')}:
                <span className="font-medium break-all">{comparison.initialPosition}</span>
                →
                <span className="font-medium break-all">{comparison.finalPosition}</span>
              </>
            ) : (
              <span className="text-secondary break-all">{t('reflect.nothingChanged')}</span>
            )}
          </div>

          {/* Initial Rationale */}
          <div>
            <p className="text-xs text-secondary mb-1">{t('reflect.finalRationaleInitial')}</p>
            <div className="text-sm break-all">{comparison.initialRationale || '—'}</div>
          </div>

          {/* Rationale Change */}
          <div>
            <p className="text-xs text-secondary mb-1">Changed</p>
            {comparison.initialRationale && comparison.finalRationale && comparison.initialRationale !== comparison.finalRationale ? (
              <>
                <span className="font-medium break-all">{comparison.initialRationale}</span>
                →
                <span className="font-medium break-all">{comparison.finalRationale}</span>
              </>
            ) : (
              <span className="text-secondary break-all">{t('reflect.nothingChanged')}</span>
            )}
          </div>

          {/* Initial Confidence */}
          <div>
            <p className="text-xs text-secondary mb-1">{t('reflect.finalConfidenceInitial')}</p>
            <div className="text-sm">
              {comparison.initialConfidence ? (
                <>
                  <strong>{comparison.initialConfidence}</strong>
                  {comparison.initialConfidence < 33 ? ' (' + t('confidence.low') + ')' : ''}
                  {comparison.initialConfidence >= 33 && comparison.initialConfidence < 67 ? ' (' + t('confidence.medium') + ')' : ''}
                  {comparison.initialConfidence >= 67 ? ' (' + t('confidence.high') + ')' : ''}
                </>
              ) : (
                '—'
              )
            }
          </div>

          {/* Confidence Change */}
          <div>
            <p className="text-xs text-secondary mb-1">Changed</p>
            {comparison.initialConfidence !== comparison.finalConfidence ? (
              <>
                <span className="font-medium">{comparison.initialConfidence || '—'} → {comparison.finalConfidence || '—'}</span>
              </>
            ) : (
              <span className="text-secondary">—</span>
            )}
          </div>
        </div>
      </div>

        {/* Key Insights */}
        <div>
          <label htmlFor="keyInsights" className="block text-sm font-medium mb-1.5">
            {t('reflect.keyInsights')}
          </label>
          <textarea
            id="keyInsights"
            value={comparison.keyInsights || ''}
            onChange={(e) => {
              const val = e.target.value.split('\n').filter(i => i.trim())
              setComparison(prev => ({ ...prev, keyInsights: val }))
              onUpdate?.({ keyInsights: val })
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
            value={comparison.transferOpportunities || ''}
            onChange={(e) => {
              const val = e.target.value.split('\n').filter(t => t.trim())
              setComparison(prev => ({ ...prev, transferOpportunities: val }))
              onUpdate?.({ transferOpportunities: val })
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