CREATE INDEX IF NOT EXISTS "idx_subscriptions_stripe_customer" ON "subscriptions" ("stripe_customer_id") WHERE "stripe_customer_id" IS NOT NULL;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_subscriptions_stripe_subscription" ON "subscriptions" ("stripe_subscription_id") WHERE "stripe_subscription_id" IS NOT NULL;
