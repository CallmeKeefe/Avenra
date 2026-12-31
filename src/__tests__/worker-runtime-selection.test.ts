import { readFileSync } from 'node:fs'
import path from 'node:path'
import { runInNewContext } from 'node:vm'

type RuntimeSelection = {
  resolveDevice: (requestedDevice: string, hasHardwareWebGpu: boolean) => 'webgpu' | 'wasm'
  canReuseTextModel: (input: {
    activeModel: string | null
    requestedModelId: string
    generator: unknown
    activeDevice: 'webgpu' | 'wasm'
    requestedDevice: 'webgpu' | 'wasm'
  }) => boolean
  canReuseSpeechModel: (input: {
    loadedModel: string | null
    requestedModelId: string
    activePipeline: unknown
    loadedDevice: 'webgpu' | 'wasm'
    requestedDevice: 'webgpu' | 'wasm'
  }) => boolean
}

function loadRuntimeSelection(): RuntimeSelection {
  const source = readFileSync(path.join(process.cwd(), 'public', 'workers', 'runtime-selection.js'), 'utf8')
  const scope: { AvenraRuntimeSelection?: RuntimeSelection } = {}
  runInNewContext(source, { self: scope })
  if (!scope.AvenraRuntimeSelection) throw new Error('Worker runtime selection helpers did not initialise')
  return scope.AvenraRuntimeSelection
}

describe('actual browser-worker backend selection helpers', () => {
  const runtime = loadRuntimeSelection()

  it('resolves WebGPU only when a hardware adapter is positively available', () => {
    expect(runtime.resolveDevice('webgpu', true)).toBe('webgpu')
    expect(runtime.resolveDevice('webgpu', false)).toBe('wasm')
    expect(runtime.resolveDevice('wasm', false)).toBe('wasm')
  })

  it('does not reuse a text model when switching WebGPU to CPU/WASM', () => {
    expect(runtime.canReuseTextModel({
      activeModel: 'model-a', requestedModelId: 'model-a', generator: {},
      activeDevice: 'webgpu', requestedDevice: 'wasm',
    })).toBe(false)
  })

  it('does not reuse a text model when switching CPU/WASM to WebGPU', () => {
    expect(runtime.canReuseTextModel({
      activeModel: 'model-a', requestedModelId: 'model-a', generator: {},
      activeDevice: 'wasm', requestedDevice: 'webgpu',
    })).toBe(false)
  })

  it('reuses text model only when model and resolved backend both match', () => {
    expect(runtime.canReuseTextModel({
      activeModel: 'model-a', requestedModelId: 'model-a', generator: {},
      activeDevice: 'wasm', requestedDevice: 'wasm',
    })).toBe(true)
    expect(runtime.canReuseTextModel({
      activeModel: 'model-a', requestedModelId: 'model-b', generator: {},
      activeDevice: 'wasm', requestedDevice: 'wasm',
    })).toBe(false)
  })

  it('does not reuse a speech pipeline when switching WebGPU to CPU/WASM', () => {
    expect(runtime.canReuseSpeechModel({
      loadedModel: 'speech-a', requestedModelId: 'speech-a', activePipeline: {},
      loadedDevice: 'webgpu', requestedDevice: 'wasm',
    })).toBe(false)
  })

  it('does not reuse a speech pipeline when switching CPU/WASM to WebGPU', () => {
    expect(runtime.canReuseSpeechModel({
      loadedModel: 'speech-a', requestedModelId: 'speech-a', activePipeline: {},
      loadedDevice: 'wasm', requestedDevice: 'webgpu',
    })).toBe(false)
  })

  it('reuses speech pipeline only when model and resolved backend both match', () => {
    expect(runtime.canReuseSpeechModel({
      loadedModel: 'speech-a', requestedModelId: 'speech-a', activePipeline: {},
      loadedDevice: 'wasm', requestedDevice: 'wasm',
    })).toBe(true)
  })
})
