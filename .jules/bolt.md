## 2024-06-08 - Indexing third-party lookup IDs
**Learning:** Webhook processing often involves looking up records by third-party IDs (like `stripeCustomerId` or `stripeSubscriptionId`). Without explicit database indexes on these fields, the database performs full table scans on every webhook delivery, leading to severe performance bottlenecks as the table grows.
**Action:** Always explicitly add database indexes for third-party IDs (e.g., Stripe, Clerk) that are frequently used for lookups, especially during high-throughput operations like webhook processing.
