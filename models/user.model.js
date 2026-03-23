import {} from 'drizzle-orm/pg-core';
import { pgTable, uuid, varchar } from 'drizzle-orm/pg-core'


export const usersTable = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  // ... other columns
});