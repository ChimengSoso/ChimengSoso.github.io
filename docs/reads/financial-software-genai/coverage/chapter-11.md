# Coverage map · Build Financial Software with Generative AI · Chapter 11 "International ACH transactions and OFAC scanning"

Book pages p.355-392 (PDF pages 375-412; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-11-1` (opener + 11.1-11.3, ตอนที่ 50), `chapter-11-2` (11.3.1-11.4, ตอนที่ 51), `chapter-11-3` (11.5, ตอนที่ 52), `chapter-11-4` (11.6-11.7.1, ตอนที่ 53), `chapter-11-5` (11.7.2, ตอนที่ 54), `chapter-11-6` (11.8-Summary, ตอนที่ 55). Planned 6, kept 6 (the 11.3 generator moved into 11-1 and 11.8.1's "3 matches" result is shown in 11-5 next to the query).
Runs: SCRATCH fin11/run-notes/run.md (runner, 2026-12-18): Windows 11, Python 3.13, FastAPI 0.166.0, Pydantic 2.14.4, psycopg 3.3.10, pytest 9.2.0, pytest-bdd 9.0.1, PostgreSQL 19.0 in Docker (compose project `fin11`, fuzzystrmatch 1.2), Next.js 16.5.0, MUI 9, MUI X DataGrid. Totals: 142 API tests pass (31 new), also on a fresh database.
Not run: PlantUML Gantt of figure 11.1; Copilot of p.369 (nothing sent to any AI service); the real SDN XML and the online search tool (book's made-up seed only); per-record unit tests for 710, 711, 713-716 (covered by whole-file tests); optional addenda 717/718; the red run of listing 11.13; persisting scans, scanning at load time and file status (11.9.3, described only); timing the scan.
Reconstructions (said in each episode): create_iat_entry_and_addenda, the "between 1 and 1" gift scenario, bank names and IBAN-like account, tables for IAT entry and addenda 710/711/713-716, setup_iat_addenda_test, exception codes 015-019, test files (iat-two-batches, mixed-ppd-iat, iat-out-of-order, ccd-foodyum, ofac_elemental_resources, ofac_variants, iat-ofac), the PPD CTE of 11.28, seven extra OFAC API tests, SDN Name/Alias/Customer columns, the OFAC Scanning menu item, read_ofac_scan name, /batch/ route.
Book text issues told plainly: 11.1 literals give a 104-char header; 11.2 "between 100 and 100" gives $100.00; Wiliams vs Williams; table names `_712_records` vs `_10_details` (and PPD names in 11.12/11.25); 11.9 INSERT misses record_type_code; 11.5 expects Literal["7"]; 11.8 Literal as default value (no check); truncate_all wipes the OFAC seed unless excluded; 11.6 resets expected types after 712; first expected addenda type not printed; expected_record_types never checked; 11.14 rejects every SEC code but IAT/PPD (CCD file 66 exceptions); 11.18 file id = type 7 id (ForeignKeyViolation) and "Return"; 53 to 45 lines not checkable (ours 31/30); test file name typo pdd; 11.19 COALESCE varchar/numeric and ORDER BY missing column; 11.21 LPAD shows first four; 11.27 missing comma; LEVENSHTEIN case-sensitive (CASH STEELER 18.2); alias str vs string | null; countries table never scanned.
Status: filled 2026-12-18 by the writer. Reading time 4 / 5 / 5 / 5 / 5 / 6 min.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: last sprint of the PI; IAT; restrictions and sanctions; OFAC SDN list | p.355 | 11-1 · opening paragraph; SDN taught in 11-4 · h2 "OFAC และรายชื่อ SDN" | taught |
| 11.1 Sprint planning: bank avoided international risk; bigger business customers need it; new tables, parsing, scanning | p.356 | 11-1 · opening paragraph + h2 "sprint สุดท้ายของรอบ" | taught |
| Figure 11.1 Gantt (four groups, 11-25 Sep 2024); timeline helps stakeholders | p.356 | 11-1 · h2 "sprint สุดท้ายของรอบ" (described, not redrawn) | brief |
| 11.2 International ACH transactions: PPD so far; ACH domestic since the 1970s; IAT since 2009; 94-character limit drives the layout | p.357 | 11-1 · h3 "ทำไมต้องยาวถึงเจ็ดบรรทัด" | taught |
| 11.2.1 IAT batches overview: Elena Santiago gift $1.00, Iberia Global Bank to Futuristic FinTech; Figures 11.2-11.3 | p.357-358 | 11-1 · h2 "ของขวัญ 1 ดอลลาร์จากบิลเบา" (our real generated lines) + own figure (batch line by line) | taught |
| Figure 11.4 batch header: IAT, GIFT, FF3 (fixed-to-fixed, reference indicator 3), USDUSD | p.357-358 | 11-1 · same h2 (gloss FX indicator, ISO currency code) | taught |
| Figure 11.5 entry: 0007 addenda, amount $1.00 | p.357-358 | 11-1 · same h2 (IBAN gloss) | taught |
| 7 to 12 addenda; indicator always 1; seven mandatory 710-716 and what each holds | p.359 | 11-1 · h3 "ทำไมต้องยาวถึงเจ็ดบรรทัด" + own figure | taught |
| 11.3 Creating IAT batches: need a file first; Nacha guides; SEC code drives create_batch_header; hardcode first | p.359 | 11-1 · h2 "ให้ตัวสร้างไฟล์ทำ batch IAT" | taught |
| Listing 11.1 IAT batch header in the generator | p.359-360 | 11-1 · same h2 (real: 104 chars, exception 001, NotNullViolation) + own figure (field widths) | taught |
| Entry and addenda method (not printed); generator over 500 lines, refactor candidate | p.360 | 11-1 · same h2 (ours labelled) | taught |
| Listing 11.2 scenario "Create an ACH for IAT"; grammar generic enough | p.360-361 | 11-1 · same h2 (real 12 lines; $100.00 vs $1.00; Wiliams spelling) | taught |
| 11.3.1 Database changes: nine tables; unparsed layer unchanged (no new record types); async later | p.361 | 11-2 · h2 "เก้าตาราง ที่ไม่แตะตารางเดิม" + own figure (tables and FKs) | taught |
| Listing 11.3 ach_iat_batch_headers; FK to type 5; VARCHAR first, NUMERIC/DATE later | p.361-362 | 11-2 · same h2 (runs as printed) | taught |
| Naming the 712 table; three complaints; consistency and standards; _details / _records / prefix rule | p.362-363 | 11-2 · h2 "ตั้งชื่อตารางให้เหมือนกันทุกตัว" (real: book's own names collide, view) | taught |
| Delimited fields inside fixed fields (* and \); 6 record fields vs 7 table fields; each 35 wide | p.363 | 11-2 · h2 "ช่องที่มีตัวคั่นอยู่ข้างใน" (delimiter gloss) | taught |
| Listing 11.4 ach_iat_addenda_712_records, default 12 | p.363 | 11-2 · same h2 | taught |
| 11.4 IAT record parsing: Listing 11.5 unit test; setup helper; verify expected values independently | p.363-364 | 11-2 · h2 "เทสต์ก่อน แล้วค่อยเขียนตัวแกะ" | taught |
| Listing 11.6 _parse_iat_addenda_712; expected_record_types | p.365 | 11-2 · h3 "ตัวแกะสามชั้น" (reset-after-712 discussed in 11-3) | taught |
| AchRecordProcessor centralises parsing; testable alone; no own unit test for now | p.365 | 11-2 · same h3 | taught |
| Listing 11.7 regex parse of city/state and country/postal | p.365-366 | 11-2 · same h3 + own figure (parse path) | taught |
| Listing 11.8 schema with Literal defaults | p.366 | 11-2 · same h3 (Literal gloss; no check) | taught |
| Listing 11.9 insert SQL; "the rest of the methods" | p.366-367 | 11-2 · h3 "เทสต์ที่ล้มสองรอบ" (real two failures; truncate_all wiped the seed) | taught |
| Sidebar "Unit testing IAT challenge": repeat for every record; start with parser-only tests | p.367 | 11-2 · h3 "ทำแบบเดียวกันกับทุกบรรทัด" | brief |
| 11.5 IAT file processing: pieces not in the POST flow yet; goals (PPD still works, addenda present, in order) | p.367-368 | 11-3 · opening paragraph | taught |
| 11.5.1 Unit testing: regression; test_loading_pdd_files; Listing 11.10 counts per table | p.368-369 | 11-3 · h2 "เทสต์ของ PPD มาก่อนแก้ตัวแกะ" | taught |
| Copy-paste and Copilot; test code first-class | p.369 | 11-3 · same h2 (Copilot, first-class citizen glosses) | taught |
| Listing 11.11 refactor (one query, dict_row, one dict compare); 53 to 45 lines; mentor anecdote | p.369-370 | 11-3 · same h2 (ours 31/30; gain is shape) | taught |
| Listing 11.12 parsed PPD counts; happy and unhappy paths (chapter 2) | p.370-371 | 11-3 · h3 "นับตารางที่แกะแล้วด้วย" (our PPD table names) | taught |
| Listing 11.13 parsed IAT counts (12 tables); fails until parser updated | p.371-372 | 11-3 · same h3 (red run not reproduced; file name typo) | taught |
| 11.5.2 Updating file processing: batch_type; Listing 11.14 if/elif/else on SEC code | p.372 | 11-3 · h2 "จำชนิดของ batch ไว้ใช้กับบรรทัดถัดไป" (real CCD 66 exceptions; codes 015-019 ours) | taught |
| Listing 11.15 entry branch; unparsed always written | p.372-373 | 11-3 · same h2 | taught |
| expected_addenda_type; Listing 11.16 (710 then 11); Listing 11.17 reset after 716 (optional addenda) | p.373-374 | 11-3 · h2 "addenda ต้องมาตามลำดับ" (first "10" not printed; 11.6 inconsistency; expected_record_types unchecked) | taught |
| Listing 11.18 umbrella addenda parser; two exception kinds | p.374-375 | 11-3 · same h2 (real FK violation, Return; fixed run: 3 exceptions, 714-716 unparsed) + own figure | taught |
| Closing: files with IAT and PPD batches parse | p.375 | 11-3 · h3 "ผลของการโหลดไฟล์จริง" (real counts, 11 passed) | taught |
| 11.6 Effects on the dashboard: business decision; IAT and PPD in one file allowed | p.375 | 11-4 · h2 "batch ของ IAT บนหน้าไฟล์" | taught |
| 11.6.1 get_batches: type 5 id in one header table; LEFT JOIN + COALESCE; NOT NULL assumption; Listing 11.19 | p.375-376 | 11-4 · same h2 (real two errors, fixed JSON; company_id = ODFI) + screenshot | taught |
| 11.6.2 Batch entries: Listing 11.20 split into _get_ppd_entries / _get_iat_entries | p.376-377 | 11-4 · h2 "entry ของ batch IAT" | taught |
| Listing 11.21 IAT entries query: name from 710; addenda counted for later validation; masked account | p.377 | 11-4 · same h2 (real LPAD shows ES91; RIGHT fix) + screenshot | taught |
| Closing: dashboard choice is the business's; compliance is not negotiable | p.377 | 11-4 · paragraph before h2 "OFAC และรายชื่อ SDN" | brief |
| 11.7 OFAC scanning: PATRIOT Act, KYC, SDN list (people, companies, ships/planes); other lists and countries; fines link | p.378 | 11-4 · h2 "OFAC และรายชื่อ SDN" (glosses) | taught |
| Third-party scanners exist; build a basic one; ML/AI opportunity | p.378 | 11-4 · same h2 | brief |
| 11.7.1 XML download and online search tool; made-up names and countries; Listing 11.22 tables | p.378-379 | 11-4 · h2 "รายชื่อปลอมสำหรับทดลอง" | taught |
| Listing 11.23 seed; truncate_all exclusion | p.379 | 11-4 · same h2 (real wipe in 11-2; countries table never scanned) + expander (name puns) | taught |
| 11.7.2 Scanning: all loaded files on every click; impractical later | p.379-380 | 11-5 · h2 "เครื่องมือสำหรับชื่อที่ไม่ตรงเป๊ะ" | taught |
| ILIKE so far; Listing 11.24 fuzzystrmatch (Soundex, Metaphone, Levenshtein); misspelt or altered names; also at account opening and periodic scans | p.380 | 11-5 · same h2 (Postgres 19, DM needs 16+) | taught |
| Listing 11.25 PPD names CTE: DISTINCT, REPLACE, REGEXP_REPLACE option | p.380-381 | 11-5 · h2 "เก็บชื่อจากไฟล์ เก็บชื่อจากรายชื่อ" | taught |
| Listing 11.26 IAT names CTE from 710, renamed column | p.381 | 11-5 · same h2 | taught |
| Listing 11.27 SDN names CTE; CONCAT_WS skips NULL vs CONCAT double space | p.381-382 | 11-5 · same h2 (real missing comma; PPD table name) | taught |
| LEVENSHTEIN distance to 0-100 score | p.382 | 11-5 · h2 "วัดว่าชื่อสองชื่อใกล้กันแค่ไหน" + own figure (worked 91.7) | taught |
| DAITCH_MOKOTOFF phonetic match; other algorithms; production needs alias, address to cut false positives | p.382 | 11-5 · same h2 + h3 "ของจริงต้องมีมากกว่าชื่อ" | taught |
| Listing 11.28 similarity CTE, CROSS JOIN | p.382-383 | 11-5 · same h2 (PPD twin ours) | taught |
| Listing 11.29 UNION ALL; Listing 11.30 filter, ROW_NUMBER; clarity over speed | p.383 | 11-5 · h3 "รวมผล แล้วกรอง" + own figure (CTE pipeline) | taught |
| 11.8 API: same pattern, test first | p.383 | 11-6 · h2 "เทสต์ก่อน: ต้องได้สามแถว" | taught |
| 11.8.1 Listing 11.31 test: load ofac_elemental_resources.ach, expect 3 | p.384 | 11-6 · same h2 (3 rows shown in 11-5 h2 "ผลจริง"; 8 tests pass) | taught |
| 11.8.2 Listing 11.32 bare endpoint; Listing 11.33 full endpoint with docs and log message | p.385 | 11-6 · h2 "endpoint ที่คืน list ว่างก่อน" (read_ofac_scan; route order) | taught |
| 11.8.3 Listing 11.34 OfacScanResults; score may become a richer score | p.385-386 | 11-6 · same h2 (alias str vs null) | taught |
| Listing 11.35 OfacSql with class_row; deepen the test later | p.386-387 | 11-6 · same h2 + h2 "เทสต์ก่อน" (our seven tests) | taught |
| 11.9 User interface: page fetches, component displays; Figure 11.6 report | p.387 | 11-6 · h2 "หน้า OFAC" + screenshot | taught |
| 11.9.1 Listing 11.36 page; placeholder pages optional; boilerplate | p.387-388 | 11-6 · same h2 (boilerplate gloss) | taught |
| 11.9.2 OfacResponse via generative AI (Pydantic from DDL, TS from Pydantic); Listing 11.37 | p.388-389 | 11-6 · same h2 (we typed it; no AI service used) | taught |
| Listing 11.38 OfacRecords DataGrid: links, Math.floor score, green ticks | p.389-390 | 11-6 · same h2 (columns ours, /batch/ route; floor 91.7 -> 91; phone width) + screenshots | taught |
| 11.9.3 OFAC results: scan on every page load (15,000+ SDN entries, 31 billion ACH payments a year, many users) | p.390 | 11-6 · h2 "สามเรื่องที่ยังเอาไปใช้จริงไม่ได้" | taught |
| No saved or exported results; lists change; compliance proof | p.390 | 11-6 · same h2 | taught |
| Scan at load time and periodically; archive in cold storage; file status and async | p.391 | 11-6 · same h2 (cold storage gloss) | taught |
| Closing paragraph: challenges as opportunities; chapter recap | p.391 | 11-6 · same h2 + h2 "ปิดบทที่ 11" | brief |
| Summary (11 bullets) | p.391-392 | 11-6 · h2 "ปิดบทที่ 11" (topic lines) + expander "สรุปบทที่ 11 แบบของผม" | brief |

Key points per section (our words) and where they land:
- 11.1-11.2: the bank now needs international payments for big customers; IAT must still fit 94 characters, so data spreads over seven mandatory addenda (11-1).
- 11.3: the generator branches on SEC code; printed literals overflow to 104 (11-1).
- 11.3.1: only the parsed layer grows (nine tables); naming needs one standard, and the book itself breaks it (11-2).
- 11.4: test with independently derived expected values; parser in its own class; printed test fails twice (11-2).
- 11.5: regression tests first; refactor tests for shape; batch_type routes every record; order enforced by one expected value, so one swap cascades (11-3).
- 11.6: LEFT JOIN + COALESCE fits IAT into old components; IAT has no company name; LPAD masks the wrong end (11-4).
- 11.7: sanctions are law; the book uses a fake list; edit distance and sound codes catch what ILIKE cannot; case breaks the score but not the sound (11-4, 11-5).
- 11.8-11.9: test-first API, shallow test admitted; DataGrid page; live scan, no saved results, production scans on load and archives (11-6).
