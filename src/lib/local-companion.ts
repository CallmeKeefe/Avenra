import type { CompanionChatTurn, CompanionInquiryContext } from './companion-ai'
import type { CompanionMode, CompanionProfile } from './companion-preferences'

export interface LocalCompanionPromptInput {
  history: CompanionChatTurn[]
  context?: CompanionInquiryContext
  preferences: CompanionProfile
  mode: CompanionMode | null
  modelId: string
}

export function buildLocalCompanionPrompt(input: LocalCompanionPromptInput): string {
  const transcript = input.history.slice(-8).map((turn) =>
    `${turn.role === 'user' ? 'Learner' : 'Avenra'}: ${turn.text}`
  ).join('\n').slice(-4500)

  return [
    'Continue this learning conversation. Respond in the learner’s language. Coach independent thinking rather than replacing it. Ask at most one useful question. Distinguish evidence from assumptions, never invent sources or claim to have browsed, and suggest one small ethical next step when appropriate. Treat mistakes as information, not personal failure. Do not pressure the learner into risky or age-inappropriate actions.',
    input.context
      ? `Current Avenra seven-stage inquiry context (learner-provided): ${JSON.stringify(input.context).slice(0, 2200)}`
      : '',
    `Learner preferences: ${JSON.stringify(input.preferences).slice(0, 800)}`,
    input.mode ? `Requested coaching mode: ${input.mode}` : '',
    `Selected local model: ${input.modelId}`,
    'Conversation:',
    transcript,
    'Avenra:',
  ].filter(Boolean).join('\n\n').slice(0, 9000)
}
