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
  const windows = new Map<string, Window>()

  function prune(now: number) {
    for (const [key, window] of windows) {
      if (window.resetAt <= now) windows.delete(key)
    }
  }

  return {
    check(key, now = Date.now()) {
      if (windows.size >= maxKeys) prune(now)

      const existing = windows.get(key)
      if (!existing || existing.resetAt <= now) {
        windows.set(key, { count: 1, resetAt: now + windowMs })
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
