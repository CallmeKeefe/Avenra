/**
 * Temporary in-memory session adapter for the prototype scaffold.
 *
 * This intentionally does not persist data across reloads or browser restarts.
 * D-006/OQ-4 remain unresolved; do not replace this with a persistent storage
 * technology until the project owner approves a documented decision.
 */
import type { LearningSession, SessionMetadata } from '../../types/session'

const sessions = new Map<string, LearningSession>()

export async function createSession(): Promise<LearningSession> {
  const now = new Date().toISOString()
  const session: LearningSession = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 9),
    title: 'New Investigation',
    createdAt: now,
    updatedAt: now,
    language: 'en',
    completed: false,
    currentStage: 'encounter',
    encounter: { stage: 'encounter' },
    think: { stage: 'think', confidence: '' },
    attempt: { stage: 'attempt' },
    investigate: { stage: 'investigate', sources: [] },
    challenge: { stage: 'challenge' },
    verify: { stage: 'verify' },
    reflect: { stage: 'reflect', finalConfidence: '' },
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

export async function clearAllSessions(): Promise<void> {
  sessions.clear()
}

export type { LearningSession } from '../../types/session'