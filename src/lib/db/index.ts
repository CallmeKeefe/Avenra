/**
 * Dexie.js IndexedDB wrapper for Avenra
 * Local-first persistence for learning sessions
 */

import Dexie, { type EntityTable } from 'dexie';
import { type LearningSession, type SessionMetadata } from '../../types/session';

// Database definition using Dexie v4
// Dexie.v5+ recommends using class extension with version() in constructor
class AvenraDB extends Dexie {
  sessions!: EntityTable<LearningSession, 'id'>;

  constructor() {
    super('AvenraDB');
    this.version(1).stores({
      sessions: '++id, title, createdAt, updatedAt, language, completed, currentStage'
    });
  }
}

export const db = new AvenraDB() as AvenraDB & {
  sessions: EntityTable<LearningSession, 'id'>;
};

// Export type for sessions table
export type { LearningSession } from '../../types/session';

// Helper functions for session CRUD operations
export async function createSession(): Promise<LearningSession> {
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const title = 'New Investigation'; // Will be updated on encounter stage

  const session: LearningSession = {
    id,
    title,
    createdAt: now,
    updatedAt: now,
    language: 'en',
    completed: false,
    currentStage: 'encounter',
    encounter: {
      stage: 'encounter',
    },
    think: {
      stage: 'think',
      confidence: '',
    },
    attempt: {
      stage: 'attempt',
    },
    investigate: {
      stage: 'investigate',
      sources: [],
    },
    challenge: {
      stage: 'challenge',
    },
    verify: {
      stage: 'verify',
    },
    reflect: {
      stage: 'reflect',
      finalConfidence: '',
    },
  };

  await db.sessions.put(session);
  return session;
}

export async function getSession(id: string): Promise<LearningSession | undefined> {
  return await db.sessions.get(id);
}

export async function updateSession(
  id: string,
  updates: Partial<LearningSession>
): Promise<void> {
  await db.sessions.update(id, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteSession(id: string): Promise<void> {
  await db.sessions.delete(id);
}

export async function getAllSessions(): Promise<SessionMetadata[]> {
  return await db.sessions.orderBy('createdAt').reverse().toArray();
}

export async function clearAllSessions(): Promise<void> {
  await db.sessions.clear();
}