# Coverage map · Build Financial Software with Generative AI · Chapter 7 "Our minimum viable product"

Book pages p.194-236 (PDF pages 214-256; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-7-1` (opener + 7.1-7.3 to listing 7.4, ตอนที่ 29), `chapter-7-2` (7.3 listing 7.5 to 7.3.1, ตอนที่ 30), `chapter-7-3` (7.4-7.4.2, ตอนที่ 31), `chapter-7-4` (7.4.3-7.6, ตอนที่ 32), `chapter-7-5` (7.7-7.8, ตอนที่ 33), `chapter-7-6` (7.9-7.10.1 + Summary, ตอนที่ 34).
Runs: SCRATCH fin7/run-notes/run.md (runner, 2026-12-10): Windows 11, Python 3.13.9, FastAPI 0.166.0, Pydantic 2.14.4, psycopg 3.3.10, pytest 9.2.0, pytest-bdd 9.0.1, pylint 4.2.0, pytest-playwright 0.10.0 on installed Edge, Next.js 16.5.0, next-auth 5.0.0-beta.32, nginx 1.31.10, PostgreSQL in Docker; compose project `fin7`, loopback ports API 22001, dashboard 22300 (host) / 22400 (container), nginx 22443 / 22080, Postgres 22432. Writer run: Decimal('0.1') vs Decimal(0.1) (SCRATCH fin7/writer-runs.md).
Not run: listing 7.48 (headless=False opens a window), the book's exact 443:443 / 80:80 nginx ports (we used 22443 / 22080), the Authorize button flow of figure 7.11 (plain `Header(...)` gives none), INNER vs LEFT JOIN, the Decimal vs str `string_type` error, Postman, `playwright install` (installed Edge used), certbot; no prompt sent to any AI service.
Reconstructions (said in each episode): the authenticate server action and the login page body (only fragments printed), the logo (own drawing), the batch query and the reshaping fix for 7.24, most of the file generator steps, the sample ACH files and their numbers, the AlertMessage dialog.
Book text issues told plainly: 7.15 query string lacks the `f` prefix; table 7.19 says batch control is type 5 (it is type 8); 7.24 groups by `company_id` but the API sends `company_name`; 7.37 hardcodes block count and entry hash (and prints "return return"); the Authorize button needs a security scheme the listings do not declare; the `else if (isLoggedIn)` branch of 7.39 never runs with matcher `/uploads`; the port-80 redirect hardcodes `:443`. nginx `Host $host` is reported only for our non-443 port, with the note that 443:443 probably works (untested).
Environment findings: middleware.ts deprecated in favour of proxy on Next 16 (still works); VARCHAR to NUMERIC needs `USING ... / 100`; spaces inside an amount break `::numeric`; pylint plugin flagged our own dotted module names; `secret_token` appears in the built browser JS; self-signed cert has no subjectAltName; `Host $host` behind a non-443 port breaks Server Actions login (fixed with `$http_host` + X-Forwarded-Host); a Pydantic 500 carries no CORS header; Next 16 slug clash message differs from the book; `wait_for_selector(visible)` returns during the MUI fade-in; teardown of the TLS run took 67.68 s of 75.84 s (cause unknown).
Status: filled 2026-12-10 by the writer; panel fixes 2026-12-11 (fixer: section titles as printed, Table 7.1 / opener / bells-and-whistles rows, Summary row). Reading time 5 / 4 / 5 / 6 / 6 / 6 min.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (spikes done, now combine into an MVP; line of business wants to see it; three minimum features: upload, parse/store, view) | p.194 | 7-1 · opening + h2 "MVP คือของเล็กที่สุดที่ยังเรียนรู้จากลูกค้าได้" | taught |
| 7.1 Which minimum are we talking about?: smallest product to learn from users; not low quality; validated learning; Ries quote | p.195 | 7-1 · same h2 (short quote with page) | taught |
| Product shelved because basic concerns or the run environment were missed (anecdote) | p.195-196 | 7-1 · same h2 | brief |
| MLP / MMP / MMF vs MVP; Table 7.1 (purpose and success measure of each) | p.195-196 | 7-1 · same h2 + figure "(ปรับจากตาราง 7.1)" | taught |
| Bells and whistles wait; scope creep | p.216, p.233 | 7-4 · h2 "อัปโหลดจากหน้า dashboard" (scope creep) + 7-6 · h2 "ปิด MVP" | brief |
| 7.2 Preparing for the MVP: pieces from earlier sprints; Figure 7.1 | p.196-197 | 7-1 · h2 "ชิ้นส่วนที่มีอยู่แล้ว" + own figure | taught |
| 7.3 Building out the /files APIs: hook the table to the real API; Listings 7.1-7.2; Figures 7.2-7.3 NaN | p.197-198 | 7-1 · h2 "ต่อสายครั้งแรก ได้ NaN" + screenshot | taught |
| Square peg, round hole: UI reads fields the API never sends | p.198 | 7-1 · same h2 | taught |
| Amounts as strings vs numerics; Listing 7.3 NUMERIC(12,2); Listing 7.4 parser change | p.198-199 | 7-1 · h2 "ยอดเงินควรเก็บเป็นข้อความ หรือเป็นตัวเลข" + own figure | taught |
| Our run: USING /100 migration, 100x from the old parser, spaces test, Decimal from text | (run) | 7-1 · same h2 | taught (ours) |
| Is converting worth it during an MVP | p.199 | 7-1 · h3 "คุ้มไหมที่จะเปลี่ยนตอนทำ MVP" | taught |
| Listings 7.5-7.6 split schemas api/database; separation of concerns; Field title/description/ge | p.199-201 | 7-2 · h2 "แยก schema ของ API ออกจากของฐานข้อมูล" | taught |
| Listing 7.7 query to type 9 totals (JOIN USING, aliases); Listing 7.8 route; Figure 7.4 docs | p.201-202 | 7-2 · h2 "ดึงยอดเงินจาก type 9 และเขียนเอกสารให้ route" + Swagger screenshot + real JSON | taught |
| Listings 7.9-7.10 response interface + map to UI interface; abstraction layer; Figure 7.5 | p.202-204 | 7-2 · h2 "หน้าจอรับคำตอบผ่านชั้นแปลงชื่อ" + dashboard screenshot | taught |
| 7.3.1 Testing /files with BDD: Listings 7.11-7.14 feature, steps, fixtures; tests as first-class citizens | p.204-207 | 7-2 · h2 "เทสต์ /files แบบ BDD" (our numbers, 7 passed) | taught |
| 7.4 ACH batches APIs: endpoint found from UI work | p.207 | 7-3 · h2 "endpoint ที่เกิดจากฝั่งหน้าจอ" | taught |
| 7.4.1 TDD: Listings 7.15-7.17 (404, hardcoded, real); missing f | p.207-208 | 7-3 · h2 "เขียนเทสต์ก่อน แล้วให้มันล้ม" + own figure | taught |
| Listings 7.18-7.20 AchBatchesResponse, table 7.19 (type 5 vs 8), get_batches; Figure 7.6 | p.208-211 | 7-3 · h2 "หน้าตาของคำตอบ batch" (real Foodyum JSON) | taught |
| DB as source of truth; Listing 7.21 pylint plugin | p.211-212 | 7-3 · h2 "ฐานข้อมูลเป็นแหล่งความจริง และ pylint plugin" (our run) | taught |
| 7.4.2 UI: Listings 7.22-7.25 flat API reshaped by company; decimal.js add | p.213-215 | 7-3 · h2 "หน้า batch บนข้อมูลจริง" + own figure + screenshot (7.24 key issue) | taught |
| 7.4.3 Uploading: Listings 7.26-7.28 uploadFile, FormData, hidden input + ref; scope creep | p.215-217 | 7-4 · h2 "อัปโหลดจากหน้า dashboard" + screenshot | taught |
| 7.5 Putting the puzzle together (whole stack in Docker); Figure 7.7 | p.217-218 | 7-4 · h2 "ย้ายทั้งชุดเข้า Docker" + figure "(ปรับจากรูป 7.7)" | taught |
| 7.5.1-7.5.2 Listing 7.29 CORS origins (real browser block); 7.30-7.31 dev-requirements, tsconfig.prod; 7.32-7.33 compose, URL; Figure 7.8 | p.217-220 | 7-4 · h2 "เก็บกวาดไฟล์ตั้งค่า" + three h3 | taught |
| 7.5.3-7.5.4 Feature loop; four challenges; Figure 7.9 | p.220-221 | 7-4 · h2 "วงจรเพิ่มฟีเจอร์ และโจทย์ลองทำเอง" | taught |
| 7.6 Gotta have more files: Listings 7.34-7.37 feature, steps, control record | p.221-224 | 7-4 · h2 "สร้างไฟล์ ACH ด้วยโค้ด" + own figure + check table | taught |
| 7.7 Adding a basic login page: why login, audit trail; NextAuth | p.224 | 7-5 · h2 "ทำไมต้องมีหน้า login" | taught |
| Listings 7.38-7.39 middleware, authorized/redirect callbacks (dead branch noted) | p.224-225 | 7-5 · h2 "NextAuth ในสามไฟล์" + proxy warning | taught |
| Listing 7.40 credentials provider, zod, hardcoded users | p.225-226 | 7-5 · same h2 | taught |
| Listing 7.41 login page fragments; useFormState; alert; logo anecdote; Figure 7.10 | p.226-227 | 7-5 · same h2 + login screenshot + own flow figure | taught |
| API still open; Listings 7.42-7.44 Bearer token + Depends; Figure 7.11 Authorize button | p.227-228 | 7-5 · h2 "หน้าล็อกแล้ว แต่ API ยังเปิดอยู่" (real 422/400/201, no button, token in JS, OpenID Connect) | taught |
| 7.8 Adding TLS to our dashboard: network layer, may not be our job; nginx reverse proxy | p.229 | 7-5 · h2 "TLS: เข้ารหัสทางที่ข้อมูลวิ่ง" + own figure | taught |
| Listings 7.45-7.46 compose service, Dockerfile with openssl self-signed cert; certbot alternative | p.229-230 | 7-5 · same h2 | taught |
| Listing 7.47 dashboard.conf (443 ssl, proxy headers, 80 redirect); headers can cause bugs | p.230-231 | 7-5 · same h2 + h3 "เบราว์เซอร์ไม่เชื่อใบรับรองของเรา" + cert screenshot | taught |
| Our run: redirect to :443 on another port; `Host $host` login failure and `$http_host` fix | (run) | 7-5 · h3 "redirect ที่ฝังพอร์ต 443 ไว้" + h3 "header Host ที่ทำให้ login พังหลัง nginx" | taught (ours) |
| 7.9 Testing with Playwright: end-to-end, cross browser/language; install; Listing 7.48 interactive | p.231 | 7-6 · h2 "Playwright: เทสต์จากมุมของผู้ใช้" (7.48 not run, said) | taught |
| Listings 7.49-7.50 get_by_role, ids, wait_for_selector; Figure 7.12 faded dialog | p.231-232 | 7-6 · h2 "หาของบนหน้าด้วย role" + h3 "กล่องที่ถ่ายติดตอนยังจางอยู่" + screenshot | taught |
| Screenshots for failures; BDD + Playwright for QA; CI/CD | p.232-233 | 7-6 · end of same h3 | taught |
| 7.10 MVP wrap-up: leftovers to later sprints | p.233 | 7-6 · h2 "ปิด MVP" | taught |
| 7.10.1 Troubleshooting: CORS causes (stale container, Pydantic missing field) | p.233-234 | 7-6 · h3 "error ของ CORS ที่ต้นเหตุไม่ใช่ CORS" (our 500 without CORS header) + own figure | taught |
| Decimal vs str string_type; $1.00 shown as $100.00; Copilot and string slicing | p.234 | 7-6 · h3 "ชนิดข้อมูลที่ไม่ตรงกัน" (string_type not run, said) | taught |
| INNER vs LEFT JOIN drops rows | p.234 | 7-6 · h3 "INNER JOIN ที่ทำแถวหาย" (not run, said; our /files query note) | taught |
| Playwright names/ids, strict-mode suggestions | p.234 | 7-6 · h3 "Playwright ที่หาของไม่เจอ" | brief |
| Deleted Dockerfile; slug names clash; pip starlette conflict; port 443 not exposed | p.234-235 | 7-6 · h3 "Docker, Next.js และ pip" (real outputs, Next 16 message differs) | taught |
| Summary | p.235-236 | none | skipped: the book's end summary only restates the chapter; every point is taught in its episode, and recaps are cut by the owner's no-recap rule (fixer 2026-12-11 removed our recap expander) |

## Key points per section (our words) and where they land

### Opener + 7.1-7.3 to listing 7.4 (p.194-199)
- MVP = smallest product that lets us learn from real users, not a low-quality one: 7-1 first h2 + table figure.
- The pieces from earlier sprints and how they connect: 7-1 second h2 + own figure.
- First real wiring shows Invalid Date / $NaN: the UI reads fields the API never sends: 7-1 third h2 + screenshot.
- Amounts move from text to NUMERIC; parser must split cents or values grow 100x; Decimal from text: 7-1 fourth h2 + own figure.

### 7.3 listing 7.5 to 7.3.1 (p.199-207)
- Separate API schemas from DB schemas; Field validates and documents: 7-2 first h2.
- Totals come from the type 9 record via a joined query; docs show the model: 7-2 second h2 + Swagger screenshot.
- One response interface mapped to the UI interface is the layer between UI and API: 7-2 third h2 + screenshot.
- BDD scenarios the business can read; tests are first-class code: 7-2 fourth h2.

### 7.4-7.4.2 (p.207-215)
- Needs found from the UI side; TDD from 404 to real data: 7-3 first two h2 + own figure.
- Batch response model, small focused queries, sample data without NPI/PII: 7-3 third h2.
- DB as source of truth guarded by a pylint plugin: 7-3 fourth h2.
- Simple flat API, reshape in TypeScript; the printed grouping key does not match: 7-3 fifth h2 + own figure + screenshot.

### 7.4.3-7.6 (p.215-224)
- One uploadFile for two paths; scope kept small: 7-4 first h2 + screenshot.
- Whole stack in Docker; the browser, not the container, calls the API: 7-4 second h2 + figure.
- CORS origins must match the browser's origin; dev-only packages stay out of production: 7-4 third h2.
- Feature loop and challenges: 7-4 fourth h2.
- Generated ACH files from BDD steps; the control record sketch hardcodes two fields: 7-4 fifth h2 + own figure.

### 7.7-7.8 (p.224-231)
- Login limits who uploads and enables an audit trail: 7-5 first h2.
- NextAuth middleware + callbacks + credentials provider; Next 16 renames middleware to proxy: 7-5 second h2 + screenshot + own figure.
- The API needs its own check; a token in browser JS is not a secret: 7-5 third h2.
- TLS through an nginx reverse proxy with a self-signed cert; the browser warns; forwarded headers matter (port and Host findings): 7-5 fourth h2 + own figure + screenshot + three h3.

### 7.9-7.10.1 + Summary (p.231-236)
- End-to-end tests from the user's view with Playwright and roles; single-heading caveat: 7-6 first two h2.
- `visible` is not "fully drawn": 7-6 h3 + screenshot.
- Wrap up the MVP, park the extras: 7-6 third h2.
- A browser CORS message can hide a server 500; read the server log: 7-6 fourth h2 + own figure; other troubleshooting items with real outputs; Summary skipped (restates the chapter).
