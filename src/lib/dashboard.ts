/**
 * Personal dashboard derivations.
 *
 * Every value here is calculated from real in-memory sessions and the
 * learner's explicit Companion profile. There are no invented scores, streaks
 * or statistics: when nothing has been recorded, the lists are simply empty.
 */
import type { LearningSession, PositionShift, StageId } from '@/types/session'
import { getStageCompletion, getSessionDisplayTitle } from './session-utils'
import { getLedgerProgress } from './ledger'
import {
  getChangedPreferenceKeys,
  type CompanionProfile,
  type LearningGoal,
  type MemoryPreference,
} from './companion-preferences'

export type DashboardOrigin = 'inquiry' | 'opinion-arena' | 'media-detective'

export interface DashboardInquiry {
  id: string
  title: string
  stage: StageId
  filledStages: number
  recordedStages: number
  totalStages: number
  updatedAt: string
  origin: DashboardOrigin
}

export interface DashboardInvestigation {
  id: string
  title: string
  origin: 'opinion-arena' | 'media-detective'
  caseId?: string
  updatedAt: string
  positionShift?: PositionShift
  evidenceLabel?: string
}

export interface DashboardOpenQuestion {
  text: string
  sessionId: string
  sessionTitle: string
  kind: 'next' | 'investigate'
}

export interface DashboardThinking {
  totalSessions: number
  sessionsWithRecordedThinking: number
  stagesRecorded: number
  assumptionsRecorded: number
  positionCounts: Record<PositionShift, number>
}

export interface DashboardPersonalisation {
  customised: boolean
  goals: LearningGoal[]
  changedKeys: string[]
  hasNote: boolean
}

export interface DashboardData {
  activeInquiries: DashboardInquiry[]
  openQuestions: DashboardOpenQuestion[]
  recentInvestigations: DashboardInvestigation[]
  recentLearning: DashboardInquiry[]
  thinking: DashboardThinking
  personalisation: DashboardPersonalisation
  memoryPreference: MemoryPreference
}

const MAX_ACTIVE = 4
const MAX_QUESTIONS = 8
const MAX_INVESTIGATIONS = 6

function byRecent(a: LearningSession, b: LearningSession): number {
  return b.updatedAt.localeCompare(a.updatedAt)
}

function hasText(value: string | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function toInquiry(session: LearningSession): DashboardInquiry {
  const completion = getStageCompletion(session)
  const filledStages = Object.values(completion).filter(Boolean).length
  return {
    id: session.id,
    title: getSessionDisplayTitle(session),
    stage: session.currentStage,
    filledStages,
    recordedStages: getLedgerProgress(session).recordedStages,
    totalStages: 7,
    updatedAt: session.updatedAt,
    origin: session.origin ?? 'inquiry',
  }
}

/** Open questions are only the ones the learner actually wrote down. */
export function collectOpenQuestions(sessions: LearningSession[]): DashboardOpenQuestion[] {
  const seen = new Set<string>()
  const questions: DashboardOpenQuestion[] = []

  for (const session of [...sessions].sort(byRecent)) {
    const title = getSessionDisplayTitle(session)
    const add = (raw: string | undefined, kind: DashboardOpenQuestion['kind']) => {
      if (!hasText(raw)) return
      const text = raw.trim()
      const key = text.toLowerCase().replace(/[?!.\s]+$/g, '')
      if (!key || seen.has(key)) return
      seen.add(key)
      questions.push({ text, sessionId: session.id, sessionTitle: title, kind })
    }
    for (const item of session.reflect.nextQuestions ?? []) add(item, 'next')
    for (const item of session.investigate.investigableQuestions ?? []) add(item, 'investigate')
    if (questions.length >= MAX_QUESTIONS) break
  }

  return questions.slice(0, MAX_QUESTIONS)
}

export function buildDashboardData(
  sessions: LearningSession[],
  profile: CompanionProfile
): DashboardData {
  const sorted = [...sessions].sort(byRecent)

  const inquiries = sorted.map(toInquiry)
  const activeInquiries = inquiries.filter((item) => !sessions.find((s) => s.id === item.id)?.completed).slice(0, MAX_ACTIVE)

  const positionCounts: Record<PositionShift, number> = {
    changed: 0,
    refined: 0,
    retained: 0,
    suspended: 0,
  }
  let sessionsWithRecordedThinking = 0
  let stagesRecorded = 0
  let assumptionsRecorded = 0

  for (const session of sessions) {
    const progress = getLedgerProgress(session)
    stagesRecorded += progress.recordedStages
    if (progress.recordedStages > 0) sessionsWithRecordedThinking += 1
    if ((session.encounter.assumptions ?? []).some(hasText)) assumptionsRecorded += 1
    const shift = session.reflect.positionShift
    if (shift && shift in positionCounts) positionCounts[shift] += 1
  }

  const recentInvestigations: DashboardInvestigation[] = sorted
    .filter((session) => session.origin === 'opinion-arena' || session.origin === 'media-detective')
    .slice(0, MAX_INVESTIGATIONS)
    .map((session) => ({
      id: session.id,
      title: getSessionDisplayTitle(session),
      origin: session.origin as 'opinion-arena' | 'media-detective',
      ...(session.caseId ? { caseId: session.caseId } : {}),
      updatedAt: session.updatedAt,
      ...(session.reflect.positionShift ? { positionShift: session.reflect.positionShift } : {}),
      ...(session.verify.claimLabel ? { evidenceLabel: session.verify.claimLabel } : {}),
    }))

  const recentLearning = inquiries.slice(0, MAX_ACTIVE)

  const changedKeys = getChangedPreferenceKeys(profile)

  return {
    activeInquiries,
    openQuestions: collectOpenQuestions(sessions),
    recentInvestigations,
    recentLearning,
    thinking: {
      totalSessions: sessions.length,
      sessionsWithRecordedThinking,
      stagesRecorded,
      assumptionsRecorded,
      positionCounts,
    },
    personalisation: {
      customised:
        changedKeys.length > 0 || profile.goals.length > 0 || profile.note.trim().length > 0,
      goals: profile.goals,
      changedKeys,
      hasNote: profile.note.trim().length > 0,
    },
    memoryPreference: profile.memory,
  }
}
