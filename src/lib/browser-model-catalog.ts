export type BrowserModelProfile = 'fast' | 'balanced' | 'reasoning' | 'coding'

export interface BrowserModelOption {
  id: string
  name: string
  size: string
  sizeMB: number | null
  profile: BrowserModelProfile
  note: string
  language: string
  license: string
}

/** Curated repositories intended for the pinned Transformers.js browser text-generation runtime. */
export const BROWSER_MODEL_CATALOG: BrowserModelOption[] = [
  { id: 'onnx-community/Qwen2.5-0.5B-Instruct', name: 'Qwen 2.5 · 0.5B · Recommended', size: 'Approx. 800 MB CPU Q4; varies by backend', sizeMB: 800, profile: 'balanced', note: 'Best starting balance for Avenra: compact, multilingual, and suitable for everyday reasoning practice. Start here on most modest devices.', language: 'Multilingual', license: 'Apache-2.0 · confirm current upstream model card.' },
  { id: 'onnx-community/SmolLM2-135M-Instruct-ONNX-GQA', name: 'SmolLM2 · 135M · Ultra-light', size: 'Approx. 181 MB CPU Q4; backend varies', sizeMB: 181, profile: 'fast', note: 'Smallest option for quick, simple prompts. Limited reasoning and language coverage; do not rely on it for complex study guidance.', language: 'English-first', license: 'Check the converted repository card and base-model license.' },
  { id: 'HuggingFaceTB/SmolLM2-360M-Instruct', name: 'SmolLM2 · 360M · Fast', size: 'Approx. 388 MB CPU Q4 / 273 MB WebGPU Q4F16', sizeMB: 388, profile: 'fast', note: 'A stronger lightweight option for short explanations and summaries. The model card describes it as primarily English; use Qwen for Indonesian-first work.', language: 'Primarily English', license: 'Apache-2.0 · official Hugging Face model card.' },
  { id: 'onnx-community/Qwen2.5-Coder-0.5B-Instruct', name: 'Qwen 2.5 Coder · 0.5B · Coding', size: 'Approx. 862 MB CPU Q4 / 555 MB WebGPU Q4F16', sizeMB: 862, profile: 'coding', note: 'Specialized for programming explanations and code practice. Choose it for coding lessons, not as the default general learning coach.', language: 'Code-focused; multilingual support varies', license: 'Apache-2.0 · official ONNX model card.' },
  { id: 'onnx-community/Qwen2.5-1.5B-Instruct', name: 'Qwen 2.5 · 1.5B · Stronger', size: 'Approx. 1.2–1.8 GB quantized ONNX; backend varies', sizeMB: 1500, profile: 'reasoning', note: 'Higher-capacity general option for more demanding explanations. Much heavier; use only when the device has sufficient free memory.', language: 'Multilingual', license: 'Apache-2.0 · confirm current upstream model card.' },
]

export const DEFAULT_BROWSER_MODEL_ID = 'onnx-community/Qwen2.5-0.5B-Instruct'

export function getBrowserModelLabel(modelId: string): string {
  return BROWSER_MODEL_CATALOG.find((model) => model.id === modelId)?.name ?? modelId
}

export type BrowserModelSizeFilter = 'all' | 'under500' | '500to1000' | 'over1000'

export function filterBrowserModels(
  models: BrowserModelOption[],
  filters: { query?: string; profile?: BrowserModelProfile | 'all'; size?: BrowserModelSizeFilter }
): BrowserModelOption[] {
  const query = filters.query?.trim().toLowerCase() ?? ''
  return models.filter((model) => {
    const matchesQuery = !query || [model.name, model.id, model.note, model.language]
      .some((value) => value.toLowerCase().includes(query))
    const matchesProfile = !filters.profile || filters.profile === 'all' || model.profile === filters.profile
    const matchesSize = !filters.size || filters.size === 'all' || (
      model.sizeMB !== null && (
        filters.size === 'under500' ? model.sizeMB < 500 :
        filters.size === '500to1000' ? model.sizeMB >= 500 && model.sizeMB <= 1000 :
        model.sizeMB > 1000
      )
    )
    return matchesQuery && matchesProfile && matchesSize
  })
}
