/**
 * Web Speech API Speech-to-Text (STT) implementation for Avenra.
 *
 * Provides real-time speech recognition using browser-native SpeechRecognition / webkitSpeechRecognition.
 * Fully compliant with guest-first philosophy (runs entirely in browser without sending raw audio to external servers).
 */

export interface SpeechRecognitionService {
  isSupported: () => boolean
  startListening: (onResult: (text: string) => void, onError: (err: string) => void, lang?: string) => () => void
}

declare global {
  interface Window {
    SpeechRecognition?: any
    webkitSpeechRecognition?: any
  }
}

export function createSpeechRecognition(): SpeechRecognitionService {
  const SpeechRecognitionAPI =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : undefined

  return {
    isSupported: () => !!SpeechRecognitionAPI,
    startListening: (onResult, onError, lang = 'en-US') => {
      if (!SpeechRecognitionAPI) {
        onError('Speech recognition is not supported in this browser.')
        return () => {}
      }

      const recognition = new SpeechRecognitionAPI()
      recognition.continuous = false
      recognition.interimResults = true
      recognition.lang = lang

      recognition.onresult = (event: any) => {
        let transcript = ''
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript
        }
        if (transcript.trim()) {
          onResult(transcript.trim())
        }
      }

      recognition.onerror = (event: any) => {
        onError(event.error || 'Speech recognition error')
      }

      try {
        recognition.start()
      } catch (err: any) {
        onError(err?.message || 'Failed to start speech recognition')
      }

      return () => {
        try {
          recognition.stop()
        } catch {
          // ignore
        }
      }
    },
  }
}
