## 2024-06-15 - Missing indexes on webhook lookup IDs
**Learning:** Third-party lookup IDs (e.g., Stripe IDs) can cause full table scans during high-throughput webhook processing if not indexed.
**Action:** Always add explicit database indexes for third-party lookup IDs used to match records.
