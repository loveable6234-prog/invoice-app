## 2024-05-17 - Removed redundant indexes from Drizzle schema
**Learning:** Drizzle ORM's unique constraint (like `.unique()`) implicitly creates an index on those columns. Creating an explicit `index()` covering the exact same columns or leftmost columns is redundant, causing unnecessary write overhead and storage bloat on Postgres without providing any query performance benefit.
**Action:** When adding indexes in Drizzle, always verify whether existing `.unique()` or compound `unique()` constraints already fully cover the columns starting from the left.
