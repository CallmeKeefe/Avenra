import type { Metadata } from 'next'
import ModelsView from '@/components/views/ModelsView'

export const metadata: Metadata = {
  title: 'Models',
  description:
    'Browse open-weight model references and check approximate hardware needs. Supported Hugging Face ONNX models run in the browser; Ollama requires a separately installed desktop runtime.',
}

export default function ModelsPage() {
  return <ModelsView />
}
