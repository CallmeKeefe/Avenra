/**
 * Unit tests for localStorage persistence and guest session recovery
 */

import { createSession, getSession, updateSession, deleteSession, getAllSessions, clearAllSessions } from '../lib/db';

describe('LocalStorage Persistence Adapter', () => {
  beforeEach(async () => {
    await clearAllSessions();
  });

  afterEach(async () => {
    await clearAllSessions();
  });

  it('persists session creation and retrieves it', async () => {
    const session = await createSession({ topic: 'Persistence Test Topic' });
    const fetched = await getSession(session.id);

    expect(fetched).toBeDefined();
    expect(fetched?.id).toBe(session.id);
    expect(fetched?.encounter.topic).toBe('Persistence Test Topic');
  });

  it('updates session state and preserves fields', async () => {
    const session = await createSession({ topic: 'Original Topic' });
    await updateSession(session.id, {
      currentStage: 'verify',
      verify: { stage: 'verify', claimLabel: 'Supported' },
    });

    const updated = await getSession(session.id);
    expect(updated?.currentStage).toBe('verify');
    expect(updated?.verify.claimLabel).toBe('Supported');
    expect(updated?.encounter.topic).toBe('Original Topic');
  });

  it('deletes session correctly', async () => {
    const session = await createSession({ topic: 'Delete Me' });
    expect(await getSession(session.id)).toBeDefined();

    await deleteSession(session.id);
    expect(await getSession(session.id)).toBeUndefined();
  });

  it('returns all sessions sorted by createdAt descending', async () => {
    const s1 = await createSession({ topic: 'First' });
    // Small delay to ensure timestamp difference
    await new Promise((r) => setTimeout(r, 5));
    const s2 = await createSession({ topic: 'Second' });

    const all = await getAllSessions();
    expect(all).toHaveLength(2);
    expect(all[0].id).toBe(s2.id);
    expect(all[1].id).toBe(s1.id);
  });
});
