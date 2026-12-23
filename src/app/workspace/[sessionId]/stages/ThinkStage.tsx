'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type LearningSession } from '@/types/session'

interface ThinkStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['think']>) => void
  onComplete: () => void
}

export default function ThinkStage({ session, onUpdate, onComplete }: ThinkStageProps) {
  const { t } = useTranslation()
  const [position, setPosition] = useState(session.think.initialPosition || '')
  const [rationale, setRationale] = useState(session.think.rationale || '')
  const [confidence, setConfidence] = useState<number | ''>(session.think.confidence || '')
  const [changeMindEvidence, setChangeMindEvidence] = useState(session.think.whatWouldChangeMind || '')

  const isValid = position.trim()

  const handleConfidenceChange = (value: number | '') => {
    setConfidence(value)
    onUpdate({ confidence: value })
  }

  const handleConfidenceInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    const num = parseInt(val, 10)
    if (!isNaN(num) && num >= 0 && num <= 100) {
      handleConfidenceChange(num)
    } else if (val === '') {
      handleConfidenceChange('')
    }
  }

  const getConfidenceLabel = (value: number | '') => {
    if (value === '') return ''
    if (value < 33) return t('confidence.low')
    if (value < 67) return t('confidence.medium')
    return t('confidence.high')
  }

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('think.title')}</h2>
        <p className="text-secondary mb-4">{t('think.description')}</p>
      </div>

      <div className="space-y-4">
        {/* Initial Position */}
        <div>
          <label htmlFor="position" className="block text-sm font-medium mb-1.5">
            {t('think.position')}
          </label>
          <textarea
            id="position"
            value={position}
            onChange={(e) => {
              setPosition(e.target.value)
              onUpdate({ initialPosition: e.target.value })
            }}
            placeholder={t('think.positionPlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={3}
          />
        </div>

        {/* Rationale */}
        <div>
          <label htmlFor="rationale" className="block text-sm font-medium mb-1.5">
            {t('think.rationale')}
          </label>
          <textarea
            id="rationale"
            value={rationale}
            onChange={(e) => {
              setRationale(e.target.value)
              onUpdate({ rationale: e.target.value })
            }}
            placeholder={t('think.rationalePlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={3}
          />
        </div>

        {/* Confidence Selector */}
        <div>
          <label htmlFor="confidence" className="block text-sm font-medium mb-1.5">
            {t('think.confidence')}
          </label>
          <div className="flex items-center gap-3">
            <input
              id="confidence"
              type="number"
              value={confidence}
              onChange={handleConfidenceInput}
              placeholder="0-100"
              min={0}
              max={100}
              className="w-24 rounded-md bg-subtle border border-border px-3 py-2 text-foreground text-right focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <span className="text-sm text-secondary">
              {getConfidenceLabel(confidence)}
            </span>
          </div>
        </div>

        {/* What Would Change Mind */}
        <div>
          <label htmlFor="changeMindEvidence" className="block text-sm font-medium mb-1.5">
            {t('think.evidenceForChange')}
          </label>
          <textarea
            id="changeMindEvidence"
            value={changeMindEvidence}
            onChange={(e) => {
              setChangeMindEvidence(e.target.value)
              onUpdate({ whatWouldChangeMind: e.target.value })
            }}
            placeholder={t('think.evidenceForChangePlaceholder')}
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