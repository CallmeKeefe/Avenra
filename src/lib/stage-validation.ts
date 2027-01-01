import type { EvidenceLabel, ResearchNote, Source } from '@/types/session'

export function canCompleteInvestigate(input: {
  sources: Source[]
  noRelevantSourcesFound?: boolean
  questions?: string[]
  notes?: ResearchNote[]
}): boolean {
  const hasSource = input.sources.some(
    (source) => Boolean(source.title?.trim() || source.url?.trim())
  )
  if (hasSource) return true

  const hasInvestigationQuestion = input.questions?.some((question) => question.trim()) ?? false
  const hasWorkingNote = input.notes?.some((note) => note.content.trim()) ?? false

  return Boolean(input.noRelevantSourcesFound && hasInvestigationQuestion && hasWorkingNote)
}

export function canCompleteVerify(input: {
  claimLabel?: EvidenceLabel
  justification?: string
  sourcesVerified?: string[]
  noSourcesVerified?: boolean
}): boolean {
  const hasVerifiedSource = input.sourcesVerified?.some((source) => source.trim()) ?? false
  const hasReasoning = Boolean(input.justification?.trim())
  const canRecordNoSource = input.claimLabel === 'Insufficient Evidence' && input.noSourcesVerified

  return Boolean(input.claimLabel && hasReasoning && (hasVerifiedSource || canRecordNoSource))
}
