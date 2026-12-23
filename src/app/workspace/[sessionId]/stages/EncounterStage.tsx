'use client'

import { useState } from 'react'
import { Input } from '@/components/Input'
import { Textarea } from '@/components/Textarea'
import { StageFrame } from '@/components/stage/StageFrame'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getPreviousStage } from '@/lib/session-utils'
import { type LearningSession } from '@/types/session'
import { useWorkspace } from '../WorkspaceContext'

interface EncounterStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['encounter']>) => void
  onComplete: () => void
}

export default function EncounterStage({ session, onUpdate, onComplete }: EncounterStageProps) {
  const { t, tList } = useTranslation()
  const { setCurrentStage } = useWorkspace()
  const [topic, setTopic] = useState(session.encounter.topic || '')
  const [claim, setClaim] = useState(session.encounter.claim || '')
  const [source, setSource] = useState(session.encounter.source || '')

  const isValid = Boolean(topic.trim() || claim.trim())
  const previousStage = getPreviousStage('encounter')

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <StageFrame
      stage="encounter"
      title={t('encounter.title')}
      description={t('encounter.description')}
      prompts={tList('encounter.prompts')}
      hint={t('encounter.hint')}
      continueDisabled={!isValid}
      onBack={previousStage ? () => setCurrentStage(previousStage) : undefined}
      onContinue={handleContinue}
    >
      <div>
        <label htmlFor="encounter-topic" className="mb-1.5 block text-sm font-medium text-foreground">
          {t('encounter.label')}
        </label>
        <Textarea
          id="encounter-topic"
          value={topic}
          onChange={(event) => {
            setTopic(event.target.value)
            onUpdate({ topic: event.target.value })
          }}
          placeholder={t('encounter.placeholder')}
          rows={4}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="encounter-claim" className="mb-1.5 block text-sm font-medium text-foreground">
            {t('encounter.claim')}
          </label>
          <Input
            id="encounter-claim"
            value={claim}
            onChange={(event) => {
              setClaim(event.target.value)
              onUpdate({ claim: event.target.value })
            }}
            placeholder={t('encounter.claimPlaceholder')}
          />
        </div>
        <div>
          <label htmlFor="encounter-source" className="mb-1.5 block text-sm font-medium text-foreground">
            {t('encounter.source')}
          </label>
          <Input
            id="encounter-source"
            value={source}
            onChange={(event) => {
              setSource(event.target.value)
              onUpdate({ source: event.target.value })
            }}
            placeholder={t('encounter.sourcePlaceholder')}
          />
        </div>
      </div>
    </StageFrame>
  )
}
