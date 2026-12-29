import type { Metadata } from 'next'
import LocalModelHub from '@/components/models/LocalModelHub'

export const metadata: Metadata = {
  title: 'Local Model Hub',
  description: 'Download and run local AI models through Ollama and Hugging Face browser inference.',
}

export default function LocalModelsPage() {
  return <LocalModelHub />
}
