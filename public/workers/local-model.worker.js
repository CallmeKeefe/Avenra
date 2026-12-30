const TRANSFORMERS_MODULE = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
let pipeline = null;

let generator = null;
let activeModel = null;
let activeDevice = 'wasm';
let abortController = null;

self.onmessage = async (event) => {
  const message = event.data;
  try {
    if (message.type === 'load') {
      const requestedDevice = message.device === 'webgpu' ? 'webgpu' : 'wasm';
      if (activeModel === message.modelId && activeDevice === requestedDevice && generator) {
        self.postMessage({ type: 'loaded', modelId: activeModel, device: activeDevice });
        return;
      }
      self.postMessage({ type: 'status', message: 'Loading browser inference library…' });
      if (!pipeline) {
        const transformers = await import(TRANSFORMERS_MODULE);
        transformers.env.allowLocalModels = false;
        transformers.env.allowRemoteModels = true;
        transformers.env.useBrowserCache = true;
        pipeline = transformers.pipeline;
      }
      self.postMessage({ type: 'status', message: 'Preparing model runtime…' });
      generator = null;
      activeModel = null;
      let actualDevice = requestedDevice;
      const options = {
        device: requestedDevice,
        dtype: requestedDevice === 'webgpu' ? 'fp16' : 'q4',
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
      try {
        const result = await generator(message.prompt, {
          max_new_tokens: 64,
          do_sample: false,
          abort_signal: controller.signal,
        });
        const first = Array.isArray(result) ? result[0] : result;
        self.postMessage({ type: 'result', text: first?.generated_text || '' });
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
