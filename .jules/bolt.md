## 2024-05-18 - Initializing Bolt Journal
**Learning:** Starting performance monitoring.
**Action:** Always look for measurable impact.
## 2024-05-29 - Redundant Indexes
**Learning:** Drizzle `.unique()` automatically creates an index. Adding an explicit `index()` on the same column is redundant and slows down write operations. Composite unique constraints (`unique().on(a, b)`) also act as indexes for queries filtering on the leftmost column(s).
**Action:** Always check existing unique constraints before adding indexes in Drizzle schemas to save disk space and improve write performance.
