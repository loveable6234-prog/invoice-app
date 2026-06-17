## 2024-06-17 - Missing Indexes on External Lookup IDs

**Learning:** Third-party lookup IDs (e.g., \`stripeCustomerId\` and \`stripeSubscriptionId\`) used heavily during high-throughput webhook processing can silently become severe performance bottlenecks. When processing a high volume of webhooks from external providers, the system must repeatedly resolve these IDs to internal records. Without database indexes, each lookup forces a full table scan, degrading database performance linearly as the user base grows.

**Action:** Always verify that foreign keys and frequently queried third-party lookup IDs have explicit database indices defined in the schema to ensure O(1) or O(log N) lookups, preventing systemic performance degradation under high load.
