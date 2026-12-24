'use client'

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { STAGE_ORDER, type StageId } from '@/types/session'

export type WorkspaceView = 'stage' | 'ledger'

interface WorkspaceContextValue {
  currentStage: StageId
  setCurrentStage: (stage: StageId) => void
  canAdvance: boolean
  canGoBack: boolean
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)

export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (!context) {
    throw new Error('useWorkspace must be used within WorkspaceProvider')
  }
  return context
}

interface WorkspaceProviderProps {
  children: ReactNode
  initialStage?: StageId
  onStageChange?: (stage: StageId) => void
}

export function WorkspaceProvider({
  children,
  initialStage = 'encounter',
  onStageChange,
}: WorkspaceProviderProps) {
  const [currentStage, setCurrentStageState] = useState<StageId>(initialStage)

  const setCurrentStage = useCallback((stage: StageId) => {
    setCurrentStageState(stage)
    onStageChange?.(stage)
  }, [onStageChange])

  const currentIndex = STAGE_ORDER.indexOf(currentStage)
  const canAdvance = currentIndex < STAGE_ORDER.length - 1
  const canGoBack = currentIndex > 0

  return (
    <WorkspaceContext.Provider value={{
      currentStage,
      setCurrentStage,
      canAdvance,
      canGoBack,
    }}>
      {children}
    </WorkspaceContext.Provider>
  )
}
