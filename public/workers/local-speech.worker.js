// Avenra local speech worker. All inference runs in this browser worker.
// Load Transformers.js lazily so module-worker startup is independent of the
// remote CDN's static-import handling. No model weights are loaded by preflight.
import './runtime-selection.js';

const { resolveDevice, canReuseSpeechModel } = self.AvenraRuntimeSelection;
const TRANSFORMERS_MODULE = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
let pipeline = null;

async function hasHardwareWebGpuAdapter() {
  if (typeof navigator === 'undefined' || !navigator.gpu) return false;
  try {
    const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
    if (!adapter || adapter.isFallbackAdapter === true) return false;
    const info = adapter.info || {};
    const description = [info.vendor, info.architecture, info.device, info.description].filter(Boolean).join(' ');
    return !/swiftshader|llvmpipe|lavapipe|software raster|software renderer|warp device|basic render|microsoft basic|cpu renderer|swrast/i.test(description);
  } catch { return false; }
}
function isTransientLoadError(error) {
  const message = error instanceof Error ? error.message : String(error);
  return /fetch|download|network|429|502|503|504|timeout|temporar|connection|socket|interrupted/i.test(message);
}
async function loadWithRetry(runPipeline, task, modelId, options) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try { return await runPipeline(task, modelId, options); }
    catch (error) {
      lastError = error;
      if (attempt === 2 || !isTransientLoadError(error)) throw error;
      self.postMessage({ type: 'status', task, status: 'loading', message: 'Temporary download/load error. Retrying (' + (attempt + 1) + '/2)…' });
      await new Promise((resolve) => setTimeout(resolve, 700 * (2 ** attempt)));
    }
  }
  throw lastError;
}
async function loadTransformersRuntime() {
  if (pipeline) return pipeline;
  const transformers = await import(TRANSFORMERS_MODULE);
  transformers.env.allowLocalModels = false;
  transformers.env.allowRemoteModels = true;
  transformers.env.useBrowserCache = true;
  pipeline = transformers.pipeline;
  return pipeline;
}

let active = { stt: null, tts: null };
let loaded = { stt: null, tts: null };
let loadedDevices = { stt: 'wasm', tts: 'wasm' };

async function loadPipeline(task, modelId, requestedDevice) {
  const pipelineTask = task === 'stt' ? 'automatic-speech-recognition' : 'text-to-speech';
  const progress_callback = (progress) => self.postMessage({ type: 'progress', task, progress });
  const runPipeline = await loadTransformersRuntime();
  const actualDevice = requestedDevice;
  try {
    const instance = await loadWithRetry(runPipeline, pipelineTask, modelId, {
      device: actualDevice, dtype: actualDevice === 'webgpu' ? 'fp32' : 'q8', progress_callback,
    });
    return { instance, device: actualDevice };
  } catch (firstError) {
    if (actualDevice !== 'webgpu') throw firstError;
    self.postMessage({ type: 'fallback', task, message: 'WebGPU could not load this model. Retrying with CPU/WASM.' });
    const instance = await loadWithRetry(runPipeline, pipelineTask, modelId, {
      device: 'wasm', dtype: 'q8', progress_callback,
    });
    return { instance, device: 'wasm' };
  }
}

self.onmessage = async (event) => {
  const message = event.data;
  try {
    if (message.type === 'runtime-check') {
      await loadTransformersRuntime();
      self.postMessage({ type: 'runtime-ready' });
      return;
    }
    if (message.type === 'load') {
      const { task, modelId, device = 'wasm' } = message;
      const requestedDevice = device === 'webgpu' ? 'webgpu' : 'wasm';
      const hasHardwareWebGpu = requestedDevice === 'webgpu' && await hasHardwareWebGpuAdapter();
      const actualDevice = resolveDevice(requestedDevice, hasHardwareWebGpu);
      if (requestedDevice === 'webgpu' && actualDevice === 'wasm') {
        self.postMessage({ type: 'fallback', task, message: 'No hardware-accelerated WebGPU adapter is available. Using CPU/WASM.' });
      }
      if (canReuseSpeechModel({
        loadedModel: loaded[task],
        requestedModelId: modelId,
        activePipeline: active[task],
        loadedDevice: loadedDevices[task],
        requestedDevice: actualDevice,
      })) {
        self.postMessage({ type: 'loaded', task, modelId, device: loadedDevices[task] });
        return;
      }
      self.postMessage({ type: 'status', task, status: 'loading', modelId });
      const result = await loadPipeline(task, modelId, actualDevice);
      active[task] = result.instance;
      loaded[task] = modelId;
      loadedDevices[task] = result.device;
      self.postMessage({ type: 'loaded', task, modelId, device: result.device });
      return;
    }
    if (message.type === 'transcribe') {
      if (!active.stt) throw new Error('Install the speech-to-text model first.');
      self.postMessage({ type: 'status', task: 'stt', status: 'running' });
      const result = await active.stt({ raw: message.audio, sampling_rate: message.samplingRate || 16000 });
      const text = Array.isArray(result) ? result.map((part) => part.text).join(' ') : result.text || '';
      self.postMessage({ type: 'transcript', text });
      return;
    }
    if (message.type === 'synthesize') {
      if (!active.tts) throw new Error('Install a text-to-speech model first.');
      self.postMessage({ type: 'status', task: 'tts', status: 'running' });
      const result = await active.tts(message.text);
      const audio = result.audio;
      self.postMessage({ type: 'audio', audio, samplingRate: result.sampling_rate }, [audio.buffer]);
    }
  } catch (error) {
    self.postMessage({ type: 'error', task: message.task || message.type, message: error instanceof Error ? error.message : String(error) });
  }
};

self.postMessage({ type: 'ready' });
