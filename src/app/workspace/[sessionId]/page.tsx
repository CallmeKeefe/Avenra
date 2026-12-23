import SessionClientWrapper from './SessionClientWrapper'

interface SessionPageProps {
  params: Promise<{ sessionId: string }>
}

export default async function SessionPage({ params }: SessionPageProps) {
  const { sessionId } = await params
  return <SessionClientWrapper sessionId={sessionId} />
}