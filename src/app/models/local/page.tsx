import type { Metadata } from 'next'
import LocalModelHub from '@/components/models/LocalModelHub'

export const metadata: Metadata = {
  title: 'Local Model Hub',
  description: 'Download compatible Hugging Face ONNX model files for browser-based inference, or connect an Ollama desktop runtime already installed on this device. Browser storage may be evicted or cleared.',
}

export default function LocalModelsPage() {
  return <LocalModelHub />
}
