import { gateway, streamText, type ModelMessage } from 'ai'
import type { CompanionModelId } from './companion'
import {
  COMPANION_MAX_BODY_BYTES,
  COMPANION_MAX_OUTPUT_TOKENS,
  buildCompanionInstructions,
  classifyProviderError,
  describeProviderError,
  parseCompanionRequest,
  type CompanionErrorCode,
  type CompanionStreamEvent,
} from './companion-ai'
import { createRateLimiter, type RateLimiter } from './rate-limit'

type CompanionModel = Parameters<typeof streamText>[0]['model']

export interface CompanionRouteDeps {
  /** Overridable for tests; production always resolves an allowlisted Gateway model. */
  resolveModel?: (modelId: CompanionModelId) => CompanionModel
  limiter?: RateLimiter
  onProviderError?: (error: unknown) => void
}

const RATE_LIMIT = { limit: 30, windowMs: 5 * 60 * 1000 }
const PROVIDER_TIMEOUT_MS = 28_000

/**
 * Resolve a rate-limit key from a platform-controlled address header.
 *
 * In production, only trust Vercel's injected forwarding header. Generic
 * forwarding headers can be supplied by a client and must not let callers
 * rotate their own rate-limit identity. Local development may use proxy
 * headers because it does not run behind Vercel's trusted edge.
 */
export function getCompanionClientKey(
  request: Request,
  isProduction = process.env.NODE_ENV === 'production'
): string {
  const vercelAddress = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()
  if (vercelAddress) return vercelAddress

  if (!isProduction) {
    const developmentAddress =
      request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip')
    return developmentAddress?.split(',')[0]?.trim() || 'anonymous'
  }

  return 'anonymous'
}

type BoundedBodyResult =
  | { ok: true; text: string }
  | { ok: false; reason: 'too_large' | 'invalid_length' | 'read_error' }

/**
 * Reads a request body with a hard byte ceiling. Checking request.text().length
 * afterwards is too late: the runtime has already buffered the full body.
 */
async function readBoundedBody(request: Request): Promise<BoundedBodyResult> {
  const declaredLength = request.headers.get('content-length')
  if (declaredLength !== null) {
    const length = Number(declaredLength)
    if (!Number.isSafeInteger(length) || length < 0) {
      return { ok: false, reason: 'invalid_length' }
    }
    if (length > COMPANION_MAX_BODY_BYTES) return { ok: false, reason: 'too_large' }
  }

  if (!request.body) return { ok: true, text: '' }

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let totalBytes = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      totalBytes += value.byteLength
      if (totalBytes > COMPANION_MAX_BODY_BYTES) {
        await reader.cancel().catch(() => undefined)
        return { ok: false, reason: 'too_large' }
      }
      chunks.push(value)
    }
  } catch {
    return { ok: false, reason: 'read_error' }
  } finally {
    reader.releaseLock()
  }

  const bytes = new Uint8Array(totalBytes)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }

  return { ok: true, text: new TextDecoder().decode(bytes) }
}

/**
 * Reject browser requests initiated by another origin. Non-browser clients
 * without Origin/Fetch Metadata remain supported; when those headers exist,
 * they must describe a same-origin request.
 */
function isCrossOriginRequest(request: Request): boolean {
  const origin = request.headers.get('origin')
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) return true
    } catch {
      return true
    }
  }

  const fetchSite = request.headers.get('sec-fetch-site')?.toLowerCase()
  return Boolean(fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none')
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

  return async function POST(request: Request): Promise<Response> {
    if (isCrossOriginRequest(request)) return jsonError('invalid_request', 403)

    const decision = limiter.check(getCompanionClientKey(request))
    if (!decision.allowed) {
      return jsonError('rate_limited', 429, { 'Retry-After': String(decision.retryAfterSeconds) })
    }

    const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
    if (contentType !== 'application/json') return jsonError('invalid_request', 415)

    const boundedBody = await readBoundedBody(request)
    if (!boundedBody.ok) {
      return jsonError('invalid_request', boundedBody.reason === 'too_large' ? 413 : 400)
    }
    const raw = boundedBody.text

    let body: unknown
    try {
      body = JSON.parse(raw)
    } catch {
      return jsonError('invalid_request', 400)
    }

    const parsed = parseCompanionRequest(body)
    if (!parsed.ok) return jsonError(parsed.error, 400)

    let streamError: unknown = null
    let result: ReturnType<typeof streamText>
    try {
      result = streamText({
        model: resolveModel(parsed.value.modelId),
        instructions: buildCompanionInstructions(
          parsed.value.context,
          parsed.value.preferences,
          parsed.value.mode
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
