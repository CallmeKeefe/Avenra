import { POST } from '../app/api/companion/route'

describe('V1 hosted Companion endpoint boundary', () => {
  it('does not expose hosted AI inference in V1', async () => {
    const response = await POST()
    expect(response.status).toBe(410)
    await expect(response.json()).resolves.toMatchObject({ error: 'disabled_for_v1' })
    expect(response.headers.get('cache-control')).toBe('no-store')
  })
})
