import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

// Reuse one pool across dev hot reloads so auth and app queries share it.
const globalForDb = globalThis as unknown as { avenraPool?: Pool }

export const pool =
  globalForDb.avenraPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  })

if (process.env.NODE_ENV !== 'production') {
  globalForDb.avenraPool = pool
}

export const db = drizzle(pool, { schema })
