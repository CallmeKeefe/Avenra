import type { EvidenceLabel } from '@/types/session'

/** Token-backed class for each provisional evidence label (always shown with its text). */
export const EVIDENCE_LABEL_CLASS: Record<EvidenceLabel, string> = {
  Supported: 'evidence-supported',
  Contradicted: 'evidence-contradicted',
  'Mixed/Contested': 'evidence-mixed',
  'Insufficient Evidence': 'evidence-insufficient',
}
