/**
 * Thinking Ledger derivation.
 *
 * A pure, read-only view of a LearningSession: what the learner thought before,
 * what they discovered, and where they landed. Learner-authored text is copied
 * verbatim — this module never trims, rewrites or reorders a learner's notes.
 */
import {
  EVIDENCE_LABELS,
  STAGE_ORDER,
  type EvidenceLabel,
  type LearningSession,
  type PositionShift,
  type StageId,
} from '@/types/session'
import { countSources } from './session-utils'

export type LedgerTextEntry = {
  kind: 'text'
  key: string
  stage: StageId
  text: string
  emphasis?: boolean
}

export type LedgerListEntry = {
  kind: 'list'
  key: string
  stage: StageId
  items: string[]
}

export type LedgerConfidenceEntry = {
  kind: 'confidence'
  key: string
  stage: StageId
  value: number
}

export type LedgerEvidenceEntry = {
  kind: 'evidence'
  key: string
  stage: StageId
  label: EvidenceLabel
}

export type LedgerShiftEntry = {
  kind: 'positionShift'
  key: string
  stage: StageId
  value: PositionShift
}

export type LedgerEntry =
  | LedgerTextEntry
  | LedgerListEntry
  | LedgerConfidenceEntry
  | LedgerEvidenceEntry
  | LedgerShiftEntry

export interface LedgerSource {
  title: string
  url?: string
  publisher?: string
  date?: string
  excerpt?: string
  relevance?: string
  limitations?: string
}

export interface LedgerAssumptions {
  initial: string[]
  revised: string[]
}

export type TransferPromptKind = 'claim' | 'topic' | 'default'

export interface LedgerTransfer {
  promptKind: TransferPromptKind
  response?: string
  opportunities: string[]
  safetyCheck?: string
  outcome?: string
  adjustment?: string
}

export interface LedgerProgress {
  stages: Array<{ stage: StageId; recorded: boolean; records: number }>
  recordedStages: number
  totalStages: number
}

export interface ThinkingLedger {
  before: LedgerEntry[]
  discovered: LedgerEntry[]
  now: LedgerEntry[]
  sources: LedgerSource[]
  assumptions: LedgerAssumptions
  transfer: LedgerTransfer
  confidence: { initial: number | ''; final: number | '' }
  progress: LedgerProgress
  hasContent: boolean
}

function hasText(value: string | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

/** Keeps each item exactly as written; only drops blank entries. */
function cleanItems(items: string[] | undefined): string[] {
  if (!items) return []
  return items.filter((item) => hasText(item))
}

function isConfidence(value: number | '' | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function textEntry(
  key: string,
  stage: StageId,
  value: string | undefined,
  emphasis = false
): LedgerTextEntry | null {
  if (!hasText(value)) return null
  return { kind: 'text', key, stage, text: value, ...(emphasis ? { emphasis: true } : {}) }
}

function listEntry(key: string, stage: StageId, items: string[]): LedgerListEntry | null {
  return items.length > 0 ? { kind: 'list', key, stage, items } : null
}

function confidenceEntry(key: string, stage: StageId, value: number | '' | undefined): LedgerConfidenceEntry | null {
  return isConfidence(value) ? { kind: 'confidence', key, stage, value } : null
}

function compact<T>(entries: Array<T | null>): T[] {
  return entries.filter((entry): entry is T => entry !== null)
}

export function getTransferPromptKind(session: LearningSession): TransferPromptKind {
  if (hasText(session.encounter.claim) || hasText(session.verify.claim)) return 'claim'
  if (hasText(session.encounter.topic) || hasText(session.encounter.question)) return 'topic'
  return 'default'
}

export function getTransferPromptKey(kind: TransferPromptKind): string {
  return kind === 'claim'
    ? 'ledger.transfer.promptClaim'
    : kind === 'topic'
      ? 'ledger.transfer.promptTopic'
      : 'ledger.transfer.promptDefault'
}

/** Number of learner records in each stage, used for the compact progress strip. */
export function countStageRecords(session: LearningSession): Record<StageId, number> {
  // Naming the inquiry is tracked by stage completion; the Ledger counts the
  // thinking recorded in Encounter itself: initial understanding, assumptions
  // and the optional confidence estimate.
  const encounterRecords = [
    hasText(session.encounter.understanding),
    cleanItems(session.encounter.assumptions).length > 0,
    isConfidence(session.encounter.confidence),
  ]
  const thinkRecords = [
    hasText(session.think.initialPosition),
    hasText(session.think.rationale),
    hasText(session.think.whatWouldChangeMind),
    isConfidence(session.think.confidence),
  ]
  const attemptRecords = [hasText(session.attempt.attempt), hasText(session.attempt.uncertainty)]
  const investigateRecords = [
    countSources(session) > 0,
    cleanItems(session.investigate.investigableQuestions).length > 0,
    cleanItems(session.investigate.notes?.map((note) => note.content)).length > 0,
  ]
  const challengeRecords = [
    cleanItems(session.challenge.counterarguments).length > 0,
    cleanItems(session.challenge.alternativeExplanations).length > 0,
  ]
  const verifyRecords = [
    hasText(session.verify.claim),
    Boolean(session.verify.claimLabel),
    hasText(session.verify.justification),
    cleanItems(session.verify.sourcesVerified).length > 0,
  ]
  const reflectRecords = [
    hasText(session.reflect.finalPosition),
    hasText(session.reflect.finalRationale),
    isConfidence(session.reflect.finalConfidence),
    Boolean(session.reflect.positionShift),
    cleanItems(session.reflect.assumptionsChanged).length > 0,
    cleanItems(session.reflect.keyInsights).length > 0,
    hasText(session.reflect.decisiveEvidence),
    hasText(session.reflect.remainingUncertainty),
    cleanItems(session.reflect.nextQuestions).length > 0,
    cleanItems(session.reflect.transferOpportunities).length > 0,
    hasText(session.reflect.transferResponse),
    hasText(session.reflect.transferSafetyCheck),
    hasText(session.reflect.transferOutcome),
    hasText(session.reflect.transferAdjustment),
    cleanItems(session.reflect.revisits?.map((revisit) => revisit.note)).length > 0,
  ]

  const counts: Record<StageId, number> = {
    encounter: encounterRecords.filter(Boolean).length,
    think: thinkRecords.filter(Boolean).length,
    attempt: attemptRecords.filter(Boolean).length,
    investigate: investigateRecords.filter(Boolean).length,
    challenge: challengeRecords.filter(Boolean).length,
    verify: verifyRecords.filter(Boolean).length,
    reflect: reflectRecords.filter(Boolean).length,
  }
  return counts
}

export function getLedgerProgress(session: LearningSession): LedgerProgress {
  const counts = countStageRecords(session)
  const stages = STAGE_ORDER.map((stage) => ({
    stage,
    recorded: counts[stage] > 0,
    records: counts[stage],
  }))
  return {
    stages,
    recordedStages: stages.filter((item) => item.recorded).length,
    totalStages: STAGE_ORDER.length,
  }
}

function mapSources(session: LearningSession): LedgerSource[] {
  return session.investigate.sources
    .filter((source) => hasText(source.title) || hasText(source.url))
    .map((source) => ({
      title: source.title ?? '',
      ...(hasText(source.url) ? { url: source.url } : {}),
      ...(hasText(source.publisher) ? { publisher: source.publisher } : {}),
      ...(hasText(source.date) ? { date: source.date } : {}),
      ...(hasText(source.excerpt) ? { excerpt: source.excerpt } : {}),
      ...(hasText(source.relevance) ? { relevance: source.relevance } : {}),
      ...(hasText(source.limitations) ? { limitations: source.limitations } : {}),
    }))
}

export function buildThinkingLedger(session: LearningSession): ThinkingLedger {
  const before = compact<LedgerEntry>([
    textEntry('understanding', 'encounter', session.encounter.understanding),
    confidenceEntry('understandingConfidence', 'encounter', session.encounter.confidence),
    textEntry('initialPosition', 'think', session.think.initialPosition, true),
    textEntry('rationale', 'think', session.think.rationale),
    confidenceEntry('confidence', 'think', session.think.confidence),
    textEntry('whatWouldChangeMind', 'think', session.think.whatWouldChangeMind),
    textEntry('attempt', 'attempt', session.attempt.attempt),
    textEntry('uncertainty', 'attempt', session.attempt.uncertainty),
  ])

  const discovered = compact<LedgerEntry>([
    listEntry('investigableQuestions', 'investigate', cleanItems(session.investigate.investigableQuestions)),
    listEntry(
      'notes',
      'investigate',
      cleanItems(
        session.investigate.notes?.map((note) =>
          hasText(note.label) ? `${note.label}: ${note.content}` : note.content
        )
      )
    ),
    listEntry('counterarguments', 'challenge', cleanItems(session.challenge.counterarguments)),
    listEntry('alternativeExplanations', 'challenge', cleanItems(session.challenge.alternativeExplanations)),
    textEntry('claim', 'verify', session.verify.claim),
    session.verify.claimLabel && EVIDENCE_LABELS.includes(session.verify.claimLabel)
      ? { kind: 'evidence', key: 'evidenceLabel', stage: 'verify', label: session.verify.claimLabel }
      : null,
    textEntry('justification', 'verify', session.verify.justification),
    listEntry('sourcesVerified', 'verify', cleanItems(session.verify.sourcesVerified)),
    textEntry('decisiveEvidence', 'reflect', session.reflect.decisiveEvidence),
  ])

  const now = compact<LedgerEntry>([
    textEntry('finalPosition', 'reflect', session.reflect.finalPosition, true),
    textEntry('finalRationale', 'reflect', session.reflect.finalRationale),
    confidenceEntry('finalConfidence', 'reflect', session.reflect.finalConfidence),
    session.reflect.positionShift
      ? { kind: 'positionShift', key: 'positionShift', stage: 'reflect', value: session.reflect.positionShift }
      : null,
    listEntry('keyInsights', 'reflect', cleanItems(session.reflect.keyInsights)),
    textEntry('remainingUncertainty', 'reflect', session.reflect.remainingUncertainty),
    listEntry('nextQuestions', 'reflect', cleanItems(session.reflect.nextQuestions)),
    listEntry(
      'revisits',
      'reflect',
      cleanItems(session.reflect.revisits?.map((revisit) => revisit.note))
    ),
  ])

  const sources = mapSources(session)
  const assumptions: LedgerAssumptions = {
    initial: cleanItems(session.encounter.assumptions),
    revised: cleanItems(session.reflect.assumptionsChanged),
  }
  const transfer: LedgerTransfer = {
    promptKind: getTransferPromptKind(session),
    ...(hasText(session.reflect.transferResponse) ? { response: session.reflect.transferResponse } : {}),
    opportunities: cleanItems(session.reflect.transferOpportunities),
    ...(hasText(session.reflect.transferSafetyCheck) ? { safetyCheck: session.reflect.transferSafetyCheck } : {}),
    ...(hasText(session.reflect.transferOutcome) ? { outcome: session.reflect.transferOutcome } : {}),
    ...(hasText(session.reflect.transferAdjustment) ? { adjustment: session.reflect.transferAdjustment } : {}),
  }
  const confidence = {
    initial: isConfidence(session.think.confidence) ? session.think.confidence : ('' as const),
    final: isConfidence(session.reflect.finalConfidence) ? session.reflect.finalConfidence : ('' as const),
  }

  const hasContent =
    before.length > 0 ||
    discovered.length > 0 ||
    now.length > 0 ||
    sources.length > 0 ||
    assumptions.initial.length > 0 ||
    assumptions.revised.length > 0 ||
    Boolean(transfer.response) ||
    transfer.opportunities.length > 0 ||
    Boolean(transfer.safetyCheck) ||
    Boolean(transfer.outcome) ||
    Boolean(transfer.adjustment)

  return {
    before,
    discovered,
    now,
    sources,
    assumptions,
    transfer,
    confidence,
    progress: getLedgerProgress(session),
    hasContent,
  }
}
