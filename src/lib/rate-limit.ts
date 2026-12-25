/**
 * Small fixed-window rate limiter for public server routes.
 *
 * Storage is per server instance, so it is a best-effort abuse guard rather
 * than a global quota. It exists to stop a single client from hammering a paid
 * AI endpoint; a shared store would be needed for strict cross-instance limits.
 */

export interface RateLimitDecision {
  allowed: boolean
  remaining: number
  retryAfterSeconds: number
}

export interface RateLimiter {
  check: (key: string, now?: number) => RateLimitDecision
}

interface RateLimiterOptions {
  limit: number
  windowMs: number
  maxKeys?: number
}

interface Window {
  count: number
  resetAt: number
}

export function createRateLimiter({ limit, windowMs, maxKeys = 1000 }: RateLimiterOptions): RateLimiter {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError('Rate limit must be a positive integer')
  }
  if (!Number.isFinite(windowMs) || windowMs <= 0) {
    throw new RangeError('Rate limit window must be positive')
  }
  if (!Number.isInteger(maxKeys) || maxKeys < 1) {
    throw new RangeError('Rate limiter key capacity must be a positive integer')
  }

  // Reserve one bounded bucket for new client keys after the dedicated-key
  // capacity is reached. This prevents rotating identifiers from growing the
  // process-local Map without limit.
  const overflowKey = Symbol('rate-limit-overflow')
  const windows = new Map<string | symbol, Window>()

  function prune(now: number) {
    for (const [key, window] of windows) {
      if (window.resetAt <= now) windows.delete(key)
    }
  }

  return {
    check(key, now = Date.now()) {
      let hasDedicatedWindow = windows.has(key)
      if (!hasDedicatedWindow && windows.size >= maxKeys - 1) {
        prune(now)
        hasDedicatedWindow = windows.has(key)
      }

      const dedicatedWindowCount = windows.size - (windows.has(overflowKey) ? 1 : 0)
      const bucketKey =
        !hasDedicatedWindow && dedicatedWindowCount >= maxKeys - 1 ? overflowKey : key

      const existing = windows.get(bucketKey)
      if (!existing || existing.resetAt <= now) {
        windows.set(bucketKey, { count: 1, resetAt: now + windowMs })
        return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 }
      }

      if (existing.count >= limit) {
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
        }
      }

      existing.count += 1
      return { allowed: true, remaining: limit - existing.count, retryAfterSeconds: 0 }
    },
  }
}
