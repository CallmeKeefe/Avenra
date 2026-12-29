import type { LearningSession } from '@/types/session'

export interface SessionExportPayload {
  app: 'Avenra'
  exportedAt: string
  note: string
  sessions: LearningSession[]
}

/** Build a portable export containing only device-local learning sessions. */
export function buildSessionExportPayload(
  sessions: LearningSession[],
  exportedAt = new Date().toISOString()
): SessionExportPayload {
  return {
    app: 'Avenra',
    exportedAt,
    note: 'Sessions are stored locally in this browser on this device. This export includes learning sessions only; Companion threads are not saved.',
    sessions,
  }
}
