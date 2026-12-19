# Coverage map · Build Financial Software with Generative AI · Chapter 4 "APIs: The piping between our components"

Book pages p.94-126 (PDF pages 114-146; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-4-1` (opener, 4.1-4.2), `chapter-4-2` (4.3-4.3.3), `chapter-4-3` (4.4-4.6.5), `chapter-4-4` (4.7-4.8), `chapter-4-5` (4.9-4.9.4 + Summary). Reading time 4 / 5 / 7 / 6 / 5 min.
Runs: SCRATCH fin4/run-notes/run.md (runner, 2026-12-06): Windows 11, Python 3.13.9, FastAPI 0.165.2, Pydantic 2.14.4, pytest 9.2.0, pytest-bdd 9.0.1, httpx 0.29.0, Locust 2.48.0; Docker Compose project `fin4`, host ports 19000-19499 (book: 8000, 8089, 9443/8243/8280). Screenshots by headless Edge (Swagger UI, Redoc, Locust start/stats/charts, WSO2 Developer Portal).
Not run: Postman (substituted by Python + httpx, labelled in 4-4); WSO2 sign-in and everything behind it (import, deploy, Try Out, Generate Key, 900902, the 3.1.0 rejection, Figure 4.4): retold from the book and said so in 4-3; online Swagger Editor; no prompt sent to ChatGPT.
Reconstructions (said in each episode): the three remaining endpoints (4.3.3 exercise) and the POST body `payload: dict`; the slash pattern of 4.8 used on purpose in our API; the Python substitute for listings 4.13-4.16; the server with the handler removed (4.9.4).
Book text issues told plainly: listing 4.6 step pattern captures "make a GET request to" (NotImplementedError on the GET scenario) and its assert message reads `.status_code` off the function (AttributeError); listing 4.14 uses `jsonData` without defining it; listing 4.20 uses `file_id` undefined in two tasks (NameError); route `/files/` vs test `/files` passes only through a silent 307. Environment drift told: Pydantic 2.14 vs 2.4 in the error url, python:alpine = Python 3.15.2 (book 3.12), Locust 2.48 UI differs from Figure 4.6, WSO2 4.7.0 has an MCP Servers tab.
Status: filled 2026-12-06 by the writer; updated 2026-12-06 by the fixer (panel round). 51 rows: 42 taught, 7 brief, 1 expander, 1 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (spike on API design and testing; an API is how we talk to a component, even npm/pip packages) | p.94 | 4-1 · opening + h2 "API ถามได้หลายภาษา" | taught |
| 4.1 REST vs GraphQL vs SOAP; message queues (WebSphere MQ, RabbitMQ) | p.94 | 4-1 · same h2 (our three-ways example) | taught |
| Table 4.1 Pros and cons of different APIs | p.95 | 4-1 · same h2, table in our words | taught |
| APIs as a contract; terms, licence, stable endpoint; subscriptions, cost, SLA | p.95 | 4-1 · h2 "API คือสัญญา" (our partner-bank case) | taught |
| API-driven design and the six considerations (clear use case, versioning + WSO2/Anypoint, documentation/OpenAPI, performance/paging, server-side validation, monitoring/OpenTelemetry/Prometheus/Grafana) | p.95-96 | 4-1 · same h2, list one line each | taught |
| Further reading (restfulapi.net, The Design of Web APIs) | p.96 | 4-1 · last paragraph of same h2 | brief |
| 4.2 Our APIs + Table 4.2 (five endpoints, :fileId/:recordId placeholders) | p.96 | 4-1 · h2 "ห้า endpoint ของเรา" (table) | taught |
| Sidebar: PlantUML | p.96-97 | 4-1 · expander after the figure | expander: a tooling tidbit, not needed to learn APIs |
| Figure 4.1 Sequence diagram | p.97 | 4-1 · own figure "(ปรับจากรูป 4.1)" | taught |
| Query parameters to extend later (by date, batch headers) | p.97 | 4-1 · last paragraph | brief |
| 4.3 Building with FastAPI: stubs first; pagination and async processing later (ch.12) | p.97-98 | 4-2 · h2 "ตอบค่าตายตัวไปก่อน" | taught |
| Project layout, pip installs, requirements.txt via IDE, routers folder vs YAGNI | p.98 | 4-2 · same h2 (PyCharm in one clause) | taught |
| Listings 4.1-4.2 router and entry point | p.98-99 | 4-2 · same h2 CodeBlock + router paragraph | taught |
| 4.3.1 Listing 4.3 GET /files and Listing 4.4 unit test | p.99 | 4-2 · h2 "GET /files กับเทสต์ตัวแรก" (our 307 finding, our run) | taught |
| Making the test fail to trust it | p.99-100 | 4-2 · same h2 (our mutation run 200 vs 201) | taught |
| Sidebar: Types of tests (pyramid: unit, component, integration, UI, manual/exploratory; fragile; category matters for setup/time; CI/CD) | p.100-101 | 4-2 · h3 "เทสต์นี้เป็นเทสต์แบบไหน" + figure "(ปรับจากภาพในกล่อง)" | taught |
| BDD with pytest-bdd: folders, Listing 4.5 feature file | p.101 | 4-2 · h2 "เขียนเทสต์แบบ BDD ด้วย pytest-bdd" | taught |
| Listing 4.6 step definitions (fixture, when/then, NotImplementedError) | p.101-102 | 4-2 · same h2 (as-printed run fails, own pattern figure, fix, message bug) | taught |
| 4.3.2 POST /files: 201 Created, Listings 4.7-4.8 | p.102-103 | 4-2 · h2 "POST /files ทีละรอบ" | taught |
| 405 Method Not Allowed, Listing 4.9 (200), Listing 4.10 (201), "always 201" caveat | p.103-104 | 4-2 · same h2 (our runs, four-step list) | taught |
| 4.3.3 Finishing the rest of the APIs (exercise) | p.104 | 4-2 · last paragraph; our five routes shown in 4-4 h2 "สุ่มเลข..." | brief: an exercise, our version used in 4-4 |
| 4.4 Adding our API to Docker + 4.4.1 Preparing the project (trust tests before deploy; uvicorn; pip freeze; review requirements) | p.104-105 | 4-3 · h2 "ใส่ API ลง Docker" (our freeze 14 lines) | taught |
| 4.4.2 Docker setup, Listing 4.11, single-service compose, result at /files/ | p.105-106 | 4-3 · same h2 (compose CodeBlock, our build/curl run at /api/v1, 127.0.0.1 binding explained) | taught |
| 4.5 Documenting our API: OpenAPI, client/server code generation | p.106-107 | 4-3 · h2 "เอกสารที่สร้างจากโค้ด" | taught |
| 4.5.1 Swagger (name history, /docs, /openapi.json, Swagger Editor, YAML prompt) + Figure 4.2 | p.107-108 | 4-3 · same h2 (our Swagger UI screenshot with callouts; Swagger Editor told, not tried) | taught |
| 4.5.2 Redoc (three panels) + Figure 4.3; Stripe/Markdoc; company standards | p.108 | 4-3 · same h2 (our Redoc screenshot with callouts; Stripe/Markdoc in an expander) | taught |
| 4.5.3 What is so great about API documentation (not stale; extras list; Designing APIs with Swagger and OpenAPI) | p.108-109 | 4-3 · last paragraph of same h2 | taught |
| 4.6 Managing our APIs (strategy early; WSO2 and MuleSoft Anypoint; swap freely) | p.109 | 4-3 · h2 "API manager: ประตูหน้าบานเดียว" (strategy early in one sentence) | taught |
| 4.6.1 Benefits (central entry, monetize, rate limiting, auth, single experience, console like Google APIs, analytics, pay-as-you-go, lifecycle) | p.109-110 | 4-3 · same h2 (our two-team case) | taught |
| Figure 4.4 Lifecycle management by WSO2 | p.111 | 4-3 · same h2, described in words (Published, back to Created, on to Deprecated) | brief: product screen behind sign-in, not reproduced |
| 4.6.2 Adding WSO2 (one-line Dockerfile, three ports, admin/admin) | p.110-111 | 4-3 · same h2 (compose CodeBlock, our run 4.7.0 125 s 1.9 GiB, Developer Portal screenshot, stopped before sign-in, port-remap tip) | taught |
| 4.6.3 OpenAPI version (validation failed, regex, 3.1.0 vs 3.0.x, ChatGPT anecdote, four options, Listing 4.12) | p.111-112 | 4-3 · h3 "WSO2 อ่านเอกสารของเราไม่ผ่าน" (our regex run, our 3.0.0 run; WSO2 import and 4.7.0 with 3.1.0 not tried) | taught |
| 4.6.4 Create an API in WSO2 (steps, gateway URL, close port 8000, not persistent) | p.112-113 | 4-3 · h3 "สร้าง API ใน WSO2 (ขั้นตามเล่ม ผมไม่ได้ทำ)" (five-step summary, own gateway figure, our pre-API 404) | taught: retold, not run |
| 4.6.5 Troubleshooting 900902 Missing Credentials; docs pages for exploration | p.113-114 | 4-3 · h3 "Missing Credentials" | taught |
| 4.7 Testing with Postman (platform, curl import/export, QA collaboration, collection, GET /files) | p.114 | 4-4 · h2 "Postman: ยิงเอง ตรวจเอง ส่งต่อได้" (our curl case) | taught |
| Listings 4.13-4.14 Postman tests (and the undefined jsonData) | p.114-115 | 4-4 · same h2, the checks listed one line each (our words) | taught |
| Fragile tests, Listings 4.15-4.16 (forEach, some, ECMAScript 5+) | p.115 | 4-4 · same h2 (listing 4.16 shown and read line by line; our Python substitute run with reversed order) | taught: Postman not run, substitute labelled |
| Postman for introducing QA to automation | p.115-116 | 4-4 · last sentence of same h2 | brief |
| 4.8 Load testing: nonfunctional; Figure 4.5 test categories; goals; Locust; ChatGPT prompt | p.116 | 4-4 · h2 "load test: API ไหวแค่ไหน" + figure "(ปรับจากรูป 4.5)" | taught |
| Listing 4.17, running locust, web UI 8089, Figure 4.6 | p.116-117 | 4-4 · h2 "Locust ตัวแรก" (our start screenshot with callouts, UI differences) | taught |
| Listing 4.18 tasks for all endpoints; living docs at /docs | p.117-118 | 4-4 · last paragraph of same h2 | brief |
| Listing 4.19 random ids; 405 in Failures; no asserts | p.118-119 | 4-4 · h2 "สุ่มเลข แล้วเจอ 405 กับ 307" (our headless run 33 req, 4 POST 405) | taught |
| Listing 4.20 asserts; Exceptions tab; API logs 405 and 307; trailing slashes; remove slashes; POST expects 201; Figure 4.7 | p.119-120 | 4-4 · same h2 (as-printed NameError run, fixed runs, our server log, own slash figure, stats and charts screenshots, name= tip ours) | taught |
| 4.9 Improving our code (intro) + 4.9.1 Prefix and versioning (/api, v1, breaking changes, /v2, Table 4.3, tests 404) | p.121 | 4-5 · h2 "/api/v1: ย้ายที่อยู่ด้วยบรรทัดเดียว" (own v1/v2 figure, Table 4.3 written as one code block, our 404 run) | taught |
| 4.9.2 Adding Pydantic (Listings 4.21-4.23, ModuleNotFoundError, Listing 4.24 COPY + PYTHONPATH) | p.122-123 | 4-5 · h2 "Pydantic: บอกว่าข้อมูลหน้าตาแบบไหน" (our container-exit run) | taught |
| Listing 4.25 Field documentation + Figure 4.8 updated schema | p.123 | 4-5 · same h2 (our /openapi.json schema stands in for Figure 4.8) | taught |
| 4.9.3 Validation with Pydantic (do not trust the UI, pattern, Listing 4.26 handler 400, leaking info) | p.123-124 | 4-5 · h2 "ตรวจข้อมูลที่ประตู" (pattern explained, where the check happens, own flow figure) | taught |
| Listings 4.27-4.28 tests and detailed error; generic messages (login example); custom validators later | p.124-125 | 4-5 · same h2 (our 5 passed, our error body 2.14 vs 2.4) | taught |
| 4.9.4 Troubleshooting Pydantic, Listing 4.29 (500) | p.125-126 | 4-5 · h3 "ได้ 500 แทน 400" (our Docker log without handler) | taught |
| Summary | p.126 | 4-5 · expander "สรุปบทที่ 4 แบบของผม" | brief: three lines in our words |
| Book's "experience with Docker in chapter 2" (Docker was chapter 3) | p.104 | not mentioned | skipped: a chapter-number slip with no effect on the reader; 4-3 links to the real Docker episodes |

Counts: taught 42 (4.6.4 is taught as a retell, not run) · expander 1 (PlantUML) · brief 7 (further reading, query parameters, 4.3.3 exercise, Figure 4.4, Postman for QA, Listing 4.18, Summary) · skipped 1 (chapter-number slip). No blank status.

## Key points per section

### Opener + 4.1-4.2 (p.94-97)
- An API is the agreed way to talk to a component: 4-1 opening and first h2.
- REST is simple on HTTP; SOAP is heavy XML; GraphQL is one typed endpoint; queues exist: first h2 + table.
- An API is a contract; changing it breaks consumers; SLA: second h2.
- Six things to plan before coding: second h2 list.
- Five endpoints from three tasks; ids from one call feed the next; PlantUML: third h2 + figure.

### 4.3-4.3.3 (p.97-104)
- Stub first, paging and async later: 4-2 first h2.
- Router + main; routes in their own file: first h2.
- First unit test; a silent 307 hides a slash mismatch (ours); make a test fail to trust it: second h2.
- Test pyramid: higher = slower, more fragile: h3 + figure.
- BDD step pattern as printed captures too much; fix it; message bug: third h2 + figure + runs.
- POST: 405, 200, 201 Created: fourth h2 + list + runs.

### 4.4-4.6.5 (p.104-114)
- Trust tests before deploying; pip freeze and review: 4-3 first h2.
- OpenAPI from code: /docs Swagger UI, /redoc Redoc, docs do not go stale: second h2 + two screenshots.
- API manager = one door: auth, rate limits, analytics, lifecycle: third h2.
- WSO2 started (ours), not signed in: third h2 + screenshot.
- 3.0.x-only pattern rejects 3.1.0; override to 3.0.0: h3 + runs.
- Create API steps (book), gateway URL, close port 8000, 900902 = no key: h3s + figure.

### 4.7-4.8 (p.114-120)
- Postman: curl in/out, collections, JS tests; order-dependent checks are fragile (our substitute): 4-4 first h2.
- Load test is nonfunctional; Locust users and tasks: second and third h2 + figure + screenshot.
- 405 and 307 come from trailing-slash mismatch; asserts; listing 4.20 NameError; expect 201: fourth h2 + runs + figure + two screenshots.

### 4.9-Summary (p.121-126)
- /api groups, v1 versions, breaking changes go to v2; prefix in one line; old tests 404: 4-5 first h2 + figure + code block.
- Pydantic model; Docker needs COPY ./ach and PYTHONPATH; Field documents the schema: second h2.
- Validate on the server; pattern; handler 400; do not leak details: third h2 + figure.
- 500 means no handler (our Docker log): h3.
