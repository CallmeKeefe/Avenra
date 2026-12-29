import type { LearningSkillId } from './learning-skills'

export interface AvenraPluginManifest {
  id: string
  version: string
  name: string
  description: string
  route: string
  source: 'avenra'
  status: 'enabled'
  connectorIds: readonly string[]
  skillIds: readonly LearningSkillId[]
  permissions: readonly string[]
}

/**
 * Built-in plugin bundles are statically registered and reviewed with the app.
 * This is not a third-party code loader or public marketplace.
 */
export const AVENRA_PLUGINS: readonly AvenraPluginManifest[] = [
  {
    id: 'local-learning-lab',
    version: '1.0.0',
    name: 'Local Learning Lab',
    description: 'Run selected first-party learning skills against a model on the learner’s device.',
    route: '/models/local/runtime',
    source: 'avenra',
    status: 'enabled',
    connectorIds: ['ollama-local', 'lm-studio-local', 'local-text-file', 'huggingface-mcp'],
    skillIds: ['socratic-questioning', 'evidence-evaluation', 'argument-mapping', 'source-verification', 'metacognitive-reflection'],
    permissions: ['user-selected text files', 'explicit loopback runtime requests'],
  },
  {
    id: 'public-repository-study',
    version: '1.0.0',
    name: 'Public Repository Study',
    description: 'Inspect public GitHub repository metadata and README text as learning material.',
    route: '/connectors/github',
    source: 'avenra',
    status: 'enabled',
    connectorIds: ['github-public'],
    skillIds: ['source-verification', 'argument-mapping'],
    permissions: ['public GitHub repository metadata and README only'],
  },
] as const

export function getAvenraPlugin(id: string): AvenraPluginManifest | undefined {
  return AVENRA_PLUGINS.find((plugin) => plugin.id === id)
}
