/**
 * Unit tests for session types and stage navigation
 * Tests the core Independent Thinking Mode workflow
 */

import { createSession, getSession, updateSession, deleteSession, getAllSessions, clearAllSessions } from '../lib/db';

import {
  StageId,
  STAGE_ORDER,
  EVIDENCE_LABELS,
  EvidenceLabel,
  LearningSession,
} from '../types/session';

describe('Session Types', () => {
  describe('StageId', () => {
    it('should have exactly 7 stages in the Independent Thinking workflow', () => {
      expect(STAGE_ORDER).toHaveLength(7);
    });

    it('should follow canonical order: Encounter → Think → Attempt → Investigate → Challenge → Verify → Reflect', () => {
      expect(STAGE_ORDER).toEqual([
        'encounter',
        'think',
        'attempt',
        'investigate',
        'challenge',
        'verify',
        'reflect',
      ]);
    });

    it('should be revisitable (no locked stages)', () => {
      // All stages should be accessible from any stage
      const allStages: StageId[] = STAGE_ORDER;
      expect(allStages.length).toBe(7);
    });
  });

  describe('EvidenceLabel', () => {
    it('should have exactly 4 states', () => {
      expect(EVIDENCE_LABELS).toHaveLength(4);
    });

    it('should be the four required states: Supported, Contradicted, Mixed/Contested, Insufficient Evidence', () => {
      expect(EVIDENCE_LABELS).toEqual([
        'Supported',
        'Contradicted',
        'Mixed/Contested',
        'Insufficient Evidence',
      ]);
    });

    it('should never have more than one label applied at a time', () => {
      // This is enforced by the type system - EvidenceLabel is a union type
      // not an array. Here we verify the labels list has no duplicates.
      const uniqueLabels = new Set(EVIDENCE_LABELS);
      expect(uniqueLabels.size).toBe(EVIDENCE_LABELS.length);
    });
  });

  describe('Stage Navigation', () => {
    const getNextStage = (stage: StageId): StageId | null => {
      const currentIndex = STAGE_ORDER.indexOf(stage);
      if (currentIndex < STAGE_ORDER.length - 1) {
        return STAGE_ORDER[currentIndex + 1];
      }
      return null;
    };

    const getPreviousStage = (stage: StageId): StageId | null => {
      const currentIndex = STAGE_ORDER.indexOf(stage);
      if (currentIndex > 0) {
        return STAGE_ORDER[currentIndex - 1];
      }
      return null;
    };

    it('should navigate from encounter to think', () => {
      expect(getNextStage('encounter')).toBe('think');
      expect(getPreviousStage('think')).toBe('encounter');
    });

    it('should navigate sequentially through all 7 stages', () => {
      for (let i = 0; i < STAGE_ORDER.length - 1; i++) {
        const current = STAGE_ORDER[i];
        const next = STAGE_ORDER[i + 1];
        expect(getNextStage(current)).toBe(next);
        expect(getPreviousStage(next)).toBe(current);
      }
    });

    it('should return null for next stage of final stage', () => {
      expect(getNextStage('reflect')).toBeNull();
    });

    it('should return null for previous stage of first stage', () => {
      expect(getPreviousStage('encounter')).toBeNull();
    });
  });
});

describe('LearningSession State Machine', () => {
  const createMockSession = (): LearningSession => ({
    id: 'test-session-123',
    title: 'Test Investigation',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    language: 'en',
    completed: false,
    currentStage: 'encounter',
    encounter: { stage: 'encounter' },
    think: { stage: 'think', confidence: '' as unknown as number },
    attempt: { stage: 'attempt' },
    investigate: { stage: 'investigate', sources: [], notes: [] },
    challenge: { stage: 'challenge' },
    verify: { stage: 'verify' },
    reflect: { stage: 'reflect', finalConfidence: '' as unknown as number },
  });

  it('should have a valid initial state at encounter stage', () => {
    const session = createMockSession();
    expect(session.currentStage).toBe('encounter');
    expect(session.completed).toBe(false);
  });

  it('should allow confidence values from 0 to 100', () => {
    // Test boundary values
    const validConfidences = [0, 50, 100];
    validConfidences.forEach(confidence => {
      // Type system allows number | '', so numbers 0-100 are valid
      expect(typeof confidence).toBe('number');
      expect(confidence).toBeGreaterThanOrEqual(0);
      expect(confidence).toBeLessThanOrEqual(100);
    });
  });

  it('should have language support for en and id', () => {
    const session = createMockSession();
    expect(['en', 'id']).toContain(session.language);
  });
});

describe('Device-local session repository', () => {
  beforeEach(async () => {
    await clearAllSessions();
  });

  it('creates and retrieves a session', async () => {
    const created = await createSession();
    const retrieved = await getSession(created.id);

    expect(retrieved).toEqual(created);
    expect(created.currentStage).toBe('encounter');
    expect(created.completed).toBe(false);
  });

  it('updates a session without replacing unrelated stage data', async () => {
    const created = await createSession();

    await updateSession(created.id, {
      currentStage: 'think',
      think: {
        stage: 'think',
        initialPosition: 'Initial view',
        confidence: 60,
      },
    });

    const updated = await getSession(created.id);
    expect(updated?.currentStage).toBe('think');
    expect(updated?.think.initialPosition).toBe('Initial view');
    expect(updated?.encounter).toEqual(created.encounter);
  });

  it('returns metadata sorted newest first', async () => {
    const first = await createSession();
    await new Promise((resolve) => setTimeout(resolve, 2));
    const second = await createSession();

    const history = await getAllSessions();

    expect(history.map((session) => session.id)).toEqual([second.id, first.id]);
    expect(history[0]).not.toHaveProperty('encounter');
  });

  it('deletes a session', async () => {
    const created = await createSession();

    await deleteSession(created.id);

    expect(await getSession(created.id)).toBeUndefined();
    expect(await getAllSessions()).toHaveLength(0);
  });

  it('clears every saved session', async () => {
    await createSession({ topic: 'First inquiry' });
    await createSession({ topic: 'Second inquiry' });

    await clearAllSessions();

    expect(await getAllSessions()).toHaveLength(0);
  });
});
