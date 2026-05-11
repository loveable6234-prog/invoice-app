## 2024-05-24 - Redundant Database Indexes
**Learning:** In Drizzle ORM, `.unique()` automatically creates an index, and composite unique indexes cover their leftmost columns, making separate single-column indexes on them redundant.
**Action:** Avoid declaring explicit single-column indexes on fields that already have `.unique()` or are the leftmost column of a composite unique index.
