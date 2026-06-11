## 2024-06-11 - Add database indexes for third-party lookup IDs
**Learning:** High-throughput operations like webhook processing can cause significant performance bottlenecks due to full table scans if third-party lookup IDs (e.g., `stripeCustomerId` and `stripeSubscriptionId` in the `subscriptions` table) are not indexed.
**Action:** Always explicitly add database indexes (often partial indexes where ID is not null) for external service lookup IDs to ensure fast queries and reduce database load during events like webhook deliveries.
