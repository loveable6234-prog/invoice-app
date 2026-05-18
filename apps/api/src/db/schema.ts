import {
  pgTable,
  pgEnum,
  uuid,
  text,
  timestamp,
  jsonb,
  char,
  integer,
  boolean,
  bigint,
  date,
  numeric,
  index,
  uniqueIndex,
  unique,
  AnyPgColumn,
} from 'drizzle-orm/pg-core';
import { relations, sql } from 'drizzle-orm';

// -----------------------------------------------------------------------------
// ENUMS
// -----------------------------------------------------------------------------

export const businessMemberRoleEnum = pgEnum('business_member_role', [
  'owner',
  'admin',
  'member',
  'viewer',
]);

export const invoiceStatusEnum = pgEnum('invoice_status', [
  'draft',
  'sent',
  'viewed',
  'partial',
  'paid',
  'overdue',
  'void',
]);

export const estimateStatusEnum = pgEnum('estimate_status', [
  'draft',
  'sent',
  'viewed',
  'approved',
  'declined',
  'expired',
  'converted',
]);

export const recurringFrequencyEnum = pgEnum('recurring_frequency', [
  'weekly',
  'biweekly',
  'monthly',
  'quarterly',
  'yearly',
  'custom',
]);

export const paymentMethodEnum = pgEnum('payment_method', [
  'card',
  'ach',
  'sepa',
  'bacs',
  'paypal',
  'apple_pay',
  'google_pay',
  'cash',
  'check',
  'bank_transfer',
  'other',
]);

export const paymentStatusEnum = pgEnum('payment_status', [
  'pending',
  'succeeded',
  'failed',
  'refunded',
  'partially_refunded',
]);

export const invoiceEventTypeEnum = pgEnum('invoice_event_type', [
  'created',
  'sent',
  'viewed',
  'reminder_sent',
  'payment_received',
  'overdue',
  'voided',
  'paid',
]);

export const deliveryChannelEnum = pgEnum('delivery_channel', [
  'email',
  'sms',
  'whatsapp',
  'system',
  'manual',
]);

export const subscriptionPlanEnum = pgEnum('subscription_plan', [
  'free',
  'pro',
  'business',
]);

export const subscriptionStatusEnum = pgEnum('subscription_status', [
  'trialing',
  'active',
  'past_due',
  'canceled',
  'unpaid',
  'incomplete',
]);

export const billingIntervalEnum = pgEnum('billing_interval', [
  'monthly',
  'annual',
]);

// -----------------------------------------------------------------------------
// TABLES
// -----------------------------------------------------------------------------

// We use gen_random_uuid() for now; will migrate to true UUIDv7 when pg18 lands
const uuidV7 = () => sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */;

export const users = pgTable('users', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
  email: text('email').unique().notNull(),
  clerkId: text('clerk_id').unique().notNull(),
  fullName: text('full_name'),
  avatarUrl: text('avatar_url'),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const businesses = pgTable('businesses', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
  ownerId: uuid('owner_id')
    .notNull()
    .references(() => users.id, { onDelete: 'restrict' }),
  name: text('name').notNull(),
  logoUrl: text('logo_url'),
  defaultCurrency: char('default_currency', { length: 3 })
    .default('USD')
    .notNull(),
  timezone: text('timezone').default('UTC').notNull(),
  addressJson: jsonb('address_json'), // {line1, line2, city, region, postal, country}
  taxIdsJson: jsonb('tax_ids_json'), // {vat, gst, ein, abn, ...}
  invoiceNumberPrefix: text('invoice_number_prefix').default('INV-').notNull(),
  invoiceNumberPadding: integer('invoice_number_padding').default(4).notNull(), // e.g. 0001
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
}, (table) => {
  return {
    ownerIdx: index('idx_businesses_owner_id').on(table.ownerId),
  }
});

export const businessMembers = pgTable(
  'business_members',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    role: businessMemberRoleEnum('role'),
    invitedAt: timestamp('invited_at', { withTimezone: true }),
    joinedAt: timestamp('joined_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    unqBusinessUser: unique().on(table.businessId, table.userId),
    businessIdx: index('idx_business_members_business_id').on(table.businessId),
    userIdx: index('idx_business_members_user_id').on(table.userId),
  })
);

export const invoiceNumberSequences = pgTable('invoice_number_sequences', {
  businessId: uuid('business_id')
    .primaryKey()
    .references(() => businesses.id, { onDelete: 'cascade' }),
  lastNumber: integer('last_number').default(0).notNull(),
});

export const clients = pgTable(
  'clients',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    email: text('email'),
    phone: text('phone'),
    addressJson: jsonb('address_json'),
    notes: text('notes'),
    defaultCurrency: char('default_currency', { length: 3 }), // nullable; if null, fall back to business default
    defaultPaymentTermsDays: integer('default_payment_terms_days'), // e.g. 30 for NET 30
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    businessDeletedAtIdx: index('idx_clients_business_deleted_at').on(
      table.businessId,
      table.deletedAt
    ),
    businessLowerNameIdx: index('idx_clients_business_lower_name').on(
      table.businessId,
      table.name
    ),
  })
);

export const items = pgTable(
  'items',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    description: text('description'),
    sku: text('sku'),
    unitPriceCents: bigint('unit_price_cents', { mode: 'number' }).notNull(),
    currency: char('currency', { length: 3 }).notNull(),
    taxRateBps: integer('tax_rate_bps').default(0).notNull(), // basis points; 1000 = 10%
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    businessDeletedAtIdx: index('idx_items_business_deleted_at').on(
      table.businessId,
      table.deletedAt
    ),
  })
);

// We need a circular reference due to recurring_invoices; declaring it early
export const recurringInvoices = pgTable(
  'recurring_invoices',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'cascade' }),
    clientId: uuid('client_id')
      .notNull()
      .references(() => clients.id, { onDelete: 'restrict' }),
    templateJson: jsonb('template_json').notNull(), // snapshot of invoice fields + lines
    frequency: recurringFrequencyEnum('frequency'),
    cronExpression: text('cron_expression'), // only used when frequency='custom'
    startDate: date('start_date', { mode: 'string' }).notNull(),
    endDate: date('end_date', { mode: 'string' }), // nullable for "forever"
    nextRunAt: timestamp('next_run_at', { withTimezone: true }).notNull(),
    lastRunAt: timestamp('last_run_at', { withTimezone: true }),
    active: boolean('active').default(true).notNull(),
    autoSend: boolean('auto_send').default(false).notNull(), // if true, also email when generated
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    activeNextRunAtIdx: index('idx_recurring_invoices_active_next_run_at').on(
      table.active,
      table.nextRunAt
    ),
    businessIdx: index('idx_recurring_invoices_business_id').on(table.businessId),
    clientIdx: index('idx_recurring_invoices_client_id').on(table.clientId),
  })
);

export const invoices = pgTable(
  'invoices',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'restrict' }),
    clientId: uuid('client_id')
      .notNull()
      .references(() => clients.id, { onDelete: 'restrict' }),
    number: text('number').notNull(), // e.g. "INV-0001"
    status: invoiceStatusEnum('status'),
    currency: char('currency', { length: 3 }).notNull(), // frozen at creation, never inherited at query time
    subtotalCents: bigint('subtotal_cents', { mode: 'number' })
      .default(0)
      .notNull(),
    taxCents: bigint('tax_cents', { mode: 'number' }).default(0).notNull(),
    discountCents: bigint('discount_cents', { mode: 'number' })
      .default(0)
      .notNull(),
    totalCents: bigint('total_cents', { mode: 'number' }).default(0).notNull(),
    amountPaidCents: bigint('amount_paid_cents', { mode: 'number' })
      .default(0)
      .notNull(),
    issueDate: date('issue_date', { mode: 'string' }).notNull(),
    dueDate: date('due_date', { mode: 'string' }).notNull(),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    viewedAt: timestamp('viewed_at', { withTimezone: true }),
    paidAt: timestamp('paid_at', { withTimezone: true }),
    voidedAt: timestamp('voided_at', { withTimezone: true }),
    notes: text('notes'),
    terms: text('terms'),
    footer: text('footer'),
    parentRecurringId: uuid('parent_recurring_id').references(
      () => recurringInvoices.id,
      { onDelete: 'set null' }
    ),
    idempotencyKey: text('idempotency_key'), // nullable, unique with business_id when not null
    publicToken: text('public_token').unique().notNull(), // for the public client portal URL
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    unqBusinessNumber: unique().on(table.businessId, table.number),
    businessStatusDueDateIdx: index(
      'idx_invoices_business_status_due_date'
    ).on(table.businessId, table.status, table.dueDate),
    clientStatusIdx: index('idx_invoices_client_status').on(
      table.clientId,
      table.status
    ),
    partialUnqIdempotencyKey: uniqueIndex(
      'idx_invoices_idempotency_key_partial'
    ).on(table.businessId, table.idempotencyKey).where(sql`${table.idempotencyKey} IS NOT NULL`),
    parentRecurringIdx: index('idx_invoices_parent_recurring_id').on(table.parentRecurringId),
  })
);

export const invoiceLines = pgTable(
  'invoice_lines',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id, { onDelete: 'cascade' }),
    itemId: uuid('item_id').references(() => items.id, {
      onDelete: 'set null',
    }),
    description: text('description').notNull(),
    quantity: numeric('quantity', { precision: 12, scale: 3 }).notNull(), // supports fractional hours
    unitPriceCents: bigint('unit_price_cents', { mode: 'number' }).notNull(),
    taxRateBps: integer('tax_rate_bps').default(0).notNull(),
    lineSubtotalCents: bigint('line_subtotal_cents', {
      mode: 'number',
    }).notNull(),
    lineTaxCents: bigint('line_tax_cents', { mode: 'number' }).notNull(),
    lineTotalCents: bigint('line_total_cents', { mode: 'number' }).notNull(),
    position: integer('position').notNull(), // ordering within invoice
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    invoicePositionIdx: index('idx_invoice_lines_invoice_position').on(
      table.invoiceId,
      table.position
    ),
    itemIdx: index('idx_invoice_lines_item_id').on(table.itemId),
  })
);

export const estimates = pgTable(
  'estimates',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'restrict' }),
    clientId: uuid('client_id')
      .notNull()
      .references(() => clients.id, { onDelete: 'restrict' }),
    number: text('number').notNull(),
    status: estimateStatusEnum('status'),
    currency: char('currency', { length: 3 }).notNull(),
    subtotalCents: bigint('subtotal_cents', { mode: 'number' })
      .default(0)
      .notNull(),
    taxCents: bigint('tax_cents', { mode: 'number' }).default(0).notNull(),
    discountCents: bigint('discount_cents', { mode: 'number' })
      .default(0)
      .notNull(),
    totalCents: bigint('total_cents', { mode: 'number' }).default(0).notNull(),
    issueDate: date('issue_date', { mode: 'string' }).notNull(),
    dueDate: date('due_date', { mode: 'string' }).notNull(), // Can act as expiry date
    sentAt: timestamp('sent_at', { withTimezone: true }),
    viewedAt: timestamp('viewed_at', { withTimezone: true }),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    declinedAt: timestamp('declined_at', { withTimezone: true }),
    notes: text('notes'),
    terms: text('terms'),
    footer: text('footer'),
    idempotencyKey: text('idempotency_key'),
    publicToken: text('public_token').unique().notNull(),
    convertedInvoiceId: uuid('converted_invoice_id').references(
      () => invoices.id,
      { onDelete: 'set null' }
    ),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    unqBusinessNumber: unique().on(table.businessId, table.number),
    businessStatusDueDateIdx: index(
      'idx_estimates_business_status_due_date'
    ).on(table.businessId, table.status, table.dueDate),
    clientStatusIdx: index('idx_estimates_client_status').on(
      table.clientId,
      table.status
    ),
    partialUnqIdempotencyKey: uniqueIndex(
      'idx_estimates_idempotency_key_partial'
    ).on(table.businessId, table.idempotencyKey).where(sql`${table.idempotencyKey} IS NOT NULL`),
    convertedInvoiceIdx: index('idx_estimates_converted_invoice_id').on(table.convertedInvoiceId),
  })
);

export const estimateLines = pgTable(
  'estimate_lines',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    estimateId: uuid('estimate_id')
      .notNull()
      .references(() => estimates.id, { onDelete: 'cascade' }),
    itemId: uuid('item_id').references(() => items.id, {
      onDelete: 'set null',
    }),
    description: text('description').notNull(),
    quantity: numeric('quantity', { precision: 12, scale: 3 }).notNull(),
    unitPriceCents: bigint('unit_price_cents', { mode: 'number' }).notNull(),
    taxRateBps: integer('tax_rate_bps').default(0).notNull(),
    lineSubtotalCents: bigint('line_subtotal_cents', {
      mode: 'number',
    }).notNull(),
    lineTaxCents: bigint('line_tax_cents', { mode: 'number' }).notNull(),
    lineTotalCents: bigint('line_total_cents', { mode: 'number' }).notNull(),
    position: integer('position').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    estimatePositionIdx: index('idx_estimate_lines_estimate_position').on(
      table.estimateId,
      table.position
    ),
    itemIdx: index('idx_estimate_lines_item_id').on(table.itemId),
  })
);

export const payments = pgTable(
  'payments',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id, { onDelete: 'restrict' }),
    amountCents: bigint('amount_cents', { mode: 'number' }).notNull(),
    currency: char('currency', { length: 3 }).notNull(),
    method: paymentMethodEnum('method'),
    status: paymentStatusEnum('status'),
    stripePaymentIntentId: text('stripe_payment_intent_id'),
    stripeChargeId: text('stripe_charge_id'),
    externalReference: text('external_reference'), // for manual payments
    receivedAt: timestamp('received_at', { withTimezone: true }).notNull(),
    reconciledAt: timestamp('reconciled_at', { withTimezone: true }),
    notes: text('notes'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    invoiceIdx: index('idx_payments_invoice_id').on(table.invoiceId),
    stripePaymentIntentIdx: index('idx_payments_stripe_intent').on(
      table.stripePaymentIntentId
    ).where(sql`${table.stripePaymentIntentId} IS NOT NULL`),
  })
);

export const expenses = pgTable(
  'expenses',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'cascade' }),
    amountCents: bigint('amount_cents', { mode: 'number' }).notNull(),
    currency: char('currency', { length: 3 }).notNull(),
    vendor: text('vendor'),
    category: text('category'), // IRS/HMRC-mappable string for now; we'll formalize later
    description: text('description'),
    expenseDate: date('expense_date', { mode: 'string' }).notNull(),
    receiptUrl: text('receipt_url'), // R2/S3 URL of uploaded receipt
    ocrExtractedJson: jsonb('ocr_extracted_json'), // raw extraction from AI
    taxDeductible: boolean('tax_deductible').default(true).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    businessExpenseDateIdx: index('idx_expenses_business_date').on(
      table.businessId,
      table.expenseDate
    ),
    businessCategoryIdx: index('idx_expenses_business_category').on(
      table.businessId,
      table.category
    ),
  })
);

export const invoiceEvents = pgTable(
  'invoice_events',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    invoiceId: uuid('invoice_id')
      .notNull()
      .references(() => invoices.id, { onDelete: 'cascade' }),
    type: invoiceEventTypeEnum('type'),
    channel: deliveryChannelEnum('channel'), // nullable
    metadataJson: jsonb('metadata_json'),
    occurredAt: timestamp('occurred_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    invoiceOccurredAtIdx: index('idx_invoice_events_invoice_occurred_at').on(
      table.invoiceId,
      table.occurredAt
    ),
  })
);

export const subscriptions = pgTable('subscriptions', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
  businessId: uuid('business_id')
    .notNull()
    .unique()
    .references(() => businesses.id, { onDelete: 'cascade' }),
  stripeCustomerId: text('stripe_customer_id'),
  stripeSubscriptionId: text('stripe_subscription_id'),
  plan: subscriptionPlanEnum('plan'),
  status: subscriptionStatusEnum('status'),
  grandfatheredPriceCents: bigint('grandfathered_price_cents', {
    mode: 'number',
  }), // price locked for this customer; null = current public price
  billingInterval: billingIntervalEnum('billing_interval'), // nullable for free
  currentPeriodStart: timestamp('current_period_start', {
    withTimezone: true,
  }),
  currentPeriodEnd: timestamp('current_period_end', { withTimezone: true }),
  cancelAtPeriodEnd: boolean('cancel_at_period_end').default(false).notNull(),
  canceledAt: timestamp('canceled_at', { withTimezone: true }),
  trialEndsAt: timestamp('trial_ends_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
}, (table) => {
  return {
    businessIdx: index('idx_subscriptions_business_id').on(table.businessId),
  };
});

export const priceChangeLog = pgTable(
  'price_change_log',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'cascade' }),
    oldPriceCents: bigint('old_price_cents', { mode: 'number' }),
    newPriceCents: bigint('new_price_cents', { mode: 'number' }),
    effectiveDate: date('effective_date', { mode: 'string' }).notNull(),
    notifiedAt: timestamp('notified_at', { withTimezone: true }),
    reason: text('reason'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    // Table operationalizes the "60-day notice + grandfathering" promise.
    businessIdx: index('idx_price_change_log_business_id').on(table.businessId),
  })
);

export const apiKeys = pgTable(
  'api_keys',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    keyHash: text('key_hash').unique().notNull(), // sha256 of the raw key; we never store raw
    keyPrefix: text('key_prefix').notNull(), // first 8 chars for display, e.g. "ia_live_abc12345"
    lastUsedAt: timestamp('last_used_at', { withTimezone: true }),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    businessRevokedAtIdx: index('idx_api_keys_business_revoked_at').on(
      table.businessId,
      table.revokedAt
    ),
  })
);

export const webhooks = pgTable('webhooks', {
  id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
  businessId: uuid('business_id')
    .notNull()
    .references(() => businesses.id, { onDelete: 'cascade' }),
  url: text('url').notNull(),
  secret: text('secret').notNull(), // HMAC signing secret
  events: text('events').array().notNull(), // e.g. {"invoice.paid","invoice.sent"}
  active: boolean('active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
}, (table) => {
  return {
    businessIdx: index('idx_webhooks_business_id').on(table.businessId),
  };
});

export const webhookDeliveries = pgTable(
  'webhook_deliveries',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    webhookId: uuid('webhook_id')
      .notNull()
      .references(() => webhooks.id, { onDelete: 'cascade' }),
    eventType: text('event_type').notNull(),
    payloadJson: jsonb('payload_json').notNull(),
    responseStatus: integer('response_status'),
    responseBody: text('response_body'),
    attemptCount: integer('attempt_count').default(0).notNull(),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    failedAt: timestamp('failed_at', { withTimezone: true }),
    nextRetryAt: timestamp('next_retry_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    webhookDeliveredAtIdx: index(
      'idx_webhook_deliveries_webhook_delivered_at'
    ).on(table.webhookId, table.deliveredAt),
    nextRetryAtNullDeliveredIdx: index(
      'idx_webhook_deliveries_next_retry_at'
    ).on(table.nextRetryAt).where(sql`${table.deliveredAt} IS NULL`),
  })
);

export const auditLog = pgTable(
  'audit_log',
  {
    id: uuid('id').primaryKey().default(sql`gen_random_uuid()` /* TODO: move to uuidv7 when pg18 lands */),
    businessId: uuid('business_id')
      .notNull()
      .references(() => businesses.id, { onDelete: 'cascade' }),
    actorUserId: uuid('actor_user_id').references(() => users.id, {
      onDelete: 'set null',
    }),
    actorApiKeyId: uuid('actor_api_key_id').references(() => apiKeys.id, {
      onDelete: 'set null',
    }),
    action: text('action').notNull(), // e.g. "invoice.created", "client.deleted"
    entityType: text('entity_type').notNull(), // e.g. "invoice", "client"
    entityId: uuid('entity_id'),
    beforeJson: jsonb('before_json'),
    afterJson: jsonb('after_json'),
    ipAddress: text('ip_address'), // we can use text or specialized type if needed
    userAgent: text('user_agent'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    businessCreatedAtIdx: index('idx_audit_log_business_created_at').on(
      table.businessId,
      table.createdAt
    ),
    entityTypeEntityIdIdx: index('idx_audit_log_entity_type_id').on(
      table.entityType,
      table.entityId
    ),
    actorUserIdx: index('idx_audit_log_actor_user_id').on(table.actorUserId),
    actorApiKeyIdx: index('idx_audit_log_actor_api_key_id').on(table.actorApiKeyId),
  })
);

// -----------------------------------------------------------------------------
// RELATIONS
// -----------------------------------------------------------------------------

export const usersRelations = relations(users, ({ many, one }) => ({
  businessMembers: many(businessMembers),
  ownedBusinesses: many(businesses), // through ownerId
}));

export const businessesRelations = relations(businesses, ({ many, one }) => ({
  owner: one(users, {
    fields: [businesses.ownerId],
    references: [users.id],
  }),
  members: many(businessMembers),
  clients: many(clients),
  items: many(items),
  invoices: many(invoices),
  estimates: many(estimates),
  expenses: many(expenses),
  recurringInvoices: many(recurringInvoices),
  subscription: one(subscriptions, {
    fields: [businesses.id],
    references: [subscriptions.businessId],
  }),
}));

export const businessMembersRelations = relations(
  businessMembers,
  ({ one }) => ({
    business: one(businesses, {
      fields: [businessMembers.businessId],
      references: [businesses.id],
    }),
    user: one(users, {
      fields: [businessMembers.userId],
      references: [users.id],
    }),
  })
);

export const clientsRelations = relations(clients, ({ one, many }) => ({
  business: one(businesses, {
    fields: [clients.businessId],
    references: [businesses.id],
  }),
  invoices: many(invoices),
  estimates: many(estimates),
  recurringInvoices: many(recurringInvoices),
}));

export const itemsRelations = relations(items, ({ one, many }) => ({
  business: one(businesses, {
    fields: [items.businessId],
    references: [businesses.id],
  }),
  invoiceLines: many(invoiceLines),
  estimateLines: many(estimateLines),
}));

export const invoicesRelations = relations(invoices, ({ one, many }) => ({
  business: one(businesses, {
    fields: [invoices.businessId],
    references: [businesses.id],
  }),
  client: one(clients, {
    fields: [invoices.clientId],
    references: [clients.id],
  }),
  parentRecurring: one(recurringInvoices, {
    fields: [invoices.parentRecurringId],
    references: [recurringInvoices.id],
  }),
  lines: many(invoiceLines),
  payments: many(payments),
  events: many(invoiceEvents),
  convertedFromEstimate: one(estimates, {
    fields: [invoices.id],
    references: [estimates.convertedInvoiceId]
  }),
}));

export const invoiceLinesRelations = relations(invoiceLines, ({ one }) => ({
  invoice: one(invoices, {
    fields: [invoiceLines.invoiceId],
    references: [invoices.id],
  }),
  item: one(items, {
    fields: [invoiceLines.itemId],
    references: [items.id],
  }),
}));

export const estimatesRelations = relations(estimates, ({ one, many }) => ({
  business: one(businesses, {
    fields: [estimates.businessId],
    references: [businesses.id],
  }),
  client: one(clients, {
    fields: [estimates.clientId],
    references: [clients.id],
  }),
  convertedInvoice: one(invoices, {
    fields: [estimates.convertedInvoiceId],
    references: [invoices.id],
  }),
  lines: many(estimateLines),
}));

export const estimateLinesRelations = relations(estimateLines, ({ one }) => ({
  estimate: one(estimates, {
    fields: [estimateLines.estimateId],
    references: [estimates.id],
  }),
  item: one(items, {
    fields: [estimateLines.itemId],
    references: [items.id],
  }),
}));

export const recurringInvoicesRelations = relations(
  recurringInvoices,
  ({ one, many }) => ({
    business: one(businesses, {
      fields: [recurringInvoices.businessId],
      references: [businesses.id],
    }),
    client: one(clients, {
      fields: [recurringInvoices.clientId],
      references: [clients.id],
    }),
    generatedInvoices: many(invoices),
  })
);

export const paymentsRelations = relations(payments, ({ one }) => ({
  invoice: one(invoices, {
    fields: [payments.invoiceId],
    references: [invoices.id],
  }),
}));

export const expensesRelations = relations(expenses, ({ one }) => ({
  business: one(businesses, {
    fields: [expenses.businessId],
    references: [businesses.id],
  }),
}));

export const invoiceEventsRelations = relations(invoiceEvents, ({ one }) => ({
  invoice: one(invoices, {
    fields: [invoiceEvents.invoiceId],
    references: [invoices.id],
  }),
}));

export const subscriptionsRelations = relations(subscriptions, ({ one }) => ({
  business: one(businesses, {
    fields: [subscriptions.businessId],
    references: [businesses.id],
  }),
}));

export const priceChangeLogRelations = relations(priceChangeLog, ({ one }) => ({
  business: one(businesses, {
    fields: [priceChangeLog.businessId],
    references: [businesses.id],
  }),
}));

export const apiKeysRelations = relations(apiKeys, ({ one, many }) => ({
  business: one(businesses, {
    fields: [apiKeys.businessId],
    references: [businesses.id],
  }),
  auditLogs: many(auditLog),
}));

export const webhooksRelations = relations(webhooks, ({ one, many }) => ({
  business: one(businesses, {
    fields: [webhooks.businessId],
    references: [businesses.id],
  }),
  deliveries: many(webhookDeliveries),
}));

export const webhookDeliveriesRelations = relations(
  webhookDeliveries,
  ({ one }) => ({
    webhook: one(webhooks, {
      fields: [webhookDeliveries.webhookId],
      references: [webhooks.id],
    }),
  })
);

export const auditLogRelations = relations(auditLog, ({ one }) => ({
  business: one(businesses, {
    fields: [auditLog.businessId],
    references: [businesses.id],
  }),
  actorUser: one(users, {
    fields: [auditLog.actorUserId],
    references: [users.id],
  }),
  actorApiKey: one(apiKeys, {
    fields: [auditLog.actorApiKeyId],
    references: [apiKeys.id],
  }),
}));

export const invoiceNumberSequencesRelations = relations(invoiceNumberSequences, ({ one }) => ({
  business: one(businesses, {
    fields: [invoiceNumberSequences.businessId],
    references: [businesses.id]
  }),
}));

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Business = typeof businesses.$inferSelect;
export type NewBusiness = typeof businesses.$inferInsert;

export type BusinessMember = typeof businessMembers.$inferSelect;
export type NewBusinessMember = typeof businessMembers.$inferInsert;

export type InvoiceNumberSequence = typeof invoiceNumberSequences.$inferSelect;
export type NewInvoiceNumberSequence = typeof invoiceNumberSequences.$inferInsert;

export type Client = typeof clients.$inferSelect;
export type NewClient = typeof clients.$inferInsert;

export type Item = typeof items.$inferSelect;
export type NewItem = typeof items.$inferInsert;

export type RecurringInvoice = typeof recurringInvoices.$inferSelect;
export type NewRecurringInvoice = typeof recurringInvoices.$inferInsert;

export type Invoice = typeof invoices.$inferSelect;
export type NewInvoice = typeof invoices.$inferInsert;

export type InvoiceLine = typeof invoiceLines.$inferSelect;
export type NewInvoiceLine = typeof invoiceLines.$inferInsert;

export type Estimate = typeof estimates.$inferSelect;
export type NewEstimate = typeof estimates.$inferInsert;

export type EstimateLine = typeof estimateLines.$inferSelect;
export type NewEstimateLine = typeof estimateLines.$inferInsert;

export type Payment = typeof payments.$inferSelect;
export type NewPayment = typeof payments.$inferInsert;

export type Expense = typeof expenses.$inferSelect;
export type NewExpense = typeof expenses.$inferInsert;

export type InvoiceEvent = typeof invoiceEvents.$inferSelect;
export type NewInvoiceEvent = typeof invoiceEvents.$inferInsert;

export type Subscription = typeof subscriptions.$inferSelect;
export type NewSubscription = typeof subscriptions.$inferInsert;

export type PriceChangeLog = typeof priceChangeLog.$inferSelect;
export type NewPriceChangeLog = typeof priceChangeLog.$inferInsert;

export type ApiKey = typeof apiKeys.$inferSelect;
export type NewApiKey = typeof apiKeys.$inferInsert;

export type Webhook = typeof webhooks.$inferSelect;
export type NewWebhook = typeof webhooks.$inferInsert;

export type WebhookDelivery = typeof webhookDeliveries.$inferSelect;
export type NewWebhookDelivery = typeof webhookDeliveries.$inferInsert;

export type AuditLog = typeof auditLog.$inferSelect;
export type NewAuditLog = typeof auditLog.$inferInsert;
