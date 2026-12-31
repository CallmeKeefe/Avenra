import { getRecordingFileExtension, getRecordingMimeType } from '../lib/local-recording'

describe('local recording format selection', () => {
  it('prefers browser-supported Opus audio formats', () => {
    const mime = getRecordingMimeType('audio', (value) => value === 'audio/webm;codecs=opus')
    expect(mime).toBe('audio/webm;codecs=opus')
  })

  it('falls back through supported video formats without assuming WebM', () => {
    const mime = getRecordingMimeType('video', (value) => value === 'video/mp4')
    expect(mime).toBe('video/mp4')
  })

  it('lets MediaRecorder choose its default when no preferred MIME is reported', () => {
    expect(getRecordingMimeType('audio', () => false)).toBeUndefined()
  })

  it('chooses a matching extension for the recorded container', () => {
    expect(getRecordingFileExtension('audio/mp4')).toBe('mp4')
    expect(getRecordingFileExtension('video/webm;codecs=vp8,opus')).toBe('webm')
  })
})
