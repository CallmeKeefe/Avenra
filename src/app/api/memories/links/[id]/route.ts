import { getSessionUser } from '@/lib/auth-session'
import { isMemoryId } from '@/lib/memory'
import { json, jsonError, logMemoryError, memoryLimiter } from '@/lib/memory-http'
import { deleteMemoryLink } from '@/lib/memory-repo'

export const dynamic = 'force-dynamic'

interface RouteContext {
  params: Promise<{ id: string }>
}

export async function DELETE(_request: Request, context: RouteContext) {
  const user = await getSessionUser()
  if (!user) return jsonError('unauthorized', 401)

  const decision = memoryLimiter.check(user.id)
  if (!decision.allowed) {
    return jsonError('rate_limited', 429, { 'Retry-After': String(decision.retryAfterSeconds) })
  }

  const { id } = await context.params
  if (!isMemoryId(id)) return jsonError('invalid_memory_id', 400)

  try {
    const deleted = await deleteMemoryLink(user.id, id)
    if (!deleted) return jsonError('not_found', 404)
    return json({ deleted: true })
  } catch (error) {
    logMemoryError('delete link', error)
    return jsonError('server_error', 500)
  }
}
