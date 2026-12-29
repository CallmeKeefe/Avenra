import { consumeOllamaJsonStream } from './ollama-stream'

function streamOf(chunks: string[]) {
  const encoder = new TextEncoder()
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk))
      controller.close()
    },
  })
}

describe('consumeOllamaJsonStream', () => {
  it('parses records split across transport chunks and waits for the terminal record', async () => {
    const received: Array<{ status?: string }> = []
    await expect(consumeOllamaJsonStream(
      streamOf(['{"status":"down', 'loading"}\n{"status":"success"}\n']),
      (message: { status?: string }) => received.push(message),
      (message: { status?: string }) => message.status === 'success',
    )).resolves.toBeUndefined()
    expect(received).toEqual([{ status: 'downloading' }, { status: 'success' }])
  })

  it('processes a final JSON record without a trailing newline', async () => {
    const received: Array<{ done?: boolean }> = []
    await consumeOllamaJsonStream(
      streamOf(['{"done":true}']),
      (message: { done?: boolean }) => received.push(message),
      (message: { done?: boolean }) => message.done === true,
    )
    expect(received).toEqual([{ done: true }])
  })

  it('rejects a stream that closes before its success marker', async () => {
    await expect(consumeOllamaJsonStream(
      streamOf(['{"status":"downloading"}\n']),
      () => undefined,
      (message: { status?: string }) => message.status === 'success',
    )).rejects.toThrow('Ollama stream ended before the operation reported success.')
  })

  it('surfaces upstream stream errors', async () => {
    await expect(consumeOllamaJsonStream(
      streamOf(['{"error":"model not found"}\n']),
      () => undefined,
      () => false,
    )).rejects.toThrow('model not found')
  })

  it('rejects malformed JSON instead of silently accepting a partial response', async () => {
    await expect(consumeOllamaJsonStream(
      streamOf(['not-json\n']),
      () => undefined,
      () => false,
    )).rejects.toThrow()
  })
})
