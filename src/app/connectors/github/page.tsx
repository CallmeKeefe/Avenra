import type { Metadata } from 'next'
import GitHubConnectorView from '@/components/connectors/GitHubConnectorView'

export const metadata: Metadata = {
  title: 'Public GitHub Connector',
  description: 'Read public GitHub repository metadata and README files for learning.',
}

export default function GitHubConnectorPage() {
  return <GitHubConnectorView />
}
