import { createSession } from '@/lib/db'
import { buildSessionExportPayload } from '@/lib/session-export'

describe('buildSessionExportPayload', () => {
  it('exports the supplied local learning sessions with an explicit data-scope note', async () => {
    const session = await createSession({ topic: 'Evidence evaluation practice' })
    const exportedAt = '2026-12-30T00:00:00.000Z'

    expect(buildSessionExportPayload([session], exportedAt)).toEqual({
      app: 'Avenra',
      exportedAt,
      note: 'Sessions are stored locally in this browser on this device. This export includes learning sessions only; Companion threads are not saved.',
      sessions: [session],
    })
  })

  it('uses a generated export timestamp when one is not supplied', async () => {
    const session = await createSession({ topic: 'A second inquiry' })
    const payload = buildSessionExportPayload([session])

    expect(Number.isNaN(Date.parse(payload.exportedAt))).toBe(false)
    expect(payload.sessions).toEqual([session])
  })
})
