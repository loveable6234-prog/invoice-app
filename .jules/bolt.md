## 2024-05-19 - Redundant DB Indexes with Drizzle
**Learning:** In PostgreSQL, unique B-tree indexes are automatically created for `.unique()` columns, and composite unique indexes can satisfy queries on their leading columns. Explicitly declaring a separate `index()` in Drizzle for these same columns is redundant and wastes database write performance and storage.
**Action:** When creating unique constraints or composite unique indexes in Drizzle schemas, do not create duplicate explicit single-column indexes on those same leading columns.
