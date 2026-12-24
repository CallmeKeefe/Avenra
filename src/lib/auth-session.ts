import { headers } from 'next/headers'
import { auth } from '@/lib/auth'

export interface SessionUser {
  id: string
  name: string
  email: string
  createdAt: string | null
}

/** Resolves the signed-in user from the request cookies, or null when signed out. */
export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null
  const createdAt = (session.user as { createdAt?: Date | string }).createdAt
  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    createdAt: createdAt ? new Date(createdAt).toISOString() : null,
  }
}

/** Resolves the user id for a raw Request (used by route handlers such as Companion). */
export async function getRequestUserId(request: Request): Promise<string | null> {
  const session = await auth.api.getSession({ headers: request.headers })
  return session?.user?.id ?? null
}
