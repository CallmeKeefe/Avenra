// Shared runtime-selection helpers used by the browser model workers and unit tests.
// These helpers intentionally compare the resolved backend, not only the model ID.
(() => {
  function resolveDevice(requestedDevice, hasHardwareWebGpu) {
    return requestedDevice === 'webgpu' && hasHardwareWebGpu === true ? 'webgpu' : 'wasm';
  }

  function canReuseTextModel({ activeModel, requestedModelId, generator, activeDevice, requestedDevice }) {
    return Boolean(
      generator &&
      activeModel === requestedModelId &&
      activeDevice === requestedDevice
    );
  }

  function canReuseSpeechModel({ loadedModel, requestedModelId, activePipeline, loadedDevice, requestedDevice }) {
    return Boolean(
      activePipeline &&
      loadedModel === requestedModelId &&
      loadedDevice === requestedDevice
    );
  }

  self.AvenraRuntimeSelection = Object.freeze({
    resolveDevice,
    canReuseTextModel,
    canReuseSpeechModel,
  });
})();
