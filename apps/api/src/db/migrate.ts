import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';
import * as dotenv from 'dotenv';
import path from 'path';

// Load .env relative to project root
dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });

const runMigrate = async () => {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined in the environment');
  }

  const sql = postgres(process.env.DATABASE_URL, { max: 1 });
  const db = drizzle(sql);

  console.log('Running migrations...');

  const migrationsFolder = path.resolve(__dirname, '../../drizzle');

  await migrate(db, { migrationsFolder });

  console.log('Migrations complete');

  await sql.end();
};

runMigrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
