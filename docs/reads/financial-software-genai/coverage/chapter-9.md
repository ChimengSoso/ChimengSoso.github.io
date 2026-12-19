# Coverage map · Build Financial Software with Generative AI · Chapter 9 "Searching and auditing"

Book pages p.281-310 (PDF pages 301-330; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-9-1` (opener + 9.1-9.2.2, ตอนที่ 40), `chapter-9-2` (9.2.3-9.2.4, ตอนที่ 41), `chapter-9-3` (9.3-9.4, ตอนที่ 42), `chapter-9-4` (9.5-9.5.3 + Summary, ตอนที่ 43).
Runs: SCRATCH fin9/run-notes/run.md (runner, 2026-12-12): Windows 11, Python 3.13, FastAPI 0.166.0, Starlette 1.10.0, Pydantic 2.14.4, psycopg 3.3.10, pytest 9.2.0, pytest-bdd 9.0.1, Playwright 1.66 (Python) on installed Edge headless, Next.js 16.5.0, React 19.3.1, MUI 9.6, @mui/x-data-grid 9.19, PostgreSQL in Docker (compose project `fin9`). Totals: 61 API tests pass, 1 Playwright test passes.
Not run: listing 9.1 (PlantUML), listings 9.24-9.25 (shown by the book as the way not taken), the printed valueGetter of 9.31/9.34 (crash already shown in ch8), `next build`.
Reconstructions (said in each episode): `get_row_count_of_1`, `get_all_log_records` (newest first), `AuditModal`, `convertDateFormat`, Method/Status columns, menu entries in our shared shell, seven search edge-case tests, eight middleware tests.
Book text issues told plainly: 9.2 "between 100 and 100" gives 100.00 with our generator (unit unknown in the book); 9.4 Then step hard-codes `== 1`; 9.5 stub gives TypeError rather than a clean red; 9.6 Config example keys not the model's; 9.11 table name `ach_entry_ppd_details` (ours `ach_entry_ppd`); 9.15 batch link `/batchDetails/` vs our route; 9.16 Button lacks the id 9.19 needs; 9.20 lacks `http_response`; 9.21 relative URL rejected by AnyUrl; 9.22 url validator does not leave a string (9.23's str() does); 9.26 breaks TestClient (`testclient` host) and returns 500 for URLs over 255 chars; 9.31 and 9.34 identical.
Status: filled 2026-12-12 by the writer; updated 2026-12-12 by the fixer after the panel. Reading time 9 / 6 / 7 / 7 min (fixer, Thai chars of the rendered body incl. quiz / 1050).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (feedback after ch8; search for complaints; audit for engagement, user tracking later) | p.281 | 9-1 · opening paragraph | taught |
| 9.1 Sprint planning: user story format, search story example, acceptance criteria | p.282 | 9-1 · h2 "แผนของรอบนี้" | taught |
| Gantt for stakeholders outside the team; Listing 9.1 (groups, backslash continuation); Figure 9.1 | p.282-283 | 9-1 · same h2 + listing excerpt (not run) + figure "(ปรับจากรูป 9.1)" | taught |
| 9.2 Searching ACH transactions: which file / when; utility payment case; names and amounts; six-year retention, other search mechanisms | p.283-284 | 9-1 · h2 "ลูกค้าโทรมาถามว่าเงินไปไหน" | taught |
| 9.2.1 BDD: own file per feature; Listing 9.2 Sally Saver scenario | p.284 | 9-1 · h2 "ไฟล์ของ Sally Saver ไว้ให้เทสต์ค้น" (real 100.00 vs 1.00, routing 003) | taught |
| Design questions (one box vs fields, mutually exclusive, AND/OR); server decides | p.284-285 | 9-1 · same h2 (list) | taught |
| Listings 9.3-9.4 scenario and steps; expected 404 | p.285 | 9-1 · same h2 + own figure (scenario -> step -> URL -> SQL -> JSON -> Then) | taught |
| 9.2.2 Search API: single criteria param; alternatives (split fields, keyword syntax); GET vs POST and logs; no wrong answer | p.286 | 9-1 · h2 "จาก 404 จนเทสต์ผ่าน" (สมมุติ account-number case) | taught |
| Listing 9.5 stub endpoint | p.286 | 9-1 · same h2 (real 404 -> TypeError -> pass) | taught |
| Listing 9.6 TransactionSearchResponse (fields, Decimal, Config example) | p.286-288 | 9-1 · same h2 (real JSON); Config example keys in expander | taught |
| Listing 9.7 get_transactions: three cases, two regexes, walrus, groups() | p.288 | 9-1 · h2 "เซิร์ฟเวอร์เดาว่าเราค้นอะไร" + own figure | taught |
| Regex breakdown (raw string, ^ $, \d +, \., {2}, \s, capture groups); AI tools help read regex; Mertz book | p.289 | 9-1 · same h2 (walked through on "1.00"); AI tools + Mertz book in expander | taught |
| Listings 9.8-9.10 exact amount, BETWEEN, ILIKE; DB differences (MySQL LIKE, Oracle UPPER); % wildcard ideas | p.289-290 | 9-1 · same h2 (real 7 edge-case tests) | taught |
| Listing 9.11 shared SELECT with joins and aliases | p.290-291 | 9-1 · same h2 (table name SUBST told) | taught |
| 9.2.3 UI search page: Listing 9.12 nav button; 404; Listing 9.13 stub page | p.291-292 | 9-2 · h2 "ปุ่มใหม่ในเมนู กับหน้าว่าง ๆ" | taught |
| Hardest part is layout; data object, component, page pattern; Listing 9.14 interface | p.292 | 9-2 · h2 "สามชิ้นของหน้าค้นหา" | taught |
| Listing 9.15 results component: renderCell links, getRowId with entry_id | p.293 | 9-2 · same h2 + screenshot + h3 "ลิงก์ Jump to batch ที่ไปไม่ถึง" (real 404/200) | taught |
| Listing 9.16 search page: state, onChange, handleSearch with axios | p.294 | 9-2 · same h2 + range screenshot | taught |
| 9.2.4 Integration testing: six steps | p.295 | 9-2 · h2 "เทสต์ตั้งแต่ฐานข้อมูลถึงหน้าจอด้วย Playwright" + own figure | taught |
| Listing 9.17 fixtures (session browser, function page, headless False for debugging) | p.295 | 9-2 · same h2 (list) | taught |
| Listing 9.18 autouse fixture: truncate, parse Sally file | p.295-296 | 9-2 · same h2 (throw-away DB warning) | taught |
| Listing 9.19 Playwright test | p.296 | 9-2 · same h2 + h3 "ปุ่มที่ไม่มี id" (real TimeoutError, then pass in 54 s) | taught |
| 9.3 Auditing: CIS audit log management; collect first, then monitor/review/alert; misleading old error story; baseline; COTS tools | p.297 | 9-3 · opening + h2 "เก็บก่อน แล้วต้องมีคนดู" | taught |
| 9.3.1 Database design: Listing 9.20; INET and `<<` range query | p.297-298 | 9-3 · h2 "ตาราง audit_log" (book's range 192.168.1.0/24 said to be the book's example; missing column shown in the next h2) | taught |
| 9.3.2 TDD vs BDD for audit (who uses the log); Listing 9.21 unit test; user_id empty | p.298-299 | 9-3 · h2 "เทสต์ก่อน: เขียนแล้วอ่านกลับ" (real runs in order: AnyUrl error, then UndefinedColumn, then pass) | taught |
| Listing 9.22 AuditLogRecord: IPvAnyNetwork, AnyUrl, url validator, cognitive load | p.299 | 9-3 · same h2 (real: mode="before" leaves url an AnyUrl; the str() in 9.23 does the work) | taught |
| Listing 9.23 AuditLog class (RETURNING, no "Sql" in the name) | p.300 | 9-3 · same h2 | taught |
| 9.3.3 Auditing logic: Listings 9.24-9.25 manual calls, boilerplate | p.300-301 | 9-3 · h2 "ให้ middleware จดทุกคำขอ" (9.25 excerpt, not run) | taught |
| 9.4 Middleware: Listing 9.26; nginx alternative | p.301-302 | 9-3 · same h2 + own figure (layers, preflight, write after response; real runs) | taught |
| Is a message redundant; extract-time interpretation; Listing 9.27 decorator; Listing 9.28 endpoint with request | p.302-303 | 9-3 · h2 "ข้อความของแต่ละ endpoint" (real 8 requests -> rows) | taught |
| OpenTelemetry, OpenTracing, Prometheus | p.303 | 9-3 · same h2 | brief |
| (our runs) TestClient host, 500 on long URL, search text in audit URL | after p.303 | 9-3 · h2 "ตัวจดที่ทำให้คำขอพัง" | taught (ours, labelled) |
| 9.5 Viewing the audit log; 9.5.1 Listing 9.29 page | p.303-304 | 9-4 · h2 "หน้า Audit Log" | taught |
| Listing 9.30 interface; matching API names vs abstraction layer (created_at / created_on) | p.304 | 9-4 · same h2 | taught |
| 9.5.2 Pages fetch, components present; duplication early | p.304 | 9-4 · h2 "ตาราง audit" | taught |
| Listing 9.31 AuditRecords (and identical 9.34) | p.304-305, 307-308 | 9-4 · same h2 + screenshot (our columns, MUI X 9 form); 9.31 = 9.34 in expander | taught |
| Listing 9.32 stripSubnet; CIDR; /32 from IPvAnyNetwork; design decisions flow downstream; business hides /32 | p.306-307 | 9-4 · h2 "/32 มาจากไหน" + own figure (field trace, IP chain) | taught |
| Listing 9.33 IPvAnyAddress vs IPvAnyNetwork tests | p.306-307 | 9-4 · same h2 (real 4 passed + raw row vs JSON) | taught |
| AuditModal: whole record already present vs ch8 NPI call; watching NPI requests | p.307 | 9-4 · h2 "กล่องรายละเอียดของแถว" + screenshot (AuditModal ours) | taught |
| 9.5.3 Listing 9.35 audit router in its own file | p.308-309 | 9-4 · h2 "API ของ audit" | taught |
| Listing 9.36 include_router, first change to main.py; future business-scenario logging | p.309 | 9-4 · same h2 | taught |
| Summary | p.309-310 | 9-4 · h2 "ปิดบทที่ 9" + expander "สรุปบทที่ 9 แบบของผม" | expander |

## Key points per section (our words) and where they land

- Opener/9.1: two asks (search for customer calls, audit of usage); same story format; Gantt for outsiders. -> 9-1 first h2 + figure.
- 9.2: answer "which file, when"; live query is only a start given six-year retention. -> 9-1 second h2.
- 9.2.1: own test file; one search box, server decides; scenario -> step -> URL. -> 9-1 third h2 + figure.
- 9.2.2: GET leaves search text in logs; red to green in small steps; response with ids; two regexes decide amount/range/name; BETWEEN, ILIKE and its limits. -> 9-1 fourth and fifth h2 + figure.
- 9.2.3: door first (button, stub), then interface / component / page; getRowId; links must match real routes. -> 9-2 first two h2 + screenshots.
- 9.2.4: end-to-end test in six steps; fixtures and their scope; truncating fixture means throw-away DB; printed test needs an id on the button. -> 9-2 last h2 + figure.
- 9.3: logs need a baseline and someone watching; INET; every column the code writes must exist; TDD because developers use the log. -> 9-3 first three h2.
- 9.4: middleware writes once for all requests, after the response; message via decorator and request.state; a strict logger can break requests and stores search text. -> 9-3 last three h2 + figure.
- 9.5: page fetches, component shows; mapping layer pays off later; /32 is CIDR from IPvAnyNetwork, a downstream effect; modal shows what is already there; router in its own file. -> 9-4.
