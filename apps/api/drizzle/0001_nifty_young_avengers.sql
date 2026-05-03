DROP INDEX IF EXISTS "idx_clients_business_lower_name";--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_clients_business_lower_name" ON "clients" ("business_id", (lower("name")));
