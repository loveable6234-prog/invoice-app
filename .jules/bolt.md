## 2024-06-14 - Missing Database Indexes on External IDs
**Learning:** Third-party lookup IDs like `stripeCustomerId` and `stripeSubscriptionId` can become significant performance bottlenecks (causing full table scans) during high-throughput operations like webhook processing if they are not explicitly indexed in the database schema.
**Action:** Always add explicit database indexes for external third-party lookup IDs (e.g. Stripe IDs) on relevant tables to ensure efficient lookup performance during webhooks.
