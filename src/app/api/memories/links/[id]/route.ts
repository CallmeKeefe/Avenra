export async function DELETE() {
  return Response.json(
    { error: 'persistent_memory_not_enabled' },
    { status: 410, headers: { 'Cache-Control': 'no-store' } }
  )
}
