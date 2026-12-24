'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { AlertCircle, FileQuestion, Plus } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Button, buttonStyles } from '@/components/Button'
import { LoadingState } from '@/components/EmptyState'
import { ThinkingLedger } from '@/components/ledger/ThinkingLedger'
import SessionHeader from './SessionHeader'
import { getSession, updateSession, type LearningSession } from '@/lib/db'
import { useTranslation } from '@/lib/i18n/use-translation'
import { isStageId } from '@/lib/session-utils'
import { type StageId, STAGE_ORDER } from '@/types/session'
import { WorkspaceProvider, useWorkspace, type WorkspaceView } from './WorkspaceContext'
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

function readStageFromHash(): StageId | null {
  if (typeof window === 'undefined') return null
  const hash = window.location.hash.replace('#', '')
  return isStageId(hash) ? hash : null
}

function readViewFromHash(): WorkspaceView | null {
  if (typeof window === 'undefined') return null
  return window.location.hash.replace('#', '') === 'ledger' ? 'ledger' : null
}

/**
 * Stable component that renders the active stage. Keeping it at module scope
 * prevents React from remounting stage inputs on every keystroke.
 */
function StageArea({
  session,
  setSession,
}: {
  session: LearningSession
  setSession: React.Dispatch<React.SetStateAction<LearningSession>>
}) {
  const { setCurrentStage } = useWorkspace()

  const updateStage = useCallback(
    <T extends StageId>(stage: T, updates: Partial<LearningSession[T]>) => {
      setSession((current) => {
        const stageData = current[stage] as unknown as Record<string, unknown>
        return {
          ...current,
          [stage]: { ...stageData, ...(updates as Record<string, unknown>), stage },
          currentStage: stage,
          updatedAt: new Date().toISOString(),
        } as LearningSession
      })
    },
    [setSession]
  )

  const handleStageComplete = useCallback(
    (stage: StageId) => {
      const currentIndex = STAGE_ORDER.indexOf(stage)
      if (currentIndex < STAGE_ORDER.length - 1) {
        const nextStage = STAGE_ORDER[currentIndex + 1]
        // Preserve the next stage's existing data; do not nest it inside itself.
        updateStage(nextStage, {})
        setCurrentStage(nextStage)
        return
      }

      if (stage === 'reflect') {
        setSession((current) => ({
          ...current,
          completed: true,
          updatedAt: new Date().toISOString(),
        }))
      }
    },
    [setCurrentStage, setSession, updateStage]
  )

  switch (session.currentStage) {
    case 'encounter':
      return (
        <EncounterStageComponent
          session={session}
          onUpdate={(updates) => updateStage('encounter', updates)}
          onComplete={() => handleStageComplete('encounter')}
        />
      )
    case 'think':
      return (
        <ThinkStageComponent
          session={session}
          onUpdate={(updates) => updateStage('think', updates)}
          onComplete={() => handleStageComplete('think')}
        />
      )
    case 'attempt':
      return (
        <AttemptStageComponent
          session={session}
          onUpdate={(updates) => updateStage('attempt', updates)}
          onComplete={() => handleStageComplete('attempt')}
        />
      )
    case 'investigate':
      return (
        <InvestigateStageComponent
          session={session}
          onUpdate={(updates) => updateStage('investigate', updates)}
          onComplete={() => handleStageComplete('investigate')}
        />
      )
    case 'challenge':
      return (
        <ChallengeStageComponent
          session={session}
          onUpdate={(updates) => updateStage('challenge', updates)}
          onComplete={() => handleStageComplete('challenge')}
        />
      )
    case 'verify':
      return (
        <VerifyStageComponent
          session={session}
          onUpdate={(updates) => updateStage('verify', updates)}
          onComplete={() => handleStageComplete('verify')}
        />
      )
    case 'reflect':
      return (
        <ReflectStageComponent
          session={session}
          onUpdate={(updates) => updateStage('reflect', updates)}
          onComplete={() => handleStageComplete('reflect')}
        />
      )
    default:
      return null
  }
}

function StageFocusManager({ view }: { view: WorkspaceView }) {
  const { currentStage } = useWorkspace()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 })
    const targetId = view === 'ledger' ? 'ledger-title' : `stage-title-${currentStage}`
    document.getElementById(targetId)?.focus({ preventScroll: true })
  }, [currentStage, view])

  return null
}

function WorkspaceBody({
  session,
  setSession,
  view,
  setView,
}: {
  session: LearningSession
  setSession: React.Dispatch<React.SetStateAction<LearningSession>>
  view: WorkspaceView
  setView: (view: WorkspaceView) => void
}) {
  const { setCurrentStage } = useWorkspace()

  const handleGoToStage = useCallback(
    (stage: StageId) => {
      setCurrentStage(stage)
      setView('stage')
    },
    [setCurrentStage, setView]
  )

  return (
    <>
      <StageFocusManager view={view} />
      <div className="mx-auto w-full max-w-6xl px-4 pb-8 pt-5 sm:px-6 sm:pb-12 lg:px-10 lg:pb-16 lg:pt-8">
        <SessionHeader session={session} view={view} onViewChange={setView} />
        <div className="mt-8">
          {view === 'ledger' ? (
            <div id="workspace-view-panel-ledger" className="fade-in">
              <ThinkingLedger session={session} onGoToStage={handleGoToStage} headingLevel="h1" />
            </div>
          ) : (
            <StageArea session={session} setSession={setSession} />
          )}
        </div>
      </div>
    </>
  )
}

function SessionWorkspace({
  sessionId,
  initialSession,
  initialStage,
  initialView,
}: {
  sessionId: string
  initialSession: LearningSession
  initialStage: StageId
  initialView: WorkspaceView
}) {
  const [session, setSession] = useState<LearningSession>(initialSession)
  const [view, setView] = useState<WorkspaceView>(initialView)

  // Persist every change to the temporary in-memory adapter (lost on reload).
  useEffect(() => {
    void updateSession(sessionId, session)
  }, [sessionId, session])

  const handleStageNavigation = useCallback((stage: StageId) => {
    setSession((current) => ({ ...current, currentStage: stage }))
  }, [])

  return (
    <WorkspaceProvider initialStage={initialStage} onStageChange={handleStageNavigation}>
      <WorkspaceBody session={session} setSession={setSession} view={view} setView={setView} />
    </WorkspaceProvider>
  )
}

export default function SessionClientWrapper({ sessionId }: SessionClientWrapperProps) {
  const { t } = useTranslation()
  const [session, setSession] = useState<LearningSession | null>(null)
  const [initialStage, setInitialStage] = useState<StageId>('encounter')
  const [initialView, setInitialView] = useState<WorkspaceView>('stage')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  const loadSession = useCallback(async () => {
    setLoading(true)
    setLoadError(false)
    try {
      const data = await getSession(sessionId)
      if (!data) {
        setSession(null)
        setLoading(false)
        return
      }
      const hashStage = readStageFromHash()
      const startingStage = hashStage ?? data.currentStage
      const hashView = readViewFromHash()
      setSession(hashStage && hashStage !== data.currentStage ? { ...data, currentStage: hashStage } : data)
      setInitialStage(startingStage)
      setInitialView(hashView ?? 'stage')
    } catch (error) {
      console.error('[v0] Failed to load session:', error)
      setLoadError(true)
    }
    setLoading(false)
  }, [sessionId])

  useEffect(() => {
    void loadSession()
  }, [loadSession])

  return (
    <AppShell>
      {loading ? (
        <div className="mx-auto w-full max-w-4xl px-4 pt-6 sm:px-6 lg:px-10">
          <LoadingState label={t('common.loading')} rows={3} />
        </div>
      ) : loadError ? (
        <div className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-center justify-center px-4 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-tint">
            <AlertCircle className="h-6 w-6 text-accent-strong" aria-hidden="true" />
          </span>
          <h1 className="mt-5 text-3xl">{t('common.errorTitle')}</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            {t('errors.errorBoundaryBody')}
          </p>
          <Button variant="primary" className="mt-6" onClick={() => void loadSession()}>
            {t('common.retry')}
          </Button>
        </div>
      ) : !session ? (
        <div className="mx-auto flex min-h-[60vh] w-full max-w-2xl items-center px-4 py-12">
          <div className="w-full rounded-[22px] border border-border bg-surface p-6 shadow-paper sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-tint">
              <FileQuestion className="h-6 w-6 text-accent-strong" aria-hidden="true" />
            </span>
            <h1 className="mt-5 text-balance text-[2rem] leading-[1.05] sm:text-4xl">
              {t('errors.sessionMissingTitle')}
            </h1>
            <p className="mt-4 text-pretty text-[15.5px] leading-relaxed text-muted-foreground">
              {t('errors.sessionMissingBody')}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/workspace/new" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('errors.sessionMissingStart')}
              </Link>
              <Link href="/library" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
                {t('errors.sessionMissingLibrary')}
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <SessionWorkspace
          sessionId={sessionId}
          initialSession={session}
          initialStage={initialStage}
          initialView={initialView}
        />
      )}
    </AppShell>
  )
}
