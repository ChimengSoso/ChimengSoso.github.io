# Coverage map · Build Financial Software with Generative AI · Chapter 8 "Exceptions"

Book pages p.239-280 (PDF pages 259-300; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-8-1` (opener + 8.1-8.3.4, ตอนที่ 35), `chapter-8-2` (8.4-8.5.3, ตอนที่ 36), `chapter-8-3` (8.6-8.6.1, ตอนที่ 37), `chapter-8-4` (8.7-8.7.2, ตอนที่ 38), `chapter-8-5` (8.8-8.8.4 + Summary, ตอนที่ 39).
Runs: SCRATCH fin8/run-notes/run.md (runner, 2026-12-10): Windows 11, Python 3.13.9, FastAPI 0.166.0, Pydantic 2.14.4, psycopg 3.3.10, pytest 9.2.0, pytest-bdd 9.0.1, Playwright (Python) on installed Edge, Next.js 16.5.0, React 19.3.1, MUI 9.6.0, @mui/x-data-grid 9.19.0, jest 30.5.2, PostgreSQL in Docker (compose project `fin8`). Totals: 39 API tests pass, 3 Playwright tests pass, Jest 3 of 4 (the book's 8.44 fails).
Not run: listing 8.1 (PlantUML), Testcontainers, Fed accept/pend/reject (concept), NSF and "account not found" (no customer accounts), batch- and entry-level exception views, search / date filter / pagination, listing 8.53 beyond tsc, `next build`.
Reconstructions (said in each episode): the 12 bad-file scenarios and their steps, codes 003 and 005-013, `bank_routing_numbers`, the invalid-record table, the parser around listings 8.12-8.15, `FIELD_TO_CODE` dict, the all-exceptions route and the unparsed-record route, the grid query (file_name, created_at, severity, recovery), Severity / Recovery columns, row click, the batch page, the `?codes=nacha` switch, the narrow-screen toolbar.
Book text issues told plainly: 8.8 undefined `filename` and routing number passed as hash; 8.10 / 8.3 / 8.11 column names and the 3-column INSERT that drops batch/entry ids; 8.14 translates only two fields (bad file looks clean); 8.17 `except Exception` swallows its own message; 8.19 comma before FROM; 8.20 stray `sd`; 8.25 lacks file_name / created_at for the grid of 8.32; 8.31 URL vs the routes printed; 8.32 `valueGetter(params)` and width 10 under MUI X 9; 8.41 swaps 22/27 and 8.44 fails against it; 8.50 Unstable_Grid2 and xs props gone in MUI 9; 8.53 needs module augmentation.
Status: filled 2026-12-11 by the writer. Reading time 8 / 7 / 5 / 4 / 6 min.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (MVP feedback mixed; biggest ask: exceptions in the UI) | p.239 | 8-1 · opening paragraph | taught |
| 8.1 Planning enhancements: feedback picks features; PPD payroll at risk; two user stories | p.240 | 8-1 · h2 "ผู้ใช้ขออะไรหลัง MVP" | taught |
| Gantt chart for stakeholders, work back from deadline; Listing 8.1; Figure 8.1 | p.240-241 | 8-1 · same h2 + listing excerpt (not run) + figure "(ปรับจากรูป 8.1)" | taught |
| 8.2 Short development cycle (Figure 8.2): bad file, parser, dashboard | p.241-242 | 8-1 · h2 "วงจรสั้นสามขั้น ต่อหนึ่ง exception" | taught |
| Definitions error / exception / warning (book's own, not Nacha) | p.242 | 8-1 · h2 "error, exception และ warning" (สมมุติ case first) | taught |
| Recovery/research steps; commented-out check story; severity decision (Figure 8.3); alert fatigue | p.242-243 | 8-1 · same h2 + figure "(ปรับจากรูป 8.3)" | taught |
| Federal Reserve accept / pend / reject | p.243 | 8-1 · same h2 | brief |
| Corrected files need an audit trail; file ID digit-to-letter story | p.243 | 8-1 · same h2 | taught |
| 8.3 Creating ACH files with exceptions: happy-path recap, flexible syntax, CSV later | p.244 | 8-1 · h2 "ไฟล์ที่ผิดโดยตั้งใจ สามระดับ" (our 12 scenarios, real header line) | taught |
| 8.3.1 File-level: file ID modifier, immediate destination (leak, multitenant, routing list, mergers), blocking factor, record size (Python offsets aside), file totals, file hash | p.244-245 | 8-1 · h3 "ระดับไฟล์" + own figure | taught (offset aside skipped: minor tooling note) |
| 8.3.2 Batch-level: batch may be rejected alone; effective date, batch totals (warning), SEC code | p.245 | 8-1 · h3 "ระดับ batch" | taught |
| 8.3.3 Entry-level: account number, amount, NSF | p.246 | 8-1 · h3 "ระดับ entry" | taught |
| 8.3.4 Clean-up: "file of the same name", parsers.re to parsers.parse, Zawinski quote, balance internal tools | p.246-247 | 8-1 · h2 "ทำความสะอาดประโยคของตัวสร้าง" | taught |
| 8.4 TDD stance for parser exceptions | p.247 | 8-2 · opening | taught |
| 8.4.1 ENUM severity, codes table, RDBMS caveat; Listings 8.2-8.4 | p.247-248 | 8-2 · h2 "ที่เก็บ exception ในฐานข้อมูล" | taught |
| Single exceptions table vs per-type tables + view; nullable batch/entry FKs; Listing 8.3 | p.247-248 | 8-2 · same h2 | taught |
| Truncate script must skip shipped tables; Listing 8.5; rename truncate_all; Testcontainers | p.248-249 | 8-2 · same h2 (real FK violation run) | taught |
| 8.4.2 Recovery options: double posting risk, 2 a.m. totals story, Listings 8.6-8.7, help system / Confluence | p.249-250 | 8-2 · h2 "บอกทางแก้ไว้คู่กับรหัส" | taught |
| 8.5 Pydantic for field checks, cross-record checks outside (trace numbers) | p.250-251 | 8-2 · h2 "เทสต์ก่อน: ลองกับตัวแกะเดิม" | taught |
| 8.5.1 Listing 8.8 test (repairs), Listing 8.9 refactored helper | p.251-252 | 8-2 · same h2 (real 11 failed / 12 passed) | taught |
| 8.5.2 Listing 8.10 schema + drill down; Listing 8.11 SQL class naming | p.252-253 | 8-2 · h2 "บรรทัดหนึ่งเดินผ่านตัวแกะยังไง" (column/INSERT mismatch told) | taught |
| Listing 8.12 _add_exception + invalid record table | p.253-254 | 8-2 · same h2 | taught |
| Listings 8.13-8.15 wrap Pydantic, custom error, translate to codes, per-record handling | p.254-255 | 8-2 · same h2 + own figure + h3 "ช่องที่พังแต่ไม่มีรหัส" (real [] result) | taught |
| 8.5.3 Listing 8.16 file ID modifier pattern | p.255 | 8-2 · h2 "ให้ Pydantic ตรวจช่อง" | taught |
| Listing 8.17 field_validator with DB; routing table; performance note | p.255-256 | 8-2 · same h2 (swallowed message run, 1 s per file) | taught |
| Fixing old tests with unknown routing numbers; split into record-type classes later | p.256 | 8-2 · h3 "การตรวจใหม่เจอปัญหาเก่า" (sample.ach 003, sample1.ach 013, four rows) | taught |
| 8.6 File missing from dashboard; Listing 8.18 scenario; breakpoint debugging | p.256-257 | 8-3 · h2 "ไฟล์ที่หายไปจากรายการ" | taught |
| Listings 8.19-8.20 INNER to LEFT JOIN (typos told), test before changing both tables | p.257-258 | 8-3 · same h2 + own figure + real runs | taught |
| Needed APIs (all, per file); URL layout choice under /files | p.258 | 8-3 · h2 "API ที่หน้าจอต้องใช้" | taught |
| Listings 8.21-8.23 BDD for exceptions API; why check code and message; log scraping story; versioning | p.258-260 | 8-3 · h2 "เทสต์ API ด้วย BDD" | taught |
| Listings 8.24-8.25 endpoint and query | p.260-261 | 8-3 · h2 "endpoint และค่าที่ว่าง" | taught |
| Listings 8.26-8.27 None fields, COALESCE error, exclude_none | p.261-262 | 8-3 · same h2 (real runs) | taught |
| Route declaration order, 422 hint | p.262 | 8-3 · h3 "ลำดับของ route" (real 422) + own figure | taught |
| 8.6.1 Unparsed record: NPI, hide button / audit / less data; Listings 8.28-8.29; 404; left for chapter 9 | p.262-263 | 8-3 · h2 "ดึงบรรทัดต้นเหตุทีละรายการ" (our route, real 404/200) | taught |
| 8.7 Four drill-down views; start with all and per file | p.263-264 | 8-4 · h2 "จากภาพรวมลงไปหาจุดเดียว" | taught |
| 8.7.1 Nav button (8.30), day filter as exercise, search/pagination later, page requirements | p.264 | 8-4 · h2 "หน้า Exceptions" | taught |
| Listings 8.31-8.32 axios + DataGrid columns, renderCell, valueGetter | p.264-266 | 8-4 · same h2 + h3 "MUI รุ่นใหม่ส่งค่ามาไม่เหมือนเดิม" (crash, Invalid Date screenshot, fix) | taught |
| Placeholder dialog then Listing 8.33 API call; three reasons for a separate call | p.266-267 | 8-4 · h3 "กดดูบรรทัดต้นเหตุ" + dialog screenshot | taught |
| 8.7.2 Visual cue: three layers; Listing 8.34 scenarios | p.267 | 8-4 · h2 "ไอคอนเตือนหน้ารายการไฟล์" (real red/green) | taught |
| Listing 8.35 CTE + CASE; Listings 8.36-8.37 mapping and icon; Figure 8.4 | p.268-269 | 8-4 · same h2 + screenshot (own, not figure 8.4) | taught |
| 8.8 Four extra UI requests | p.269 | 8-5 · opening | taught |
| 8.8.1 Exceptions component vs copy-paste; Listings 8.38-8.39; pass data vs fetch inside | p.269-271 | 8-5 · h2 "component เดียว ใช้สองหน้า" + screenshot | taught |
| 8.8.2 Batch statistics: list over chart; Listings 8.40, 8.42, 8.43; formatted amounts; Figure 8.5 | p.271-274 | 8-5 · h2 "สถิติของ batch" | taught |
| Listing 8.41 transaction code totals (22/27 swap shown with screenshot) | p.272-273 | 8-5 · same h2 | taught |
| Listing 8.44 Jest test; tests added later; export for tests; more cases and coverage | p.274 | 8-5 · same h2 (real Expected 1 Received 0) | taught |
| 8.8.3 Application column: Listings 8.45-8.49, max_length 8, CASE mapping, DDA, GL; Figure 8.6 | p.275-277 | 8-5 · h2 "คอลัมน์ Application" (real JSON) | taught |
| 8.8.4 Responsive: Grid and breakpoints; Listing 8.50 nine cards | p.277-278 | 8-5 · h2 "หน้าจอที่ยืดตามความกว้าง" (tsc errors, size prop, own figure, 1/2/3/9 per row) | taught |
| Listings 8.51-8.52 batch page layout, minWidth, margin by breakpoint | p.278-279 | 8-5 · same h2 + phone screenshot | taught |
| Listing 8.53 custom breakpoints | p.279 | 8-5 · same h2 (tsc error, module augmentation not built) | brief |
| Closing + Summary | p.279-280 | 8-5 · h2 "ปิดบทที่ 8" + expander "สรุปบทที่ 8 แบบของผม" | expander |

## Key points per section (our words) and where they land

- Opener/8.1: users asked most for exceptions in the UI; payroll is at stake; a Gantt chart shows the plan and argues for time. -> 8-1 first h2.
- 8.2: each exception goes file -> parser -> dashboard; the book's three words; two questions decide halt / alert / log; checks need explanations; Fed statuses; corrections need an audit trail. -> 8-1 second and third h2.
- 8.3-8.3.3: faults at file, batch and entry level, with why the destination check matters (leak). -> 8-1 fourth h2 + three h3.
- 8.3.4: refactor internal tools a little, not into a product nobody uses. -> 8-1 last h2.
- 8.4.1: codes as reference data with an ENUM severity; shipped tables survive truncation. -> 8-2 first h2.
- 8.4.2: every code should come with what to do. -> 8-2 second h2.
- 8.5.1: test that a row lands in the DB, then refactor the test. -> 8-2 third h2.
- 8.5.2: store raw, parse, translate field errors to codes, store; every field needs a translation. -> 8-2 fourth h2 + figure + h3.
- 8.5.3: Pydantic pattern and DB-backed validator; a broad except hides the specific error; new checks expose old data. -> 8-2 fifth h2 + h3.
- 8.6: LEFT JOIN on parsed tables; APIs under /files; test code and message; drop None; route order. -> 8-3 h2s 1-4 + h3.
- 8.6.1: unparsed record via its own endpoint because of NPI. -> 8-3 last h2.
- 8.7: views from all to one entry; DataGrid page; MUI X valueGetter change; red icon via CTE. -> 8-4.
- 8.8: shared component; statistics with tests that caught the code swap; application column from the server; Grid breakpoints. -> 8-5.
