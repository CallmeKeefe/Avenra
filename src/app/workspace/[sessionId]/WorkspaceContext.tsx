'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { STAGE_ORDER, type StageId } from '@/types/session'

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
}

export function WorkspaceProvider({ children, initialStage = 'encounter' }: WorkspaceProviderProps) {
  const [currentStage, setCurrentStage] = useState<StageId>(initialStage)

  const currentIndex = STAGE_ORDER.indexOf(currentStage)
  const canAdvance = currentIndex < STAGE_ORDER.length - 1
  const canGoBack = currentIndex > 0

  return (
    <WorkspaceContext.Provider value={{
      currentStage,
      setCurrentStage,
      canAdvance,
      canGoBack
    }}>
      {children}
    </WorkspaceContext.Provider>
  )
}