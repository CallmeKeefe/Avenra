import { getRequestUserId } from '@/lib/auth-session'
import { createCompanionPost } from '@/lib/companion-route'
import { loadCompanionMemories } from '@/lib/memory-repo'

export const maxDuration = 30

export const POST = createCompanionPost({
  resolveUserId: getRequestUserId,
  loadMemories: loadCompanionMemories,
})
