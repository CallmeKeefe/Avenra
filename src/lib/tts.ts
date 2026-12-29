/**
 * Browser-native Text-to-Speech (TTS) implementation for Avenra.
 *
 * Uses window.speechSynthesis to read learning guidance and AI responses aloud.
 * Fully guest-first and client-side (no external TTS API key required).
 */

export interface TextToSpeechService {
  isSupported: () => boolean
  speak: (text: string, lang?: string, onEnd?: () => void) => void
  stop: () => void
  pause: () => void
  resume: () => void
}

export function createTextToSpeech(): TextToSpeechService {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined

  return {
    isSupported: () => !!synth,
    speak: (text, lang = 'en-US', onEnd) => {
      if (!synth) return
      synth.cancel() // stop any ongoing speech

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = lang
      utterance.rate = 1.0
      utterance.pitch = 1.0

      if (onEnd) {
        utterance.onend = onEnd
        utterance.onerror = onEnd
      }

      synth.speak(utterance)
    },
    stop: () => {
      if (synth) synth.cancel()
    },
    pause: () => {
      if (synth) synth.pause()
    },
    resume: () => {
      if (synth) synth.resume()
    },
  }
}
