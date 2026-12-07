# Coverage map · Build Financial Software with Generative AI · Chapter 5 "Storing our ACH files"

Book pages p.127-162 (PDF pages 147-182; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-5-1` (opener + 5.1, ตอนที่ 19), `chapter-5-2` (5.2-5.2.1, ตอนที่ 20), `chapter-5-3` (5.3-5.5, ตอนที่ 21), `chapter-5-4` (5.6-5.8, ตอนที่ 22), `chapter-5-5` (5.9-5.11 + Summary, ตอนที่ 23).
Runs: SCRATCH fin5/run-notes/run.md (runner, 2026-12-07): Windows 11, Python 3.12.2 (reads-tools/fin-venv), FastAPI 0.165.2, Pydantic 2.14.4, psycopg 3.3.9, pytest 9.2.0, PostgreSQL 19.0 in Docker (`postgres:latest`, compose project `fin5`, host ports 21432 and 21001 on 127.0.0.1). Swagger UI screenshot by headless Edge.
Not run: CloudBeaver (psql and Python used instead), SQLAlchemy, pytest-postgresql, SQLite/H2, pgmock, Testcontainers (mentioned only); the parsed tables for entry, addenda, batch control, file control (the book prints only the file header table and the batch header field list); no prompt sent to ChatGPT or Copilot.
Reconstructions (said in each episode): our 7-record sample.ach (book: 41 records); the exception checks and their messages (5.5); the router at the ch4 end state; `get_row_count_of_1`; the six `ach_records_type_N` tables, their keys and the middle branches of the view (from figure 5.6); the old-design miniature of 5.9.
Book text issues told plainly: listing 5.23 as printed (trailing comma, `file_name` still in `ach_records`); `Get-FileHash ... -ExpandProperty` needs `Hash`; listing 5.18 breaks once the view of 5.31 exists; `get_record` of 5.29 returns `id=None` (key name mismatch); figure 5.3/5.4 listing numbers are off by one; `ABC` in 5.32 does not stop instantiation. Environment findings: `localhost` costs 15 s per connection here vs `127.0.0.1` 0.02 s; CHAR(10) hands back padded strings to Python; `created_at` is UTC; no UNIQUE on `file_hash` so duplicates are stored.
Status: filled 2026-12-07 by the writer; updated 2026-12-07 by the fixer after the review panel (fix-log in SCRATCH fin5/fix-log.md). Reading time 4 / 6 / 7 / 7 / 7 min.
Fixer runs added: SCRATCH fin5/run-logs/k1-pydantic-real-output.txt (real Pydantic 2.14.4 output of 5.32-5.34) and k2-sql-injection-sqlite.txt (our SQL injection payload run on an in-memory SQLite, f-string vs placeholder).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (spike on database design; flat files slow to search, cannot all sit in memory) | p.127-128 | 5-1 · opening + h2 "ไฟล์ข้อความค้นยาก" | taught |
| 5.1 Designing our database: research stories; which RDBMS (Oracle, MySQL/MariaDB, PostgreSQL); Postgres + CloudBeaver already set up | p.128 | 5-1 · h2 "ไฟล์ข้อความค้นยาก" | taught |
| Referential integrity; field types (VARCHAR(1) for file ID modifier, NUMERIC(12,2) vs MONEY, precision/scale) | p.128 | 5-1 · h2 "ให้ฐานข้อมูลช่วยคุม" | taught |
| Orphan records; FOREIGN KEY + ON DELETE CASCADE | p.128-129 | 5-1 · same h2 + own figure | taught |
| Four things the design uses (primary keys, foreign keys, constraints NOT NULL/UNIQUE/DEFAULT, data integrity by types) | p.129 | 5-1 · same h2 (one paragraph after the figure lead-in) | taught |
| PPD only to start (direct deposit, payroll, pensions) | p.129 | 5-1 · h2 "แบบร่างแรกของตาราง" | taught |
| Listing 5.1 PlantUML definition | p.129-130 | 5-1 · same h2 (shape described, not copied; PlantUML glossed in ตอนที่ 14) | brief: the figure carries it |
| Figure 5.1 Relationships between tables; UUID; arrows are foreign keys | p.130-131 | 5-1 · own figure "(ปรับจากรูป 5.1)" | taught |
| Three goals (keep record order, expect unparsable records, parsed refer to unparsed) | p.131 | 5-1 · same h2 | taught |
| Room for improvement; SME or DBA; test, table, API order | p.131-132 | 5-1 · same h2 | brief |
| ORM (SQLAlchemy) vs direct SQL; follow existing standards | p.132 | 5-1 · h2 "เขียน SQL เองหรือใช้ ORM" | taught |
| 5.2 Using SQL directly: three assumptions; hardcoded credentials; AWS Secrets Manager, HashiCorp Vault; Listing 5.2 | p.132-133 | 5-2 · h2 "ข้อตกลงของรอบนี้" | taught |
| Sidebar ELT vs ETL (halting on bad data; warehouses Snowflake/Redshift; banks fix recoverable errors; keep the original) | p.133 | 5-2 · h2 "เก็บของดิบก่อนแล้วค่อยแกะ" + own figure | taught |
| 5.2.1 Adding records to ach_files; Figure 5.2 flow | p.133-134 | 5-2 · same h2 (flow told in one line) | brief |
| Listing 5.3 ach_files table (uuid-ossp, UUID primary key, unparsed_record VARCHAR(94), sequence_number) | p.134 | 5-2 · h2 "ตาราง ach_files ตัวแรก" (our run on Postgres 19) | taught |
| Listing 5.4 testing the connection; unknown host `postgres`; use localhost | p.134-135 | 5-2 · h2 "ต่อจากนอก Docker" (our errors, our 15 s finding) | taught |
| Listing 5.5 compose exposing 5432; "socket is not connected" error | p.135 | 5-2 · same h2 (our 127.0.0.1 binding; book's error text not reproduced, said) | taught |
| `with` closes resources; files left open for years; Listing 5.6 insert per line | p.135 | 5-2 · h2 "with ปิดให้เอง" (our 7 rows) | taught |
| Check in CloudBeaver; test should read from the database; Listing 5.7 count test; 41/82/123 | p.136 | 5-2 · h2 "เทสต์ที่นับแถว" (our 7/14/21) | taught |
| Listing 5.8 fixture with yield, TRUNCATE; risk of wiping a non-dev database | p.137 | 5-2 · same h2 (our first fixture run failed on leftovers) | taught |
| Sidebar Dealing with databases (SQLite/H2 in-memory, 5 vs 40+ types, pgmock, pytest-postgresql, Testcontainers ch.10) | p.137-138 | 5-2 · expander "ทางอื่นของการเทสต์กับฐานข้อมูล" | expander |
| Storing vs dashboard structure balance | p.138 | 5-2 · last paragraph | brief |
| 5.3 Storing the file header record; 5.3.1 Using generative AI (boilerplate; prompt; Listing 5.9 CHAR/VARCHAR/NOT NULL) | p.138-139 | 5-3 · h2 "ให้ ChatGPT ร่างตาราง" (prompt quoted short, listing as skeleton) | taught |
| CHAR vs VARCHAR preference; ChatGPT switched to VARCHAR by itself | p.139 | 5-3 · same h2 (our padding run) | taught |
| 5.3.2 Full example: Figure 5.3, Listing 5.10 dict with offsets | p.139-140 | 5-3 · h2 "file header ลงตารางกับ Copilot" | taught |
| Listing 5.11 VARCHAR table (Copilot filled names) | p.140 | 5-3 · same h2 | taught |
| Listings 5.12-5.13 passing the connection; named placeholders | p.141 | 5-3 · same h2 + own figure | taught |
| Listing 5.14 test (dict_row, del id, two asserts); duplicated get_db; JetBrains extract | p.142-143 | 5-3 · same h2 (our run, our expected dict) | taught |
| 5.4 Storing the rest of our ACH records (three-step loop, TDD swap, short cycles, exercise) | p.143 | 5-3 · h2 "record ที่เหลือ และบทเรียนระหว่างทาง" | brief: an exercise, not built in full (said) |
| 5.4.1 Lessons learned (psycopg3 naming, Copilot cursor habit, RAG, column names, test data off by a char, SqlUtils, table names by f-string but values parameterized, information schema check, forgotten fixture) | p.143-144 | 5-3 · same h2: psycopg3, Copilot cursor, f-string vs values in two paragraphs; the rest in expander "บทเรียนข้ออื่นของผู้เขียน" | taught (main three) / expander (rest) |
| 5.5 Storing exceptions (why: fix by hand or ask for a new file); Figure 5.4 | p.145 | 5-3 · h2 "เก็บ exception ลงตาราง" | taught |
| Listing 5.15 table; Listing 5.16 _add_exception | p.145 | 5-3 · same h2 | taught |
| parse returns records only; Listing 5.17 get_exceptions | p.146 | 5-3 · same h2 (our 4 tests + own figure "ทุกบรรทัดลงตารางดิบก่อน แล้วค่อยตรวจและแกะ (วาดเอง)") | taught |
| Truncate all tables vs drop database; Listing 5.18 DO block | p.146-147 | 5-3 · h3 "ล้างทุกตารางในคำสั่งเดียว" (superuser note) | taught |
| Back where chapter 3 ended, now in a database | p.147 | 5-3 · last line (only "what is still missing" kept) | brief |
| 5.6 Uploading an ACH file; Figure 5.5; Listing 5.19 test of GET | p.147-148 | 5-4 · h2 "ตอบก่อน แกะทีหลัง" | taught |
| Why respond before parsing (account checks, OFAC, fraud) | p.148 | 5-4 · same h2 | taught |
| multipart/form-data, python-multipart, Listing 5.20 error | p.148 | 5-4 · h2 "รับไฟล์ด้วย UploadFile" (our simulated error) | taught |
| Listings 5.21-5.22 upload test and endpoint | p.149 | 5-4 · same h2 (our 422 then 201, Swagger screenshot, curl) | taught |
| What to store about a file; rework, fear of change, code rot | p.149 | 5-4 · h2 "ach_files กลายเป็นตารางของไฟล์" (plus a before/after table of the renamed tables) | taught |
| Listing 5.23 ach_files + ach_records with REFERENCES ON DELETE/UPDATE CASCADE; tests need a valid id; fix-up programs | p.149-150 | 5-4 · same h2 + own figure (printed listing's errors told) | taught |
| MD5 hash; Get-FileHash; Copilot's interpolated SQL and SQL injection | p.150 | 5-4 · h3 "แฮชของไฟล์ (MD5)" (our hash run, duplicate row, our injection run on SQLite) | taught |
| Listings 5.24-5.26 endpoint, DbUtils, test | p.151-152 | 5-4 · same h3 | taught |
| Upload is the base for every later feature | p.152 | 5-4 · opening paragraph, one sentence (p.152 cited) | brief |
| 5.7 Storing records with integrity; UndefinedColumn; Listing 5.27; PyCharm flags; NotNullViolation; parse(ach_files_id, file_path); options | p.152-153 | 5-4 · h2 "เทสต์เก่าล้มเพราะตารางเปลี่ยน" (our two errors) | taught |
| 5.8 Using Pydantic; sidebar why no ORM | p.153-154 | 5-4 · h2 "Pydantic บอกรูปร่างของแถว" | taught |
| Listing 5.28 AchFileSchema; CRUD; Listing 5.29 AchFileSql (RETURNING, class_row) | p.154-155 | 5-4 · same h2 (our id=None finding) | taught |
| Listing 5.30 test class, autouse; test-later and short cycles | p.155-156 | 5-4 · same h2 | taught |
| 5.9 Lessons learned: delete a batch, unparsed rows stay | p.156 | 5-5 · h2 "ลองลบ batch header ในแบบร่างแรก" (our miniature run, own figure) | taught |
| Specs not flushed out; enabler, exploration enabler | p.156 | 5-5 · same h2 | taught |
| Requirements recap and the four options (unparsed only, parsed only, triggers, one unparsed table per type) | p.156-157 | 5-5 · h2 "สี่ทางให้ฝ่ายธุรกิจเลือก" | taught |
| Figure 5.6 Updated table diagram | p.158 | 5-5 · h2 "ตารางดิบแยกตามชนิด record" + own figure "(ปรับจากรูป 5.6)" (our cascade runs) | taught |
| Database view; Listing 5.31 UNION ALL, USING | p.157-159 | 5-5 · h2 "view: ต่อไฟล์กลับเป็นก้อนเดียว" (our run, our truncate finding) | taught |
| 5.10 Coding changes; 5.10.1 Listings 5.32-5.33 base schema with ABC | p.159 | 5-5 · h2 "Pydantic ของ record ดิบ และเทสต์ที่ล้างก่อน" (our ABC finding) | taught |
| 5.10.2 Listing 5.34 batch header schema | p.159-160 | 5-5 · same h2 | taught |
| 5.10.3 Listing 5.35 clear before the test, autouse | p.160 | 5-5 · same h2 | taught |
| 5.11 Design and different approaches (start from upload; spikes; PI planning; SME in demo; business may skip integrity) | p.160-161 | 5-5 · h2 "ถ้าเริ่มจากการอัปโหลด" | taught |
| Summary | p.161-162 | 5-5 · expander "สรุปบทที่ 5 แบบของผม" | brief |
| Book's "parsing in chapter 3" (parsing was chapter 2) | p.132, p.147 | 5-2 and 5-3 say "บทที่ 2" | skipped: a chapter-number slip with no effect on the reader |

Counts: taught 49 (5.4.1 counted as taught, its minor tidbits sit in an expander) · brief 8 (Listing 5.1, room for improvement, Figure 5.2 flow, storing vs dashboard balance, 5.4 exercise, back where ch.2 ended, upload as base, Summary) · expander 1 (Dealing with databases) · skipped 1 (chapter-number slip). No blank status.

## Key points per section (where each lands)

### Opener + 5.1 (p.127-132)
- Flat files force re-reading every file to answer one question: 5-1 opening + first h2.
- Column types guard data (VARCHAR(1), NUMERIC(12,2)): 5-1 second h2.
- Orphan records; foreign key + ON DELETE CASCADE: second h2 + own figure.
- PK, FK, constraints, types: second h2 list.
- First draft: upload table, raw lines table, six parsed tables pointing at raw lines; three goals: third h2 + figure.
- ORM vs raw SQL; follow existing standards: fourth h2.

### 5.2 (p.132-138)
- Research-sprint assumptions; hardcoded credentials for now: 5-2 first h2.
- ELT keeps raw lines so bad data does not halt the load; banks keep the original: second h2 + figure.
- UUID key generated by the database; sequence_number keeps order: third h2.
- `postgres` only resolves inside compose; localhost + published port; our 15 s localhost finding: fourth h2.
- `with` closes resources: fifth h2.
- Count test grows 7/14/21; fixture truncates after; leftovers still fail the first run; alternatives: sixth h2 + figure + expander.

### 5.3-5.5 (p.138-147)
- ChatGPT's CHAR table; CHAR pads strings back to Python: 5-3 first h2 (our run).
- One dict feeds INSERT (named placeholders) and the test; pass the connection in: second h2 + figure.
- Same loop for other records; lessons with Copilot and SqlUtils; values always parameterized: third h2.
- Exceptions table, parse returns records only, get_exceptions; truncate-all DO block needs superuser: fourth h2 + h3.

### 5.6-5.8 (p.147-156)
- Answer 201 first, parse later: 5-4 first h2.
- multipart/form-data, python-multipart, UploadFile; 422 then 201: second h2 + screenshot.
- ach_files per upload, ach_records with FK cascade; tests need a real parent id: third h2 + figure.
- MD5 (PowerShell = Python), no UNIQUE so duplicates stored; SQL injection: h3.
- UndefinedColumn then NotNullViolation; parse(ach_files_id, file_path): fourth h2.
- AchFileSchema + AchFileSql (RETURNING, class_row), autouse; id=None: fifth h2.

### 5.9-Summary (p.156-162)
- Deleting a batch leaves raw lines (our miniature): 5-5 first h2 + figure.
- Four options, one raw table per record type: second and third h2 + figure (ปรับจากรูป 5.6) + our cascade runs.
- View with UNION ALL / USING rebuilds the file; truncate-all must skip views: fourth h2.
- Base schema with ABC (not enforced), validation errors, clear before the test: fifth h2.
- Starting from the upload; value of spikes; business trade-offs: sixth h2; Summary in expander.
