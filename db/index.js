import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';

export const db = drizzle({
  connectionString: process.env.DATABASE_URL,
});