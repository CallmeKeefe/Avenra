import { getSessionUser } from '@/lib/auth-session'
import { isMemoryId, parseUpdateMemoryInput } from '@/lib/memory'
import { json, jsonError, logMemoryError, memoryLimiter, readJsonBody } from '@/lib/memory-http'
import { deleteMemory, updateMemory } from '@/lib/memory-repo'

export const dynamic = 'force-dynamic'

interface RouteContext {
  params: Promise<{ id: string }>
}

export async function PATCH(request: Request, context: RouteContext) {
  const user = await getSessionUser()
  if (!user) return jsonError('unauthorized', 401)

  const decision = memoryLimiter.check(user.id)
  if (!decision.allowed) {
    return jsonError('rate_limited', 429, { 'Retry-After': String(decision.retryAfterSeconds) })
  }

  const { id } = await context.params
  if (!isMemoryId(id)) return jsonError('invalid_memory_id', 400)

  const body = await readJsonBody(request)
  if (!body.ok) return body.response

  const parsed = parseUpdateMemoryInput(body.value)
  if (!parsed.ok) return jsonError(parsed.error, 400)

  try {
    const result = await updateMemory(user.id, id, parsed.value)
    if (!result) return jsonError('not_found', 404)
    return json({ memory: result.memory, correction: result.correction })
  } catch (error) {
    logMemoryError('update', error)
    return jsonError('server_error', 500)
  }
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
    const deleted = await deleteMemory(user.id, id)
    if (!deleted) return jsonError('not_found', 404)
    return json({ deleted: true })
  } catch (error) {
    logMemoryError('delete', error)
    return jsonError('server_error', 500)
  }
}
