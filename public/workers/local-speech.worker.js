// Avenra local speech worker. All inference runs in this browser worker.
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';

env.allowLocalModels = false;
env.allowRemoteModels = true;
env.useBrowserCache = true;

let active = { stt: null, tts: null };
let loaded = { stt: null, tts: null };
let loadedDevices = { stt: 'wasm', tts: 'wasm' };

async function loadPipeline(task, modelId, requestedDevice) {
  const pipelineTask = task === 'stt' ? 'automatic-speech-recognition' : 'text-to-speech';
  const progress_callback = (progress) => self.postMessage({ type: 'progress', task, progress });
  try {
    const instance = await pipeline(pipelineTask, modelId, {
      device: requestedDevice,
      dtype: requestedDevice === 'webgpu' ? 'fp32' : 'q8',
      progress_callback,
    });
    return { instance, device: requestedDevice };
  } catch (firstError) {
    if (requestedDevice !== 'webgpu') throw firstError;
    self.postMessage({ type: 'fallback', task, message: 'WebGPU could not load this model. Retrying with CPU/WASM.' });
    const instance = await pipeline(pipelineTask, modelId, {
      device: 'wasm',
      dtype: 'q8',
      progress_callback,
    });
    return { instance, device: 'wasm' };
  }
}

self.onmessage = async (event) => {
  const message = event.data;
  try {
    if (message.type === 'load') {
      const { task, modelId, device = 'wasm' } = message;
      if (loaded[task] === modelId && active[task]) {
        self.postMessage({ type: 'loaded', task, modelId, device: loadedDevices[task] });
        return;
      }
      self.postMessage({ type: 'status', task, status: 'loading', modelId });
      const result = await loadPipeline(task, modelId, device);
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
