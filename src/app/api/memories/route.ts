import { getSessionUser } from '@/lib/auth-session'
import { parseCreateMemoryInput } from '@/lib/memory'
import { json, jsonError, logMemoryError, memoryLimiter, readJsonBody } from '@/lib/memory-http'
import { createMemory, listLinks, listMemoriesWithHistory } from '@/lib/memory-repo'

export const dynamic = 'force-dynamic'

export async function GET() {
  const user = await getSessionUser()
  if (!user) return jsonError('unauthorized', 401)

  try {
    const [memories, links] = await Promise.all([listMemoriesWithHistory(user.id), listLinks(user.id)])
    return json({ memories, links })
  } catch (error) {
    logMemoryError('list', error)
    return jsonError('server_error', 500)
  }
}

export async function POST(request: Request) {
  const user = await getSessionUser()
  if (!user) return jsonError('unauthorized', 401)

  const decision = memoryLimiter.check(user.id)
  if (!decision.allowed) {
    return jsonError('rate_limited', 429, { 'Retry-After': String(decision.retryAfterSeconds) })
  }

  const body = await readJsonBody(request)
  if (!body.ok) return body.response

  const parsed = parseCreateMemoryInput(body.value)
  if (!parsed.ok) return jsonError(parsed.error, 400)

  try {
    const memory = await createMemory(user.id, parsed.value)
    if (!memory) return jsonError('memory_limit_reached', 409)
    return json({ memory }, 201)
  } catch (error) {
    logMemoryError('create', error)
    return jsonError('server_error', 500)
  }
}
