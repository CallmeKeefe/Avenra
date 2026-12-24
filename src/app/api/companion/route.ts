import { createCompanionPost } from '@/lib/companion-route'

export const maxDuration = 30

// V1 is guest-first. Companion accepts only the current request context and
// explicit preferences; it has no account or persistent-memory dependency.
export const POST = createCompanionPost()
