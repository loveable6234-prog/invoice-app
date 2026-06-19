## 2024-06-19 - Missing Webhook Indexes
**Learning:** Always explicitly add database indexes for third-party lookup IDs (e.g., `stripeCustomerId` and `stripeSubscriptionId` in the `subscriptions` table) to prevent full table scans during high-throughput operations like webhook processing.
**Action:** When adding foreign/third-party lookup IDs to a table, evaluate if they are frequently queried (like during webhook events) and add indexes if so.
