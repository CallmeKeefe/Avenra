export type RecordingKind = 'audio' | 'video'

export function getRecordingMimeType(
  kind: RecordingKind,
  isTypeSupported: (mimeType: string) => boolean
): string | undefined {
  const candidates = kind === 'audio'
    ? ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4']
    : ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']
  return candidates.find((mimeType) => isTypeSupported(mimeType))
}

export function getRecordingFileExtension(mimeType: string): 'mp4' | 'webm' {
  return mimeType.toLowerCase().includes('mp4') ? 'mp4' : 'webm'
}
