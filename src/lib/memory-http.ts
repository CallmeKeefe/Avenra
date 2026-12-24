import { createRateLimiter } from '@/lib/rate-limit'

/** Per-user write guard for memory mutations (best effort, per instance). */
export const memoryLimiter = createRateLimiter({ limit: 60, windowMs: 60_000 })

export const MEMORY_MAX_BODY_CHARS = 16_000

export function json(data: unknown, status = 200, headers?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  })
}

export function jsonError(error: string, status: number, headers?: Record<string, string>): Response {
  return json({ error }, status, headers)
}

export async function readJsonBody(
  request: Request
): Promise<{ ok: true; value: unknown } | { ok: false; response: Response }> {
  let raw: string
  try {
    raw = await request.text()
  } catch {
    return { ok: false, response: jsonError('invalid_request', 400) }
  }
  if (raw.length > MEMORY_MAX_BODY_CHARS) {
    return { ok: false, response: jsonError('invalid_request', 413) }
  }
  try {
    return { ok: true, value: JSON.parse(raw) }
  } catch {
    return { ok: false, response: jsonError('invalid_request', 400) }
  }
}

export function logMemoryError(scope: string, error: unknown) {
  console.error(`[memory] ${scope} failed`, error instanceof Error ? error.message : 'unknown error')
}
