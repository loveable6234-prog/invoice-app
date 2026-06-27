## 2024-06-27 - Database Indexes for Third-Party Lookup IDs
**Learning:** Always explicitly add database indexes for third-party lookup IDs (e.g., `stripeCustomerId` and `stripeSubscriptionId` in the `subscriptions` table).
**Action:** These indexes are critical to prevent full table scans during high-throughput operations like webhook processing, which can severely degrade database performance. Add them proactively when designing or modifying schemas involving third-party integrations.
