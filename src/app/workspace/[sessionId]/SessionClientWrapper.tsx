'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import WorkspaceLayout from '@/app/workspace/layout'
import { getSession, updateSession, type LearningSession } from '@/lib/db'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type StageId } from '@/types/session'
import { WorkspaceProvider } from './WorkspaceContext'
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

  type StageData = LearningSession['encounter'] | LearningSession['think'] | LearningSession['attempt'] | LearningSession['investigate'] | LearningSession['challenge'] | LearningSession['verify'] | LearningSession['reflect']
  type StageUpdates = Partial<Omit<StageData, 'stage'>> & { stage?: StageId }

  async function updateStage(stage: StageId, updates: StageUpdates) {
    if (!session) return

    const updatedSession = {
      ...session,
      [stage]: { ...(session[stage] as StageData), ...updates, stage },
      currentStage: stage,
      updatedAt: new Date().toISOString(),
    } as LearningSession

    setSession(updatedSession)
    await updateSession(sessionId, updatedSession)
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
    <WorkspaceProvider initialStage={session.currentStage}>
      <WorkspaceLayout>
        {session.currentStage === 'encounter' && (
          <EncounterStageComponent
            session={session}
            onUpdate={(updates) => updateStage('encounter', updates)}
          />
        )}
        {session.currentStage === 'think' && (
          <ThinkStageComponent
            session={session}
            onUpdate={(updates) => updateStage('think', updates)}
          />
        )}
        {session.currentStage === 'attempt' && (
          <AttemptStageComponent
            session={session}
            onUpdate={(updates) => updateStage('attempt', updates)}
          />
        )}
        {session.currentStage === 'investigate' && (
          <InvestigateStageComponent
            session={session}
            onUpdate={(updates) => updateStage('investigate', updates)}
          />
        )}
        {session.currentStage === 'challenge' && (
          <ChallengeStageComponent
            session={session}
            onUpdate={(updates) => updateStage('challenge', updates)}
          />
        )}
        {session.currentStage === 'verify' && (
          <VerifyStageComponent
            session={session}
            onUpdate={(updates) => updateStage('verify', updates)}
          />
        )}
        {session.currentStage === 'reflect' && (
          <ReflectStageComponent
            session={session}
            onUpdate={(updates) => updateStage('reflect', updates)}
          />
        )}
      </WorkspaceLayout>
    </WorkspaceProvider>
  )
}