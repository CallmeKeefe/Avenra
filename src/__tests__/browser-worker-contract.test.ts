import { readFileSync } from 'node:fs'
import path from 'node:path'

const readWorker = (name: string) =>
  readFileSync(path.join(process.cwd(), 'public', 'workers', name), 'utf8')

describe('browser-local model worker contracts', () => {
  const modelWorker = readWorker('local-model.worker.js')
  const speechWorker = readWorker('local-speech.worker.js')

  it('keeps the text-model system prompt safely delimited when it contains an apostrophe', () => {
    expect(modelWorker).toContain('content: `You are Avenra')
    expect(modelWorker).toContain("learner's language")
    expect(modelWorker).not.toContain("content: 'You are Avenra")
  })

  it('exposes a no-weight-download runtime preflight for the text-model worker', () => {
    expect(modelWorker).toContain("message.type === 'runtime-check'")
    expect(modelWorker).toContain("self.postMessage({ type: 'runtime-ready' })")
    expect(modelWorker).toContain('await import(TRANSFORMERS_MODULE)')
  })

  it('checks for a hardware adapter and avoids software-only WebGPU', () => {
    expect(modelWorker).toContain('hasHardwareWebGpuAdapter')
    expect(modelWorker).toContain('No hardware-accelerated WebGPU adapter is available. Using CPU/WASM.')
    expect(speechWorker).toContain('hasHardwareWebGpuAdapter')
    expect(speechWorker).toContain('No hardware-accelerated WebGPU adapter is available. Using CPU/WASM.')
  })

  it('retries transient model download/load failures', () => {
    expect(modelWorker).toContain('createPipelineWithRetry')
    expect(modelWorker).toContain('attempt < 3')
    expect(speechWorker).toContain('loadWithRetry')
    expect(speechWorker).toContain('attempt < 3')
  })

  it('lazy-loads Transformers.js in the speech worker instead of statically importing the CDN module', () => {
    expect(speechWorker).not.toMatch(/^import\s+\{\s*pipeline\s*,\s*env\s*\}\s+from\s+['"]https:\/\/cdn\.jsdelivr\.net/m)
    expect(speechWorker).toContain("message.type === 'runtime-check'")
    expect(speechWorker).toContain("self.postMessage({ type: 'runtime-ready' })")
    expect(speechWorker).toContain('await import(TRANSFORMERS_MODULE)')
  })
})
