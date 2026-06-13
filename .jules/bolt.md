## 2024-06-13 - Add DB Indexes on Stripe External IDs
**Learning:** External IDs like `stripeCustomerId` and `stripeSubscriptionId` on the `subscriptions` table need indexes because they are frequently used for third-party lookup operations like webhook processing. Without indexes, webhooks trigger full table scans, leading to significant performance degradation during high-throughput webhook processing.
**Action:** Always explicitly add database indexes for third-party lookup IDs when creating domain tables that interact with external services.
