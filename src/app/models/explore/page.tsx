import type { Metadata } from 'next'
import ModelExplorer from '@/components/models/ModelExplorer'

export const metadata: Metadata = {
  title: 'Explore Models',
  description: 'Search Hugging Face model metadata and compare model tasks, reported sizes, and runtime compatibility.',
}

export default function ExploreModelsPage() {
  return <ModelExplorer />
}
