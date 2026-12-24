import { gateway, streamText, type ModelMessage } from 'ai'
import type { CompanionModelId } from './companion'
import {
  COMPANION_MAX_BODY_CHARS,
  COMPANION_MAX_OUTPUT_TOKENS,
  buildCompanionInstructions,
  classifyProviderError,
  describeProviderError,
  parseCompanionRequest,
  type CompanionErrorCode,
  type CompanionStreamEvent,
} from './companion-ai'
import { createRateLimiter, type RateLimiter } from './rate-limit'
import type { MemoryCompanionItem } from './memory'

type CompanionModel = Parameters<typeof streamText>[0]['model']

export interface CompanionRouteDeps {
  /** Overridable for tests; production always resolves an allowlisted Gateway model. */
  resolveModel?: (modelId: CompanionModelId) => CompanionModel
  limiter?: RateLimiter
  onProviderError?: (error: unknown) => void
  /** Resolves the signed-in learner from request cookies; tests can stub this. */
  resolveUserId?: (request: Request) => Promise<string | null>
  /** Loads memories owned by the learner that are active, allowed and unexpired. */
  loadMemories?: (userId: string, ids: string[]) => Promise<MemoryCompanionItem[]>
}

const RATE_LIMIT = { limit: 30, windowMs: 5 * 60 * 1000 }
const PROVIDER_TIMEOUT_MS = 28_000

function clientKey(request: Request): string {
  const headers = request.headers
  const forwarded =
    headers.get('x-vercel-forwarded-for') ??
    headers.get('x-forwarded-for') ??
    headers.get('x-real-ip')
  return forwarded?.split(',')[0]?.trim() || 'anonymous'
}

function jsonError(error: CompanionErrorCode, status: number, headers?: Record<string, string>): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  })
}

/**
 * Builds the POST handler for /api/companion.
 *
 * The response is newline-delimited JSON: `delta` events while text streams,
 * then one `done` or `error` event. Failures before any text is produced are
 * returned as ordinary HTTP errors so the client can show the right state.
 */
export function createCompanionPost(deps: CompanionRouteDeps = {}) {
  const limiter = deps.limiter ?? createRateLimiter(RATE_LIMIT)
  const resolveModel = deps.resolveModel ?? ((modelId) => gateway(modelId))
  const logProviderError =
    deps.onProviderError ??
    ((error: unknown) => {
      console.error('[companion] provider request failed', describeProviderError(error))
    })
  // Defaults fail closed: without wired session and storage the route simply
  // runs without memory context. The real route supplies both dependencies.
  const resolveUserId = deps.resolveUserId ?? (async () => null)
  const loadMemories = deps.loadMemories ?? (async () => [])

  return async function POST(request: Request): Promise<Response> {
    const decision = limiter.check(clientKey(request))
    if (!decision.allowed) {
      return jsonError('rate_limited', 429, { 'Retry-After': String(decision.retryAfterSeconds) })
    }

    let raw: string
    try {
      raw = await request.text()
    } catch {
      return jsonError('invalid_request', 400)
    }
    if (raw.length > COMPANION_MAX_BODY_CHARS) return jsonError('invalid_request', 413)

    let body: unknown
    try {
      body = JSON.parse(raw)
    } catch {
      return jsonError('invalid_request', 400)
    }

    const parsed = parseCompanionRequest(body)
    if (!parsed.ok) return jsonError(parsed.error, 400)

    // Only a signed-in learner can attach memories, and only memories the
    // database confirms they own, keep active and allow for Companion.
    let memories: MemoryCompanionItem[] | undefined
    if (parsed.value.memoryIds && parsed.value.memoryIds.length > 0) {
      try {
        const userId = await resolveUserId(request)
        if (userId) memories = await loadMemories(userId, parsed.value.memoryIds)
      } catch (error) {
        console.error('[companion] memory lookup failed', error instanceof Error ? error.message : 'unknown error')
      }
    }

    let streamError: unknown = null
    let result: ReturnType<typeof streamText>
    try {
      result = streamText({
        model: resolveModel(parsed.value.modelId),
        instructions: buildCompanionInstructions(
          parsed.value.context,
          parsed.value.preferences,
          parsed.value.mode,
          memories
        ),
        messages: parsed.value.messages.map<ModelMessage>((turn) => ({
          role: turn.role,
          content: turn.text,
        })),
        maxOutputTokens: COMPANION_MAX_OUTPUT_TOKENS,
        maxRetries: 1,
        timeout: PROVIDER_TIMEOUT_MS,
        abortSignal: request.signal,
        onError: ({ error }) => {
          streamError = error
        },
      })
    } catch (error) {
      logProviderError(error)
      return jsonError('provider_unavailable', 502)
    }

    const iterator = result.textStream[Symbol.asyncIterator]()
    let first: IteratorResult<string>
    try {
      first = await iterator.next()
    } catch (error) {
      if (request.signal.aborted) return jsonError('provider_unavailable', 499)
      logProviderError(error)
      const code = classifyProviderError(error)
      return jsonError(code, code === 'rate_limited' ? 429 : 502)
    }

    if (request.signal.aborted) return jsonError('provider_unavailable', 499)

    if (first.done || streamError) {
      if (streamError) logProviderError(streamError)
      const code = streamError ? classifyProviderError(streamError) : 'provider_unavailable'
      return jsonError(code, code === 'rate_limited' ? 429 : 502)
    }

    const firstChunk = first.value
    const encoder = new TextEncoder()

    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        let closed = false
        const enqueue = (event: CompanionStreamEvent) => {
          if (closed) return
          controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`))
        }
        const close = () => {
          if (closed) return
          closed = true
          try {
            controller.close()
          } catch {
            // The consumer may already have cancelled the stream.
          }
        }

        try {
          if (firstChunk) enqueue({ type: 'delta', text: firstChunk })

          while (true) {
            const next = await iterator.next()
            if (next.done) break
            if (next.value) enqueue({ type: 'delta', text: next.value })
          }

          if (request.signal.aborted) {
            close()
            return
          }
          if (streamError) {
            logProviderError(streamError)
            enqueue({ type: 'error', error: classifyProviderError(streamError) })
          } else {
            enqueue({ type: 'done' })
          }
          close()
        } catch (error) {
          if (request.signal.aborted) {
            close()
            return
          }
          logProviderError(error)
          enqueue({ type: 'error', error: classifyProviderError(error) })
          close()
        }
      },
      cancel() {
        void iterator.return?.()
      },
    })

    return new Response(stream, {
      status: 200,
      headers: {
        'Content-Type': 'application/x-ndjson; charset=utf-8',
        'Cache-Control': 'no-store, no-transform',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  }
}
