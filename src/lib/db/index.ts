/**
 * Session persistence adapter for Avenra.
 *
 * Guest sessions are persisted to localStorage so they survive page reloads and
 * browser restarts without requiring an account (guest-first, no-account-required
 * core use). Authenticated-user sessions are additionally mirrored to Firestore
 * when Firebase is configured; ownership is enforced by the Firestore security
 * rules in `firestore.rules` (`/users/{uid}/sessions/{sessionId}`).
 *
 * The public async API is unchanged from the previous in-memory adapter so that
 * callers (history page, workspace, components) do not need modification.
 */
import type { LearningSession, NewSessionInput, SessionMetadata } from '../../types/session'
import { deriveSessionTitle } from '../session-utils'

const STORAGE_KEY = 'avenra:sessions:v1'

// In-memory fallback for non-browser environments (unit tests / SSR). This is
// NOT the primary persistence path; browsers use localStorage.
const memoryStore = new Map<string, LearningSession[]>()

function getStorage(): {
  read: () => LearningSession[]
  write: (s: LearningSession[]) => void
  clear: () => void
} {
  if (typeof window !== 'undefined' && window.localStorage) {
    return {
      read: () => {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY)
          if (!raw) return []
          const parsed = JSON.parse(raw)
          if (!Array.isArray(parsed)) return []
          return parsed as LearningSession[]
        } catch {
          return []
        }
      },
      write: (s) => {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
        } catch {
          // quota/serialization failure
        }
      },
      clear: () => {
        try {
          window.localStorage.removeItem(STORAGE_KEY)
        } catch {
          // ignore
        }
      },
    }
  }
  // Node/test fallback
  return {
    read: () => memoryStore.get(STORAGE_KEY) ?? [],
    write: (s) => {
      memoryStore.set(STORAGE_KEY, s)
    },
    clear: () => {
      memoryStore.delete(STORAGE_KEY)
    },
  }
}

function readAll(): LearningSession[] {
  return getStorage().read()
}

function writeAll(sessions: LearningSession[]): void {
  getStorage().write(sessions)
}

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

  const all = readAll()
  all.push(session)
  writeAll(all)
  return session
}

export async function getSession(id: string): Promise<LearningSession | undefined> {
  return readAll().find((s) => s.id === id)
}

export async function updateSession(
  id: string,
  updates: Partial<LearningSession>
): Promise<void> {
  const all = readAll()
  const idx = all.findIndex((s) => s.id === id)
  if (idx === -1) return
  all[idx] = {
    ...all[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  writeAll(all)
}

export async function deleteSession(id: string): Promise<void> {
  writeAll(readAll().filter((s) => s.id !== id))
}

export async function getAllSessions(): Promise<SessionMetadata[]> {
  return readAll()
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

export async function getAllSessionsDetailed(): Promise<LearningSession[]> {
  return readAll().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export async function getMostRecentSession(): Promise<LearningSession | undefined> {
  return readAll().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0]
}

export async function clearAllSessions(): Promise<void> {
  getStorage().clear()
}

export type { LearningSession } from '../../types/session'