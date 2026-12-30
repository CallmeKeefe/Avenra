/**
 * Model Types and Specifications for Avenra V2
 *
 * Defines supported model formats, parameter ranges, and compatibility notes
 * for local inference. Based on the project's constrained hardware (12GB RAM,
 * no GPU), only small models (125M - 2B parameters) are recommended.
 *
 * All models listed are compatible with onnxruntime-web for browser-based
 * inference. Users must explicitly consent to model downloads.
 */

// Model format specifications
export enum ModelFormat {
  ONNX = 'onnx', // Open Neural Network Format - supported by onnxruntime-web
  SAFETENSORS = 'safetensors', // PyTorch format (requires additional bridging)
}

/**
 * Recommended model sizes for Avenra V2 local inference.
 *
 * Based on the constrained development machine (12GB RAM, no dedicated GPU),
 * only models up to 2B parameters are recommended. Larger models require
 * significantly more memory and may not run acceptably.
 *
 * All models listed are compatible with onnxruntime-web for browser-based
 * inference. Users must explicitly consent to model downloads.
 */
export const RECOMMENDED_MODELS = {
  // Very lightweight: 125M - 350M parameters
  // Safe for all devices, including the development machine
  VERY_LIGHT: {
    key: 'very_light' as const,
    params: '125M',
    context: 256,
    format: ModelFormat.ONNX,
    description: 'Tiny LLM for classification/summarization',
    exampleUseCases: [
      'Reflection summarization into 3 key insights',
      'Stage prompt assistance (short responses)',
      'Evidence evaluation hints (extractive)',
    ],
    memoryMB: 280,
    downloadMB: 280,
  },

  // Lightweight: 1B - 1.3B parameters
  // Feasible with CPU inference; WebGPU accelerates significantly
  LIGHT: {
    key: 'light' as const,
    params: '1B',
    context: 512,
    format: ModelFormat.ONNX,
    description: 'Small instruction-tuned LLM',
    exampleUseCases: [
      'Reflection summarization into 3-5 key insights',
      'Stage prompt assistance (medium-length responses)',
      'Evidence evaluation hints (guided prompting)',
    ],
    memoryMB: 2600,
    downloadMB: 2600,
  },

  // Medium: 1.3B - 2B parameters
  // Feasible with CPU inference; WebGPU significantly accelerates
  MEDIUM: {
    key: 'medium' as const,
    params: '1.3B',
    context: 512,
    format: ModelFormat.ONNX,
    description: 'Small LLM for instruction following',
    exampleUseCases: [
      'Comprehensive reflection analysis',
      'Multi-turn stage assistance',
      'Evidence evaluation with structured reasoning',
    ],
    memoryMB: 3600,
    downloadMB: 3600,
  },

  // Upper limit for V2 (not recommended for 12GB RAM without WebGPU)
  UPPER_LIMIT: {
    key: 'upper_limit' as const,
    params: '2B',
    context: 256,
    format: ModelFormat.ONNX,
    description: 'Large LLM; only with WebGPU acceleration',
    exampleUseCases: [
      'Limited multi-turn conversation',
      'Structured reasoning tasks',
    ],
    memoryMB: 5200,
    downloadMB: 5200,
    note: 'Requires WebGPU; CPU inference very slow.',
  },
} as const

export type RecommendedModelKey = keyof typeof RECOMMENDED_MODELS

/**
 * Model information for display and selection.
 */
export type ModelInfo = {
  key: RecommendedModelKey
  params: string
  context: number
  format: ModelFormat
  description: string
  exampleUseCases: string[]
  memoryMB: number
  downloadMB: number
  note?: string
}

/**
 * Get a model by its key.
 */
export function getModel(key: RecommendedModelKey): ModelInfo {
  return RECOMMENDED_MODELS[key]
}

/**
 * Get all recommended models, filtered by capabilities.
 *
 * @param capabilities - Result from detectModelCapabilities()
 * @returns Filtered list of models that are feasible on the device.
 */
export function getModelsForCapabilities(
  capabilities: ReturnType<typeof detectModelCapabilities>
): ModelInfo[] {
  const feasible: ModelInfo[] = []

  for (const [key, model] of Object.entries(RECOMMENDED_MODELS) as [
    key: RecommendedModelKey,
    ModelInfo,
  ][]) {
    const { feasible, reason } = isModelFeasible(
      // Estimate param count from model description
      // Rough: "125M" -> 125000000, etc.
      model.params === '125M'
        ? 125000000
        : model.params === '1B'
        ? 1000000000
        : model.params === '1.3B'
        ? 1300000000
        : model.params === '2B'
        ? 2000000000
        : 0,
      capabilities
    )

    if (feasible) {
      feasible.push(model)
    }
  }

  return feasible
}