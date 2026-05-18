import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import 'dotenv/config';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is missing in environment variables');
}

const client = postgres(connectionString, { max: 1 });
const db = drizzle(client, { schema });

async function main() {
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
    { businessId: business.id, name: 'Client A' },
    { businessId: business.id, name: 'Client B' },
    { businessId: business.id, name: 'Client C' },
  ]).returning();

  // 3 sample items in different currencies (USD, EUR, GBP)
  const [itemUSD, itemEUR, itemGBP] = await db.insert(schema.items).values([
    { businessId: business.id, name: 'Item USD', unitPriceCents: 1000, currency: 'USD' },
    { businessId: business.id, name: 'Item EUR', unitPriceCents: 1500, currency: 'EUR' },
    { businessId: business.id, name: 'Item GBP', unitPriceCents: 2000, currency: 'GBP' },
  ]).returning();

  // 1 draft invoice with 2 lines
  const [invoice] = await db.insert(schema.invoices).values({
    businessId: business.id,
    clientId: client1.id,
    number: 'INV-0001',
    status: 'draft',
    currency: 'USD',
    issueDate: new Date().toISOString(),
    dueDate: new Date().toISOString(),
    subtotalCents: 3000,
    totalCents: 3000,
    publicToken: 'tok_' + crypto.randomUUID(),
  }).returning();

  await db.insert(schema.invoiceLines).values([
    { invoiceId: invoice.id, itemId: itemUSD.id, description: 'Service 1', quantity: '2', unitPriceCents: 1000, lineSubtotalCents: 2000, lineTaxCents: 0, lineTotalCents: 2000, position: 1 },
    { invoiceId: invoice.id, itemId: itemUSD.id, description: 'Service 2', quantity: '1', unitPriceCents: 1000, lineSubtotalCents: 1000, lineTaxCents: 0, lineTotalCents: 1000, position: 2 },
  ]);

  console.log('Seed complete!');
  await client.end();
  process.exit(0);
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
