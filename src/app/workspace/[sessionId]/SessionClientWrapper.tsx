'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import WorkspaceLayout from '@/app/workspace/layout'
import SessionHeader from './SessionHeader'
import { getSession, updateSession, type LearningSession } from '@/lib/db'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type StageId, STAGE_ORDER } from '@/types/session'
import { WorkspaceProvider, useWorkspace } from './WorkspaceContext'
import EncounterStageComponent from './stages/EncounterStage'
import ThinkStageComponent from './stages/ThinkStage'
import AttemptStageComponent from './stages/AttemptStage'
import InvestigateStageComponent from './stages/InvestigateStage'
import ChallengeStageComponent from './stages/ChallengeStage'
import VerifyStageComponent from './stages/VerifyStage'
import ReflectStageComponent from './stages/ReflectStage'

interface SessionClientWrapperProps {
  sessionId: string
}

export default function SessionClientWrapper({ sessionId }: SessionClientWrapperProps) {
  const router = useRouter()
  const { t } = useTranslation()
  const [session, setSession] = useState<LearningSession | null>(null)
  const [loading, setLoading] = useState(true)

  const handleStageNavigation = useCallback((stage: StageId) => {
    const updatedAt = new Date().toISOString()
    setSession((current) =>
      current ? { ...current, currentStage: stage, updatedAt } : current
    )
    void updateSession(sessionId, { currentStage: stage })
  }, [sessionId])

  useEffect(() => {
    loadSession()
  }, [sessionId])

  async function loadSession() {
    setLoading(true)
    try {
      const data = await getSession(sessionId)
      if (!data) {
        router.push('/workspace/new')
        return
      }
      setSession(data)
    } catch (error) {
      console.error('Failed to load session:', error)
    }
    setLoading(false)
  }

  const StageNavigator = () => {
    const { currentStage, setCurrentStage } = useWorkspace()
    const s = session

    if (!s) return null

    type StageData = LearningSession['encounter'] | LearningSession['think'] | LearningSession['attempt'] | LearningSession['investigate'] | LearningSession['challenge'] | LearningSession['verify'] | LearningSession['reflect']
    type StageUpdates = Partial<Omit<StageData, 'stage'>> & { stage?: StageId }

    async function updateStage(stage: StageId, updates: StageUpdates) {
      if (!s) return

      const updatedSession = {
        ...s,
        [stage]: { ...(s[stage] as StageData), ...updates, stage },
        currentStage: stage,
        updatedAt: new Date().toISOString(),
      } as LearningSession

      setSession(updatedSession)
      await updateSession(sessionId, updatedSession)

      // Update stage in context (which triggers re-render)
      setCurrentStage(stage)
    }

    const handleStageComplete = (stage: StageId) => {
      const currentIndex = STAGE_ORDER.indexOf(stage)
      if (currentIndex < STAGE_ORDER.length - 1) {
        const nextStage = STAGE_ORDER[currentIndex + 1]
        // Preserve the next stage's existing data; do not nest it inside itself.
        void updateStage(nextStage, {})
        return
      }

      if (stage === 'reflect') {
        const completedAt = new Date().toISOString()
        setSession((current) =>
          current ? { ...current, completed: true, updatedAt: completedAt } : current
        )
        void updateSession(sessionId, { completed: true })
      }
    }

    return (
      <>
        {'encounter' === currentStage && (
          <EncounterStageComponent
            session={s}
            onUpdate={(updates) => updateStage('encounter', updates)}
            onComplete={() => handleStageComplete('encounter')}
          />
        )}
        {'think' === currentStage && (
          <ThinkStageComponent
            session={s}
            onUpdate={(updates) => updateStage('think', updates)}
            onComplete={() => handleStageComplete('think')}
          />
        )}
        {'attempt' === currentStage && (
          <AttemptStageComponent
            session={s}
            onUpdate={(updates) => updateStage('attempt', updates)}
            onComplete={() => handleStageComplete('attempt')}
          />
        )}
        {'investigate' === currentStage && (
          <InvestigateStageComponent
            session={s}
            onUpdate={(updates) => updateStage('investigate', updates)}
            onComplete={() => handleStageComplete('investigate')}
          />
        )}
        {'challenge' === currentStage && (
          <ChallengeStageComponent
            session={s}
            onUpdate={(updates) => updateStage('challenge', updates)}
            onComplete={() => handleStageComplete('challenge')}
          />
        )}
        {'verify' === currentStage && (
          <VerifyStageComponent
            session={s}
            onUpdate={(updates) => updateStage('verify', updates)}
            onComplete={() => handleStageComplete('verify')}
          />
        )}
        {'reflect' === currentStage && (
          <ReflectStageComponent
            session={s}
            onUpdate={(updates) => updateStage('reflect', updates)}
            onComplete={() => handleStageComplete('reflect')}
          />
        )}
      </>
    )
  }

  if (loading) {
    return (
      <main id="main-content" className="flex min-h-screen flex-col items-center justify-center">
        <p className="text-secondary">{t('feedback.loading')}</p>
      </main>
    )
  }

  if (!session) {
    return (
      <main id="main-content" className="flex min-h-screen flex-col items-center justify-center">
        <p className="text-secondary">{t('feedback.error')}</p>
      </main>
    )
  }

  return (
    <WorkspaceProvider
      initialStage={session.currentStage}
      onStageChange={handleStageNavigation}
    >
      <SessionHeader />
      <WorkspaceLayout>
        <StageNavigator />
      </WorkspaceLayout>
    </WorkspaceProvider>
  )
}