# Coverage map · Build Financial Software with Generative AI · Chapter 10 "Company information"

Book pages p.311-354 (PDF pages 331-374; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-10-1` (opener + 10.1-10.2.2, ตอนที่ 44), `chapter-10-2` (10.2.3-10.2.4, ตอนที่ 45), `chapter-10-3` (10.3-10.4, ตอนที่ 46), `chapter-10-4` (10.5, ตอนที่ 47), `chapter-10-5` (10.6, ตอนที่ 48), `chapter-10-6` (10.7 + Summary, ตอนที่ 49). Planned 5, split into 6 because 10.5 and 10.6 together passed 10 minutes.
Runs: SCRATCH fin10/run-notes/run.md (runner, 2026-12-12): Windows 11, Python 3.13, FastAPI 0.166.0, Pydantic 2.14.4, psycopg 3.3.10, pytest 9.2.0, pytest-bdd 9.0.1, testcontainers 4.15.0, Next.js 16.5.0, MUI 9, MUI X DataGrid 9.19, PostgreSQL in Docker (compose project `fin10`, Testcontainers project `fin10-tc`). Totals: 111 API tests pass, 3 Testcontainers tests pass in 18 s.
Not run: PlantUML of figure 10.1; the ChatGPT prompts of 10.2.2 and 10.3.2 (never sent; book's printed company + our fake companies); the Company Information form challenge (ours is a read-only card); company CRUD; alerts to customers; the None Provided modal state (checked in the DB only).
Reconstructions (said in each episode): four fake companies (gen_company_data.py), plural table names, fixed listing 10.8, Testcontainers compose in tc/ and separate tests_tc folder, ORDER BY name, GridRowParams instead of any, React.use(params), PPD credit/debit step and name list in the file generator, skip of None rows in 10.25, 404 for unknown company and for missing limits row, five _get_batches_using_* methods, LPAD join, /batch/ link, CompanySearchSql, expected-files rows for Elemental and Quantum, /expected-files URL, code 014 instead of 006, Stellar limits row, insert_record_with_ids.
Book text issues told plainly: DDL singular vs query plural names (10.1-10.5 vs 10.12 on); 10.8 three faults (missing ach_company_id, saved_uuid in column list, missing phone_type); UNIQUE with NULL extension; unused phone_type ENUM; logo regex fails the whole list; 21 not 22 characters in 10.21; 10.24 rows are a product (6) not a sum (5); 10.25 adds an empty Address on a LEFT JOIN miss; 10.26 needs three parameters; name pattern sends dots and 0 to the UUID branch (500); varchar = numeric join; 10.31 batch link 404; 10.35 column name company_expected_file_id; 10.36 typo AchFileProdates; 10.38 writes the next date into last_file_date; 10.41 code 006 collides with our list (ours, not the book's fault); 10.44/10.45 have no date (totals not daily); one exception per batch after the crossing; 10.47 two recovery options give two rows; 10.50 valueGetter crash.
Status: filled 2026-12-12 by the writer. Reading time 6 / 5 / 5 / 4 / 5 / 7 min.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (another iteration of the PI; company dashboard asked by the business plus user ideas) | p.311 | 10-1 · opening paragraph (สมมุติ coffee-shop payroll case) | taught |
| 10.1 Sprint planning: four components; company tables as blockers; work that can start early with only a foreign key | p.312 | 10-1 · h2 "สี่กล่อง กับงานที่ต้องเสร็จก่อน" | taught |
| Figure 10.1 Gantt (four groups: company info, company limits, third-party API alerts, regulatory FDIC logo / PAYROLL batches; Aug 28 - Sep 11 2024) | p.312 | 10-1 · same h2 (described in text, not redrawn; limits built in 10-6, alerts and regulatory group never built) | brief |
| 10.2 Company Information: business vs personal customers; batches not always from our customers; value-added service outside the ACH standard; originating files later; dummy data | p.313 | 10-1 · h2 "ลูกค้าบริษัทอยากเห็น batch ของตัวเอง" | taught |
| 10.2.1 Database design: tax_id_type / tax_id_number (SSN, EIN, ITIN), EIN default | p.313-314 | 10-1 · h2 "ตารางของบริษัท" + own figure (tables) | taught |
| Industry for reporting; logo as BYTEA vs S3/CDN | p.314 | 10-1 · same h2 | taught |
| Listing 10.1 company table; ach_company_id = batch header Company Identification, 10 positions, leading zeros | p.314 | 10-1 · same h2 (real: NUMERIC drops leading zeros) | taught |
| Custom types vs strings vs lookup table; Listing 10.2 ENUMs | p.315 | 10-1 · h3 "ENUM หรือตารางแยก" | taught |
| Listing 10.3 enum labels from pg_type/pg_enum (dropdown use) | p.315 | 10-1 · same h3 (real output, 5 labels) | taught |
| Listing 10.4 address_type and address table; PK (company_id, address_type) | p.315-316 | 10-1 · h3 "ที่อยู่กับเบอร์โทร" (real: one per type enforced) | taught |
| Listing 10.5 phone_type and phone table; PK; UNIQUE (phone_number, extension) | p.316 | 10-1 · same h3 (real: NULL extension lets a number repeat; enum unused) + figure | taught |
| 10.2.2 Mock data with generative AI: prompt; Elemental Resources; random EIN/DUNS | p.317 | 10-1 · h2 "ข้อมูลบริษัทปลอมไว้ทดลอง" (short quote, prompt not sent; our four fake companies labelled) | taught |
| Phil Collins and Hall and Oates hotlines | p.317 | 10-1 · same h2 | brief |
| Listing 10.6-10.7 SQL split into files, init.sql with \i | p.317-318 | 10-1 · same h2 | taught |
| Listing 10.8 DO block with saved_uuid; ChatGPT fills the template | p.318-319 | 10-1 · h3 "สคริปต์ใส่บริษัทที่รันไม่ผ่าน" (real errors, 0 rows, BYTEA text) | taught |
| 10.2.3 API design: Testcontainers instead of truncate; self-contained tests; Listing 10.9; mock client host | p.319-320 | 10-2 · h2 "เทสต์ที่เปิดฐานข้อมูลของตัวเอง" + own figure (real 3 passed 18 s, four notes) | taught |
| WOMM | p.320 | 10-2 · same h2 (gloss) | taught |
| Listing 10.10 IndustryType; Listing 10.11 CompanyOverviewRecord with logo regex | p.320-321 | 10-2 · h2 "API รายชื่อบริษัท" | taught |
| Listing 10.12 CompaniesSql (class_row vs dict_row); Listing 10.13 endpoint; bottom-up order | p.321-322 | 10-2 · same h2 (real JSON; real "relation companies does not exist") | taught |
| Listing 10.14 routers loop | p.322 | 10-2 · same h2 | taught |
| Validate more than 200; confidence to publish; CRUD left to the reader | p.322 | 10-2 · h3 "200 อย่างเดียวไม่พอ" (our five-name test; real bad-logo failure) | taught |
| 10.2.4 UI: Listing 10.15 nav button with Store icon | p.322-323 | 10-2 · h2 "หน้ารายการบริษัท" | taught |
| Listing 10.16 page (fetch, pass down) | p.323 | 10-2 · same h2 | taught |
| Listing 10.17 CompaniesListing: onRowClick, rowHeight, renderCell logo | p.323-324 | 10-2 · same h2 (any replaced) | taught |
| Listing 10.18 ImageBase64; wrapping as own component; a more general image component | p.324-325 | 10-2 · same h2 | taught |
| Figure 10.2 company list | p.325 | 10-2 · screenshot with pointers (ours, fake data); (phone-width toolbar note cut in the panel round) | taught |
| 10.3 Company dashboard: components could also be file-level | p.326 | 10-3 · h2 "ทางไปหน้า dashboard ของบริษัท" | taught |
| 10.3.1 Listing 10.19 folder structure; Listing 10.20 empty dashboard | p.326-327 | 10-3 · same h2 (params Promise, React.use) + own figure (four components and their APIs) | taught |
| 10.3.2 Listing 10.21 company ACH file scenario; ChatGPT for customer names | p.327 | 10-3 · h2 "ไฟล์ ACH ของบริษัทเราเอง" (our steps labelled) | taught |
| Name too long; Listing 10.22 truncate and pad; leave time for testing | p.327-328 | 10-3 · same h2 (real 99-char header, NotNullViolation, 26 x 94 after fix) | taught |
| Sidebar "To fix or not to fix?" | p.328 | 10-3 · expander (one-topic summary) | expander |
| 10.4 Company Information component: Listing 10.23 CompanyDetailRecord with lists | p.328-329 | 10-3 · h2 "บริษัทเดียว ได้กลับมาหลายแถว" | taught |
| Single query, duplicated fields, LEFT vs INNER JOIN reasons; Listing 10.24 | p.329-330 | 10-3 · same h2 (real 6 rows vs book's 5) + own figure (2 x 3) | taught |
| Listing 10.25 dedupe loop with dicts; KeyError | p.330-331 | 10-3 · same h2 (our None skip and 404) | taught |
| Listing 10.26 CTE + JSON_AGG; portability (MySQL) | p.331-332 | 10-3 · h3 "ให้ฐานข้อมูลรวมเป็น array ให้เลย" (three %s) | taught |
| Listing 10.27 ** unpacking | p.332 | 10-3 · same h3 (real: both ways agree, empty lists) | taught |
| Choosing: profiling, EXPLAIN ANALYZE, human factor | p.332 | 10-3 · same h3 | taught |
| Company Information form challenge | p.332-333 | 10-3 · h3 "ฟอร์มที่เล่มฝากไว้" + screenshot of our read-only card | brief |
| 10.5 Recent Batches: activity at a glance; header (5) + control (8); three steps; Figure 10.3 | p.333 | 10-4 · opening (สมมุติ call) + h2 "batch ของบริษัท ทำเป็นการค้นหา" | taught |
| 10.5.1 Search endpoint instead of /companies/{id}/batches; Listing 10.28 | p.333-334 | 10-4 · same h2 | taught |
| YAGNI knowingly broken; Listing 10.29 five branches; UUID from the URL | p.334 | 10-4 · same h2 (real search table; dot / 0 -> UUID branch -> 500) | taught |
| Shared selection; LEFT JOIN companies; COALESCE name; Listing 10.30; ON vs USING | p.335 | 10-4 · h2 "query ที่รับ batch ของคนที่ไม่ใช่ลูกค้า" (real varchar = numeric, LPAD fix, real JSON) | taught |
| BatchSearchResponse model (not elaborated in the book) | p.335 | 10-4 · same h2 (real JSON shows its fields) | brief |
| 10.5.2 Component fetches its own data vs passing down; customizable dashboards later | p.336 | 10-4 · h2 "ตาราง Recent Company Batches" | taught |
| Listing 10.31 RecentCompanyBatches: renderCell links, formatCurrency, getRowId | p.336-337 | 10-4 · same h2 (/batch/ link, no any) + screenshot | taught |
| Closing: support calls are about recent activity | p.337 | 10-4 · paragraph after the screenshot | brief |
| 10.6 Expected Files: schedule, alert when missing, payday example; file-name conventions; also for the bank; Figure 10.4; three steps | p.337-338 | 10-5 · opening (สมมุติ payday) + h2 "รู้ได้ยังไงว่าไฟล์มาแล้ว" | taught |
| 10.6.1 Listing 10.32 schedule_type and table; external job alternative; last_file_date maintained on upload | p.338-339 | 10-5 · h2 "ตารางของไฟล์ที่รอรับ" | taught |
| Listing 10.33 insert via SELECT by tax id (UUID assigned by DB) | p.339 | 10-5 · same h2 (our extra rows labelled) | taught |
| 10.6.2 Test first with Testcontainers (postgres only); CompanySearchSql; scope creep; Listing 10.34 | p.339-340 | 10-5 · h2 "ให้ query บอกว่ามาแล้วหรือยัง" | taught |
| Listing 10.35 next_file_date via INTERVAL; file_loaded; no date filter yet | p.340-341 | 10-5 · same h2 (real column-name error; real next-day re-check: tick stays) | taught |
| Listings 10.36-10.37 update on upload | p.341-342 | 10-5 · h2 "อัปเดตวันที่ตอนอัปโหลด" (typo told; real before/after and edge cases) + own timeline figure | taught |
| Weekends and holidays; Listing 10.38 Monday adjustment; holidays not handled; cleanup job | p.342-343 | 10-5 · h3 "วันหยุดสุดสัปดาห์" (real 7 weekdays; writes next date into last_file_date -> loaded false) | taught |
| 10.6.3 Listing 10.39 ExpectedFiles: ternary icons, dates | p.343-344 | 10-5 · h2 "กล่อง Expected Files" + screenshot | taught |
| Recap of the component's path | p.344 | 10-5 · closing paragraph | brief |
| 10.7 Company Limits: proactive monitoring; $10,000 vs $15,000 example; alert / accept / reject later; Figure 10.5; three steps | p.344 | 10-6 · opening + h2 "วงเงินต่อวันของบริษัท" | taught |
| 10.7.1 Listing 10.40 table; referential integrity; not every company has limits | p.345 | 10-6 · same h2 | taught |
| Compute totals instead of storing; Listing 10.41 exception code and recovery option | p.345 | 10-6 · same h2 (real duplicate-key error, 014 SUBST) | taught |
| Listing 10.42 limit seed | p.346 | 10-6 · same h2 (our Stellar row labelled) | taught |
| 10.7.2 What the API returns; where to write the exception (after file vs batch control) | p.346 | 10-6 · h2 "ตรวจตรงไหนของการแกะไฟล์" | taught |
| Listing 10.43 check at record type 8; first use of ach_batch_id | p.346-347 | 10-6 · same h2 (real: exceptions at 13 and 25) + own figure (records of the file) | taught |
| Listing 10.44 file_exceeds_company_limits (SELECT 1, is not None) | p.347-348 | 10-6 · same h2 | taught |
| Listing 10.45 totals, limits, flags; explicit flags for the UI | p.348-349 | 10-6 · h3 "ยอดของวัน ที่ไม่ใช่ของวัน" (real JSON; no date in query; 404 for no limits row) | taught |
| 10.7.3 Listing 10.46 red/green display | p.349-350 | 10-6 · h2 "แดงหรือเขียว" + screenshots (Elemental vs Stellar) | taught |
| Exceptions screen: existing exception flow; cannot tell the company; drop Code column | p.350 | 10-6 · h2 "exception ที่บอกได้ว่าเป็นของบริษัทไหน" + screenshot | taught |
| Detail modal instead of generic alert; Figure 10.6 | p.350 | 10-6 · same h2 + screenshot | taught |
| AchExceptionDetailsResponse: company name and recovery action; YAGNI and KISS | p.351 | 10-6 · same h2 | taught |
| Listing 10.47 LEFT JOINs to recovery options, batch header, companies | p.351 | 10-6 · same h2 (real detail JSON; two-recovery-rows note) | taught |
| Listings 10.48-10.49 ExceptionsModal: hide empty company name, None Provided; "intentionally left blank" | p.351-353 | 10-6 · same h2 | taught |
| Listing 10.50 Exceptions component changes | p.353 | 10-6 · same h2 (valueGetter kept as in ch8) | taught |
| Closing paragraph of 10.7 | p.353 | 10-6 · h2 "ปิดบทที่ 10" | brief |
| Summary | p.353-354 | 10-6 · h2 "ปิดบทที่ 10" + expander "สรุปบทที่ 10 แบบของผม" (re-added in the touch-up, same shape as chapter 9; the earlier one was cut for a false LEFT JOIN line) | brief |

## Key points per section (our words) and where they land

- Opener/10.1/10.2: business customers want batch-level views; batches may not be ours; tables are the blocker, some work can start early. -> 10-1 first two h2.
- 10.2.1: tax id type vs number; ach_company_id is the 10-digit batch-header field; ENUM vs lookup table and reading labels back; one address/phone per type; UNIQUE with NULL does not stop reuse. -> 10-1 h2 "ตารางของบริษัท" + figure.
- 10.2.2: mock data from a prompt (not sent here); split SQL files; the printed insert block fails and rolls back. -> 10-1 last h2.
- 10.2.3: Testcontainers gives each test file a fresh DB; the book's table names disagree; logo regex can break the whole list; test more than 200. -> 10-2 first two h2 + figure.
- 10.2.4: menu button, page fetches and component shows, onRowClick, ImageBase64 falls back to alt. -> 10-2 last h2 + screenshot.
- 10.3: dynamic route dashboard; four components and their APIs; company file needs name truncation. -> 10-3 first two h2 + figure.
- 10.4: two LEFT JOINs multiply rows; dedupe in Python or aggregate in SQL; choose by measuring and readability. -> 10-3 third h2 + figure + screenshot.
- 10.5: batches via a search endpoint; UUID branch catches anything unmatched (500 on names with dots/0); LEFT JOIN + COALESCE for non-customers; type-safe join. -> 10-4.
- 10.6: expected files by name and schedule; loaded = same date; update on upload; Monday shift writes the wrong column. -> 10-5 + timeline figure.
- 10.7: limits computed, not stored; check at batch control (one exception per batch from the crossing); totals not daily; red/green; exception modal with company and recovery. -> 10-6 + record figure + screenshots.
