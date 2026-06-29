## 2024-06-29 - Missing Indexes on External IDs
**Learning:** Third-party lookup IDs (e.g., `stripeCustomerId`, `stripeSubscriptionId`) can cause severe database performance bottlenecks (full table scans) during high-throughput webhook processing if left unindexed.
**Action:** Always verify that foreign or external IDs used heavily in lookups have explicit database indexes defined in the schema.
