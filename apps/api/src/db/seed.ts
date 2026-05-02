import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as dotenv from 'dotenv';
import path from 'path';
import * as schema from './schema';

dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });

const runSeed = async () => {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined in the environment');
  }

  const sql = postgres(process.env.DATABASE_URL, { max: 1 });
  const db = drizzle(sql, { schema });

  console.log('Seeding data...');

  try {
    // 1 user
    const [user] = await db.insert(schema.users).values({
      email: 'test@example.com',
      clerkId: 'user_123abc',
      fullName: 'Jules',
    }).returning();

    // 1 business owned by that user
    const [business] = await db.insert(schema.businesses).values({
      id: crypto.randomUUID(),
      ownerId: user.id,
      name: 'Acme Corp',
      defaultCurrency: 'USD',
    }).returning();

    // 1 business_members row
    await db.insert(schema.businessMembers).values({
      id: crypto.randomUUID(),
      businessId: business.id,
      userId: user.id,
      role: 'owner',
    });

    // 3 sample clients
    const clientsData = await db.insert(schema.clients).values([
      { id: crypto.randomUUID(), businessId: business.id, name: 'Client One', defaultCurrency: 'USD' },
      { id: crypto.randomUUID(), businessId: business.id, name: 'Client Two', defaultCurrency: 'EUR' },
      { id: crypto.randomUUID(), businessId: business.id, name: 'Client Three', defaultCurrency: 'GBP' },
    ]).returning();

    // 3 sample items in different currencies
    const itemsData = await db.insert(schema.items).values([
      { id: crypto.randomUUID(), businessId: business.id, name: 'Web Dev', unitPriceCents: 15000, currency: 'USD' },
      { id: crypto.randomUUID(), businessId: business.id, name: 'SEO Auditing', unitPriceCents: 12000, currency: 'EUR' },
      { id: crypto.randomUUID(), businessId: business.id, name: 'Consulting', unitPriceCents: 20000, currency: 'GBP' },
    ]).returning();

    // 1 draft invoice with 2 lines
    const [invoice] = await db.insert(schema.invoices).values({
      id: crypto.randomUUID(),
      businessId: business.id,
      clientId: clientsData[0].id,
      number: 'INV-0001',
      status: 'draft',
      currency: 'USD',
      subtotalCents: 42000,
      taxCents: 0,
      discountCents: 0,
      totalCents: 42000,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      publicToken: crypto.randomUUID(),
    }).returning();

    await db.insert(schema.invoiceLines).values([
      {
        id: crypto.randomUUID(),
        invoiceId: invoice.id,
        itemId: itemsData[0].id,
        description: 'Web Dev hours',
        quantity: '2.000',
        unitPriceCents: 15000,
        lineSubtotalCents: 42000,
        lineTaxCents: 0,
        lineTotalCents: 30000,
        position: 1,
      },
      {
        id: crypto.randomUUID(),
        invoiceId: invoice.id,
        itemId: itemsData[1].id,
        description: 'SEO Auditing',
        quantity: '1.000',
        unitPriceCents: 12000,
        lineSubtotalCents: 12000,
        lineTaxCents: 0,
        lineTotalCents: 12000,
        position: 2,
      }
    ]);

    console.log('Seed completed successfully!');
  } catch (error) {
    console.error('Seed error:', error);
  } finally {
    await sql.end();
  }
};

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
