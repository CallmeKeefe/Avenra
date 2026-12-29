import type { Metadata } from 'next'
import LocalSpeechStudio from '@/components/models/LocalSpeechStudio'

export const metadata: Metadata = {
  title: 'Local Speech Studio',
  description: 'Install and run speech-to-text and text-to-speech models locally in your browser.',
}

export default function LocalSpeechPage() {
  return <LocalSpeechStudio />
}
