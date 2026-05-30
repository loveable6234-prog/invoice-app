## 2024-05-30 - Redundant indexes on unique columns
**Learning:** In Drizzle ORM, when a `.unique()` constraint is applied to a column, PostgreSQL automatically creates a unique index. Creating a separate explicit index on that same column is redundant and unnecessarily consumes storage and slows down writes.
**Action:** Remove redundant explicit indexes from schema when a `.unique()` constraint already exists for that field or composite combination.
