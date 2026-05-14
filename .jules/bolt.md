## 2026-05-14 - [Drizzle Unique Constraints Cover Leftmost Columns]
**Learning:** Drizzle `unique()` and composite unique indexes automatically create a database index that covers the leftmost columns, making explicit secondary indexes on those same columns redundant.
**Action:** When adding unique constraints or composite unique indexes, omit explicit `index()` definitions for the exact same columns or the leftmost columns of a composite to reduce overhead.
