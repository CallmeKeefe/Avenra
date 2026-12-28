'use client'

import { useEffect, useState } from 'react'

type AudioContextConstructor = typeof AudioContext

function getAudioContext(): AudioContextConstructor | null {
  if (typeof window === 'undefined') return null
  const candidate =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioContextConstructor }).webkitAudioContext
  return candidate ?? null
}

/**
 * Normalised (0–1) input level for a live audio stream using a Web Audio analyser.
 * Runs locally and keeps no buffers after cleanup.
 */
export function useAudioLevel(stream: MediaStream | null): number {
  const [level, setLevel] = useState(0)

  useEffect(() => {
    if (!stream || stream.getAudioTracks().length === 0) {
      setLevel(0)
      return
    }
    const AudioCtor = getAudioContext()
    if (!AudioCtor) return

    let context: AudioContext
    try {
      context = new AudioCtor()
    } catch {
      return
    }

    const source = context.createMediaStreamSource(stream)
    const analyser = context.createAnalyser()
    analyser.fftSize = 512
    analyser.smoothingTimeConstant = 0.72
    source.connect(analyser)
    const data = new Uint8Array(analyser.frequencyBinCount)

    let frame = 0
    let lastSample = 0
    let lastSet = -1

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick)
      if (time - lastSample < 55) return
      lastSample = time
      analyser.getByteTimeDomainData(data)
      let sum = 0
      for (let i = 0; i < data.length; i += 1) {
        const value = (data[i] - 128) / 128
        sum += value * value
      }
      const rms = Math.sqrt(sum / data.length)
      const quantised = Math.round(Math.min(1, rms * 4.6) * 20) / 20
      if (quantised !== lastSet) {
        lastSet = quantised
        setLevel(quantised)
      }
    }

    frame = requestAnimationFrame(tick)
    void context.resume?.().catch(() => undefined)

    return () => {
      cancelAnimationFrame(frame)
      try {
        source.disconnect()
        analyser.disconnect()
      } catch {
        // Nodes may already be disconnected.
      }
      void context.close().catch(() => undefined)
      setLevel(0)
    }
  }, [stream])

  return level
}
