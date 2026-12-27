import SessionClientWrapper from './SessionClientWrapper'

interface SessionPageProps {
  params: Promise<{ sessionId: string }>
}

export default async function SessionPage({ params }: SessionPageProps) {
  const { sessionId } = await params
  return <SessionClientWrapper sessionId={sessionId} />
}

// Required for dynamic routes with fallback
export async function generateStaticParams(): Promise<{ sessionId: string }[]> {
  // Return empty array - sessions are created at runtime
  return []
}