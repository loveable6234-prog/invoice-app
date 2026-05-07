
## 2024-05-07 - Database Indexing Surprises
**Learning:** Drizzle `.unique()` automatically creates an index, making an explicit `.on(table.column)` index redundant. Furthermore, to use a `sql\`` expression in an index (e.g., `lower()`), the correct way in older versions of drizzle-orm is to cast it `as any` because it complains about `SQL<unknown>` not matching `IndexColumn`.
**Action:** Always check if a column or compound constraint already has `.unique()`, removing explicit indices. Cast `sql\`` to `any` when defining an expression index to satisfy TypeScript checks.
