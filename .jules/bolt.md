## 2024-05-24 - Missing Indexes on Subscriptions
**Learning:** High-throughput webhook processing can trigger full table scans if lookup fields (like `stripeCustomerId` and `stripeSubscriptionId`) are not indexed.
**Action:** Add indexes for all 3rd party lookup keys to optimize webhook performance.
