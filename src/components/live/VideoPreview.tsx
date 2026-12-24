'use client'

import { useEffect, useRef } from 'react'
import { Camera, MonitorUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface VideoPreviewProps {
  stream: MediaStream
  label: string
  kind: 'camera' | 'screen'
  mirrored?: boolean
  activeLabel: string
}

/** Attaches a live MediaStream to a muted inline video element. Never records. */
export function VideoPreview({ stream, label, kind, mirrored = false, activeLabel }: VideoPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const element = videoRef.current
    if (!element) return
    element.srcObject = stream
    void element.play().catch(() => undefined)
    return () => {
      element.srcObject = null
    }
  }, [stream])

  return (
    <div className="relative overflow-hidden rounded-[16px] border border-ink-line bg-ink-soft">
      <video
        ref={videoRef}
        muted
        playsInline
        aria-label={label}
        className={cn('aspect-video w-full bg-black/70 object-cover', mirrored && 'scale-x-[-1]')}
      />
      <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-medium text-ink-foreground backdrop-blur-sm">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="live-ring absolute inset-0 rounded-full bg-[hsl(var(--stage-investigate))]" />
          <span className="relative h-2 w-2 rounded-full bg-[hsl(var(--stage-investigate))]" />
        </span>
        {kind === 'camera' ? (
          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <MonitorUp className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {activeLabel}
      </span>
    </div>
  )
}
