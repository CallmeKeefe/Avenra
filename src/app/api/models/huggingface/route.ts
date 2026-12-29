import { NextResponse } from 'next/server'

export const revalidate = 60

type HubModel = {
  id: string
  pipeline_tag?: string
  tags?: string[]
  downloads?: number
  likes?: number
  lastModified?: string
  library_name?: string
  safetensors?: { total?: number; parameters?: number }
}

function nextCursorFromLink(link: string | null): string | null {
  if (!link) return null
  const next = [...link.matchAll(/<([^>]+)>;\s*rel="?next"?/g)][0]?.[1]
  if (!next) return null

  const url = new URL(next, 'https://huggingface.co')
  if (url.origin !== 'https://huggingface.co' || url.pathname !== '/api/models') {
    throw new Error('Hugging Face returned an invalid pagination link.')
  }
  return url.searchParams.get('cursor')
}

export async function GET(request: Request) {
  const incoming = new URL(request.url)
  const search = incoming.searchParams.get('search')?.trim() || ''
  const cursor = incoming.searchParams.get('cursor')

  if (search.length > 100) {
    return NextResponse.json({ error: 'Search text must be 100 characters or fewer.' }, { status: 400 })
  }
  if (cursor && cursor.length > 4096) {
    return NextResponse.json({ error: 'Pagination cursor is too long.' }, { status: 400 })
  }

  try {
    const url = new URL('https://huggingface.co/api/models')
    if (search) url.searchParams.set('search', search)
    if (cursor) url.searchParams.set('cursor', cursor)
    url.searchParams.set('limit', '30')
    url.searchParams.set('sort', 'downloads')
    url.searchParams.set('direction', '-1')
    for (const field of ['downloads', 'likes', 'lastModified', 'library_name', 'pipeline_tag', 'safetensors', 'tags']) {
      url.searchParams.append('expand[]', field)
    }

    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      cache: 'force-cache',
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8_000),
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Hugging Face Hub returned HTTP ${response.status}.` },
        { status: 502, headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const models = (await response.json()) as HubModel[]
    if (!Array.isArray(models)) {
      return NextResponse.json(
        { error: 'Hugging Face returned an unexpected model-list response.' },
        { status: 502, headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const nextCursor = nextCursorFromLink(response.headers.get('link'))
    return NextResponse.json(
      { models, nextCursor, source: 'Hugging Face Hub API', updatedAt: new Date().toISOString() },
      { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=180' } },
    )
  } catch {
    return NextResponse.json(
      { error: 'Hugging Face model discovery is temporarily unavailable.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
