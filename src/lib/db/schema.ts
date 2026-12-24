import { boolean, integer, pgTable, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'

// --- Better Auth tables (column names match Better Auth defaults) -----------

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- Learner-controlled memory ---------------------------------------------
// Every row is owned by one Better Auth user. All reads and mutations filter by
// userId, and nothing is written unless the learner submits it themselves.

export const memories = pgTable('memories', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('userId').notNull(),
  content: text('content').notNull(),
  type: text('type').notNull(),
  source: text('source').notNull(),
  sourceReference: text('sourceReference'),
  provenanceLabel: text('provenanceLabel'),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).notNull().defaultNow(),
  lastConfirmedAt: timestamp('lastConfirmedAt', { withTimezone: true }).notNull().defaultNow(),
  status: text('status').notNull().default('active'),
  confidence: text('confidence').notNull().default('explicit'),
  scope: text('scope').notNull().default('all'),
  scopeReference: text('scopeReference'),
  permission: text('permission').notNull().default('companion_blocked'),
  expiresAt: timestamp('expiresAt', { withTimezone: true }),
  schemaVersion: integer('schemaVersion').notNull().default(1),
})

export const memoryCorrections = pgTable('memory_corrections', {
  id: uuid('id').primaryKey().defaultRandom(),
  memoryId: uuid('memoryId')
    .notNull()
    .references(() => memories.id, { onDelete: 'cascade' }),
  userId: text('userId').notNull(),
  previousContent: text('previousContent').notNull(),
  nextContent: text('nextContent').notNull(),
  reason: text('reason'),
  createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
})

export const memoryLinks = pgTable(
  'memory_links',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('userId').notNull(),
    fromMemoryId: uuid('fromMemoryId')
      .notNull()
      .references(() => memories.id, { onDelete: 'cascade' }),
    toMemoryId: uuid('toMemoryId')
      .notNull()
      .references(() => memories.id, { onDelete: 'cascade' }),
    kind: text('kind').notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex('memory_links_edge_key').on(table.fromMemoryId, table.toMemoryId, table.kind)]
)
