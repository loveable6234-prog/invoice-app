## 2024-05-10 - Drizzle Duplicate Index
**Learning:** Drizzle ORM `.unique()` columns automatically create database-level indexes, so defining an explicit `index().on(table.column)` for the same column is redundant and unnecessarily adds space and write overhead.
**Action:** Always check Drizzle schemas for duplicate indexing and eliminate `index()` when a `.unique()` constraint already exists for a single column.
