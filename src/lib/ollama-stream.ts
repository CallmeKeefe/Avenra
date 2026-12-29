export type OllamaStreamError = { error?: string }

export async function consumeOllamaJsonStream<T extends OllamaStreamError>(
  body: ReadableStream<Uint8Array>,
  onMessage: (message: T) => void,
  isComplete: (message: T) => boolean,
): Promise<void> {
  const reader = body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let complete = false

  const consumeLine = (line: string) => {
    if (!line.trim()) return
    const message = JSON.parse(line) as T
    if (message.error) throw new Error(message.error)
    onMessage(message)
    if (isComplete(message)) complete = true
  }

  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''
      for (const line of lines) consumeLine(line)
    }

    buffer += decoder.decode()
    if (buffer.trim()) consumeLine(buffer)

    if (!complete) {
      throw new Error('Ollama stream ended before the operation reported success.')
    }
  } finally {
    reader.releaseLock()
  }
}
