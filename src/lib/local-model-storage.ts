export type BrowserModelDevice = 'wasm' | 'webgpu'

export interface SavedBrowserModel {
  modelId: string
  device: BrowserModelDevice
  savedAt: number
  lastLoadedAt: number
}

const DATABASE_NAME = 'avenra-local-models'
const DATABASE_VERSION = 1
const STORE_NAME = 'models'

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'))
      return
    }
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION)
    request.onupgradeneeded = () => {
      const database = request.result
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'modelId' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Could not open local model storage.'))
    request.onblocked = () => reject(new Error('Local model storage is blocked by another open Avenra tab.'))
  })
}

export async function getSavedBrowserModels(): Promise<SavedBrowserModel[]> {
  const database = await openDatabase()
  try {
    return await new Promise((resolve, reject) => {
      const request = database.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).getAll()
      request.onsuccess = () => resolve(request.result as SavedBrowserModel[])
      request.onerror = () => reject(request.error ?? new Error('Could not read saved model records.'))
    })
  } finally {
    database.close()
  }
}

export async function saveBrowserModel(model: SavedBrowserModel): Promise<void> {
  const database = await openDatabase()
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readwrite')
      transaction.objectStore(STORE_NAME).put(model)
      transaction.oncomplete = () => resolve()
      transaction.onerror = () => reject(transaction.error ?? new Error('Could not save model metadata.'))
      transaction.onabort = () => reject(transaction.error ?? new Error('Saving model metadata was interrupted.'))
    })
  } finally {
    database.close()
  }
}

export async function requestPersistentBrowserStorage(): Promise<{ supported: boolean; granted: boolean }> {
  if (typeof navigator === 'undefined' || !navigator.storage) return { supported: false, granted: false }
  if (typeof navigator.storage.persisted === 'function' && await navigator.storage.persisted()) {
    return { supported: true, granted: true }
  }
  if (typeof navigator.storage.persist !== 'function') return { supported: false, granted: false }
  return { supported: true, granted: await navigator.storage.persist() }
}

export async function getBrowserStorageUsage(): Promise<{ usage?: number; quota?: number }> {
  if (typeof navigator === 'undefined' || !navigator.storage?.estimate) return {}
  const estimate = await navigator.storage.estimate()
  return { usage: estimate.usage, quota: estimate.quota }
}
