import type { Metadata } from 'next'
import LocalAiView from '@/components/local-ai/LocalAiView'

export const metadata: Metadata = {
  title: 'Local AI',
  description:
    'Connect Avenra to an explicitly configured Ollama or LM Studio runtime on your own device.',
}

export default function LocalAiPage() {
  return <LocalAiView />
}
