/**
 * Shared Companion configuration.
 *
 * Every model listed here is routed through Vercel AI Gateway and was checked
 * against the gateway's model catalogue. The server allowlists the same list,
 * so the browser can never request an arbitrary provider or model.
 */

export const COMPANION_PROVIDER_NAME = 'Vercel AI Gateway'

export interface CompanionModelOption {
  readonly id: string
  readonly label: string
  readonly vendor: string
  readonly noteKey: string
}

export const COMPANION_MODELS = [
  {
    id: 'anthropic/claude-haiku-5.5',
    label: 'Claude Haiku 5.5',
    vendor: 'Anthropic',
    noteKey: 'companion.modelHaikuNote',
  },
  {
    id: 'anthropic/claude-sonnet-5.5',
    label: 'Claude Sonnet 5.5',
    vendor: 'Anthropic',
    noteKey: 'companion.modelSonnetNote',
  },
  {
    id: 'openai/gpt-5.4-mini',
    label: 'GPT 5.4 Mini',
    vendor: 'OpenAI',
    noteKey: 'companion.modelGptNote',
  },
] as const satisfies readonly CompanionModelOption[]

export type CompanionModelId = (typeof COMPANION_MODELS)[number]['id']

export const DEFAULT_COMPANION_MODEL: CompanionModelId = 'anthropic/claude-haiku-5.5'

export function isCompanionModelId(value: unknown): value is CompanionModelId {
  return typeof value === 'string' && COMPANION_MODELS.some((model) => model.id === value)
}

/** Falls back to the default model so callers always render a real label. */
export function getCompanionModel(id: string | undefined): CompanionModelOption {
  return COMPANION_MODELS.find((model) => model.id === id) ?? COMPANION_MODELS[0]
}

export type CompanionActivityPhase =
  | 'idle'
  | 'thinking'
  | 'generating'
  | 'complete'
  | 'error'
  | 'stopped'

export const COMPANION_ACTIVITY_KEYS: Record<CompanionActivityPhase, string> = {
  idle: 'companion.activityIdle',
  thinking: 'companion.activityThinking',
  generating: 'companion.activityGenerating',
  complete: 'companion.activityComplete',
  error: 'companion.activityError',
  stopped: 'companion.activityStopped',
}
