## 2026-05-02 - Add partial indexes to Stripe lookup IDs
**Learning:** Third-party lookup IDs (e.g., `stripeCustomerId` and `stripeSubscriptionId`) should have database indexes to prevent full table scans during high-throughput operations like webhook processing. To optimize performance and space, these should be partial indexes (e.g., `WHERE "stripe_customer_id" IS NOT NULL`). Also, redundant indexes (like explicit indexes on unique constraints) should be removed.
**Action:** Added partial indexes to `stripeCustomerId` and `stripeSubscriptionId` on the `subscriptions` table.
