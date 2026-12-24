/**
 * Design-only definitions for the future Personal Memory system.
 * No memory is stored or read anywhere in the app today. The Memory page
 * presents these as a clearly labelled prototype.
 */

export type MemoryLayerId = 'preference' | 'semantic' | 'episodic' | 'project' | 'working' | 'summary'

export interface MemoryLayer {
  id: MemoryLayerId
  example: string
  retention: string
  permission: string
}

export const MEMORY_LAYERS: MemoryLayer[] = [
  {
    id: 'preference',
    example: '“Prefers concise answers and examples first.”',
    retention: 'Until the learner changes it in Personalisation.',
    permission: 'Chosen explicitly; never inferred.',
  },
  {
    id: 'semantic',
    example: '“I verified that the meta-analysis covered 49 experiments.”',
    retention: 'Until removed by the learner.',
    permission: 'Learner-approved note only.',
  },
  {
    id: 'episodic',
    example: '“Completed the Media Detective case on missing context.”',
    retention: 'Until the learner deletes it; original session kept separately.',
    permission: 'Never created automatically in V1.',
  },
  {
    id: 'project',
    example: '“Debate club project on recommendation algorithms.”',
    retention: 'Life of the project.',
    permission: 'Explicitly attached to a project.',
  },
  {
    id: 'working',
    example: 'The current conversation and attached inquiry.',
    retention: 'Current conversation only; not retained after the session ends.',
    permission: 'Automatic only for the active conversation.',
  },
  {
    id: 'summary',
    example: '“We compared three perspectives on popularity; unresolved: whether ratings are independent.”',
    retention: 'Stored with a link to the original record.',
    permission: 'Shown for inspection and correction before use.',
  },
]

export interface MemoryExampleField {
  key: string
  example: string
}

/** One clearly illustrative record used to explain the proposed schema. */
export const MEMORY_RECORD_EXAMPLE: MemoryExampleField[] = [
  { key: 'id', example: 'mem_example_001 (illustrative)' },
  { key: 'content', example: '“I prefer to try a problem before seeing a worked solution.”' },
  { key: 'type', example: 'preference' },
  { key: 'source', example: 'learner-written note in Personalisation' },
  { key: 'sourceReference', example: 'personalise#note' },
  { key: 'createdAt', example: '2026-01-01T09:00:00Z (example)' },
  { key: 'lastConfirmedAt', example: '2026-01-01T09:00:00Z (example)' },
  { key: 'status', example: 'active' },
  { key: 'confidence', example: 'explicit — stated by the learner' },
  { key: 'scope', example: 'all conversations' },
  { key: 'permission', example: 'use in Companion: yes' },
  { key: 'expiresAt', example: 'when changed or deleted' },
  { key: 'relations', example: 'supports preference: independent-first' },
  { key: 'correctionHistory', example: 'none (example)' },
]

export interface MemoryControl {
  id: string
  implemented: boolean
}

export const MEMORY_CONTROLS: MemoryControl[] = [
  { id: 'inspect', implemented: false },
  { id: 'correct', implemented: false },
  { id: 'delete', implemented: false },
  { id: 'exclude', implemented: false },
  { id: 'pause', implemented: false },
  { id: 'export', implemented: false },
]
