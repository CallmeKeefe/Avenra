'use client'

import { useId, useState } from 'react'
import { Textarea } from '@/components/Textarea'
import { StageFrame } from '@/components/stage/StageFrame'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getPreviousStage } from '@/lib/session-utils'
import { type LearningSession } from '@/types/session'
import { useWorkspace } from '../WorkspaceContext'

interface AttemptStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['attempt']>) => void
  onComplete: () => void
}

export default function AttemptStage({ session, onUpdate, onComplete }: AttemptStageProps) {
  const { t, tList } = useTranslation()
  const { setCurrentStage } = useWorkspace()
  const baseId = useId()
  const [attempt, setAttempt] = useState(session.attempt.attempt || '')
  const [uncertainty, setUncertainty] = useState(session.attempt.uncertainty || '')

  const isValid = Boolean(attempt.trim())
  const previousStage = getPreviousStage('attempt')

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <StageFrame
      stage="attempt"
      title={t('attempt.title')}
      description={t('attempt.description')}
      prompts={tList('attempt.prompts')}
      hint={t('attempt.hint')}
      continueDisabled={!isValid}
      onBack={previousStage ? () => setCurrentStage(previousStage) : undefined}
      onContinue={handleContinue}
    >
      <div>
        <label htmlFor={`${baseId}-attempt`} className="mb-1.5 block text-sm font-medium text-foreground">
          {t('attempt.attempt')}
        </label>
        <Textarea
          id={`${baseId}-attempt`}
          value={attempt}
          onChange={(event) => {
            setAttempt(event.target.value)
            onUpdate({ attempt: event.target.value })
          }}
          placeholder={t('attempt.attemptPlaceholder')}
          rows={6}
        />
      </div>

      <div>
        <label
          htmlFor={`${baseId}-uncertainty`}
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          {t('attempt.uncertainty')}
        </label>
        <Textarea
          id={`${baseId}-uncertainty`}
          value={uncertainty}
          onChange={(event) => {
            setUncertainty(event.target.value)
            onUpdate({ uncertainty: event.target.value })
          }}
          placeholder={t('attempt.uncertaintyPlaceholder')}
          rows={2}
          className="min-h-[88px]"
        />
      </div>
    </StageFrame>
  )
}
