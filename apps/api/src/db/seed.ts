import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as schema from './schema';

dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is required to run seed');
}

const runSeed = async () => {
  const sql = postgres(connectionString, { max: 1 });
  const db = drizzle(sql, { schema });

  console.log('Running seed...');

  // 1 user (you)
  const [user] = await db.insert(schema.users).values({
    email: 'test@example.com',
    clerkId: 'user_12345',
    fullName: 'Test User',
  }).returning();

  // 1 business owned by that user
  const [business] = await db.insert(schema.businesses).values({
    ownerId: user.id,
    name: 'Test Business',
  }).returning();

  // 1 business_members row linking them as 'owner'
  await db.insert(schema.businessMembers).values({
    businessId: business.id,
    userId: user.id,
    role: 'owner',
  });

  // 3 sample clients
  const [client1, client2, client3] = await db.insert(schema.clients).values([
    { businessId: business.id, name: 'Client 1', email: 'client1@example.com' },
    { businessId: business.id, name: 'Client 2', email: 'client2@example.com' },
    { businessId: business.id, name: 'Client 3', email: 'client3@example.com' },
  ]).returning();

  // 3 sample items in different currencies (USD, EUR, GBP)
  const [item1, item2, item3] = await db.insert(schema.items).values([
    { businessId: business.id, name: 'Item 1', unitPriceCents: 1000, currency: 'USD' },
    { businessId: business.id, name: 'Item 2', unitPriceCents: 2000, currency: 'EUR' },
    { businessId: business.id, name: 'Item 3', unitPriceCents: 3000, currency: 'GBP' },
  ]).returning();

  // 1 draft invoice with 2 lines
  const [invoice] = await db.insert(schema.invoices).values({
    businessId: business.id,
    clientId: client1.id,
    number: 'INV-0001',
    status: 'draft',
    currency: 'USD',
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    publicToken: 'ia_live_abc12345',
  }).returning();

  await db.insert(schema.invoiceLines).values([
    {
      invoiceId: invoice.id,
      itemId: item1.id,
      description: 'Item 1 description',
      quantity: '1.000',
      unitPriceCents: 1000,
      lineSubtotalCents: 1000,
      lineTaxCents: 0,
      lineTotalCents: 1000,
      position: 1,
    },
    {
      invoiceId: invoice.id,
      itemId: item2.id,
      description: 'Item 2 description',
      quantity: '2.000',
      unitPriceCents: 2000, // Just using 2000 for calculation even if different currency
      lineSubtotalCents: 4000,
      lineTaxCents: 0,
      lineTotalCents: 4000,
      position: 2,
    },
  ]);

  console.log('Seed complete!');

  await sql.end();
};

runSeed().catch((err) => {
  console.error('Seed failed');
  console.error(err);
  process.exit(1);
});
