/**
 * Guest-first local session repository.
 *
 * Browser sessions are persisted in IndexedDB on this device only. No session
 * content is sent to Avenra's servers and there is no account or cloud sync.
 * The in-memory adapter is retained only for non-browser environments such as
 * unit tests and server rendering; it is not the browser persistence layer.
 */
import type { LearningSession, NewSessionInput, SessionMetadata } from '../../types/session'
import { deriveSessionTitle } from '../session-utils'

const DATABASE_NAME = 'avenra-local-data'
const DATABASE_VERSION = 1
const SESSION_STORE = 'learning-sessions'
const memorySessions = new Map<string, LearningSession>()

let databasePromise: Promise<IDBDatabase> | null = null

function isBrowserEnvironment(): boolean {
  return typeof window !== 'undefined'
}

function openDatabase(): Promise<IDBDatabase> {
  if (!isBrowserEnvironment() || typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB is not available in this browser'))
  }
  if (databasePromise) return databasePromise

  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION)
    let wasBlocked = false

    request.onupgradeneeded = () => {
      const database = request.result
      if (!database.objectStoreNames.contains(SESSION_STORE)) {
        database.createObjectStore(SESSION_STORE, { keyPath: 'id' })
      }
    }

    request.onsuccess = () => {
      const database = request.result
      if (wasBlocked) {
        database.close()
        return
      }
      database.onversionchange = () => {
        database.close()
        databasePromise = null
      }
      resolve(database)
    }

    request.onerror = () => {
      databasePromise = null
      reject(request.error ?? new Error('Unable to open local session storage'))
    }

    request.onblocked = () => {
      wasBlocked = true
      databasePromise = null
      reject(new Error('Local session storage is blocked by another open Avenra tab'))
    }
  })

  return databasePromise
}

function runTransaction<T>(
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore, setResult: (value: T) => void) => void
): Promise<T> {
  return openDatabase().then((database) => new Promise<T>((resolve, reject) => {
    const transaction = database.transaction(SESSION_STORE, mode)
    let result = undefined as T

    transaction.oncomplete = () => resolve(result)
    transaction.onerror = () => reject(transaction.error ?? new Error('Local session storage transaction failed'))
    transaction.onabort = () => reject(transaction.error ?? new Error('Local session storage transaction was aborted'))

    try {
      operation(transaction.objectStore(SESSION_STORE), (value) => {
        result = value
      })
    } catch (error) {
      transaction.abort()
      reject(error)
    }
  }))
}

function sortNewestFirst(sessions: LearningSession[]): LearningSession[] {
  return sessions.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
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

  if (isBrowserEnvironment()) {
    await runTransaction<void>('readwrite', (store) => store.add(session))
  } else {
    memorySessions.set(session.id, session)
  }
  return session
}

export async function getSession(id: string): Promise<LearningSession | undefined> {
  if (!isBrowserEnvironment()) return memorySessions.get(id)
  return runTransaction<LearningSession | undefined>('readonly', (store, setResult) => {
    const request = store.get(id)
    request.onsuccess = () => setResult(request.result as LearningSession | undefined)
  })
}

export async function updateSession(
  id: string,
  updates: Partial<LearningSession>
): Promise<void> {
  if (!isBrowserEnvironment()) {
    const current = memorySessions.get(id)
    if (!current) return
    memorySessions.set(id, { ...current, ...updates, updatedAt: new Date().toISOString() })
    return
  }

  await runTransaction<void>('readwrite', (store) => {
    const request = store.get(id)
    request.onsuccess = () => {
      const current = request.result as LearningSession | undefined
      if (!current) return
      store.put({ ...current, ...updates, updatedAt: new Date().toISOString() })
    }
  })
}

export async function deleteSession(id: string): Promise<void> {
  if (!isBrowserEnvironment()) {
    memorySessions.delete(id)
    return
  }
  await runTransaction<void>('readwrite', (store) => {
    store.delete(id)
  })
}

export async function getAllSessions(): Promise<SessionMetadata[]> {
  const sessions = isBrowserEnvironment()
    ? await runTransaction<LearningSession[]>('readonly', (store, setResult) => {
        const request = store.getAll()
        request.onsuccess = () => setResult(request.result as LearningSession[])
      })
    : [...memorySessions.values()]

  return sessions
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
  const sessions = isBrowserEnvironment()
    ? await runTransaction<LearningSession[]>('readonly', (store, setResult) => {
        const request = store.getAll()
        request.onsuccess = () => setResult(request.result as LearningSession[])
      })
    : [...memorySessions.values()]
  return sortNewestFirst(sessions)
}

/** The inquiry most recently updated on this device. */
export async function getMostRecentSession(): Promise<LearningSession | undefined> {
  return (await getAllSessionsDetailed())[0]
}

export async function clearAllSessions(): Promise<void> {
  if (!isBrowserEnvironment()) {
    memorySessions.clear()
    return
  }
  await runTransaction<void>('readwrite', (store) => {
    store.clear()
  })
}

export type { LearningSession } from '../../types/session'
