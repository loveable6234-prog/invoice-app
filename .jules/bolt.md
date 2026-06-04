## 2024-06-04 - Redundant DB Indexes in Drizzle ORM
**Learning:** Drizzle ORM automatically creates a database index when the `.unique()` constraint is used. Also, composite unique indexes fully cover their leftmost columns. Explicitly creating a separate `index()` on these same or leftmost columns is redundant, wasting space and degrading write performance.
**Action:** When creating tables with `.unique()` or composite `unique().on(...)` constraints, ensure no explicit `index()` is created for the same or leftmost columns to optimize database storage and performance.
