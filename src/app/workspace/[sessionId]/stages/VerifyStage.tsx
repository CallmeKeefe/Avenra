'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type LearningSession, type EvidenceLabel } from '@/types/session'

interface VerifyStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['verify']>) => void
  onComplete: () => void
}

export default function VerifyStage({ session, onUpdate, onComplete }: VerifyStageProps) {
  const { t } = useTranslation()
  const [claimLabel, setClaimLabel] = useState<EvidenceLabel>(session.verify.claimLabel || 'Insufficient Evidence')
  const [sourcesVerified, setSourcesVerified] = useState(
    session.verify.sourcesVerified?.join('\n') || ''
  )

  const evidenceLabels: EvidenceLabel[] = ['Supported', 'Contradicted', 'Mixed/Contested', 'Insufficient Evidence']

  const labelToKey: Record<EvidenceLabel, string> = {
    'Supported': 'Supported',
    'Contradicted': 'Contradicted',
    'Mixed/Contested': 'MixedContested',
    'Insufficient Evidence': 'InsufficientEvidence',
  }

  const isValid = sourcesVerified.trim()

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('verify.title')}</h2>
        <p className="text-secondary mb-4">{t('verify.description')}</p>
      </div>

      <div className="space-y-4">
        {/* Evidence Label Selection */}
        <div>
          <label className="block text-sm font-medium mb-1.5">
            {t('verify.evidenceLabel')}
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {evidenceLabels.map((label) => (
              <button
                key={label}
                onClick={() => {
                  setClaimLabel(label)
                  onUpdate({ claimLabel: label })
                }}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                  claimLabel === label
                    ? 'bg-accent border-accent text-accent-foreground'
                    : 'bg-subtle border-border text-foreground hover:bg-muted'
                }`}
              >
                {t(`evidenceLabels.${labelToKey[label]}`)}
              </button>
            ))}
          </div>
        </div>

        {/* Source Verification */}
        <div>
          <label htmlFor="sourcesVerified" className="block text-sm font-medium mb-1.5">
            {t('verify.sourcesVerified')}
          </label>
          <textarea
            id="sourcesVerified"
            value={sourcesVerified}
            onChange={(e) => {
              setSourcesVerified(e.target.value)
              onUpdate({ sourcesVerified: e.target.value.split('\n').filter(s => s.trim()) })
            }}
            placeholder={t('verify.sourcesVerifiedPlaceholder')}
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={4}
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