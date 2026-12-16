---
name: duckdb-local-sql
description: Inspect and query local CSV, JSON, Parquet, SQLite, and DuckDB files with bt-sql (DuckDB) without a database server.
---
# Local analytical SQL (`bt-sql`)
- Use `bt-sql` whenever analyzing CSV, JSON, NDJSON, Parquet, large application logs, or SQLite/DuckDB files locally.
- Always inspect schema and summary statistics before writing queries or reading raw rows:
  `bt-sql inspect /path/to/data.csv`
- Run focused, bounded SQL queries (`LIMIT`, `GROUP BY`, `COUNT`) so only concise results enter context:
  `bt-sql query "SELECT status, count(*) AS n FROM '/path/to/logs.json' GROUP BY status ORDER BY n DESC LIMIT 20;"`
- Pass `--format json` or `--format csv` when downstream scripts need structured output; default is compact Markdown tables.
- Pass `--db /path/to/file.duckdb` to query an existing DuckDB database in read-only mode.
- Never load multi-megabyte raw data files directly into chat when a single `bt-sql` aggregation answers the question.
