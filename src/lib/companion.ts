/**
 * Transparent assistant lifecycle for the Companion workspace.
 * These states are shared by the scripted interface preview and by future
 * provider-backed runs so the UI never implies invisible work.
 */

export type AgentStateId =
  | 'listening'
  | 'thinking'
  | 'searching'
  | 'waiting'
  | 'reading'
  | 'generating'
  | 'completed'

export interface AgentStep {
  id: AgentStateId
  labelKey: string
}

export const AGENT_SEQUENCE: AgentStep[] = [
  { id: 'listening', labelKey: 'companion.stateListening' },
  { id: 'thinking', labelKey: 'companion.stateThinking' },
  { id: 'searching', labelKey: 'companion.stateSearching' },
  { id: 'waiting', labelKey: 'companion.stateWaiting' },
  { id: 'reading', labelKey: 'companion.stateReading' },
  { id: 'generating', labelKey: 'companion.stateGenerating' },
  { id: 'completed', labelKey: 'companion.stateCompleted' },
]

export type PreviewPhase = 'idle' | 'running' | 'waiting' | 'completed' | 'failed'

export type ToolId = 'context' | 'search' | 'read'
export type ToolStatus = 'idle' | 'active' | 'done' | 'blocked' | 'skipped'

export interface ToolRow {
  id: ToolId
  labelKey: string
  status: ToolStatus
}

const STEP_INDEX = AGENT_SEQUENCE.reduce<Record<AgentStateId, number>>(
  (acc, step, index) => ({ ...acc, [step.id]: index }),
  {} as Record<AgentStateId, number>
)

/**
 * Derives each tool row from the current step and phase.
 * A denied permission request leaves the read step marked as skipped rather than done.
 */
export function getPreviewTools(stepIndex: number, phase: PreviewPhase): ToolRow[] {
  const index = Math.max(0, Math.min(stepIndex, AGENT_SEQUENCE.length - 1))
  const step = AGENT_SEQUENCE[index].id
  const started = phase !== 'idle'
  const denied = phase === 'failed'

  let contextStatus: ToolStatus = 'idle'
  if (started) {
    contextStatus = index >= STEP_INDEX.thinking || phase === 'completed' || denied ? 'done' : 'idle'
  }

  let searchStatus: ToolStatus = 'idle'
  if (started) {
    if (index < STEP_INDEX.searching) searchStatus = 'idle'
    else if (step === 'searching' && phase === 'running') searchStatus = 'active'
    else searchStatus = 'done'
  }

  let readStatus: ToolStatus = 'idle'
  if (started) {
    if (denied) readStatus = 'skipped'
    else if (step === 'waiting' || phase === 'waiting') readStatus = 'blocked'
    else if (index < STEP_INDEX.reading) readStatus = 'idle'
    else if (step === 'reading' && phase === 'running') readStatus = 'active'
    else readStatus = 'done'
  }

  return [
    { id: 'context', labelKey: 'companion.toolContext', status: contextStatus },
    { id: 'search', labelKey: 'companion.toolSearch', status: searchStatus },
    { id: 'read', labelKey: 'companion.toolRead', status: readStatus },
  ]
}

export function currentAgentStep(stepIndex: number): AgentStep {
  const index = Math.max(0, Math.min(stepIndex, AGENT_SEQUENCE.length - 1))
  return AGENT_SEQUENCE[index]
}

export function isPermissionStep(stepIndex: number): boolean {
  return currentAgentStep(stepIndex).id === 'waiting'
}

export function isFinalStep(stepIndex: number): boolean {
  return currentAgentStep(stepIndex).id === 'completed'
}
