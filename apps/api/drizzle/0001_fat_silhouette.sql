ALTER TABLE "business_members" ALTER COLUMN "role" SET DEFAULT 'viewer';--> statement-breakpoint
UPDATE "business_members" SET "role" = 'viewer' WHERE "role" IS NULL;--> statement-breakpoint
ALTER TABLE "business_members" ALTER COLUMN "role" SET NOT NULL;