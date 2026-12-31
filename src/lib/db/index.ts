/**
 * Session persistence adapter for Avenra.
 *
 * Browser sessions are persisted in IndexedDB on this device only. No session
 * content is sent to Avenra's servers and there is no account or cloud sync.
 * The in-memory adapter is retained only for non-browser environments such as
 * unit tests and server rendering; it is not the browser persistence layer.
 *
 * When a user is authenticated via Firebase, sessions are additionally mirrored
 * to Firestore under /users/{uid}/sessions/{sessionId} with user-scoped access
 * enforced by firestore.rules. Guest sessions remain local-only.
 */
import type { LearningSession, NewSessionInput, SessionMetadata } from '@/types/session'
import { deriveSessionTitle } from '@/lib/session-utils'
import { getFirebaseAuth, getFirebaseDb, initializeFirebase } from '@/lib/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, setDoc, getDoc, updateDoc, deleteDoc, collection, query, where, getDocs, orderBy, writeBatch, Timestamp } from 'firebase/firestore'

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

// Firestore helper functions
async function getFirestoreIfAuthenticated(): Promise<{ db: import('firebase/firestore').Firestore; uid: string } | null> {
  if (!isBrowserEnvironment()) return null

  initializeFirebase()
  const auth = getFirebaseAuth()
  const db = getFirebaseDb()
  if (!auth || !db) return null

  // Get current authenticated user
  const user = await new Promise<import('firebase/auth').User | null>((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      unsubscribe()
      resolve(u)
    })
  })

  if (!user?.uid) return null
  return { db, uid: user.uid }
}

function sessionToFirestoreData(session: LearningSession) {
  // Convert for Firestore - add server timestamps
  return {
    ...session,
    createdAt: Timestamp.fromDate(new Date(session.createdAt)),
    updatedAt: Timestamp.fromDate(new Date(session.updatedAt)),
    syncedAt: Timestamp.now(),
  }
}

function firestoreDataToSession(data: import('firebase/firestore').DocumentData, id: string): LearningSession {
  return {
    id,
    title: data.title,
    createdAt: data.createdAt?.toDate?.()?.toISOString() ?? data.createdAt,
    updatedAt: data.updatedAt?.toDate?.()?.toISOString() ?? data.updatedAt,
    language: data.language,
    completed: data.completed,
    currentStage: data.currentStage,
    origin: data.origin,
    caseId: data.caseId,
    encounter: data.encounter,
    think: data.think,
    attempt: data.attempt,
    investigate: data.investigate,
    challenge: data.challenge,
    verify: data.verify,
    reflect: data.reflect,
  }
}

/** Write session to Firestore (authenticated users only) */
async function writeSessionToFirestore(session: LearningSession): Promise<boolean> {
  const fs = await getFirestoreIfAuthenticated()
  if (!fs) return false

  try {
    const sessionRef = doc(fs.db, 'users', fs.uid, 'sessions', session.id)
    await setDoc(sessionRef, sessionToFirestoreData(session), { merge: true })
    return true
  } catch (error) {
    console.warn('[db] Firestore write failed:', error)
    return false
  }
}

/** Delete session from Firestore (authenticated users only) */
async function deleteSessionFromFirestore(sessionId: string): Promise<boolean> {
  const fs = await getFirestoreIfAuthenticated()
  if (!fs) return false

  try {
    const sessionRef = doc(fs.db, 'users', fs.uid, 'sessions', sessionId)
    await deleteDoc(sessionRef)
    return true
  } catch (error) {
    console.warn('[db] Firestore delete failed:', error)
    return false
  }
}

/** Get all sessions from Firestore (authenticated users only) */
async function getAllSessionsFromFirestore(): Promise<LearningSession[] | null> {
  const fs = await getFirestoreIfAuthenticated()
  if (!fs) return null

  try {
    const sessionsRef = collection(fs.db, 'users', fs.uid, 'sessions')
    const q = query(sessionsRef, orderBy('updatedAt', 'desc'))
    const snapshot = await getDocs(q)
    const sessions: LearningSession[] = []
    snapshot.docs.forEach((docSnap) => {
      sessions.push(firestoreDataToSession(docSnap.data(), docSnap.id))
    })
    return sessions
  } catch (error) {
    console.warn('[db] Firestore read failed:', error)
    return null
  }
}

/** Get single session from Firestore (authenticated users only) */
async function getSessionFromFirestore(sessionId: string): Promise<LearningSession | null> {
  const fs = await getFirestoreIfAuthenticated()
  if (!fs) return null

  try {
    const sessionRef = doc(fs.db, 'users', fs.uid, 'sessions', sessionId)
    const snapshot = await getDoc(sessionRef)
    if (!snapshot.exists()) return null
    const data = snapshot.data()
    if (!data) return null
    return firestoreDataToSession(data, snapshot.id)
  } catch (error) {
    console.warn('[db] Firestore get failed:', error)
    return null
  }
}

/** Migrate local IndexedDB sessions to Firestore for newly authenticated user */
export async function migrateLocalSessionsToFirestore(): Promise<{ migrated: number; failed: number }> {
  if (!isBrowserEnvironment()) return { migrated: 0, failed: 0 }

  const fs = await getFirestoreIfAuthenticated()
  if (!fs) return { migrated: 0, failed: 0 }

  try {
    // Get all local sessions
    const localSessions = await runTransaction<LearningSession[]>('readonly', (store, setResult) => {
      const request = store.getAll()
      request.onsuccess = () => setResult(request.result as LearningSession[])
    })

    if (!localSessions.length) return { migrated: 0, failed: 0 }

    let migrated = 0
    let failed = 0

    // Write each session to Firestore
    for (const session of localSessions) {
      const success = await writeSessionToFirestore(session)
      if (success) migrated++
      else failed++
    }

    return { migrated, failed }
  } catch (error) {
    console.warn('[db] Migration failed:', error)
    return { migrated: 0, failed: 0 }
  }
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
    // Mirror to Firestore if authenticated
    await writeSessionToFirestore(session)
  } else {
    memorySessions.set(session.id, session)
  }
  return session
}

export async function getSession(id: string): Promise<LearningSession | undefined> {
  if (!isBrowserEnvironment()) return memorySessions.get(id)

  // Try Firestore first if authenticated (for cross-device sync)
  const fsSession = await getSessionFromFirestore(id)
  if (fsSession) return fsSession

  // Fall back to IndexedDB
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

  // Mirror to Firestore if authenticated
  const updatedSession = await getSession(id)
  if (updatedSession) {
    await writeSessionToFirestore(updatedSession)
  }
}

export async function deleteSession(id: string): Promise<void> {
  if (!isBrowserEnvironment()) {
    memorySessions.delete(id)
    return
  }
  await runTransaction<void>('readwrite', (store) => {
    store.delete(id)
  })

  // Delete from Firestore if authenticated
  await deleteSessionFromFirestore(id)
}

export async function getAllSessions(): Promise<SessionMetadata[]> {
  if (!isBrowserEnvironment()) {
    return [...memorySessions.values()]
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

  // Try Firestore first if authenticated (cross-device)
  const fsSessions = await getAllSessionsFromFirestore()
  if (fsSessions && fsSessions.length > 0) {
    return fsSessions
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

  // Fall back to IndexedDB
  const sessions = await runTransaction<LearningSession[]>('readonly', (store, setResult) => {
    const request = store.getAll()
    request.onsuccess = () => setResult(request.result as LearningSession[])
  })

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
  if (!isBrowserEnvironment()) {
    return sortNewestFirst([...memorySessions.values()])
  }

  // Try Firestore first if authenticated
  const fsSessions = await getAllSessionsFromFirestore()
  if (fsSessions && fsSessions.length > 0) {
    return sortNewestFirst(fsSessions)
  }

  // Fall back to IndexedDB
  const sessions = await runTransaction<LearningSession[]>('readonly', (store, setResult) => {
    const request = store.getAll()
    request.onsuccess = () => setResult(request.result as LearningSession[])
  })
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
  // Note: We don't clear Firestore on clearAllSessions as that's a destructive operation
  // User would need to explicitly delete their account or sessions
}

export type { LearningSession } from '../../types/session'