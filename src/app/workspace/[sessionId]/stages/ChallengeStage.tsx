'use client'

import { useState } from 'react'
import { StageFrame } from '@/components/stage/StageFrame'
import { ListEditor } from '@/components/stage/ListEditor'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getPreviousStage } from '@/lib/session-utils'
import { type LearningSession } from '@/types/session'
import { useWorkspace } from '../WorkspaceContext'

interface ChallengeStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['challenge']>) => void
  onComplete: () => void
}

export default function ChallengeStage({ session, onUpdate, onComplete }: ChallengeStageProps) {
  const { t, tList } = useTranslation()
  const { setCurrentStage } = useWorkspace()
  const [counterarguments, setCounterarguments] = useState<string[]>(
    session.challenge.counterarguments ?? []
  )
  const [alternatives, setAlternatives] = useState<string[]>(
    session.challenge.alternativeExplanations ?? []
  )

  const isValid = Boolean(
    counterarguments.some((item) => item.trim()) || alternatives.some((item) => item.trim())
  )
  const previousStage = getPreviousStage('challenge')

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <StageFrame
      stage="challenge"
      title={t('challenge.title')}
      description={t('challenge.description')}
      prompts={tList('challenge.prompts')}
      hint={t('challenge.hint')}
      continueDisabled={!isValid}
      onBack={previousStage ? () => setCurrentStage(previousStage) : undefined}
      onContinue={handleContinue}
    >
      <section aria-labelledby="challenge-counter-heading">
        <h2 id="challenge-counter-heading" className="font-serif text-xl text-foreground">
          {t('challenge.counterarguments')}
        </h2>
        <p className="mt-1 mb-3 text-sm leading-relaxed text-muted-foreground">
          {t('challenge.counterargumentsHelp')}
        </p>
        <ListEditor
          items={counterarguments}
          onChange={(items) => {
            setCounterarguments(items)
            onUpdate({ counterarguments: items })
          }}
          placeholder={t('challenge.counterargumentsPlaceholder')}
          addLabel={t('challenge.addCounterargument')}
          itemLabel={t('challenge.counterarguments')}
        />
      </section>

      <section aria-labelledby="challenge-alternatives-heading">
        <h2 id="challenge-alternatives-heading" className="font-serif text-xl text-foreground">
          {t('challenge.alternatives')}
        </h2>
        <p className="mt-1 mb-3 text-sm leading-relaxed text-muted-foreground">
          {t('challenge.alternativesHelp')}
        </p>
        <ListEditor
          items={alternatives}
          onChange={(items) => {
            setAlternatives(items)
            onUpdate({ alternativeExplanations: items })
          }}
          placeholder={t('challenge.alternativesPlaceholder')}
          addLabel={t('challenge.addAlternative')}
          itemLabel={t('challenge.alternatives')}
        />
      </section>
    </StageFrame>
  )
}
