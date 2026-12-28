import type { StageId } from '@/types/session'

/**
 * Each of the seven stages carries one tone from the brand's violet → teal → sand
 * progression. Used for small identity marks, never as the only signal of state.
 */
export const STAGE_TONE: Record<StageId, { color: string; soft: string }> = {
  encounter: { color: 'hsl(var(--stage-encounter))', soft: 'hsl(var(--stage-encounter) / 0.12)' },
  think: { color: 'hsl(var(--stage-think))', soft: 'hsl(var(--stage-think) / 0.12)' },
  attempt: { color: 'hsl(var(--stage-attempt))', soft: 'hsl(var(--stage-attempt) / 0.12)' },
  investigate: { color: 'hsl(var(--stage-investigate))', soft: 'hsl(var(--stage-investigate) / 0.14)' },
  challenge: { color: 'hsl(var(--stage-challenge))', soft: 'hsl(var(--stage-challenge) / 0.14)' },
  verify: { color: 'hsl(var(--stage-verify))', soft: 'hsl(var(--stage-verify) / 0.12)' },
  reflect: { color: 'hsl(var(--stage-reflect))', soft: 'hsl(var(--stage-reflect) / 0.12)' },
}
