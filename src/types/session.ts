/**
 * Session, Stage, Claim, Source, Evidence Label types for Avenra
 * Core types for the Independent Thinking Mode workflow
 */

// Seven-stage conceptual model
export type StageId =
  | 'encounter'
  | 'think'
  | 'attempt'
  | 'investigate'
  | 'challenge'
  | 'verify'
  | 'reflect'

export const STAGE_ORDER: StageId[] = [
  'encounter',
  'think',
  'attempt',
  'investigate',
  'challenge',
  'verify',
  'reflect',
]

export interface EncounterStage {
  stage: 'encounter'
  topic?: string
  question?: string
  claim?: string
  source?: string
  /** What the learner already understands, in their own words. */
  understanding?: string
  /** Assumptions the learner brings to the question before investigating. */
  assumptions?: string[]
  /** Optional confidence in their current understanding (0–100). */
  confidence?: number | ''
}

export interface ThinkStage {
  stage: 'think'
  initialPosition?: string
  rationale?: string
  confidence: number | '' // 0-100, or empty for unselected
  whatWouldChangeMind?: string
}

export interface AttemptStage {
  stage: 'attempt'
  attempt?: string
  uncertainty?: string
}

export interface InvestigateStage {
  stage: 'investigate'
  investigableQuestions?: string[]
  sources: Source[]
  notes?: ResearchNote[]
}

export interface ChallengeStage {
  stage: 'challenge'
  counterarguments?: string[]
  alternativeExplanations?: string[]
}

export interface VerifyStage {
  stage: 'verify'
  claim?: string
  claimLabel?: EvidenceLabel
  justification?: string
  sourcesVerified?: string[]
}

export type PositionShift = 'changed' | 'refined' | 'retained' | 'suspended'

export const POSITION_SHIFTS: PositionShift[] = ['changed', 'refined', 'retained', 'suspended']

/** A later note explaining what new evidence changed (or did not change) the learner's thinking. */
export interface BeliefRevisit {
  note: string
  at: string
}

export interface ReflectStage {
  stage: 'reflect'
  finalPosition?: string
  finalRationale?: string
  finalConfidence: number | ''
  assumptionsChanged?: string[]
  keyInsights?: string[]
  transferOpportunities?: string[]
  decisiveEvidence?: string
  remainingUncertainty?: string
  nextQuestions?: string[]
  /** How the learner's position moved between Think and now. Optional. */
  positionShift?: PositionShift
  /** Optional answer to the single transfer question in the Thinking Ledger. */
  transferResponse?: string
  /** Later belief-revision notes written when the learner returns to an old conclusion. */
  revisits?: BeliefRevisit[]
}

export type LearningStage =
  | EncounterStage
  | ThinkStage
  | AttemptStage
  | InvestigateStage
  | ChallengeStage
  | VerifyStage
  | ReflectStage

// Evidence labels - four states only
export type EvidenceLabel =
  | 'Supported'
  | 'Contradicted'
  | 'Mixed/Contested'
  | 'Insufficient Evidence'

export const EVIDENCE_LABELS: EvidenceLabel[] = [
  'Supported',
  'Contradicted',
  'Mixed/Contested',
  'Insufficient Evidence',
]

// Connector types for user-addable models and MCP integration
export type ConnectorType = 'ollama' | 'huggingface' | 'custom' | 'mcp'

export interface ConnectorConfig {
  id: string
  name: string
  type: ConnectorType
  modelId?: string
  endpoint?: string
  apiKey?: string
  settings?: Record<string, any>
  isActive: boolean
  createdAt: string
  lastUsed?: string
  usageCount: number
}

export interface ModelInfo {
  id: string
  name: string
  description?: string
  provider: string
  parameters?: number
  quantized?: string
  capabilities?: string[]
}

export interface ConnectorSessionData {
  connectorId: string
  modelId: string
  prompt: string
  response?: string
  confidence?: number
  timestamp: string
  tokensUsed?: number
}

export interface Source {
  id?: string
  url?: string
  title?: string
  publisher?: string
  date?: string
  excerpt?: string
  relevance?: string
  limitations?: string
  retrievedAt?: string
  isManual?: boolean // True if manually entered, false if auto-retrieved
  isDuplicateOf?: string // Reference to original source if duped
}

export interface ResearchNote {
  id?: string
  content: string
  timestamp?: string
  associatedSourceId?: string
  /** Optional short context, e.g. the prompt a note answers. Shown before the note in the Ledger. */
  label?: string
}

/** Which Avenra experience started a learning session. Older sessions predate this field. */
export type SessionOrigin = 'inquiry' | 'opinion-arena' | 'media-detective'

export interface LearningSession {
  id: string
  title: string
  createdAt: string
  updatedAt: string
  language: 'en' | 'id'
  completed: boolean
  currentStage: StageId
  encounter: EncounterStage
  think: ThinkStage
  attempt: AttemptStage
  investigate: InvestigateStage
  challenge: ChallengeStage
  verify: VerifyStage
  reflect: ReflectStage
  origin?: SessionOrigin
  /** Identifies the curated case that seeded this session, when there is one. */
  caseId?: string
}

export interface SessionMetadata {
  id: string
  title: string
  createdAt: string
  updatedAt: string
  language: 'en' | 'id'
  completed: boolean
  currentStage: StageId
}

export interface NewSessionInput {
  title?: string
  topic?: string
  question?: string
  claim?: string
  source?: string
  language?: 'en' | 'id'
  origin?: SessionOrigin
  caseId?: string
}

/** Comparison data for reflection - passed separately from session state */
export interface ReflectionComparison {
  initialPosition?: string
  initialRationale?: string
  initialConfidence: number | ''
  finalPosition?: string
  finalRationale?: string
  finalConfidence: number | ''
  keyInsights?: string[]
  transferOpportunities?: string[]
}

// Helper types for component props
export interface StageProps {
  session: LearningSession
  onUpdate: (stage: StageId, data: Partial<LearningStage>) => void
  onComplete: () => void
  onCancel: () => void
}

export interface WorkspacePageProps {
  sessionId: string
}
