'use client'

import { useState, type ReactNode } from 'react'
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

function ChallengeSection({
  headingId,
  title,
  help,
  children,
}: {
  headingId: string
  title: string
  help: string
  children: ReactNode
}) {
  return (
    <section aria-labelledby={headingId} className="border-t border-border pt-6 first:border-t-0 first:pt-0">
      <h2 id={headingId} className="font-serif text-[1.5rem] leading-tight text-foreground">
        {title}
      </h2>
      <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{help}</p>
      <div className="mt-4">{children}</div>
    </section>
  )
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
      <div className="space-y-7">
        <ChallengeSection
          headingId="challenge-counter-heading"
          title={t('challenge.counterarguments')}
          help={t('challenge.counterargumentsHelp')}
        >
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
        </ChallengeSection>

        <ChallengeSection
          headingId="challenge-alternatives-heading"
          title={t('challenge.alternatives')}
          help={t('challenge.alternativesHelp')}
        >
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
        </ChallengeSection>
      </div>
    </StageFrame>
  )
}
