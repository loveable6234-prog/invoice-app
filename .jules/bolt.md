## 2024-05-18 - Redundant Database Indexes with Drizzle
**Learning:** In Drizzle ORM, when using PostgreSQL, applying a `.unique()` constraint automatically creates an underlying B-tree index on those columns. Adding a separate explicit `index()` on the same column(s) (or where the leftmost column matches) is completely redundant, wasting storage and slowing down writes.
**Action:** Always check for existing `.unique()` constraints before defining an explicitly named index on the exact same column(s) in Drizzle schema definitions.
