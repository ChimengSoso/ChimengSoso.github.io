# Coverage map: chapter 9 "Automated testing for microservices" (p.266-305)

Episodes: 9.1 = `chapter-9-1.astro` (intro, 9.1-9.4, 7 min), 9.2 = `chapter-9-2.astro` (9.5, 8 min), 9.3 = `chapter-9-3.astro` (9.6, 6 min), 9.4 = `chapter-9-4.astro` (9.7, 6 min), 9.5 = `chapter-9-5.astro` (9.8-9.8.3, 6 min), 9.6 = `chapter-9-6.astro` (9.8.4-9.11, Summary, 7 min).
The planned single end-to-end episode (9.8-9.11) came to about 12.5 min, so it was split at 9.8.4.
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Written ahead of chapters 6-8 (not yet written as episodes): where the book leans on them (CI/CD pipeline of ch.8, kubectl of ch.6), the text says in one line what that chapter does and links nothing.
Run notes: `.reads-src/bootstrapping-microservices/ch09-run.md`. The book's repo was not cloned: listings were typed; the gateway, the db-fixture REST API, the fixture file, the full compose file and two of the three unit tests are ours. 9.1 says this once in plain words; each run episode's tone line names the parts that are ours.

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.266-267 | 9.1 opening + "ทดสอบด้วยมือ ใช้ได้ถึงจุดหนึ่ง" (manual first, MVP/prototype, switch when repetitive, essential for microservices and small teams, may skip and come back) | taught |
| 9.1 New tools | p.267 | 9.1 "เครื่องมือและโค้ดของบทนี้" (table Jest 29.6.4, Playwright 1.37.1; run versions in tone lines of 9.2-9.6) | taught |
| 9.2 Getting the code | p.267 | 9.1 "เครื่องมือและโค้ดของบทนี้" (repo chapter-9, four examples, we typed the listings and filled the gaps) | brief |
| 9.3 Testing for microservices | p.268 | 9.1 "เทสต์ที่ดีต้องเหมือน production" (robust, emulate env/config/data, Docker, "works on my computer", ch.8 pipeline in one line, CI glossed) | taught |
| 9.4 Automated testing | p.268-270 | 9.1 "automated test คืออะไร และมีสามระดับ" + "พีระมิดของเทสต์" (figure 9.1 redrawn with our run timings) + "ได้อะไร และอะไรที่มันแทนไม่ได้" (early warning, payoff, not a panacea, exploratory testing, executable documentation, refactor). Figure 9.2 described in prose and redrawn as part of 9.5's figure | taught |
| 9.5 Automated testing with Jest | p.270-271 | 9.2 "Jest รันเทสต์ยังไง" (general JS, skip note, math library, figure 9.3 redrawn) | taught |
| 9.5.1 Why Jest? | p.271 | 9.2 "Jest รันเทสต์ยังไง" last paragraph | taught |
| 9.5.2 Setting up Jest | p.271-273 | 9.2 "ตั้ง Jest ในโปรเจกต์" (npm install, --save-dev, listing 9.1, npx jest --init not run, JS config, figure 9.4 as a tree, .test.js naming, test folder convention) | taught |
| 9.5.3 The math library to test | p.273 | 9.2 "เทสต์แรก" (listing 9.2) | taught |
| 9.5.4 Our first Jest test | p.273-274 | 9.2 "เทสต์แรก" (why test a simple function, listing 9.3, describe/test/expect/toBe, good names) | taught |
| 9.5.5 Running our first test | p.274 | 9.2 "เทสต์แรก" (npx jest, run output, Windows check mark) | taught |
| 9.5.6 Live reload with Jest | p.275 | 9.2 "ให้เทสต์รันเองทุกครั้งที่แก้" (--watchAll run, --watch with Git not run) | taught |
| 9.5.7 Interpreting test failures | p.275-276 | 9.2 "ทำให้พังดูก่อน" (n & n run, reading the output, why 2, exit code 1, typo to customer, one test is not enough, throw new Error, chaos engineering + ch.11 note) | taught |
| 9.5.8 Invoking Jest with npm | p.277 | 9.2 "เรียกผ่าน npm test" (listing 9.4, npm test convention, test:watch is the author's own) | taught |
| 9.5.9 Populating our test suite | p.277-278 | 9.2 "เพิ่มเทสต์ให้เป็นชุด" (listing 9.5, edge case, positive/negative names, zero test cannot catch the & bug (arithmetic, labelled not run), more suites/files, meaningful names) | taught |
| 9.5.10 Mocking with Jest | p.279-280 | 9.2 "mocking: เอาของปลอมมาแทนสิ่งที่พึ่ง" (definition, why: isolate + drop slow work, multiply/GPU story, DI, first-class, mock test run, how to read it, TDD superpower, DI this fine is rare, figure ours) | taught |
| 9.5.11 What have we achieved? | p.280 | 9.2 last paragraph of "mocking" (whole-module mocks next; clearMocks explained); recap sentence not restated | brief |
| 9.6 Unit testing for microservices | p.280-281 | 9.3 "unit test คือแยกให้ขาด" (unit, isolation, mock Express/MongoDB, why fast, hundreds of tests, figure 9.7 redrawn) | taught |
| 9.6.1 The metadata microservice | p.282-283 | 9.3 "ปรับโค้ดให้เทสต์ได้" (listing 9.6, startMicroservice returns close/db, require.main, design for testing, any exported function) | taught |
| 9.6.2 Creating unit tests with Jest | p.283-286 | 9.3 "สร้าง Express กับ MongoDB ตัวปลอม" + "เทสต์ route /videos โดยไม่มีเซิร์ฟเวอร์" (listing 9.7 in two parts, jest.fn, doMock, factory function, mock chain, require after doMock, jest variable, six-step walk-through, without mocks = slow) | taught |
| 9.6.3 Running the tests | p.286 | 9.3 "ลองรัน" (npx jest / npm test, three tests but one printed, our two tests described, run output, timings, clearMocks effect) | taught |
| 9.6.4 What have we achieved? | p.286 | 9.3 "ลองรัน" last paragraph (cover all services, try TDD) | brief |
| 9.7 Integration testing | p.286-287 | 9.4 opening + "ปัญหาซ่อนอยู่ระหว่างชิ้น" (definition, problems between modules, balance, HTTP or RabbitMQ interface, figure 9.8 redrawn) | taught |
| 9.7.1 The code to test | p.287 | 9.4 "ฐานข้อมูลจริง กับข้อมูลที่รู้ค่าแน่นอน" (same code as example-2) | brief |
| 9.7.2 Running a MongoDB database | p.287-288 | 9.4 same h2 (install or example-3 compose file, command, run) | taught |
| 9.7.3 Loading database fixtures | p.288-289 | 9.4 same h2 (fixture term back-reference, "fixed" origin, listing 9.8, drop then insert, reuse service connection, never production, --save mongodb) | taught |
| 9.7.4 Creating an integration test with Jest | p.289-291 | 9.4 "เขียน integration test" (Axios vs http, --save-dev axios, listing 9.9 with our port, five-point walk-through, hooks, closing the service, shared service trade-off) | taught |
| sidebar: Other tools for integration testing microservices | p.291 | 9.4 expander "เครื่องมืออื่นสำหรับ integration test" (Supertest, Pact, contract test term; not tried) | expander |
| 9.7.5 Running the test | p.291 | 9.4 "ลองรัน" (as-printed run ECONNREFUSED and why, fix, pass, the bug is in the test, break it: db stopped run and how to read it) | taught |
| 9.7.6 What have we achieved? | p.291-292 | 9.4 "ง่ายกว่า แต่ช้ากว่า" (no isolation, easier, covers more, slow: 1 ms vs 275 ms on the same thing) | taught |
| 9.8 End-to-end testing | p.292-293 | 9.5 opening (สมมุติ link turned to text) + "เทสต์จากมุมของลูกค้า" (definition, fixtures not mocks, Compose makes it possible, Playwright, slowest but a handful, customer's view; figures 9.9 + 9.11 redrawn as one) | taught |
| 9.8.1 Why Playwright? | p.293 | 9.5 "ทำไม Playwright และติดตั้งยังไง" (all-in-one, config generator, many browsers, headless, reports/debug, Microsoft open source) | taught |
| 9.8.2 Installing Playwright | p.293-295 | 9.5 same h2 (one repo or separate, npm install, npm init playwright@latest vs --save-dev, figure 9.10 as a tree, listing 9.10, baseURL, our chromium-only config + install) | taught |
| 9.8.3 Setting up database fixtures | p.295-297 | 9.5 "โหลด fixture ผ่าน REST API อีกตัว" (why a separate API, Davis's own API not explained in the book, our stand-in, listing 9.11 four points, listing 9.12, missing await in an expander with our stand-in's result labelled, never in production) | taught |
| 9.8.4 Booting your application | p.297-298 | 9.6 "เปิดแอปรุ่นย่อส่วน" (gateway + metadata only, cut-down configurations for big apps, command, run) | taught |
| 9.8.5 Creating an end-to-end test with Playwright | p.298-301 | 9.6 "เขียน end-to-end test" + "รัน แล้วทำให้พัง" (listing 9.13 six points, DOM, locator, HTML our gateway renders, npx playwright test vs --reporter=list, app must be running, run, three browsers not verified, Handlebars + break run, never production, click/type, trace viewer, debug, mock backend) | taught |
| 9.8.6 Invoking Playwright with npm | p.301 | 9.6 "npm test กับ worker เดียว" (listing 9.14, worker, shared database, no watch mode at the time of writing, not checked now) | taught |
| 9.8.7 What have we achieved? | p.301-302 | 9.6 "ควรมีเทสต์แต่ละแบบเท่าไร" (how many of each, depends on waiting, fast feedback, slow tests avoided, no clear boundary; the recap of relative speed is not restated) | taught |
| 9.9 Automated testing in the CI/CD pipeline | p.302-303 | 9.6 "เทสต์ใน pipeline" (checkpoint before production, figure 9.12 redrawn, npm test, exit code, kubectl from figure 9.12 in one line, listing 8.3 pointed to as the book does and stated as not run) | taught |
| 9.10 Review of testing | p.303 | 9.6 "ทบทวนคำสั่ง และอ่านต่อ" (table 9.2 rewritten in our words) | taught |
| 9.11 Continue your learning | p.303-304 | 9.6 expander "อ่านต่อที่ไหน" (the Manning books, Exploring JavaScript Testing, Jest and Playwright sites) + next chapter in one line | expander |
| Summary | p.304-305 | not restated (recap); every point is taught where it belongs: why automate 9.1, pyramid 9.1, unit + mocking 9.2-9.3, integration 9.4, end-to-end 9.5-9.6, watch flags 9.2, npm test in the pipeline 9.6 | brief |

Counts: taught 33 · brief 6 · expander 2 · skipped 0 (41 rows).

## Key points per section (plain words, as a reader would say them after reading)

### Intro, 9.1-9.4 (p.266-270)
- Manual testing is fine at first and for an MVP or prototype; switch when repeating it eats the day. -> 9.1 h2 1
- With microservices, automated tests become essential as the app grows, even for small teams. -> 9.1 h2 1
- A good test copies production (environment, configuration, data); Docker makes that easy. -> 9.1 h2 3
- An automated test is code that runs our code and checks the output or the behaviour, directly or through HTTP/RabbitMQ. -> 9.1 h2 4
- Three levels: unit (one function), integration (one service), end-to-end (many services or the whole app with its frontend). -> 9.1 h2 4
- Pyramid: many unit tests, fewer integration, very few end-to-end, because the higher, the slower. -> 9.1 h2 5 + figure
- Tests in a pipeline are an early warning; they do not replace people exploring; they document and make refactoring safe. -> 9.1 h2 6

### 9.5 Jest (p.270-280)
- Jest loads the test file, which calls our code directly in one process. -> 9.2 h2 1 + figure
- Setup: dev dependency, jest.config.js, .test.js naming. -> 9.2 h2 2
- describe = suite, test = one test, expect(...).toBe(...) = the check; name tests well. -> 9.2 h2 3
- A failing test shows the name, expected vs received and the line, and exits non-zero; that is how a pipeline stops. -> 9.2 h2 4
- Add a test per case (edge cases), group in suites and files. -> 9.2 h2 5
- --watchAll reruns on every change; --watch uses Git. -> 9.2 h2 6
- npm test is the convention; test:watch is the author's own. -> 9.2 h2 7
- Mocking replaces a dependency to isolate the code and drop slow work; DI passes it in; TDD tests unfinished code. -> 9.2 h2 8 + figure

### 9.6 Unit testing (p.280-286)
- Unit tests isolate our code from Express and MongoDB by mocking them; that is why they are fast. -> 9.3 h2 1 + figure
- startMicroservice + require.main make the service drivable from a test (design for testing). -> 9.3 h2 2
- jest.fn records calls; jest.doMock swaps whole modules before require. -> 9.3 h2 3
- The test takes the /videos handler from the mock's recorded calls and checks it returns the database records. -> 9.3 h2 4
- Three tests pass in 1-7 ms each with no database. -> 9.3 h2 5

### 9.7 Integration testing (p.286-292)
- Bugs hide between modules; integration tests run the whole service with real dependencies through its normal interface. -> 9.4 h2 1 + figure
- Needs a real MongoDB and known data (fixture), loaded through the service's own connection; never on production. -> 9.4 h2 2
- Axios sends HTTP; beforeAll/afterAll start and stop the service once. -> 9.4 h2 3
- The printed listing misses the port (ECONNREFUSED); a stopped database shows as a hook timeout. -> 9.4 h2 4
- Easier to write and covers more, but much slower than unit tests. -> 9.4 h2 5

### 9.8-9.8.3 End-to-end setup (p.292-297)
- End-to-end tests drive the whole app (or a cut-down one) through the web page; slowest, few, most valuable view. -> 9.5 h2 1 + figure
- Playwright: easy, many browsers, headless, good tooling; npm init playwright sets everything up; baseURL. -> 9.5 h2 2
- Fixtures go through a separate REST API so tests carry no database details; never run it in production. -> 9.5 h2 3 (+ expander on the missing await)

### 9.8.4-9.11, Summary (p.297-305)
- Boot the cut-down app with Compose; cut-down configurations help when the app is too big. -> 9.6 h2 1
- The Playwright test loads a fixture, opens /, finds the list with locators and checks text and links. -> 9.6 h2 2
- Run it; break the page and the test fails; never against production. -> 9.6 h2 3
- npm test runs Playwright with one worker because tests share a database. -> 9.6 h2 4
- Hundreds of unit tests, fewer integration, very few end-to-end; fast tests get run. -> 9.6 h2 5
- In the pipeline, npm test is the gate before deployment. -> 9.6 h2 6 + figure
- Command table and further reading. -> 9.6 h2 7

## Where each key point lands (2026-12-03)

All key points above are placed; none is missing. Kept short on purpose: the zip URL and git clone line of 9.2 (named as the chapter-9 repo), the MongoDB installation URL in 9.7.2 (named as "install it"), the GitHub URLs of Jest, Playwright and db-fixture-rest-api (named), the Jest expect docs URL (named as Jest's docs), the Playwright docs/trace/debug/mock URLs (named), figure 9.5 and 9.6 (screenshots of terminal output; replaced by our real outputs).

## Book issues flagged in the episodes (run-verified)
- Listing 9.9 calls `startMicroservice(DBHOST, DBNAME)` without the port: ECONNREFUSED on 3000; adding 3000 passes: 9.4 "ลองรัน". We do not know what the repo file has.
- Listing 9.12 calls `unloadFixture` without `await`: the two requests race; with our stand-in API 2 of 5 runs failed (E11000), awaited 6 of 6 passed; labelled as our stand-in's behaviour: 9.5 expander.
- p.301 "three successes, one per browser" not verified (chromium only): 9.6 "รัน แล้วทำให้พัง".
- Not mentioned in the episodes (no learning value): listing 9.11's caption path says example-3 while describing example-4; the text says "db-fixtures-rest-api" while compose and figure use "db-fixture-rest-api"; `version: '3'` obsolete warning in Compose.

## We filled in (by design, not book errors)
- Two of the three unit tests (listen on 3000, get called with "/videos"); the book says on p.284 that the listing omits them: 9.3.
- The example-3 Compose file (the book mentions it but does not print it): 9.4 tone line and "ฐานข้อมูลจริง กับข้อมูลที่รู้ค่าแน่นอน".
- The gateway (Express + hbs, list of links only, no video page), the db-fixture REST API (GET /load-fixture insertMany, GET /unload-fixture deleteMany), the fixture file and the full compose file: 9.5-9.6, said in the tone lines.
- Playwright config with chromium only.

## Run status
- Ran: example-1 (pass, fail with &, watchAll, zero test), the mock example, example-2 (3 pass), example-3 (as printed, fixed, db stopped), example-4 (pass x5 with the race, awaited x6, broken view, restored). Windows 11, Node v22.17.1, Docker Desktop 29.6.2, Jest 29.7.0, @playwright/test 1.65.2, mongo:7.0.0 (book 5.0.9), node:18.17.1 images.
- Not run (said so where it matters): npx jest --init, --watch (Git), the zero test against the & bug, Supertest, Pact, Firefox/WebKit, the HTML reporter, trace viewer, click/type, Playwright backend mocks, multiple workers, the chapter 8 pipeline (listing 8.3) and any GitHub Actions.
