import { pgTable, uuid, varchar, timestamp, text, integer, boolean, decimal, jsonb, pgEnum } from 'drizzle-orm/pg-core';

// Enums
export const accountTypeEnum = pgEnum('account_type', ['checking', 'savings', 'credit', 'investment']);
export const transactionCategoryEnum = pgEnum('transaction_category', [
  'food', 'transport', 'shopping', 'entertainment', 'bills', 'health', 'income', 'transfer', 'other'
]);
export const insightTypeEnum = pgEnum('insight_type', ['warning', 'tip', 'achievement', 'prediction']);

// Users
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  preferences: jsonb('preferences').default({ currency: 'USD', notifications: true }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Linked Bank Accounts
export const accounts = pgTable('accounts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  plaidItemId: varchar('plaid_item_id', { length: 255 }).notNull(),
  plaidAccessToken: varchar('plaid_access_token', { length: 255 }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  type: accountTypeEnum('type').notNull(),
  mask: varchar('mask', { length: 10 }),
  balance: decimal('balance', { precision: 15, scale: 2 }).notNull().default('0'),
  lastSyncedAt: timestamp('last_synced_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Transactions
export const transactions = pgTable('transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  accountId: uuid('account_id').references(() => accounts.id).notNull(),
  plaidTransactionId: varchar('plaid_transaction_id', { length: 255 }).unique(),
  amount: decimal('amount', { precision: 15, scale: 2 }).notNull(),
  category: transactionCategoryEnum('category').notNull().default('other'),
  merchant: varchar('merchant', { length: 255 }).notNull(),
  date: timestamp('date').notNull(),
  notes: text('notes'),
  isExpense: boolean('is_expense').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Goals
export const goals = pgTable('goals', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  targetAmount: decimal('target_amount', { precision: 15, scale: 2 }).notNull(),
  currentAmount: decimal('current_amount', { precision: 15, scale: 2 }).notNull().default('0'),
  deadline: timestamp('deadline').notNull(),
  icon: varchar('icon', { length: 50 }).default('target'),
  color: varchar('color', { length: 20 }).default('#4CAF50'),
  isCompleted: boolean('is_completed').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// AI Chat Conversations
export const conversations = pgTable('conversations', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  messages: jsonb('messages').default([]),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Financial Insights
export const insights = pgTable('insights', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  type: insightTypeEnum('type').notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  actionable: boolean('actionable').default(false),
  actionLabel: varchar('action_label', { length: 100 }),
  isRead: boolean('is_read').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Cash Flow Predictions (cached)
export const predictions = pgTable('predictions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  predictions: jsonb('predictions').notNull(),
  calculatedAt: timestamp('calculated_at').defaultNow().notNull(),
});

// Refresh tokens
export const refreshTokens = pgTable('refresh_tokens', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  token: varchar('token', { length: 255 }).notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Type exports
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Account = typeof accounts.$inferSelect;
export type NewAccount = typeof accounts.$inferInsert;
export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = typeof transactions.$inferInsert;
export type Goal = typeof goals.$inferSelect;
export type NewGoal = typeof goals.$inferInsert;
export type Insight = typeof insights.$inferSelect;
export type NewInsight = typeof insights.$inferInsert;
