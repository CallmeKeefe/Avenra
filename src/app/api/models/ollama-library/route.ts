import { NextResponse } from 'next/server'

export const revalidate = 120

type OllamaLibraryModel = {
  id: string
  updatedLabel: string | null
  updatedTitle: string | null
  capabilities: string[]
  description: string
  downloads: number | null
  tagCount: number | null
  parameterSizes: string[]
  url: string
}

function decodeHtml(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseOllamaSearchPage(html: string): { models: OllamaLibraryModel[]; hasMore: boolean; resultCount: number } {
  const countMatch = html.match(/data-result-count="(\d+)"/)
  const hasMoreMatch = html.match(/data-has-more="(true|false)"/)
  const resultCount = countMatch ? Number(countMatch[1]) : 0
  const hasMore = hasMoreMatch?.[1] === 'true'
  const list = html.match(/<ul role="list"[^>]*>([\s\S]*?)<\/ul>/)?.[1] || ''
  const cards = [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)]

  const models = cards.flatMap((match) => {
    const card = match[1]
    const hrefValue = card.match(/<a\\b[^>]*\\bhref="([^"]+)"/i)?.[1]
    const title = card.match(/<h2[^>]*title="([^"]+)"/)?.[1]
    if (!hrefValue || !title) return []

    let libraryUrl: URL
    try {
      libraryUrl = new URL(decodeHtml(hrefValue), 'https://ollama.com')
    } catch {
      return []
    }
    if (libraryUrl.origin !== 'https://ollama.com' || !libraryUrl.pathname.startsWith('/library/')) {
      return []
    }
    const slug = libraryUrl.pathname.slice('/library/'.length).split('/').filter(Boolean)
    if (!slug.length) return []

    const capabilityBlock = card.match(/<div class="order-last[\s\S]*?">([\s\S]*?)<\/div>/)?.[1] || ''
    const capabilities = [...capabilityBlock.matchAll(/<span[^>]*>([^<]+)<\/span>/g)]
      .map((item) => decodeHtml(item[1]).toLowerCase())
      .filter((item) => ['vision', 'tools', 'thinking', 'embedding', 'decision', 'audio'].includes(item))

    const description = card.match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] || ''
    const updatedTitle = card.match(/title="(Updated [^"]+)"/)?.[1] || null
    const updatedLabel = updatedTitle ? card.match(/title="Updated [^"]+"[^>]*>([^<]+)</)?.[1] || null : null
    const downloadsMatch = card.match(/title="([\d,]+) downloads"/)
    const tagCountMatch = card.match(/<span[^>]*>(\d+) tags<\/span>/)
    const parameterSizes = [...card.matchAll(/<span\\b[^>]*class="[^"]*bg-\\[#ddf4ff\\][^"]*"[^>]*>([^<]+)<\\/span>/gi)]
      .map((item) => decodeHtml(item[1]))
      .map((item) => decodeHtml(item[1]))

    return [{
      id: decodeHtml(title),
      updatedLabel: updatedLabel ? decodeHtml(updatedLabel) : null,
      updatedTitle: updatedTitle ? decodeHtml(updatedTitle) : null,
      capabilities: [...new Set(capabilities)],
      description: decodeHtml(description),
      downloads: downloadsMatch ? Number(downloadsMatch[1].replace(/,/g, '')) : null,
      tagCount: tagCountMatch ? Number(tagCountMatch[1]) : null,
      parameterSizes,
      url: `https://ollama.com/library/${slug.map(encodeURIComponent).join('/')}`,
    }]
  })

  if (resultCount > 0 && models.length === 0) {
    throw new Error('Ollama search page structure changed.')
  }

  return { models, hasMore, resultCount }
}

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get('search')?.trim() || ''
  if (query.length > 100) {
    return NextResponse.json({ error: 'Search text must be 100 characters or fewer.' }, { status: 400 })
  }

  try {
    const url = new URL('https://ollama.com/search')
    if (query) url.searchParams.set('q', query)

    const response = await fetch(url, {
      headers: { Accept: 'text/html' },
      cache: 'force-cache',
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(8_000),
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Ollama Library search returned HTTP ${response.status}.` },
        { status: 502, headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const parsed = parseOllamaSearchPage(await response.text())
    return NextResponse.json(
      { ...parsed, source: 'Ollama public Library search', updatedAt: new Date().toISOString() },
      { headers: { 'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300' } },
    )
  } catch {
    return NextResponse.json(
      { error: 'Ollama Library search is temporarily unavailable or its page format changed.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
