'use client'

import { useId, useState } from 'react'
import { ConfidenceSelector } from '@/components/ConfidenceSelector'
import { Textarea } from '@/components/Textarea'
import { StageFrame } from '@/components/stage/StageFrame'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getPreviousStage } from '@/lib/session-utils'
import { type LearningSession } from '@/types/session'
import { useWorkspace } from '../WorkspaceContext'

interface ThinkStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['think']>) => void
  onComplete: () => void
}

export default function ThinkStage({ session, onUpdate, onComplete }: ThinkStageProps) {
  const { t, tList } = useTranslation()
  const { setCurrentStage } = useWorkspace()
  const baseId = useId()
  const [position, setPosition] = useState(session.think.initialPosition || '')
  const [rationale, setRationale] = useState(session.think.rationale || '')
  const [confidence, setConfidence] = useState<number | ''>(session.think.confidence ?? '')
  const [whatWouldChangeMind, setWhatWouldChangeMind] = useState(session.think.whatWouldChangeMind || '')

  const isValid = Boolean(position.trim())
  const previousStage = getPreviousStage('think')

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  const confidenceHintId = `${baseId}-confidence-hint`

  return (
    <StageFrame
      stage="think"
      title={t('think.title')}
      description={t('think.description')}
      prompts={tList('think.prompts')}
      hint={t('think.hint')}
      continueDisabled={!isValid}
      onBack={previousStage ? () => setCurrentStage(previousStage) : undefined}
      onContinue={handleContinue}
    >
      <div>
        <label htmlFor={`${baseId}-position`} className="mb-1.5 block text-sm font-medium text-foreground">
          {t('think.position')}
        </label>
        <Textarea
          id={`${baseId}-position`}
          value={position}
          onChange={(event) => {
            setPosition(event.target.value)
            onUpdate({ initialPosition: event.target.value })
          }}
          placeholder={t('think.positionPlaceholder')}
          rows={3}
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-rationale`} className="mb-1.5 block text-sm font-medium text-foreground">
          {t('think.rationale')}
        </label>
        <Textarea
          id={`${baseId}-rationale`}
          value={rationale}
          onChange={(event) => {
            setRationale(event.target.value)
            onUpdate({ rationale: event.target.value })
          }}
          placeholder={t('think.rationalePlaceholder')}
          rows={3}
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-confidence`} className="mb-1.5 block text-sm font-medium text-foreground">
          {t('think.confidence')}
        </label>
        <ConfidenceSelector
          id={`${baseId}-confidence`}
          describedBy={confidenceHintId}
          value={confidence}
          onChange={(value) => {
            setConfidence(value)
            onUpdate({ confidence: value })
          }}
        />
        <p id={confidenceHintId} className="mt-2 text-xs text-muted-foreground">
          {t('think.confidenceHint')}
        </p>
      </div>

      <div>
        <label
          htmlFor={`${baseId}-change-mind`}
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          {t('think.evidenceForChange')}
        </label>
        <Textarea
          id={`${baseId}-change-mind`}
          value={whatWouldChangeMind}
          onChange={(event) => {
            setWhatWouldChangeMind(event.target.value)
            onUpdate({ whatWouldChangeMind: event.target.value })
          }}
          placeholder={t('think.evidenceForChangePlaceholder')}
          rows={2}
          className="min-h-[88px]"
        />
      </div>
    </StageFrame>
  )
}
