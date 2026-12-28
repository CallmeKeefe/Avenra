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
  | 'reflect';

export const STAGE_ORDER: StageId[] = [
  'encounter',
  'think',
  'attempt',
  'investigate',
  'challenge',
  'verify',
  'reflect',
];

export interface EncounterStage {
  stage: 'encounter';
  topic?: string;
  question?: string;
  claim?: string;
  source?: string;
}

export interface ThinkStage {
  stage: 'think';
  initialPosition?: string;
  rationale?: string;
  confidence: number | ''; // 0-100, or empty for unselected
  whatWouldChangeMind?: string;
}

export interface AttemptStage {
  stage: 'attempt';
  attempt?: string;
  uncertainty?: string;
}

export interface InvestigateStage {
  stage: 'investigate';
  investigableQuestions?: string[];
  sources: Source[];
  notes?: ResearchNote[];
}

export interface ChallengeStage {
  stage: 'challenge';
  counterarguments?: string[];
  alternativeExplanations?: string[];
}

export interface VerifyStage {
  stage: 'verify';
  claimLabel?: EvidenceLabel;
  justification?: string;
  sourcesVerified?: string[];
}

export interface ReflectStage {
  stage: 'reflect';
  finalPosition?: string;
  finalRationale?: string;
  finalConfidence: number | '';
  keyInsights?: string[];
  transferOpportunities?: string[];
  decisiveEvidence?: string;
  remainingUncertainty?: string;
  nextQuestions?: string[];
}

// Comparison data for reflection - passed separately from session state
export interface ReflectionComparison {
  initialPosition?: string;
  initialRationale?: string;
  initialConfidence: number | '';
  finalPosition?: string;
  finalRationale?: string;
  finalConfidence: number | '';
  keyInsights?: string[];
  transferOpportunities?: string[];
}

export type LearningStage =
  | EncounterStage
  | ThinkStage
  | AttemptStage
  | InvestigateStage
  | ChallengeStage
  | VerifyStage
  | ReflectStage;

// Evidence labels - four states only
export type EvidenceLabel =
  | 'Supported'
  | 'Contradicted'
  | 'Mixed/Contested'
  | 'Insufficient Evidence';

export const EVIDENCE_LABELS: EvidenceLabel[] = [
  'Supported',
  'Contradicted',
  'Mixed/Contested',
  'Insufficient Evidence',
];

export interface Source {
  id?: string;
  url?: string;
  title?: string;
  publisher?: string;
  date?: string;
  excerpt?: string;
  relevance?: string;
  limitations?: string;
  retrievedAt?: string;
  isManual?: boolean; // True if manually entered, false if auto-retrieved
  isDuplicateOf?: string; // Reference to original source if duped
}

export interface ResearchNote {
  id?: string;
  content: string;
  timestamp?: string;
  associatedSourceId?: string;
}

export interface LearningSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  language: 'en' | 'id';
  completed: boolean;
  currentStage: StageId;
  encounter: EncounterStage;
  think: ThinkStage;
  attempt: AttemptStage;
  investigate: InvestigateStage;
  challenge: ChallengeStage;
  verify: VerifyStage;
  reflect: ReflectStage;
}

export interface SessionMetadata {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  language: 'en' | 'id';
  completed: boolean;
  currentStage: StageId;
}

// Helper types for component props
export interface StageProps {
  session: LearningSession;
  onUpdate: (stage: StageId, data: Partial<LearningStage>) => void;
  onComplete: () => void;
  onCancel: () => void;
}

export interface WorkspacePageProps {
  sessionId: string;
}