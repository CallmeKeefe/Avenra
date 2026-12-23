'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  classifyMediaError,
  isMediaSupported,
  isScreenCaptureSupported,
  isSecureMediaContext,
  stopStream,
  type MediaErrorKind,
} from '@/lib/media'

export type CaptureKind = 'voice' | 'camera' | 'screen'
export type CapturePhase = 'idle' | 'requesting' | 'active' | 'error'
export type CameraFacing = 'user' | 'environment'

export interface CaptureChannel {
  phase: CapturePhase
  errorKind: MediaErrorKind
  stream: MediaStream | null
  muted: boolean
  facing: CameraFacing
  canSwitchCamera: boolean
  start: () => Promise<void>
  stop: () => void
  toggleMute: () => void
  switchCamera: () => Promise<void>
}

/**
 * One browser capture channel. Nothing is requested until `start()` is called by
 * an explicit user action, and every track is stopped on `stop()`, unmount or pagehide.
 */
export function useCapture(kind: CaptureKind): CaptureChannel {
  const [phase, setPhase] = useState<CapturePhase>('idle')
  const [errorKind, setErrorKind] = useState<MediaErrorKind>('denied')
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [muted, setMuted] = useState(false)
  const [facing, setFacing] = useState<CameraFacing>('user')
  const [canSwitchCamera, setCanSwitchCamera] = useState(false)

  const streamRef = useRef<MediaStream | null>(null)
  const requestRef = useRef(0)

  const replaceStream = useCallback((next: MediaStream | null) => {
    stopStream(streamRef.current)
    streamRef.current = next
    setStream(next)
  }, [])

  const stop = useCallback(() => {
    requestRef.current += 1
    replaceStream(null)
    setMuted(false)
    setCanSwitchCamera(false)
    setPhase('idle')
  }, [replaceStream])

  const watchTracks = useCallback(
    (next: MediaStream, ticket: number) => {
      next.getTracks().forEach((track) => {
        track.addEventListener('ended', () => {
          if (ticket !== requestRef.current) return
          replaceStream(null)
          setMuted(false)
          setCanSwitchCamera(false)
          setErrorKind('ended')
          setPhase('error')
        })
      })
    },
    [replaceStream]
  )

  const requestStream = useCallback(
    async (nextFacing: CameraFacing): Promise<MediaStream> => {
      if (kind === 'screen') {
        return navigator.mediaDevices.getDisplayMedia({ video: true, audio: false })
      }
      if (kind === 'camera') {
        return navigator.mediaDevices.getUserMedia({
          video: { facingMode: nextFacing },
          audio: false,
        })
      }
      return navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      })
    },
    [kind]
  )

  const start = useCallback(async () => {
    const ticket = requestRef.current + 1
    requestRef.current = ticket
    setPhase('requesting')

    const supported = kind === 'screen' ? isScreenCaptureSupported() : isMediaSupported()
    if (!supported) {
      setErrorKind('unsupported')
      setPhase('error')
      return
    }
    if (!isSecureMediaContext()) {
      setErrorKind('insecure')
      setPhase('error')
      return
    }

    try {
      const next = await requestStream(kind === 'camera' ? facing : 'user')
      if (ticket !== requestRef.current) {
        stopStream(next)
        return
      }
      replaceStream(next)
      watchTracks(next, ticket)
      setMuted(false)
      setPhase('active')

      if (kind === 'camera' && typeof navigator.mediaDevices.enumerateDevices === 'function') {
        try {
          const devices = await navigator.mediaDevices.enumerateDevices()
          if (ticket === requestRef.current) {
            setCanSwitchCamera(devices.filter((device) => device.kind === 'videoinput').length > 1)
          }
        } catch {
          if (ticket === requestRef.current) setCanSwitchCamera(false)
        }
      }
    } catch (caught) {
      if (ticket !== requestRef.current) return
      console.warn(`[v0] ${kind} capture unavailable:`, caught)
      setErrorKind(classifyMediaError(caught))
      replaceStream(null)
      setPhase('error')
    }
  }, [facing, kind, replaceStream, requestStream, watchTracks])

  const toggleMute = useCallback(() => {
    if (kind !== 'voice') return
    const tracks = streamRef.current?.getAudioTracks() ?? []
    if (tracks.length === 0) return
    setMuted((current) => {
      const nextMuted = !current
      tracks.forEach((track) => {
        track.enabled = !nextMuted
      })
      return nextMuted
    })
  }, [kind])

  const switchCamera = useCallback(async () => {
    if (kind !== 'camera') return
    const ticket = requestRef.current + 1
    requestRef.current = ticket
    const nextFacing: CameraFacing = facing === 'user' ? 'environment' : 'user'
    try {
      const next = await requestStream(nextFacing)
      if (ticket !== requestRef.current) {
        stopStream(next)
        return
      }
      replaceStream(next)
      watchTracks(next, ticket)
      setFacing(nextFacing)
    } catch (caught) {
      if (ticket !== requestRef.current) return
      console.warn('[v0] Camera switch unavailable:', caught)
      setErrorKind(classifyMediaError(caught))
      replaceStream(null)
      setPhase('error')
    }
  }, [facing, kind, replaceStream, requestStream, watchTracks])

  useEffect(() => {
    const onPageHide = () => stop()
    window.addEventListener('pagehide', onPageHide)
    return () => {
      window.removeEventListener('pagehide', onPageHide)
      requestRef.current += 1
      stopStream(streamRef.current)
      streamRef.current = null
    }
  }, [stop])

  return { phase, errorKind, stream, muted, facing, canSwitchCamera, start, stop, toggleMute, switchCamera }
}
