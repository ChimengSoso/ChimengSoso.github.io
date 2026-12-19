# Coverage map: chapter 11 "Healthy microservices" (p.344-380)

Episodes: 11.1 = `chapter-11-1.astro` (intro, 11.1-11.2.3, p.344-352, 8 min), 11.2 = `chapter-11-2.astro` (11.2.4-11.2.7, p.352-358, 7 min), 11.3 = `chapter-11-3.astro` (11.2.8, p.358-361, 5 min), 11.4 = `chapter-11-4.astro` (11.3-11.3.2, p.361-370, 10 min), 11.5 = `chapter-11-5.astro` (11.4-11.5, Summary, p.370-380, 10 min).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Run notes: none. Owner's decision 2026-12-03: the whole chapter is told from the book (the book has no example code for this chapter; Compose, Kubernetes, Axios and the retry function were not run on this machine). Checked against current official docs: `.reads-src/bootstrapping-microservices/ch11-web-check.md`. Every episode says so in its tone line and carries a `RUN-PENDING` comment; what to run later is in the chapter's gpu-rows list (8 rows).

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.344-345 | 11.1 opening (problems are certain, more services more chance, no example code, toolbox) | taught |
| 11.1 Maintaining healthy microservices | p.345-346 | 11.1 "เซอร์วิสที่แข็งแรงหน้าตาเป็นยังไง" (definition, four actions, figure 11.1's idea in our words, telemetry glossed, doctor analogy, table 11.1, debugging pointer to 11.4) | taught |
| 11.2 Monitoring and managing microservices | p.346-347 | 11.1 "log ตอนพัฒนา" first paragraph (production is the first step, transparency) | brief |
| 11.2.1 Logging in development | p.347-348 | 11.1 "log ตอนพัฒนา" (log glossed, history of the app, stdout/stderr, console.log/error, figure 11.2 told in prose, no logging library, h3 what to log / not, สมมุติ upload log, more is better, can't add after) | taught |
| 11.2.2 Error handling | p.348-351 | 11.1 "error ที่ไม่ได้คาดไว้" (five error kinds, expected vs unexpected, figure 11.3 redrawn, abort and restart, ch4 restart: "no" promise, resume code, version 2 with exit code, which to choose, video-upload example) | taught |
| 11.2.3 Logging with Docker Compose | p.351-352 | 11.1 "รวม log ของทุกเซอร์วิสด้วย Compose" (figure 11.4 told in prose, tee glossed, 2>&1 explained, v1 docker-compose unsupported per web-check, search in VS Code, prefix codes) | taught |
| 11.2.4 Basic logging with Kubernetes | p.352-355 | 11.2 "ดึง log ด้วย kubectl" (get pods sample, logs sample, wait-port lines tied to 5.3), "Stern ดึงทีเดียวหลายพ็อด" (regex, follow, install via krew/winget), "dashboard ของ Kubernetes" (archived Jan 2026 + Helm only + Headlamp per the project's GitHub page told first, then what such a dashboard shows; not on Azure by default) | taught |
| 11.2.5 Kubernetes log aggregation | p.355-356 | 11.2 "รวม log ทั้งคลัสเตอร์ไว้ที่เดียว" (not built in, don't build your own, Davis's blog on what building one takes) | taught |
| 11.2.6 Enterprise logging, monitoring, and alerts | p.356-357 | 11.2 "เครื่องมือเฝ้าดูระดับองค์กร" (Fluentd/Elasticsearch/Kibana, Prometheus/Grafana table, heavy so don't rush, time series + pull, CNCF graduated, CNCF glossed, Kibana alerts; email + webhooks in the paid version per the book, Elastic now says only that some connector types are paid; AGPL added Aug 2024 in an expander) | taught |
| 11.2.7 Observability for microservices | p.357-358 | 11.2 "observability เห็นทั้งเส้นทางของคำขอ" (สมมุติ gateway -> worker, observability/OpenTelemetry/trace/span glossed, vendors, our trace figure from figure 11.8, ask questions of data, OTel not a backend per web-check, Davis's intro video and example code, links on p.357) | taught |
| 11.2.8 Automatic restarts with Kubernetes health checks | p.358-361 | 11.3 whole episode: "Kubernetes เปิดตัวที่ล้มให้อยู่แล้ว" (default restart, readiness/liveness, kubelet, figure 11.9 told in prose), "RabbitMQ ล่มแล้วเกิดอะไรขึ้น" (5.3 wait-port promise, boot vs crash/maintenance), "ตั้ง probe ในไฟล์ Deployment" (listing 11.1, fields table, 200-399, {{PORT}} placeholder, routes not printed), "สอง probe ทำคนละอย่าง" (our figure, startup probe), "แบบของเล่ม กับคำเตือนของเอกสารวันนี้" (book's /ready + /alive design, two problems solved, cascading failure warning, สมมุติ 10-minute upgrade, cost of the recommended design, docs pointer) | taught |
| 11.3 Debugging microservices | p.361 | 11.4 "หาเข็มในกองฟาง" (detective, root cause, debug glossed, art and science, distributed is harder, needle in haystack, familiarity, fixing is quicker) | taught |
| 11.3.1 The debugging process | p.361-366 | 11.4 "เจ็ดขั้นของการหาบั๊ก" (steps table, non-linear, book list order vs explanation order: the book's list (p.362) puts isolate before reproduce, its explanation does the reverse; the table follows the explanation (note kept here, not in the episode)) + h3 1-7: triage, evidence list + call stack glossed, mitigate (rollback glossed, three options, rollback via previous VERSION, สมมุติ X-1/X, why it matters), reproduce (dev first, 8.3 and 3.1 promises, test environment glossed, ch12, failing test), isolate (our figure from 11.11, divide and conquer glossed, สมมุติ comment-out walk, binary search glossed, comment out of Compose = 2.1 promise, yes/no both good, persistence, ask for help, educated guess), fix (failing test as yardstick), reflect (class of problems, two questions) | taught |
| 11.3.2 Debugging production microservices | p.366-369 | 11.4 "หาบั๊กบน production" h3s: logs + --previous (3.3/4.1 stopped-container promise), get pods, ErrImagePull/ImagePullBackOff -> 6.5 attach + ABAC caveat; get -o yaml / describe general form; exec -it (3.3 link, danger); port-forward 6000:80 (6.5 promise, RabbitMQ dashboard, service/ and deployment/ targets per web-check); env vars (2.3 throw, describe + grep); service names and ports (get/describe services); command table in expander | taught |
| 11.4 Reliability and recovery | p.370 | 11.5 opening (5.3 promise, can't avoid, keep serving and bounce back) | brief |
| 11.4.1 Practicing defensive programming | p.370 | 11.5 "ตั้งรับตั้งแต่ตอนเขียนโค้ดและเทสต์" (defensive programming glossed, four expectations, starts in each service) | taught |
| 11.4.2 Practicing defensive testing | p.370 | 11.5 same h2 (ch9, test error paths, attack your code) | taught |
| 11.4.3 Protecting our data | p.370-371 | 11.5 "ปกป้องข้อมูล" (สมมุติ source vs generated, backup glossed + automate + practise restore, three places, three rules, capture code simple and tested, Data Wrangling with JavaScript) | taught |
| 11.4.4 Replication and redundancy | p.371-372 | 11.5 "มีสำเนาไว้แทนกัน" (redundancy glossed, three behind load balancer = the Service of 6.1, failover + restart, performance in ch12, log every failure, listing 11.2, kubectl apply, IaC; delivers 6.1 promise) | taught |
| 11.4.5 Fault isolation and graceful degradation | p.373-374 | 11.5 "พังตัวเดียว อย่าให้ลามถึงผู้ใช้" (สมมุติ video-upload down, figure 11.13 redrawn, fault isolation + graceful degradation + bulkhead glossed, monolith contrast, four tools) | taught |
| 11.4.6 Simple techniques for fault tolerance | p.374-376 | 11.5 "timeout เลิกรอเมื่อนานเกิน" (http.request and Axios, สมมุติ Dropbox, fail fast, Axios default 0 per web-check, listing 11.3), "retry ลองใหม่อีกสักครั้ง" (สมมุติ 3 tries, fallacy from 1.2, listing 11.4 with our `let lastError;` and why (strict mode detail in expander), step-by-step, listing 11.5, attempts read from the code) | taught |
| 11.4.7 Advanced techniques for fault tolerance | p.377-379 | 11.5 "เครื่องมือขั้นสูง: job queue กับ circuit breaker" (job queue glossed, สมมุติ thumbnails, 1,000 uploads, the figure 11.15 flow told in our words with routes, survives crash, failed jobs retried, pacing/off-peak; circuit breaker glossed, our figure from 11.16, On/Off, super timeout, periodic check, harder to build; expander with Fowler's closed/open/half-open) | taught |
| 11.5 Continue your learning | p.379 | 11.5 "อ่านต่อ และทบทวน" (five observability books in expander, Chaos Engineering tied to 9.2 promise) | taught |
| Summary | p.380 | 11.5 "อ่านต่อ และทบทวน" (whole-chapter table: need, tool, episode; every summary bullet is taught in 11.1-11.5 above) | brief |

## Key points per section (plain words, as a reader would say them after reading)

### 11.1-11.2.3 (p.344-352) -> 11.1
- A healthy app needs four things: see what services do, protect customers when it breaks, triage, debug. -> 11.1 h2 1
- Log with console.log (stdout) and console.error (stderr); log important events and results, never secrets or personal data; more is better. -> 11.1 h2 2
- Unexpected errors: let the process die and Kubernetes restart it (default), or catch uncaughtException and continue; v2 logs then process.exit(1). -> 11.1 h2 3 + figure
- `docker compose up --build 2>&1 | tee debug.log` keeps the combined log in a file. -> 11.1 h2 4

### 11.2.4-11.2.7 (p.352-358) -> 11.2
- kubectl get pods for the full name, then kubectl logs <pod>. -> 11.2 h2 1
- Stern takes a regex and follows logs of every matching pod. -> 11.2 h2 2
- Kubernetes Dashboard shows pods, logs, shell; archived in 2026, Headlamp suggested. -> 11.2 h2 3
- Kubernetes has no log aggregation; use ready-made tools (Fluentd + Elasticsearch + Kibana, Prometheus + Grafana), but they are heavy. -> 11.2 h2 4-5
- Observability: OpenTelemetry traces made of spans show which service failed in one request. -> 11.2 h2 6 + figure

### 11.2.8 (p.358-361) -> 11.3
- Kubernetes already restarts crashed pods; probes let us define unhealthy ourselves. -> 11.3 h2 1
- RabbitMQ going away makes dependent services crash-loop. -> 11.3 h2 2
- readinessProbe /ready and livenessProbe /alive in the Deployment (listing 11.1). -> 11.3 h2 3
- Readiness failing removes the pod from the Service; liveness failing restarts the container. -> 11.3 h2 4 + figure
- The book ties /alive to RabbitMQ; current docs say keep dependency checks in readiness to avoid cascading restarts. -> 11.3 h2 5

### 11.3-11.3.2 (p.361-370) -> 11.4
- Finding the cause is the hard part; debugging is questions, hypotheses, experiments. -> 11.4 h2 1
- Seven steps; mitigate first (rollback, disable feature or service), reproduce with a failing test, isolate by halving. -> 11.4 h2 2 + figure
- On production: logs --previous, get pods, describe, exec -it, port-forward, check env vars and service names/ports. -> 11.4 h2 3

### 11.4-11.5, Summary (p.370-380) -> 11.5
- Expect bad input, hidden bugs, new bugs, failing dependencies; test the error paths. -> 11.5 h2 1
- Protect source data: automated backups you have restored, three copies, never overwrite or delete. -> 11.5 h2 2
- replicas: 3 behind the Service keeps serving when one pod dies. -> 11.5 h2 3
- Gateway contains a broken service so the rest of the app works (bulkhead). -> 11.5 h2 4 + figure
- Timeouts fail fast (Axios default is none); retry with a pause; job queue survives crashes; circuit breaker fails immediately while the target is down. -> 11.5 h2 5-7 + figure

## Forward promises from earlier episodes, delivered

| Promise (episode) | Delivered in |
|---|---|
| 2.1 debugging comes back in ch11 (remove unrelated parts) | 11.4 "เจ็ดขั้น" h3 5 |
| 3.1 running the image locally helps when a Kubernetes service misbehaves | 11.4 h3 4 |
| 3.3 more on monitoring and debugging in ch11 | 11.2, 11.4 |
| 4.1 Kubernetes brings crashed services back | 11.1 "ทางแรก", 11.3 h2 1 |
| 4.1 inspecting a container that crashed | 11.4 "ดู log และสถานะของพ็อด" (--previous) |
| 5.3 survive dependencies going down; better than wait-port | 11.3 (whole), 11.5 opening |
| 6.1 more than one pod in ch11 | 11.5 "มีสำเนาไว้แทนกัน" (replicas: 3) |
| 6.3 troubleshooting a deployment | 11.4 "หาบั๊กบน production" |
| 6.5 testing a service on production without exposing it | 11.4 "ต่อตรงเข้าเซอร์วิสข้างใน" (port-forward) |
| 8.3, 8.4 finding causes is told in ch11 | 11.4 |
| 9.2 chaos engineering reading at the end of ch11 | 11.5 "อ่านต่อ และทบทวน" |

## Fixer pass (2026-12-04)

Panel findings applied; see the bm11 fix-log. Book-figure narrations ("รูป 11.N ในเล่ม...") replaced by our own sentences; cross-references now name the episode topic; 11-3 puts the probe-outcome figure before listing 11.1. 11-4 stays one episode (about 10 min).
