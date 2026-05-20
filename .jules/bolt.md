## 2024-05-20 - Redundant single-column indexes in Drizzle
**Learning:** In Drizzle ORM/PostgreSQL, a composite `unique().on(A, B)` automatically generates a database index that covers queries using the leftmost column `A`. Adding a separate `index("...").on(A)` is redundant and creates a duplicate B-tree index on the database, which wastes space and degrades write performance.
**Action:** Always check if a column is already the leftmost member of a composite index or unique constraint before adding a single-column index to it.
