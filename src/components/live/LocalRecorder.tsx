'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { getRecordingFileExtension, getRecordingMimeType, type RecordingKind } from '@/lib/local-recording'
import { useTranslation } from '@/lib/i18n/use-translation'

type SourceId = 'voice' | 'camera' | 'screen'

interface LocalRecorderProps {
  voiceStream: MediaStream | null
  cameraStream: MediaStream | null
  screenStream: MediaStream | null
  voiceMuted: boolean
}

export function LocalRecorder({ voiceStream, cameraStream, screenStream, voiceMuted }: LocalRecorderProps) {
  const { t, language } = useTranslation()
  const [source, setSource] = useState<SourceId>('voice')
  const [recording, setRecording] = useState(false)
  const [recordingUrl, setRecordingUrl] = useState('')
  const [fileName, setFileName] = useState('')
  const [recordingKind, setRecordingKind] = useState<RecordingKind>('audio')
  const [error, setError] = useState('')
  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<BlobPart[]>([])
  const microphoneTracksRef = useRef<MediaStreamTrack[]>([])

  const sources = useMemo(() => ({
    voice: voiceStream,
    camera: cameraStream,
    screen: screenStream,
  }), [voiceStream, cameraStream, screenStream])
  const stream = sources[source]
  const sourceActive = Boolean(stream?.getTracks().some((track) => track.readyState === 'live'))
  const sourceLabel = source === 'voice' ? t('live.voiceTitle') : source === 'camera' ? t('live.cameraTitle') : t('live.screenTitle')

  const cleanupTracks = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    microphoneTracksRef.current = []
  }, [])

  const stopRecording = useCallback(() => {
    const recorder = recorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      recorder.stop()
    } else {
      cleanupTracks()
      recorderRef.current = null
      setRecording(false)
    }
  }, [cleanupTracks])

  const startRecording = useCallback(() => {
    setError('')
    if (source === 'voice' && voiceMuted) {
      setError(language === 'id' ? 'Buka bisu mikrofon sebelum merekam audio.' : 'Unmute the microphone before recording audio.')
      return
    }
    if (!stream || !sourceActive) {
      setError(language === 'id' ? 'Mulai saluran suara, kamera, atau layar terlebih dahulu.' : 'Start the selected voice, camera, or screen channel first.')
      return
    }
    if (typeof MediaRecorder === 'undefined') {
      setError(language === 'id' ? 'MediaRecorder tidak didukung oleh peramban ini.' : 'MediaRecorder is not supported by this browser.')
      return
    }

    const kind: RecordingKind = source === 'voice' ? 'audio' : 'video'
    const tracks = stream.getTracks().filter((track) => track.readyState === 'live').map((track) => track.clone())
    if (source !== 'voice' && voiceStream && !voiceMuted) {
      const microphoneTracks = voiceStream.getAudioTracks()
        .filter((track) => track.readyState === 'live')
        .map((track) => track.clone())
      tracks.push(...microphoneTracks)
    }
    microphoneTracksRef.current = source === 'voice'
      ? tracks.filter((track) => track.kind === 'audio')
      : tracks.filter((track) => track.kind === 'audio' && source !== 'voice')
    if (tracks.length === 0) {
      setError(language === 'id' ? 'Tidak ada trek media aktif untuk direkam.' : 'There are no active media tracks to record.')
      return
    }

    const recordingStream = new MediaStream(tracks)
    streamRef.current = recordingStream
    chunksRef.current = []
    const mimeType = getRecordingMimeType(kind, (value) => MediaRecorder.isTypeSupported(value))
    try {
      const recorder = mimeType ? new MediaRecorder(recordingStream, { mimeType }) : new MediaRecorder(recordingStream)
      recorderRef.current = recorder
      setRecordingKind(kind)
      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) chunksRef.current.push(event.data)
      }
      recorder.onerror = () => {
        setError(language === 'id' ? 'Perekaman terhenti karena kesalahan peramban.' : 'Recording stopped because of a browser error.')
        if (recorder.state !== 'inactive') recorder.stop()
      }
      recorder.onstop = () => {
        const type = recorder.mimeType || mimeType || (kind === 'audio' ? 'audio/webm' : 'video/webm')
        const blob = new Blob(chunksRef.current, { type })
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob)
          setRecordingUrl((previous) => {
            if (previous) URL.revokeObjectURL(previous)
            return url
          })
          const extension = getRecordingFileExtension(type)
          const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
          setFileName('avenra-' + source + '-' + timestamp + '.' + extension)
        } else {
          setError(language === 'id' ? 'Perekaman selesai tetapi tidak menghasilkan data.' : 'Recording ended without producing any data.')
        }
        cleanupTracks()
        recorderRef.current = null
        setRecording(false)
      }
      recorder.start(1000)
      setRecording(true)
    } catch (caught) {
      cleanupTracks()
      recorderRef.current = null
      setRecording(false)
      setError(caught instanceof Error ? caught.message : (language === 'id' ? 'Tidak dapat memulai perekaman.' : 'Could not start recording.'))
    }
  }, [cleanupTracks, language, source, sourceActive, stream, voiceMuted, voiceStream])

  useEffect(() => {
    microphoneTracksRef.current.forEach((track) => { track.enabled = !voiceMuted })
  }, [voiceMuted])

  useEffect(() => {
    const stopClonedMicrophone = () => {
      microphoneTracksRef.current.forEach((track) => {
        track.enabled = false
        track.stop()
      })
      microphoneTracksRef.current = []
    }
    if (!voiceStream || !voiceStream.getAudioTracks().some((track) => track.readyState === 'live')) {
      stopClonedMicrophone()
      return
    }
    const sourceTracks = voiceStream.getAudioTracks()
    sourceTracks.forEach((track) => track.addEventListener('ended', stopClonedMicrophone))
    return () => sourceTracks.forEach((track) => track.removeEventListener('ended', stopClonedMicrophone))
  }, [voiceStream])

  useEffect(() => {
    if (recording && !sourceActive) stopRecording()
  }, [recording, sourceActive, stopRecording])

  useEffect(() => {
    const stopFromLiveSession = () => stopRecording()
    window.addEventListener('avenra:stop-recording', stopFromLiveSession)
    return () => window.removeEventListener('avenra:stop-recording', stopFromLiveSession)
  }, [stopRecording])

  useEffect(() => () => {
    const recorder = recorderRef.current
    if (recorder && recorder.state !== 'inactive') {
      recorder.onstop = null
      recorder.stop()
    }
    cleanupTracks()
    if (recordingUrl) URL.revokeObjectURL(recordingUrl)
  }, [cleanupTracks, recordingUrl])

  const stopLabel = language === 'id' ? 'Hentikan & simpan' : 'Stop & save'
  const startLabel = language === 'id' ? 'Mulai merekam' : 'Start recording'
  const localNote = language === 'id'
    ? 'Rekaman dibuat secara lokal. Rekaman tetap di memori tab ini sampai Anda mengunduhnya; tidak ada unggahan otomatis.'
    : 'Recording is created locally. It stays in this tab’s memory until you download it; nothing is uploaded automatically.'

  return (
    <section className="mt-8 rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6" aria-labelledby="local-recorder-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="local-recorder-title" className="font-serif text-[1.5rem] leading-tight text-foreground">
            {language === 'id' ? 'Perekam lokal' : 'Local recording'}
          </h2>
          <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">{localNote}</p>
        </div>
        {recording ? <Badge variant="teal" size="sm">{language === 'id' ? 'MEREKAM' : 'RECORDING'}</Badge> : <Badge variant="neutral" size="sm">{language === 'id' ? 'Tersimpan di tab' : 'Tab-local'}</Badge>}
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="min-w-[190px] flex-1 text-xs font-medium text-muted-foreground">
          {language === 'id' ? 'Sumber rekaman' : 'Recording source'}
          <select
            value={source}
            disabled={recording}
            onChange={(event) => setSource(event.target.value as SourceId)}
            className="mt-1 block w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground"
          >
            <option value="voice" disabled={!voiceStream}>{t('live.voiceTitle')}{voiceStream ? '' : ' · ' + (language === 'id' ? 'tidak aktif' : 'not active')}</option>
            <option value="camera" disabled={!cameraStream}>{t('live.cameraTitle')}{cameraStream ? '' : ' · ' + (language === 'id' ? 'tidak aktif' : 'not active')}</option>
            <option value="screen" disabled={!screenStream}>{t('live.screenTitle')}{screenStream ? '' : ' · ' + (language === 'id' ? 'tidak aktif' : 'not active')}</option>
          </select>
        </label>
        {!recording ? (
          <Button type="button" onClick={startRecording} disabled={!sourceActive}>
            {startLabel}
          </Button>
        ) : (
          <Button type="button" variant="secondary" onClick={stopRecording}>
            {stopLabel}
          </Button>
        )}
      </div>

      {recording ? (
        <p role="status" className="mt-3 text-sm font-medium text-foreground">
          {language === 'id' ? 'Merekam' : 'Recording'}: {sourceLabel}
        </p>
      ) : null}
      {error ? <p role="alert" className="mt-3 text-sm text-red-700">{error}</p> : null}
      {recordingUrl ? (
        <div className="mt-4 rounded-[14px] border border-border bg-surface-muted/50 p-3.5">
          <p className="text-sm font-medium text-foreground">{language === 'id' ? 'Rekaman siap diunduh' : 'Recording ready to download'}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <a href={recordingUrl} download={fileName} className={buttonStyles({ variant: 'primary', size: 'sm' })}>
              {language === 'id' ? 'Unduh rekaman' : 'Download recording'}
            </a>
            {recordingKind === 'audio' ? (
              <Link href="/models/local/speech" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                {language === 'id' ? 'Buka Speech Studio untuk transkripsi' : 'Open Speech Studio to transcribe'}
              </Link>
            ) : null}
          </div>
          <p className="mt-2 break-all text-[11px] text-muted-foreground">{fileName}</p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
            {language === 'id'
              ? 'Audio/video belum dianalisis oleh AI. Untuk tinjauan AI, unduh audio lalu pilih berkas itu di Speech Studio untuk transkripsi lokal.'
              : 'Audio/video has not been analysed by AI. To request AI review, download the audio and select that file in Speech Studio for local transcription.'}
          </p>
        </div>
      ) : null}
    </section>
  )
}
