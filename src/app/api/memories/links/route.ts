import { getSessionUser } from '@/lib/auth-session'
import { parseCreateLinkInput } from '@/lib/memory'
import { json, jsonError, logMemoryError, memoryLimiter, readJsonBody } from '@/lib/memory-http'
import { createMemoryLink } from '@/lib/memory-repo'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const user = await getSessionUser()
  if (!user) return jsonError('unauthorized', 401)

  const decision = memoryLimiter.check(user.id)
  if (!decision.allowed) {
    return jsonError('rate_limited', 429, { 'Retry-After': String(decision.retryAfterSeconds) })
  }

  const body = await readJsonBody(request)
  if (!body.ok) return body.response

  const parsed = parseCreateLinkInput(body.value)
  if (!parsed.ok) return jsonError(parsed.error, 400)

  try {
    const link = await createMemoryLink(user.id, parsed.value)
    if (!link) return jsonError('not_found', 404)
    return json({ link }, 201)
  } catch (error) {
    logMemoryError('create link', error)
    return jsonError('server_error', 500)
  }
}
