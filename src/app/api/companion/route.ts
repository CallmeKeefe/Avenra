// V1 competition boundary: the main Companion uses browser-local Hugging Face
// inference. Hosted AI providers are reserved for a separately reviewed V2.
export async function POST() {
  return Response.json(
    { error: 'disabled_for_v1', message: 'Hosted Companion inference is not enabled in V1.' },
    {
      status: 410,
      headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    }
  )
}
