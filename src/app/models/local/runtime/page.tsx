import type { Metadata } from 'next'
import LocalAiView from '@/components/local-ai/LocalAiView'

export const metadata: Metadata = {
  title: 'Local AI Preview',
  description: 'Preview browser-direct, loopback-only Ollama and LM Studio learning workflows.',
}

export default function LocalAiRuntimePage() {
  return <LocalAiView />
}
