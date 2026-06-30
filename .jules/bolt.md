## 2024-06-30 - Missing Database Indexes on Third-Party Lookup IDs
**Learning:** High-throughput operations like webhook processing can suffer from full table scans when querying via third-party IDs (like `stripeCustomerId` and `stripeSubscriptionId`) without dedicated indexes. This is a common performance anti-pattern.
**Action:** Always explicitly add database indexes (preferably partial, filtering out NULLs) for third-party lookup IDs to prevent full table scans and optimize backend performance.
