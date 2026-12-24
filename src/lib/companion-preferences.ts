/**
 * "Teach Avenra How You Think" — explicit, user-controlled Companion settings.
 *
 * Everything here is a preference the learner selected on purpose. Nothing is
 * inferred from behaviour, and the profile is never treated as a personality
 * assessment. The browser stores the profile in localStorage (same pattern as
 * the existing language and theme preferences); the server re-validates every
 * value against the allowlists below before it reaches the prompt.
 */

export const COMPANION_PROFILE_STORAGE_KEY = 'avenra-companion-profile'
export const COMPANION_NOTE_MAX_CHARS = 280

export type CompanionMode =
  | 'independent-first'
  | 'hint-first'
  | 'challenge'
  | 'research'
  | 'explain'
  | 'review'

export type ResponseDepth = 'concise' | 'balanced' | 'detailed'
export type ExplanationStyle = 'direct' | 'examples' | 'step-by-step' | 'socratic' | 'conceptual'
export type ChallengeLevel = 'gentle' | 'balanced' | 'rigorous'
export type HintBehaviour = 'independent-first' | 'hint-first' | 'direct'
export type FollowUpFrequency = 'rare' | 'adaptive' | 'frequent'
export type ToneStyle = 'neutral' | 'encouraging' | 'formal'
export type VisualSupport = 'text' | 'diagrams' | 'examples'
export type FeedbackStyle = 'gentle' | 'direct' | 'detailed'
export type MemoryPreference = 'off' | 'selected' | 'approved'

export type LearningGoal =
  | 'learn-deeply'
  | 'think-critically'
  | 'research-better'
  | 'make-decisions'
  | 'create-projects'
  | 'understand-difficult'
  | 'improve-writing'
  | 'explore-subjects'

export interface CompanionProfile {
  goals: LearningGoal[]
  responseDepth: ResponseDepth
  explanationStyle: ExplanationStyle
  challengeLevel: ChallengeLevel
  hintBehaviour: HintBehaviour
  followUp: FollowUpFrequency
  tone: ToneStyle
  visualSupport: VisualSupport
  feedback: FeedbackStyle
  memory: MemoryPreference
  /** The learner's own description of what helps them learn, kept verbatim. */
  note: string
  updatedAt?: string
}

export const COMPANION_MODES: CompanionMode[] = [
  'independent-first',
  'hint-first',
  'challenge',
  'research',
  'explain',
  'review',
]

export const LEARNING_GOALS: LearningGoal[] = [
  'learn-deeply',
  'think-critically',
  'research-better',
  'make-decisions',
  'create-projects',
  'understand-difficult',
  'improve-writing',
  'explore-subjects',
]

export type PreferenceKey = Exclude<keyof CompanionProfile, 'goals' | 'note' | 'updatedAt'>

export const COMPANION_OPTIONS: { [Key in PreferenceKey]: readonly string[] } = {
  responseDepth: ['concise', 'balanced', 'detailed'],
  explanationStyle: ['direct', 'examples', 'step-by-step', 'socratic', 'conceptual'],
  challengeLevel: ['gentle', 'balanced', 'rigorous'],
  hintBehaviour: ['independent-first', 'hint-first', 'direct'],
  followUp: ['rare', 'adaptive', 'frequent'],
  tone: ['neutral', 'encouraging', 'formal'],
  visualSupport: ['text', 'diagrams', 'examples'],
  feedback: ['gentle', 'direct', 'detailed'],
  memory: ['off', 'selected', 'approved'],
}

export const DEFAULT_COMPANION_PROFILE: CompanionProfile = {
  goals: [],
  responseDepth: 'balanced',
  explanationStyle: 'examples',
  challengeLevel: 'balanced',
  hintBehaviour: 'hint-first',
  followUp: 'adaptive',
  tone: 'neutral',
  visualSupport: 'text',
  feedback: 'gentle',
  memory: 'off',
  note: '',
}

export const PREFERENCE_KEYS = Object.keys(COMPANION_OPTIONS) as PreferenceKey[]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isAllowed<T extends string>(value: unknown, allowed: readonly string[]): value is T {
  return typeof value === 'string' && allowed.includes(value)
}

export function isCompanionMode(value: unknown): value is CompanionMode {
  return isAllowed<CompanionMode>(value, COMPANION_MODES)
}

export function isLearningGoal(value: unknown): value is LearningGoal {
  return isAllowed<LearningGoal>(value, LEARNING_GOALS)
}

/**
 * Turns any untrusted value into a valid profile. Unknown fields are dropped,
 * invalid choices fall back to the default, and goals are de-duplicated.
 */
export function sanitizeCompanionProfile(value: unknown): CompanionProfile {
  if (!isRecord(value)) return { ...DEFAULT_COMPANION_PROFILE, goals: [] }

  const profile: CompanionProfile = { ...DEFAULT_COMPANION_PROFILE, goals: [] }

  const goals = Array.isArray(value.goals) ? value.goals : []
  profile.goals = LEARNING_GOALS.filter((goal) => goals.includes(goal))

  for (const key of PREFERENCE_KEYS) {
    const raw = value[key]
    if (isAllowed(raw, COMPANION_OPTIONS[key])) {
      // Each option list contains exactly the option type for its key.
      ;(profile as unknown as Record<PreferenceKey, string>)[key] = raw
    }
  }

  if (typeof value.note === 'string') {
    profile.note = value.note.trim().slice(0, COMPANION_NOTE_MAX_CHARS)
  }
  if (typeof value.updatedAt === 'string' && value.updatedAt.length <= 40) {
    profile.updatedAt = value.updatedAt
  }

  return profile
}

export function readStoredCompanionProfile(): CompanionProfile {
  if (typeof window === 'undefined') return { ...DEFAULT_COMPANION_PROFILE, goals: [] }
  try {
    const raw = window.localStorage.getItem(COMPANION_PROFILE_STORAGE_KEY)
    if (!raw) return { ...DEFAULT_COMPANION_PROFILE, goals: [] }
    return sanitizeCompanionProfile(JSON.parse(raw))
  } catch {
    return { ...DEFAULT_COMPANION_PROFILE, goals: [] }
  }
}

export function storeCompanionProfile(profile: CompanionProfile): CompanionProfile {
  const next = sanitizeCompanionProfile({ ...profile, updatedAt: new Date().toISOString() })
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COMPANION_PROFILE_STORAGE_KEY, JSON.stringify(next))
    } catch {
      // The profile simply won't persist if storage is unavailable.
    }
    window.dispatchEvent(new Event('avenra:profile-changed'))
  }
  return next
}

export function resetStoredCompanionProfile(): CompanionProfile {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(COMPANION_PROFILE_STORAGE_KEY)
    } catch {
      // Nothing to clear when storage is unavailable.
    }
    window.dispatchEvent(new Event('avenra:profile-changed'))
  }
  return { ...DEFAULT_COMPANION_PROFILE, goals: [] }
}

/** The keys whose value differs from the starting profile (goals and note count separately). */
export function getChangedPreferenceKeys(profile: CompanionProfile): PreferenceKey[] {
  return PREFERENCE_KEYS.filter((key) => profile[key] !== DEFAULT_COMPANION_PROFILE[key])
}

export function isProfileCustomised(profile: CompanionProfile): boolean {
  return (
    getChangedPreferenceKeys(profile).length > 0 ||
    profile.goals.length > 0 ||
    profile.note.trim().length > 0
  )
}

const VALUE_MEANINGS: { [Key in PreferenceKey]: Record<string, string> } = {
  responseDepth: {
    concise: 'keep answers short and focused',
    balanced: 'balance brevity with enough explanation to understand',
    detailed: 'give thorough explanations with context and steps',
  },
  explanationStyle: {
    direct: 'explain plainly and directly, without leading the learner through questions',
    examples: 'lead with concrete examples before general explanation',
    'step-by-step': 'break explanations into numbered, ordered steps',
    socratic: 'build understanding with one well-chosen question at a time',
    conceptual: 'connect ideas to the underlying concepts and how they fit together',
  },
  challengeLevel: {
    gentle: 'name weak reasoning kindly and offer an alternative',
    balanced: 'point out assumptions and weak evidence clearly but fairly',
    rigorous: 'press hard on assumptions, evidence quality and counterarguments',
  },
  hintBehaviour: {
    'independent-first': 'ask for the learner’s attempt or current thinking before offering help',
    'hint-first': 'offer the smallest useful hint first, then more help as needed',
    direct: 'give a complete explanation straight away when asked',
  },
  followUp: {
    rare: 'rarely ask follow-up questions',
    adaptive: 'ask one follow-up question only when it would move the thinking forward',
    frequent: 'regularly invite the learner to explain or check their reasoning, one question at a time',
  },
  tone: {
    neutral: 'use a calm, neutral tone',
    encouraging: 'use a warm, encouraging tone without empty praise',
    formal: 'use a precise, formal academic register',
  },
  visualSupport: {
    text: 'use clear prose with simple headings',
    diagrams: 'include labelled ASCII/Markdown diagrams or tables where they genuinely clarify the idea',
    examples: 'illustrate each idea with worked examples the learner can follow',
  },
  feedback: {
    gentle: 'frame corrections gently while still being honest',
    direct: 'state what is wrong or missing plainly',
    detailed: 'explain in detail what works, what does not, and what to improve next',
  },
  memory: {
    off: 'do not rely on any memory between conversations; treat each conversation as new',
    selected: 'the learner may choose specific notes to carry into future conversations',
    approved: 'the learner may approve items for Avenra to remember; nothing is stored automatically',
  },
}

const MODE_INSTRUCTIONS: Record<CompanionMode, string> = {
  'independent-first':
    'Independent First: before giving an explanation or solution, ask what the learner has already tried or thinks. Start with at most a small hint. Give the full explanation once they have made an attempt or ask for it directly.',
  'hint-first':
    'Hint First: offer progressive hints — the smallest useful nudge first, then stronger help if needed. Provide the full explanation when the learner explicitly asks or after a genuine attempt.',
  challenge:
    'Challenge My Thinking: respond to the substance of the learner’s reasoning. Identify assumptions, weak evidence and missing counterarguments, and present the strongest reasonable objection without insisting they change their view.',
  research:
    'Research With Me: help the learner plan an investigation, evaluate sources and compare evidence. Separate what a source states from what they infer and what remains uncertain. Never invent sources, quotations, statistics or search results, and never claim to have opened a link.',
  explain:
    'Explain Clearly: give a complete, well-structured explanation now. Do not withhold the answer to force an interaction or ask the learner to guess first.',
  review:
    'Review My Understanding: invite the learner to explain what they have learned in their own words. Respond to the substance of their explanation, name what is accurate and what is missing, and suggest one next step.',
}

const PREFERENCE_LABELS: { [Key in PreferenceKey]: string } = {
  responseDepth: 'Response depth',
  explanationStyle: 'Explanation style',
  challengeLevel: 'Critical challenge',
  hintBehaviour: 'Help before the answer',
  followUp: 'Follow-up questions',
  tone: 'Tone',
  visualSupport: 'Visual and structural support',
  feedback: 'Critical feedback',
  memory: 'Memory in future conversations',
}

const GOAL_LABELS: Record<LearningGoal, string> = {
  'learn-deeply': 'learn deeply',
  'think-critically': 'think critically',
  'research-better': 'research and investigate better',
  'make-decisions': 'make evidence-based decisions',
  'create-projects': 'create projects',
  'understand-difficult': 'understand difficult topics',
  'improve-writing': 'improve writing',
  'explore-subjects': 'explore new subjects',
}

/**
 * The preference block appended to Companion's system instructions.
 * Only explicit selections appear; nothing is inferred.
 */
export function buildPreferenceInstructions(profile?: CompanionProfile | null, mode?: CompanionMode | null): string {
  const safe = profile ? sanitizeCompanionProfile(profile) : undefined
  const blocks: string[] = []

  if (safe) {
    const lines: string[] = []
    if (safe.goals.length > 0) {
      lines.push(`- What the learner wants from Avenra: ${safe.goals.map((goal) => GOAL_LABELS[goal]).join(', ')}`)
    }
    for (const key of PREFERENCE_KEYS) {
      const value = safe[key]
      lines.push(`- ${PREFERENCE_LABELS[key]}: ${VALUE_MEANINGS[key][value]}`)
    }
    if (safe.note) {
      lines.push(`- In the learner’s own words: ${safe.note}`)
    }

    blocks.push(
      [
        'Learner-controlled Companion settings',
        'The learner chose these settings explicitly in Avenra’s Personalisation page. Follow them where they are compatible with your core instructions. Where an explicit setting differs from your general defaults above (for example, they chose “give a complete explanation straight away”), the learner’s explicit choice wins — except that you never compromise accuracy, never invent evidence, and always give a complete explanation when the learner asks for one. Do not infer, guess or mention any other personal trait.',
        lines.join('\n'),
      ].join('\n')
    )
  }

  if (mode) {
    blocks.push(
      [
        'Temporary conversation mode',
        `For this conversation only, the learner selected: ${mode}.`,
        MODE_INSTRUCTIONS[mode],
        'This temporary mode takes priority over any conflicting saved preference (for example, Explain Clearly overrides Hint First). It does not change the learner’s saved settings, and it does not override accuracy, honesty or the rule never to invent evidence.',
      ].join('\n')
    )
  }

  if (blocks.length === 0) return ''
  return `\n\n${blocks.join('\n\n')}`
}
