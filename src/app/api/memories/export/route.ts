import { getSessionUser } from '@/lib/auth-session'
import { jsonError, logMemoryError } from '@/lib/memory-http'
import { getMemoryExport } from '@/lib/memory-repo'

export const dynamic = 'force-dynamic'

export async function GET() {
  const user = await getSessionUser()
  if (!user) return jsonError('unauthorized', 401)

  try {
    const payload = await getMemoryExport(user.id)
    const filename = `avenra-memory-export-${payload.exportedAt.slice(0, 10)}.json`
    return new Response(JSON.stringify(payload, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    logMemoryError('export', error)
    return jsonError('server_error', 500)
  }
}
