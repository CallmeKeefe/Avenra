'use client'

import { useId, useState } from 'react'
import { ConfidenceSelector } from '@/components/ConfidenceSelector'
import { Field } from '@/components/Field'
import { Input } from '@/components/Input'
import { Textarea } from '@/components/Textarea'
import { ListEditor } from '@/components/stage/ListEditor'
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
  const baseId = useId()
  const [topic, setTopic] = useState(session.encounter.topic || '')
  const [claim, setClaim] = useState(session.encounter.claim || '')
  const [source, setSource] = useState(session.encounter.source || '')
  const [understanding, setUnderstanding] = useState(session.encounter.understanding || '')
  const [assumptions, setAssumptions] = useState<string[]>(session.encounter.assumptions ?? [])
  const [confidence, setConfidence] = useState<number | ''>(session.encounter.confidence ?? '')
  const confidenceId = `${baseId}-understanding-confidence`
  const confidenceHintId = `${baseId}-understanding-confidence-hint`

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
      <Field label={t('encounter.label')} htmlFor="encounter-topic">
        <Textarea
          id="encounter-topic"
          ruled
          value={topic}
          onChange={(event) => {
            setTopic(event.target.value)
            onUpdate({ topic: event.target.value })
          }}
          placeholder={t('encounter.placeholder')}
          rows={4}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('encounter.claim')} htmlFor="encounter-claim">
          <Input
            id="encounter-claim"
            value={claim}
            onChange={(event) => {
              setClaim(event.target.value)
              onUpdate({ claim: event.target.value })
            }}
            placeholder={t('encounter.claimPlaceholder')}
          />
        </Field>
        <Field label={t('encounter.source')} htmlFor="encounter-source">
          <Input
            id="encounter-source"
            value={source}
            onChange={(event) => {
              setSource(event.target.value)
              onUpdate({ source: event.target.value })
            }}
            placeholder={t('encounter.sourcePlaceholder')}
          />
        </Field>
      </div>

      <Field
        label={t('encounter.understanding')}
        htmlFor="encounter-understanding"
        help={t('encounter.understandingHelp')}
        optional={t('common.optional')}
      >
        <Textarea
          id="encounter-understanding"
          ruled
          value={understanding}
          onChange={(event) => {
            setUnderstanding(event.target.value)
            onUpdate({ understanding: event.target.value })
          }}
          placeholder={t('encounter.understandingPlaceholder')}
          rows={3}
        />
      </Field>

      <Field
        label={t('encounter.assumptions')}
        help={t('encounter.assumptionsHelp')}
        optional={t('common.optional')}
      >
        <ListEditor
          items={assumptions}
          onChange={(items) => {
            setAssumptions(items)
            onUpdate({ assumptions: items })
          }}
          placeholder={t('encounter.assumptionsPlaceholder')}
          addLabel={t('encounter.addAssumption')}
          itemLabel={t('encounter.assumptions')}
        />
      </Field>

      <div>
        <label htmlFor={confidenceId} className="mb-2 block text-[13px] font-semibold text-foreground">
          {t('encounter.understandingConfidence')}
          <span className="ml-2 text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground/85">
            {t('common.optional')}
          </span>
        </label>
        <ConfidenceSelector
          id={confidenceId}
          describedBy={confidenceHintId}
          value={confidence}
          onChange={(value) => {
            setConfidence(value)
            onUpdate({ confidence: value })
          }}
        />
        <p id={confidenceHintId} className="mt-2 text-[12.5px] text-muted-foreground">
          {t('encounter.understandingConfidenceHint')}
        </p>
      </div>
    </StageFrame>
  )
}
