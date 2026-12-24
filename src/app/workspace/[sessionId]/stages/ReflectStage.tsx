'use client'

import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { buttonStyles } from '@/components/Button'
import { ReflectionForm } from '@/components/stage/ReflectionForm'
import { StageFrame } from '@/components/stage/StageFrame'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getTransferPromptKey, getTransferPromptKind } from '@/lib/ledger'
import { getPreviousStage } from '@/lib/session-utils'
import { type LearningSession } from '@/types/session'
import { useWorkspace } from '../WorkspaceContext'

interface ReflectStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['reflect']>) => void
  onComplete: () => void
}

export default function ReflectStage({ session, onUpdate, onComplete }: ReflectStageProps) {
  const { t, tList } = useTranslation()
  const { setCurrentStage } = useWorkspace()
  const reflect = session.reflect
  const previousStage = getPreviousStage('reflect')
  const transferPrompt = t(getTransferPromptKey(getTransferPromptKind(session)))

  const isValid = Boolean(
    reflect.finalPosition?.trim() ||
      (reflect.keyInsights ?? []).some((item) => item.trim()) ||
      (reflect.transferOpportunities ?? []).some((item) => item.trim())
  )

  const handleFinish = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <StageFrame
      stage="reflect"
      title={t('reflect.title')}
      description={t('reflect.description')}
      prompts={tList('reflect.prompts')}
      hint={t('reflect.hint')}
      continueDisabled={!isValid}
      isFinal
      onBack={previousStage ? () => setCurrentStage(previousStage) : undefined}
      onContinue={handleFinish}
    >
      {session.completed ? (
        <div
          role="status"
          className="rounded-[16px] border border-[hsl(var(--evidence-supported-border))] bg-[hsl(var(--evidence-supported-bg))] p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-[1.4rem] leading-tight text-[hsl(var(--evidence-supported-text))]">
                {t('reflect.completedTitle')}
              </h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[hsl(var(--evidence-supported-text))]/85">
                {t('reflect.completedBody')}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/reflect" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                  {t('reflect.openReflectionPage')}
                </Link>
                <Link href="/library" className={buttonStyles({ variant: 'ghost', size: 'sm' })}>
                  {t('libraryPage.title')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <ReflectionForm reflect={reflect} onUpdate={onUpdate} transferPrompt={transferPrompt} />
    </StageFrame>
  )
}
