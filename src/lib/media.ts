export type MediaErrorKind = 'denied' | 'unavailable' | 'busy' | 'insecure' | 'unsupported' | 'ended'

/** Maps browser capture exceptions onto the states the UI is designed to show. */
export function classifyMediaError(error: unknown): MediaErrorKind {
  const name = error instanceof Error ? error.name : (error as { name?: string } | null)?.name ?? ''
  switch (name) {
    case 'NotAllowedError':
    case 'PermissionDeniedError':
      return 'denied'
    case 'NotFoundError':
    case 'DevicesNotFoundError':
      return 'unavailable'
    case 'NotReadableError':
    case 'TrackStartError':
      return 'busy'
    case 'SecurityError':
      return 'insecure'
    case 'TypeError':
      return 'unsupported'
    case 'AbortError':
      return 'ended'
    default:
      return 'unavailable'
  }
}

export function isMediaSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices !== 'undefined' &&
    typeof navigator.mediaDevices.getUserMedia === 'function'
  )
}

export function isScreenCaptureSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices !== 'undefined' &&
    typeof navigator.mediaDevices.getDisplayMedia === 'function'
  )
}

export function isSecureMediaContext(): boolean {
  if (typeof window === 'undefined') return false
  if (window.isSecureContext) return true
  return window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
}

export function stopStream(stream: MediaStream | null | undefined) {
  stream?.getTracks().forEach((track) => {
    try {
      track.stop()
    } catch {
      // Track may already have ended.
    }
  })
}

export function bytesToGb(bytes: number): number {
  return bytes / (1024 * 1024 * 1024)
}

export function formatGb(gb: number): string {
  if (!Number.isFinite(gb)) return '0'
  if (gb >= 100) return Math.round(gb).toString()
  if (gb >= 10) return gb.toFixed(0)
  if (gb >= 1) return gb.toFixed(1).replace(/\.0$/, '')
  return gb.toFixed(2)
}
