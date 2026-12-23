'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type LearningSession } from '@/types/session'

interface EncounterStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['encounter']>) => void
  onComplete: () => void
}

export default function EncounterStage({ session, onUpdate, onComplete }: EncounterStageProps) {
  const { t } = useTranslation()
  const [topic, setTopic] = useState(session.encounter.topic || '')
  const [question, setQuestion] = useState(session.encounter.question || '')
  const [claim, setClaim] = useState(session.encounter.claim || '')
  const [source, setSource] = useState(session.encounter.source || '')

  const isValid = topic.trim() || question.trim() || claim.trim()

  const handleUpdate = (field: keyof typeof session.encounter, value: string) => {
    onUpdate({ [field]: value })
  }

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('encounter.title')}</h2>
        <p className="text-secondary mb-4">{t('encounter.description')}</p>
      </div>

      <div className="space-y-4">
        {/* Topic/Question Input */}
        <div>
          <label htmlFor="topic" className="block text-sm font-medium mb-1.5">
            {t('encounter.label')}
          </label>
          <textarea
            id="topic"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value)
              handleUpdate('topic', e.target.value)
            }}
            placeholder={t('encounter.placeholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={3}
          />
        </div>

        {/* Optional Claim Input */}
        <div>
          <label htmlFor="claim" className="block text-sm font-medium mb-1.5">
            {t('encounter.claim') || 'Claim (optional)'}
          </label>
          <input
            id="claim"
            type="text"
            value={claim}
            onChange={(e) => {
              setClaim(e.target.value)
              handleUpdate('claim', e.target.value)
            }}
            placeholder="Or paste a specific claim..."
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Optional Source */}
        <div>
          <label htmlFor="source" className="block text-sm font-medium mb-1.5">
            {t('encounter.source')}
          </label>
          <input
            id="source"
            type="text"
            value={source}
            onChange={(e) => {
              setSource(e.target.value)
              handleUpdate('source', e.target.value)
            }}
            placeholder={t('encounter.sourcePlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* Action Buttons */}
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