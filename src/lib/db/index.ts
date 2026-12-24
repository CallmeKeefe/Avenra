/**
 * Temporary in-memory session adapter for the prototype scaffold.
 *
 * This intentionally does not persist data across reloads or browser restarts.
 * D-006/OQ-4 remain unresolved; do not replace this with a persistent storage
 * technology until the project owner approves a documented decision.
 */
import type { LearningSession, NewSessionInput, SessionMetadata } from '../../types/session'
import { deriveSessionTitle } from '../session-utils'

const sessions = new Map<string, LearningSession>()

export async function createSession(input: NewSessionInput = {}): Promise<LearningSession> {
  const now = new Date().toISOString()
  const titleSeed = input.title ?? input.topic ?? input.question ?? input.claim ?? ''
  const session: LearningSession = {
    id: crypto.randomUUID(),
    title: deriveSessionTitle(titleSeed),
    createdAt: now,
    updatedAt: now,
    language: input.language ?? 'en',
    completed: false,
    currentStage: 'encounter',
    encounter: {
      stage: 'encounter',
      ...(input.topic ? { topic: input.topic } : {}),
      ...(input.question ? { question: input.question } : {}),
      ...(input.claim ? { claim: input.claim } : {}),
      ...(input.source ? { source: input.source } : {}),
    },
    think: { stage: 'think', confidence: '' },
    attempt: { stage: 'attempt' },
    investigate: { stage: 'investigate', sources: [] },
    challenge: { stage: 'challenge' },
    verify: { stage: 'verify' },
    reflect: { stage: 'reflect', finalConfidence: '' },
    ...(input.origin ? { origin: input.origin } : {}),
    ...(input.caseId ? { caseId: input.caseId } : {}),
  }

  sessions.set(session.id, session)
  return session
}

export async function getSession(id: string): Promise<LearningSession | undefined> {
  return sessions.get(id)
}

export async function updateSession(
  id: string,
  updates: Partial<LearningSession>
): Promise<void> {
  const current = sessions.get(id)
  if (!current) return

  sessions.set(id, {
    ...current,
    ...updates,
    updatedAt: new Date().toISOString(),
  })
}

export async function deleteSession(id: string): Promise<void> {
  sessions.delete(id)
}

export async function getAllSessions(): Promise<SessionMetadata[]> {
  return [...sessions.values()]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(({ id, title, createdAt, updatedAt, language, completed, currentStage }) => ({
      id,
      title,
      createdAt,
      updatedAt,
      language,
      completed,
      currentStage,
    }))
}

/** Full session records for the Knowledge Library, newest first. Read-only. */
export async function getAllSessionsDetailed(): Promise<LearningSession[]> {
  return [...sessions.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

/** The inquiry the learner most recently worked on in this tab. */
export async function getMostRecentSession(): Promise<LearningSession | undefined> {
  return [...sessions.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0]
}

export async function clearAllSessions(): Promise<void> {
  sessions.clear()
}

export type { LearningSession } from '../../types/session'
