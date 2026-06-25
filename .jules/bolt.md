## 2025-06-25 - Always add indexes for third-party lookup IDs
**Learning:** Always explicitly add database indexes for third-party lookup IDs (e.g., `stripeCustomerId` and `stripeSubscriptionId` in the `subscriptions` table) to prevent full table scans during high-throughput operations like webhook processing.
**Action:** Add indexes for all such IDs in Drizzle ORM schemas to optimize performance.
