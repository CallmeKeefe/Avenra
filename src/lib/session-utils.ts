import { STAGE_ORDER, type LearningSession, type StageId } from '@/types/session'

const MAX_TITLE_LENGTH = 72

/**
 * Turn a learner's first question into a short, readable session title.
 * Falls back to the provided default when there is nothing to derive.
 */
export function deriveSessionTitle(input: string | undefined, fallback = 'New Investigation'): string {
  const cleaned = (input ?? '').replace(/\s+/g, ' ').trim()
  if (!cleaned) return fallback
  if (cleaned.length <= MAX_TITLE_LENGTH) return cleaned
  return `${cleaned.slice(0, MAX_TITLE_LENGTH - 1).trimEnd()}…`
}

export function getStageIndex(stage: StageId): number {
  return STAGE_ORDER.indexOf(stage)
}

export function getNextStage(stage: StageId): StageId | null {
  const index = STAGE_ORDER.indexOf(stage)
  if (index < 0 || index >= STAGE_ORDER.length - 1) return null
  return STAGE_ORDER[index + 1]
}

export function getPreviousStage(stage: StageId): StageId | null {
  const index = STAGE_ORDER.indexOf(stage)
  if (index <= 0) return null
  return STAGE_ORDER[index - 1]
}

/** Best-effort human title for an inquiry, preferring what the learner wrote. */
export function getSessionDisplayTitle(session: LearningSession): string {
  const candidate =
    session.encounter.topic?.trim() ||
    session.encounter.question?.trim() ||
    session.encounter.claim?.trim()
  return candidate || session.title || 'Untitled inquiry'
}

/** The tentative narrow claim that verification is about. */
export function getSessionClaim(session: LearningSession): string {
  return (session.verify.claim || session.encounter.claim || '').trim()
}

export function countSources(session: LearningSession): number {
  return session.investigate.sources.filter((source) =>
    Boolean(source.title?.trim() || source.url?.trim())
  ).length
}

/** Per-stage record of whether the learner has put anything into that stage. */
export function getStageCompletion(session: LearningSession): Record<StageId, boolean> {
  return {
    encounter: Boolean(
      session.encounter.topic?.trim() || session.encounter.claim?.trim() || session.encounter.question?.trim()
    ),
    think: Boolean(session.think.initialPosition?.trim()),
    attempt: Boolean(session.attempt.attempt?.trim()),
    investigate: countSources(session) > 0,
    challenge: Boolean(
      (session.challenge.counterarguments ?? []).some((item) => item.trim()) ||
        (session.challenge.alternativeExplanations ?? []).some((item) => item.trim())
    ),
    verify: Boolean(session.verify.claimLabel && session.verify.justification?.trim()),
    reflect: Boolean(session.reflect.finalPosition?.trim() || (session.reflect.keyInsights ?? []).length > 0),
  }
}

export function countFilledStages(session: LearningSession): number {
  const filled = getStageCompletion(session)
  return STAGE_ORDER.filter((stage) => filled[stage]).length
}

export function isStageId(value: string): value is StageId {
  return (STAGE_ORDER as string[]).includes(value)
}
