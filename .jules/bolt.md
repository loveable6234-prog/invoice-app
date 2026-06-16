## 2024-06-16 - Missing Indexes on Third-Party Lookup IDs
**Learning:** High-throughput operations, like processing webhooks from third-party services (e.g., Stripe), can experience performance degradation if lookup IDs (`stripeCustomerId`, `stripeSubscriptionId`) are not indexed, leading to full table scans.
**Action:** Always add explicit database indexes for third-party lookup IDs that are frequently used in queries, especially for webhook processing.
