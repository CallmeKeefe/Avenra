import { NextResponse } from 'next/server'

export const revalidate = 300

type OllamaCatalogPayload = {
  data?: Array<{ id?: string; created?: number; owned_by?: string }>
  models?: Array<{
    slug?: string
    display_name?: string
    visibility?: string
    supported_in_api?: boolean
    context_window?: number
    input_modalities?: string[]
    supported_reasoning_levels?: Array<{ effort?: string }>
    experimental_supported_tools?: string[]
  }>
}

export async function GET() {
  try {
    const response = await fetch('https://ollama.com/v1/models', {
      headers: { Accept: 'application/json' },
      cache: 'force-cache',
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8_000),
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Ollama catalogue returned HTTP ${response.status}.` },
        { status: 502, headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const payload = (await response.json()) as OllamaCatalogPayload
    if (!Array.isArray(payload.data) || !Array.isArray(payload.models)) {
      return NextResponse.json(
        { error: 'Ollama returned an unexpected catalogue response.' },
        { status: 502, headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const listed = new Map(
      payload.models
        .filter((model) => model.visibility === 'list' && model.supported_in_api === true && typeof model.slug === 'string')
        .map((model) => [model.slug as string, model]),
    )

    const models = payload.data.flatMap((model) => {
      if (typeof model.id !== 'string') return []
      const metadata = listed.get(model.id)
      if (!metadata) return []

      return [{
        id: model.id,
        created: typeof model.created === 'number' ? model.created : null,
        ownedBy: typeof model.owned_by === 'string' ? model.owned_by : 'ollama',
        displayName: metadata.display_name || model.id,
        contextWindow: typeof metadata.context_window === 'number' ? metadata.context_window : null,
        inputModalities: Array.isArray(metadata.input_modalities) ? metadata.input_modalities.filter((value) => typeof value === 'string') : [],
        reasoningLevels: Array.isArray(metadata.supported_reasoning_levels)
          ? metadata.supported_reasoning_levels.map((level) => level.effort).filter((value): value is string => typeof value === 'string')
          : [],
        tools: Array.isArray(metadata.experimental_supported_tools) && metadata.experimental_supported_tools.length > 0,
      }]
    })

    return NextResponse.json(
      { models, updatedAt: new Date().toISOString(), source: 'Ollama public API catalogue' },
      { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } },
    )
  } catch {
    return NextResponse.json(
      { error: 'The Ollama catalogue is temporarily unavailable. Try again shortly.' },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
