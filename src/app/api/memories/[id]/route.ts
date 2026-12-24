const disabled = () =>
  Response.json(
    { error: 'persistent_memory_not_enabled' },
    { status: 410, headers: { 'Cache-Control': 'no-store' } }
  )

export const PATCH = disabled
export const DELETE = disabled
