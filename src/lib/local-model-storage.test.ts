import {
  getBrowserStorageUsage,
  getSavedBrowserModels,
  requestPersistentBrowserStorage,
  saveBrowserModel,
  type SavedBrowserModel,
} from './local-model-storage'

describe('browser-local model storage', () => {
  const records = new Map<string, SavedBrowserModel>()
  const database = {
    objectStoreNames: { contains: jest.fn().mockReturnValue(true) },
    close: jest.fn(),
    transaction: jest.fn(() => {
      const transaction: { oncomplete?: () => void; onerror?: () => void; onabort?: () => void } = {}
      const store = {
        getAll: () => {
          const request: { result?: SavedBrowserModel[]; onsuccess?: () => void; onerror?: () => void } = {}
          queueMicrotask(() => {
            request.result = [...records.values()]
            request.onsuccess?.()
          })
          return request
        },
        put: (model: SavedBrowserModel) => {
          records.set(model.modelId, model)
          queueMicrotask(() => transaction.oncomplete?.())
        },
      }
      return { ...transaction, objectStore: () => store, set oncomplete(handler: (() => void) | undefined) { transaction.oncomplete = handler }, get oncomplete() { return transaction.oncomplete }, set onerror(handler: (() => void) | undefined) { transaction.onerror = handler }, set onabort(handler: (() => void) | undefined) { transaction.onabort = handler } }
    }),
  }
  const originalIndexedDB = globalThis.indexedDB
  const originalNavigator = globalThis.navigator

  beforeEach(() => {
    records.clear()
    database.close.mockClear()
    database.transaction.mockClear()
    const open = jest.fn(() => {
      const request: { result?: typeof database; onsuccess?: () => void; onerror?: () => void; onupgradeneeded?: () => void } = {}
      queueMicrotask(() => {
        request.result = database
        request.onsuccess?.()
      })
      return request
    })
    Object.defineProperty(globalThis, 'indexedDB', {
      configurable: true,
      value: { open },
    })
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: { storage: {} },
    })
  })

  afterAll(() => {
    Object.defineProperty(globalThis, 'indexedDB', { configurable: true, value: originalIndexedDB })
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: originalNavigator })
  })

  it('stores and restores model metadata across reads', async () => {
    const model: SavedBrowserModel = {
      modelId: 'onnx-community/test-model',
      device: 'wasm',
      savedAt: 100,
      lastLoadedAt: 200,
    }
    await saveBrowserModel(model)
    await expect(getSavedBrowserModels()).resolves.toEqual([model])
    expect(database.close).toHaveBeenCalledTimes(2)
  })

  it('reports persistent storage as already granted', async () => {
    const storage = { persisted: jest.fn().mockResolvedValue(true), persist: jest.fn() }
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { storage } })
    await expect(requestPersistentBrowserStorage()).resolves.toEqual({ supported: true, granted: true })
    expect(storage.persist).not.toHaveBeenCalled()
  })

  it('requests persistent storage when it has not already been granted', async () => {
    const storage = {
      persisted: jest.fn().mockResolvedValue(false),
      persist: jest.fn().mockResolvedValue(true),
    }
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { storage } })
    await expect(requestPersistentBrowserStorage()).resolves.toEqual({ supported: true, granted: true })
    expect(storage.persist).toHaveBeenCalledTimes(1)
  })

  it('reports when persistent storage is unsupported', async () => {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { storage: {} } })
    await expect(requestPersistentBrowserStorage()).resolves.toEqual({ supported: false, granted: false })
  })

  it('returns browser storage usage and quota when available', async () => {
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: { storage: { estimate: jest.fn().mockResolvedValue({ usage: 1024, quota: 4096 }) } },
    })
    await expect(getBrowserStorageUsage()).resolves.toEqual({ usage: 1024, quota: 4096 })
  })
})
