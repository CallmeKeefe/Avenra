const disabled = () =>
  Response.json(
    { error: 'persistent_memory_not_enabled' },
    { status: 410, headers: { 'Cache-Control': 'no-store' } }
  )

export const GET = disabled
export const POST = disabled
