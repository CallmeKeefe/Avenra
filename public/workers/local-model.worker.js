const TRANSFORMERS_MODULE = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
let pipeline = null;
let TextStreamer = null;

let generator = null;
let activeModel = null;
let activeDevice = 'wasm';
let abortController = null;

async function loadTransformersRuntime() {
  if (pipeline && TextStreamer) return;
  const transformers = await import(TRANSFORMERS_MODULE);
  transformers.env.allowLocalModels = false;
  transformers.env.allowRemoteModels = true;
  transformers.env.useBrowserCache = true;
  pipeline = transformers.pipeline;
  TextStreamer = transformers.TextStreamer;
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
      const requestedDevice = message.device === 'webgpu' ? 'webgpu' : 'wasm';
      if (activeModel === message.modelId && activeDevice === requestedDevice && generator) {
        self.postMessage({ type: 'loaded', modelId: activeModel, device: activeDevice });
        return;
      }
      self.postMessage({ type: 'status', message: 'Loading browser inference library…' });
      await loadTransformersRuntime()
      self.postMessage({ type: 'status', message: 'Preparing model runtime…' });
      generator = null;
      activeModel = null;
      let actualDevice = requestedDevice;
      const options = {
        device: requestedDevice,
        dtype: requestedDevice === 'webgpu' ? 'q4f16' : 'q4',
        progress_callback: (progress) => {
          const percent = typeof progress.progress === 'number' ? progress.progress : undefined;
          self.postMessage({ type: 'progress', progress: percent, message: progress.file ? `${progress.file}${percent === undefined ? '' : ` · ${Math.round(percent)}%`}` : progress.status || 'Downloading model files…' });
        },
      };
      try {
        generator = await pipeline('text-generation', message.modelId, options);
      } catch (error) {
        if (requestedDevice !== 'webgpu') throw error;
        self.postMessage({ type: 'status', message: 'WebGPU load failed; retrying with CPU/WASM…' });
        actualDevice = 'wasm';
        generator = await pipeline('text-generation', message.modelId, {
          device: 'wasm',
          dtype: 'q4',
          progress_callback: options.progress_callback,
        });
      }
      activeModel = message.modelId;
      activeDevice = actualDevice;
      self.postMessage({ type: 'loaded', modelId: activeModel, device: activeDevice });
      return;
    }
    if (message.type === 'generate') {
      if (!generator) throw new Error('Download and install a browser model first.');
      const controller = new AbortController();
      abortController = controller;
      let timedOut = false;
      const timeoutId = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, 180000);
      self.postMessage({ type: 'status', message: 'Generating on this device…' });
      const startedAt = performance.now();
      let firstTextMs = null;
      let generatedText = '';
      try {
        const streamer = new TextStreamer(generator.tokenizer, {
          skip_prompt: true,
          skip_special_tokens: true,
          callback_function: (text) => {
            if (!text) return;
            if (firstTextMs === null) firstTextMs = Math.round(performance.now() - startedAt);
            generatedText += text;
            self.postMessage({ type: 'token', text });
          },
        });
        const maxNewTokens = [48, 64, 96, 160].includes(message.maxNewTokens) ? message.maxNewTokens : 64;
        const result = await generator([
          { role: 'system', content: `You are Avenra, a learning companion. Reply in the learner's language. Coach rather than simply give answers: help them think, test assumptions, evaluate evidence, and reflect. Keep replies concise, distinguish facts from assumptions, never invent sources, and suggest a small real-world next step when useful.` },
          { role: 'user', content: message.prompt },
        ], {
          max_new_tokens: maxNewTokens,
          do_sample: false,
          streamer,
          abort_signal: controller.signal,
        });
        const first = Array.isArray(result) ? result[0] : result;
        const output = first?.generated_text;
        if (!generatedText && typeof output === 'string') {
          generatedText = output.startsWith(message.prompt) ? output.slice(message.prompt.length).trimStart() : output;
        } else if (!generatedText && Array.isArray(output)) {
          generatedText = output[output.length - 1]?.content || '';
        }
        self.postMessage({
          type: 'result',
          text: generatedText,
          durationMs: Math.round(performance.now() - startedAt),
          firstTextMs,
        });
      } catch (error) {
        if (controller.signal.aborted) {
          throw new Error(timedOut ? 'Inference timed out after 3 minutes. Try a smaller model or CPU/WASM.' : 'Inference was cancelled.');
        }
        throw error;
      } finally {
        clearTimeout(timeoutId);
        if (abortController === controller) abortController = null;
      }
      return;
    }
    if (message.type === 'cancel') {
      abortController?.abort();
    }
  } catch (error) {
    self.postMessage({ type: 'error', message: error instanceof Error ? error.message : String(error) });
  }
};

self.postMessage({ type: 'status', message: 'Browser model worker ready.' });
