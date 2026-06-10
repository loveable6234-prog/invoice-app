## 2024-05-18 - Missing indexes on third-party lookup IDs
**Learning:** Third-party lookup IDs (e.g., `stripeCustomerId`, `stripeSubscriptionId`) without explicit indexes can cause full table scans during high-throughput operations like webhook processing, severely impacting performance.
**Action:** Always explicitly add database indexes for third-party lookup IDs in domain tables to prevent full table scans and ensure optimal query performance.
