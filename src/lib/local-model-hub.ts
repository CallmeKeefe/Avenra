export function normalizeOllamaBaseUrl(input: string): string {
  let url: URL
  try {
    url = new URL(input.trim())
  } catch {
    throw new Error('Enter a valid Ollama address.')
  }

  const host = url.hostname.toLowerCase()
  const isLoopback = host === 'localhost' || host === '127.0.0.1' || host === '[::1]'
  if (
    (url.protocol !== 'http:' && url.protocol !== 'https:') ||
    !isLoopback ||
    url.username ||
    url.password ||
    (url.pathname !== '/' && url.pathname !== '') ||
    url.search ||
    url.hash
  ) {
    throw new Error('For safety, Avenra only connects to an Ollama service on this device (localhost, 127.0.0.1, or ::1).')
  }

  return url.origin
}

export const LOCAL_RUNTIME_FETCH_OPTIONS: RequestInit = {
  mode: 'cors',
  credentials: 'omit',
  cache: 'no-store',
  referrerPolicy: 'no-referrer',
  redirect: 'error',
}
