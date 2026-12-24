'use client'

import { useId, useState } from 'react'
import { Field } from '@/components/Field'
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
      <Field label={t('attempt.attempt')} htmlFor={`${baseId}-attempt`}>
        <Textarea
          id={`${baseId}-attempt`}
          ruled
          value={attempt}
          onChange={(event) => {
            setAttempt(event.target.value)
            onUpdate({ attempt: event.target.value })
          }}
          placeholder={t('attempt.attemptPlaceholder')}
          rows={7}
        />
      </Field>

      <Field label={t('attempt.uncertainty')} htmlFor={`${baseId}-uncertainty`}>
        <Textarea
          id={`${baseId}-uncertainty`}
          ruled
          value={uncertainty}
          onChange={(event) => {
            setUncertainty(event.target.value)
            onUpdate({ uncertainty: event.target.value })
          }}
          placeholder={t('attempt.uncertaintyPlaceholder')}
          rows={3}
        />
      </Field>
    </StageFrame>
  )
}
