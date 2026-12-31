export interface WebGpuCapability {
  available: boolean
  hardwareAccelerated: boolean
  detail: string
}
interface AdapterLike { isFallbackAdapter?: boolean; info?: { vendor?: string; architecture?: string; device?: string; description?: string } }
interface GpuLike { requestAdapter(options?: { powerPreference?: 'low-power' | 'high-performance' }): Promise<AdapterLike | null> }
const SOFTWARE_RENDERER = /swiftshader|llvmpipe|lavapipe|software raster|software renderer|warp device|basic render|microsoft basic|cpu renderer|swrast/i
/** Probe a real adapter rather than checking for the existence of navigator.gpu. */
export async function detectWebGpuCapability(): Promise<WebGpuCapability> {
  if (typeof navigator === 'undefined') return { available: false, hardwareAccelerated: false, detail: 'WebGPU is unavailable outside the browser.' }
  const gpu = (navigator as Navigator & { gpu?: GpuLike }).gpu
  if (!gpu) return { available: false, hardwareAccelerated: false, detail: 'This browser does not expose WebGPU.' }
  try {
    const adapter = await gpu.requestAdapter({ powerPreference: 'high-performance' })
    if (!adapter) return { available: false, hardwareAccelerated: false, detail: 'The browser did not provide a WebGPU adapter.' }
    const info = adapter.info ?? {}
    const description = [info.vendor, info.architecture, info.device, info.description].filter(Boolean).join(' · ')
    const isSoftware = adapter.isFallbackAdapter === true || SOFTWARE_RENDERER.test(description)
    if (isSoftware) return { available: true, hardwareAccelerated: false, detail: description ? 'Software WebGPU adapter detected: ' + description : 'A software/fallback WebGPU adapter was detected.' }
    return { available: true, hardwareAccelerated: true, detail: description ? 'Hardware WebGPU adapter available: ' + description : 'A WebGPU adapter is available; adapter details are not exposed by this browser.' }
  } catch (error) {
    return { available: false, hardwareAccelerated: false, detail: error instanceof Error ? error.message : 'WebGPU adapter detection failed.' }
  }
}
