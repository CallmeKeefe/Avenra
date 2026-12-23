/**
 * Reference catalog of open-weight models for the Model Library design preview.
 *
 * Snapshot of ollama.com/library, checked 2026-12-23. Sizes are the download
 * sizes listed for each tag at that time. Licences and tags change — the UI
 * always links back to the model card and never claims downloads are available.
 */

export type ModelCapability = 'chat' | 'vision' | 'audio' | 'reasoning' | 'tools' | 'code' | 'embedding'
export type SizeBand = 'small' | 'medium' | 'large'
export type CapabilityFilter = 'all' | ModelCapability
export type SizeFilter = 'all' | SizeBand
export type Compatibility = 'unknown' | 'may-fit' | 'too-large'

export interface ModelVariant {
  tag: string
  params: string
  sizeLabel: string
  sizeGb: number
  contextLabel: string
  input: string
  isDefault?: boolean
}

export interface ModelEntry {
  id: string
  name: string
  family: string
  provider: string
  summary: string
  tasks: ModelCapability[]
  vision: boolean
  audio: boolean
  quantization: string
  languages: string
  license: string
  runtime: string
  hardware?: string
  sourceUrl: string
  variants: ModelVariant[]
}

export const CAPABILITY_LABEL_KEYS: Record<ModelCapability, string> = {
  chat: 'models.capabilityChat',
  vision: 'models.capabilityVision',
  audio: 'models.capabilityAudio',
  reasoning: 'models.capabilityReasoning',
  tools: 'models.capabilityTools',
  code: 'models.capabilityCode',
  embedding: 'models.capabilityEmbedding',
}

export const CAPABILITY_ORDER: ModelCapability[] = [
  'chat',
  'vision',
  'audio',
  'reasoning',
  'tools',
  'code',
  'embedding',
]

export const MODEL_CATALOG: ModelEntry[] = [
  {
    id: 'gemma4',
    name: 'Gemma 4',
    family: 'gemma4',
    provider: 'Google DeepMind',
    summary:
      'Multimodal family with configurable thinking, vision, and audio on its edge sizes — built for local execution from laptops to workstations.',
    tasks: ['chat', 'vision', 'audio', 'reasoning', 'tools'],
    vision: true,
    audio: true,
    quantization: 'Varies by tag',
    languages: 'Multilingual',
    license: 'Gemma Terms of Use',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/gemma4',
    variants: [
      { tag: 'e2b', params: '2.3B effective (5.1B with embeddings)', sizeLabel: '4.6–7.5 GB', sizeGb: 4.6, contextLabel: '128K', input: 'Text, Image, Audio' },
      { tag: 'e4b', params: '4.5B effective (8B with embeddings)', sizeLabel: '6.6–9.5 GB', sizeGb: 6.6, contextLabel: '128K', input: 'Text, Image, Audio', isDefault: true },
      { tag: '12b', params: '12B dense', sizeLabel: '7.7–8.0 GB', sizeGb: 7.7, contextLabel: '256K', input: 'Text, Image' },
      { tag: '26b', params: '25.2B MoE (3.8B active)', sizeLabel: '16–19 GB', sizeGb: 16, contextLabel: '256K', input: 'Text, Image' },
      { tag: '31b', params: '30.7B dense', sizeLabel: '19–20 GB', sizeGb: 19, contextLabel: '256K', input: 'Text, Image' },
    ],
  },
  {
    id: 'gemma3',
    name: 'Gemma 3',
    family: 'gemma3',
    provider: 'Google DeepMind',
    summary:
      'Compact vision-language models with a 128K context window across 4B–27B, plus small text-only 270M and 1B variants.',
    tasks: ['chat', 'vision'],
    vision: true,
    audio: false,
    quantization: 'Varies by tag',
    languages: '140+ languages',
    license: 'Gemma Terms of Use',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/gemma3',
    variants: [
      { tag: '270m', params: '270M', sizeLabel: '292 MB', sizeGb: 0.29, contextLabel: '32K', input: 'Text' },
      { tag: '1b', params: '1B', sizeLabel: '806 MB', sizeGb: 0.8, contextLabel: '32K', input: 'Text' },
      { tag: '4b', params: '4B', sizeLabel: '3.4 GB', sizeGb: 3.4, contextLabel: '128K', input: 'Text, Image', isDefault: true },
      { tag: '12b', params: '12B', sizeLabel: '8.2 GB', sizeGb: 8.2, contextLabel: '128K', input: 'Text, Image' },
      { tag: '27b', params: '27B', sizeLabel: '17 GB', sizeGb: 17, contextLabel: '128K', input: 'Text, Image' },
    ],
  },
  {
    id: 'qwen3.8',
    name: 'Qwen3.8',
    family: 'qwen3.8',
    provider: 'Alibaba (Qwen)',
    summary:
      'A 27B vision-language model for coding, research, and agentic work, with thinking mode on by default and image or video understanding.',
    tasks: ['chat', 'vision', 'reasoning', 'tools'],
    vision: true,
    audio: false,
    quantization: 'Varies by tag',
    languages: 'See model card',
    license: 'Apache 2.0',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/qwen3.8',
    variants: [
      { tag: '27b', params: '27B', sizeLabel: '18–19 GB', sizeGb: 18, contextLabel: '256K', input: 'Text, Image', isDefault: true },
    ],
  },
  {
    id: 'qwen3.5',
    name: 'Qwen3.5',
    family: 'qwen3.5',
    provider: 'Alibaba (Qwen)',
    summary:
      'Multimodal family from 0.8B to 122B with a 256K context window and support for 201 languages and dialects.',
    tasks: ['chat', 'vision', 'reasoning', 'tools'],
    vision: true,
    audio: false,
    quantization: 'Varies by tag',
    languages: '201 languages and dialects',
    license: 'Apache 2.0',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/qwen3.5',
    variants: [
      { tag: '0.8b', params: '0.8B', sizeLabel: '1.2–1.3 GB', sizeGb: 1.2, contextLabel: '256K', input: 'Text, Image' },
      { tag: '2b', params: '2B', sizeLabel: '2.7–3.1 GB', sizeGb: 2.7, contextLabel: '256K', input: 'Text, Image' },
      { tag: '4b', params: '4B', sizeLabel: '3.3–4.0 GB', sizeGb: 3.3, contextLabel: '256K', input: 'Text, Image' },
      { tag: '9b', params: '9B', sizeLabel: '6.6–7.6 GB', sizeGb: 6.6, contextLabel: '256K', input: 'Text, Image', isDefault: true },
      { tag: '27b', params: '27B', sizeLabel: '17–20 GB', sizeGb: 17, contextLabel: '256K', input: 'Text, Image' },
    ],
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek-R1',
    family: 'deepseek-r1',
    provider: 'DeepSeek',
    summary:
      'Open reasoning models from DeepSeek — from 1.5B distilled variants to a 671B flagship — with 128K context on the smaller tags.',
    tasks: ['chat', 'reasoning', 'tools'],
    vision: false,
    audio: false,
    quantization: 'Varies by tag',
    languages: 'See model card',
    license: 'MIT',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/deepseek-r1',
    variants: [
      { tag: '1.5b', params: '1.5B distilled', sizeLabel: '1.1 GB', sizeGb: 1.1, contextLabel: '128K', input: 'Text' },
      { tag: '7b', params: '7B distilled', sizeLabel: '4.7 GB', sizeGb: 4.7, contextLabel: '128K', input: 'Text' },
      { tag: '8b', params: '8B distilled', sizeLabel: '5.2 GB', sizeGb: 5.2, contextLabel: '128K', input: 'Text', isDefault: true },
      { tag: '14b', params: '14B distilled', sizeLabel: '9.0 GB', sizeGb: 9, contextLabel: '128K', input: 'Text' },
      { tag: '32b', params: '32B distilled', sizeLabel: '20 GB', sizeGb: 20, contextLabel: '128K', input: 'Text' },
      { tag: '70b', params: '70B distilled', sizeLabel: '43 GB', sizeGb: 43, contextLabel: '128K', input: 'Text' },
      { tag: '671b', params: '671B', sizeLabel: '404 GB', sizeGb: 404, contextLabel: '160K', input: 'Text' },
    ],
  },
  {
    id: 'gpt-oss',
    name: 'gpt-oss',
    family: 'gpt-oss',
    provider: 'OpenAI',
    summary:
      'OpenAI’s open-weight reasoning models in 20B and 120B sizes, with configurable reasoning effort and native function calling.',
    tasks: ['chat', 'reasoning', 'tools'],
    vision: false,
    audio: false,
    quantization: 'MXFP4 (MoE weights, 4.25 bits per parameter)',
    languages: 'See model card',
    license: 'Apache 2.0',
    runtime: 'Ollama (per source)',
    hardware:
      'OpenAI notes the 20B model can run on systems with as little as 16 GB of memory; the 120B model needs a much larger machine.',
    sourceUrl: 'https://ollama.com/library/gpt-oss',
    variants: [
      { tag: '20b', params: '20B MoE', sizeLabel: '14 GB', sizeGb: 14, contextLabel: '128K', input: 'Text', isDefault: true },
      { tag: '120b', params: '120B MoE', sizeLabel: '65 GB', sizeGb: 65, contextLabel: '128K', input: 'Text' },
    ],
  },
  {
    id: 'llama3.2',
    name: 'Llama 3.2',
    family: 'llama3.2',
    provider: 'Meta',
    summary:
      'Small multilingual models in 1B and 3B sizes for dialogue, summarisation, prompt rewriting and tool use.',
    tasks: ['chat', 'tools'],
    vision: false,
    audio: false,
    quantization: 'Varies by tag',
    languages: '8 officially supported languages',
    license: 'Llama 3.2 Community License',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/llama3.2',
    variants: [
      { tag: '1b', params: '1B', sizeLabel: '1.3 GB', sizeGb: 1.3, contextLabel: '128K', input: 'Text' },
      { tag: '3b', params: '3B', sizeLabel: '2.0 GB', sizeGb: 2, contextLabel: '128K', input: 'Text', isDefault: true },
    ],
  },
  {
    id: 'llama3.1',
    name: 'Llama 3.1',
    family: 'llama3.1',
    provider: 'Meta',
    summary:
      'Meta’s multilingual 8B, 70B and 405B family with 128K context, strong tool use and long-form summarisation.',
    tasks: ['chat', 'tools'],
    vision: false,
    audio: false,
    quantization: 'Varies by tag',
    languages: 'Multilingual',
    license: 'Llama 3.1 Community License',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/llama3.1',
    variants: [
      { tag: '8b', params: '8B', sizeLabel: '4.9 GB', sizeGb: 4.9, contextLabel: '128K', input: 'Text', isDefault: true },
      { tag: '70b', params: '70B', sizeLabel: '43 GB', sizeGb: 43, contextLabel: '128K', input: 'Text' },
      { tag: '405b', params: '405B', sizeLabel: '243 GB', sizeGb: 243, contextLabel: '128K', input: 'Text' },
    ],
  },
  {
    id: 'phi4',
    name: 'Phi-4',
    family: 'phi4',
    provider: 'Microsoft',
    summary:
      'A 14B model focused on reasoning, maths and logic, designed for memory- and latency-constrained environments.',
    tasks: ['chat', 'reasoning'],
    vision: false,
    audio: false,
    quantization: 'Varies by tag',
    languages: 'Primarily English',
    license: 'MIT',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/phi4',
    variants: [
      { tag: '14b', params: '14B', sizeLabel: '9.1 GB', sizeGb: 9.1, contextLabel: '16K', input: 'Text', isDefault: true },
    ],
  },
  {
    id: 'qwen2.5-coder',
    name: 'Qwen2.5-Coder',
    family: 'qwen2.5-coder',
    provider: 'Alibaba (Qwen)',
    summary:
      'Code-specialised models from 0.5B to 32B for code generation, repair and reasoning across more than 40 programming languages.',
    tasks: ['chat', 'code', 'tools'],
    vision: false,
    audio: false,
    quantization: 'Varies by tag',
    languages: '40+ programming languages',
    license: 'Apache 2.0',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/qwen2.5-coder',
    variants: [
      { tag: '0.5b', params: '0.5B', sizeLabel: '398 MB', sizeGb: 0.4, contextLabel: '32K', input: 'Text' },
      { tag: '1.5b', params: '1.5B', sizeLabel: '986 MB', sizeGb: 1, contextLabel: '32K', input: 'Text' },
      { tag: '3b', params: '3B', sizeLabel: '1.9 GB', sizeGb: 1.9, contextLabel: '32K', input: 'Text' },
      { tag: '7b', params: '7B', sizeLabel: '4.7 GB', sizeGb: 4.7, contextLabel: '32K', input: 'Text', isDefault: true },
      { tag: '14b', params: '14B', sizeLabel: '9.0 GB', sizeGb: 9, contextLabel: '32K', input: 'Text' },
      { tag: '32b', params: '32B', sizeLabel: '20 GB', sizeGb: 20, contextLabel: '32K', input: 'Text' },
    ],
  },
  {
    id: 'nomic-embed-text',
    name: 'nomic-embed-text',
    family: 'nomic-embed-text',
    provider: 'Nomic',
    summary:
      'A 137M text-embedding model with a 2K context window for search, similarity and retrieval.',
    tasks: ['embedding'],
    vision: false,
    audio: false,
    quantization: 'Varies by tag',
    languages: 'Text embeddings only',
    license: 'Apache 2.0',
    runtime: 'Ollama (per source)',
    sourceUrl: 'https://ollama.com/library/nomic-embed-text',
    variants: [
      { tag: 'latest', params: '137M', sizeLabel: '274 MB', sizeGb: 0.27, contextLabel: '2K', input: 'Text', isDefault: true },
    ],
  },
]

export function getDefaultVariant(model: ModelEntry): ModelVariant {
  return model.variants.find((variant) => variant.isDefault) ?? model.variants[0]
}

export function sizeBandFor(sizeGb: number): SizeBand {
  if (sizeGb <= 4) return 'small'
  if (sizeGb <= 12) return 'medium'
  return 'large'
}

export interface ModelFilters {
  query?: string
  capability?: CapabilityFilter
  size?: SizeFilter
}

export function filterModels(models: ModelEntry[], filters: ModelFilters): ModelEntry[] {
  const query = filters.query?.trim().toLowerCase() ?? ''
  const terms = query ? query.split(/\s+/) : []
  return models.filter((model) => {
    if (filters.capability && filters.capability !== 'all' && !model.tasks.includes(filters.capability)) {
      return false
    }
    if (
      filters.size &&
      filters.size !== 'all' &&
      sizeBandFor(getDefaultVariant(model).sizeGb) !== filters.size
    ) {
      return false
    }
    if (terms.length === 0) return true
    const haystack = [
      model.name,
      model.family,
      model.provider,
      model.summary,
      model.license,
      ...model.tasks,
    ]
      .join(' ')
      .toLowerCase()
    return terms.every((term) => haystack.includes(term))
  })
}

/**
 * Very rough fit check using only the browser's capped memory estimate.
 * Never a promise: GPU memory and real usage are invisible to a web page.
 */
export function estimateCompatibility(model: ModelEntry, deviceMemoryGb?: number | null): Compatibility {
  if (!deviceMemoryGb || deviceMemoryGb <= 0 || !Number.isFinite(deviceMemoryGb)) return 'unknown'
  const required = getDefaultVariant(model).sizeGb * 1.2 + 1
  return deviceMemoryGb >= required ? 'may-fit' : 'too-large'
}

export function estimatedMemoryGb(model: ModelEntry): number {
  return Math.ceil(getDefaultVariant(model).sizeGb * 1.2 + 1)
}
