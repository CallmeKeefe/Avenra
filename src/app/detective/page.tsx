import type { Metadata } from 'next'
import DetectiveView from '@/components/detective/DetectiveView'

export const metadata: Metadata = {
  title: 'Media Detective',
  description: 'Investigate claims with real case files, source trails and manipulation techniques.',
}

export default function DetectivePage() {
  return <DetectiveView />
}
