export interface SessionUser {
  id: string
  name: string
  email: string
  createdAt: string | null
}

/** V1 is guest-first; account sessions are intentionally disabled. */
export async function getSessionUser(): Promise<SessionUser | null> {
  return null
}

/** No authenticated request identity exists while accounts are disabled. */
export async function getRequestUserId(_request: Request): Promise<string | null> {
  return null
}
