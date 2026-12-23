import type { Metadata } from 'next'
import ModelsView from '@/components/views/ModelsView'

export const metadata: Metadata = {
  title: 'Models',
  description:
    'Avenra Model Library reference catalog: open-weight models, their capabilities and hardware needs. A design preview — local AI is deferred outside V1.',
}

export default function ModelsPage() {
  return <ModelsView />
}
