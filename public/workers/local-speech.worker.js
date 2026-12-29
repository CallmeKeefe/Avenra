// Avenra local speech worker. Model inference stays in this browser worker.
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';

env.allowLocalModels = false;
env.allowRemoteModels = true;
env.useBrowserCache = true;

const models = {
  stt: 'onnx-community/whisper-tiny',
  ttsId: 'payam1394/traxlate-mms-tts-ind',
  ttsEn: 'Xenova/mms-tts-eng',
};
let active = { stt: null, tts: null };
let loaded = {};

self.onmessage = async (event) => {
  const message = event.data;
  try {
    if (message.type === 'load') {
      const { task, modelId, device = 'wasm' } = message;
      const key = task === 'stt' ? 'stt' : 'tts';
      if (loaded[key] === modelId && active[key]) {
        self.postMessage({ type: 'loaded', task, modelId, cached: true });
        return;
      }
      self.postMessage({ type: 'status', task, status: 'loading', modelId });
      const taskName = task === 'stt' ? 'automatic-speech-recognition' : 'text-to-speech';
      const instance = await pipeline(taskName, modelId, {
        device,
        dtype: 'q8',
        progress_callback: (progress) => self.postMessage({ type: 'progress', task, progress }),
      });
      active[key] = instance;
      loaded[key] = modelId;
      self.postMessage({ type: 'loaded', task, modelId, device });
      return;
    }
    if (message.type === 'transcribe') {
      if (!active.stt) throw new Error('Install the speech-to-text model first.');
      self.postMessage({ type: 'status', task: 'stt', status: 'running' });
      const result = await active.stt({ raw: message.audio, sampling_rate: message.samplingRate || 16000 });
      self.postMessage({ type: 'transcript', text: Array.isArray(result) ? result.map((part) => part.text).join(' ') : result.text || '' });
      return;
    }
    if (message.type === 'synthesize') {
      if (!active.tts) throw new Error('Install a text-to-speech model first.');
      self.postMessage({ type: 'status', task: 'tts', status: 'running' });
      const result = await active.tts(message.text);
      const audio = result.audio;
      self.postMessage({ type: 'audio', audio, samplingRate: result.sampling_rate }, [audio.buffer]);
      return;
    }
  } catch (error) {
    self.postMessage({ type: 'error', task: message.task || message.type, message: error instanceof Error ? error.message : String(error) });
  }
};

self.postMessage({ type: 'ready', models });
