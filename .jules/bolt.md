## 2024-07-04 - Always explicit indexes for lookup fields
**Learning:** Third-party lookup IDs (like stripeCustomerId and stripeSubscriptionId) are often queried during webhook processing. Without indexes, they can cause full table scans.
**Action:** Always explicitly add partial indexes on third-party lookup fields to prevent performance bottlenecks.
