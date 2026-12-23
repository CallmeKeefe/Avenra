'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type LearningSession } from '@/types/session'

interface AttemptStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['attempt']>) => void
  onComplete: () => void
}

export default function AttemptStage({ session, onUpdate, onComplete }: AttemptStageProps) {
  const { t } = useTranslation()
  const [attempt, setAttempt] = useState(session.attempt.attempt || '')
  const [uncertainty, setUncertainty] = useState(session.attempt.uncertainty || '')

  const isValid = attempt.trim()

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('attempt.title')}</h2>
        <p className="text-secondary mb-4">{t('attempt.description')}</p>
      </div>

      <div className="space-y-4">
        {/* Attempt */}
        <div>
          <label htmlFor="attempt" className="block text-sm font-medium mb-1.5">
            {t('attempt.attempt')}
          </label>
          <textarea
            id="attempt"
            value={attempt}
            onChange={(e) => {
              setAttempt(e.target.value)
              onUpdate({ attempt: e.target.value })
            }}
            placeholder={t('attempt.attemptPlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={5}
          />
        </div>

        {/* Uncertainty */}
        <div>
          <label htmlFor="uncertainty" className="block text-sm font-medium mb-1.5">
            {t('attempt.uncertainty')}
          </label>
          <textarea
            id="uncertainty"
            value={uncertainty}
            onChange={(e) => {
              setUncertainty(e.target.value)
              onUpdate({ uncertainty: e.target.value })
            }}
            placeholder={t('attempt.uncertaintyPlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={2}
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