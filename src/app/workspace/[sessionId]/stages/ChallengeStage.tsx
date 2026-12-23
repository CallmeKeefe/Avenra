'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type LearningSession } from '@/types/session'

interface ChallengeStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['challenge']>) => void
  onComplete: () => void
}

export default function ChallengeStage({ session, onUpdate, onComplete }: ChallengeStageProps) {
  const { t } = useTranslation()
  const [counterarguments, setCounterarguments] = useState(session.challenge.counterarguments?.join('\n') || '')
  const [alternatives, setAlternatives] = useState(session.challenge.alternativeExplanations?.join('\n') || '')

  const isValid = counterarguments.trim() || alternatives.trim()

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('challenge.title')}</h2>
        <p className="text-secondary mb-4">{t('challenge.description')}</p>
      </div>

      <div className="space-y-4">
        {/* Counterarguments */}
        <div>
          <label htmlFor="counterarguments" className="block text-sm font-medium mb-1.5">
            {t('challenge.counterarguments')}
          </label>
          <textarea
            id="counterarguments"
            value={counterarguments}
            onChange={(e) => {
              setCounterarguments(e.target.value)
              onUpdate({ counterarguments: e.target.value.split('\n').filter(c => c.trim()) })
            }}
            placeholder={t('challenge.counterargumentsPlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={4}
          />
        </div>

        {/* Alternative Explanations */}
        <div>
          <label htmlFor="alternatives" className="block text-sm font-medium mb-1.5">
            {t('challenge.alternatives')}
          </label>
          <textarea
            id="alternatives"
            value={alternatives}
            onChange={(e) => {
              setAlternatives(e.target.value)
              onUpdate({ alternativeExplanations: e.target.value.split('\n').filter(a => a.trim()) })
            }}
            placeholder={t('challenge.alternativesPlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={3}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={handleContinue}
          disabled={!isValid}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {t('buttons.continue')}
        </button>
      </div>
    </section>
  )
}