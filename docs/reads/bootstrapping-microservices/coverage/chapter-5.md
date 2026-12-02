# Coverage map: chapter 5 "Communication between microservices" (p.129-168)

Episodes: 5.1 = `chapter-5-1.astro` (intro, 5.1-5.5, 10 min), 5.2 = `chapter-5-2.astro` (5.6-5.7, 8 min), 5.3 = `chapter-5-3.astro` (5.8-5.8.5, 7 min), 5.4 = `chapter-5-4.astro` (5.8.6-5.8.7, 8 min), 5.5 = `chapter-5-5.astro` (5.8.8-5.10, Summary, 5 min).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Run notes: `.reads-src/bootstrapping-microservices/ch05-run.md` (all four examples ran). The book drops video-storage for this chapter (video baked into video-streaming, p.132). Our examples 2-4 ran with a small **stand-in video-storage** (Express serving the file from disk) instead; the messaging code is the book's. The tone lines of 5.2-5.4 say so in one sentence.

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.129-130 | 5.1 opening + "เซอร์วิสต้องคุยกัน" (services collaborate, live reload revisit, HTTP direct + RabbitMQ indirect) | taught |
| 5.1 New and familiar tools | p.130 | 5.1 "เซอร์วิสต้องคุยกัน" (table: Compose/Docker 24.0.5, HTTP 1.1, RabbitMQ 3.12.4, amqplib 0.10.3) | taught |
| 5.2 Getting the code | p.130 | 5.1 "เซอร์วิสต้องคุยกัน" last paragraph (chapter-5 repo, example-1 to 4) | brief |
| 5.3 Getting our microservices talking | p.131-132 | 5.1 "เซอร์วิสต้องคุยกัน" (figure 5.1/5.2 in prose: HTTP already used in 4.2, third service history) | taught |
| 5.4 Introducing the history microservice | p.132-133 | 5.1 "เซอร์วิสต้องคุยกัน" (purpose of history, uses of viewing history, "viewed" message, video-storage dropped for the chapter) | taught |
| 5.5 Live reload for fast iterations | p.133-134 | 5.1 opening + "ทำไม live reload หายไปตอนย้ายเข้า Docker" (ch2 nodemon, ch3 code in image, supply chain, slow rebuilds, share code) | taught |
| 5.5.1 Creating a stub for the history microservice | p.134-135 | 5.1 "เตรียมเซอร์วิส history" (stub term, listing 5.1) | taught |
| 5.5.2 Augmenting the microservice for live reload | p.135-136 | 5.1 "เตรียมเซอร์วิส history" (nodemon dev dep, listing 5.2, start:dev convention, --legacy-watch polling + WSL2/VM) | taught |
| 5.5.3 Splitting our Dockerfile for development and production | p.136-138 | 5.1 "แยก Dockerfile ตอนพัฒนากับตอนขึ้นจริง" (naming, listings 5.3/5.4, missing COPY, CMD two lines + backslash, install at start for cache, comparison table with run numbers) | taught |
| 5.5.4 Updating the Docker Compose file for live reload | p.139-140 | 5.1 "ไฟล์ Compose แชร์โค้ดเข้าคอนเทนเนอร์" (listing 5.5, Dockerfile-dev promise from 4.1, two volumes, bind mount term, :z, figure 5.4 redrawn, six-step recipe) | taught |
| 5.5.5 Trying out live reload | p.140-141 | 5.1 "ลองแก้โค้ดตอนแอปรันอยู่" (up, Hello world vs listing, run log, only history restarts, break on purpose + run, recover) | taught |
| sidebar: Forcing a container to restart | p.141-142 | 5.1 expander "บังคับให้เซอร์วิสเริ่มใหม่โดยไม่แก้โค้ด" (save, touch run, compose build + restart) | expander |
| 5.5.6 Testing production mode in development | p.142-143 | 5.1 "ทดสอบโหมด production บนเครื่องเราด้วย" (cadence, -f prod compose file, env-var alternative, mocks (4.2 back-reference), what we ran) | taught |
| 5.5.7 What have we achieved? | p.143 | 5.1 "ลองแก้โค้ดตอนแอปรันอยู่" (what live reload gives: only the edited service restarts); the recap paragraph was cut as a restatement | brief |
| 5.6 Methods of communication for microservices | p.143 | 5.2 opening (phone vs counter note, สมมุติ) + "ส่งตรง กับ ส่งอ้อม" (direct/indirect vs sync/async naming) | taught |
| 5.6.1 Direct messaging | p.143-144 | 5.2 "ส่งตรง กับ ส่งอ้อม" (notification vs command, sequencing, receiver cannot ignore, tight coupling, figure 5.5 redrawn) | taught |
| 5.6.2 Indirect messaging | p.144-145 | 5.2 "ส่งตรง กับ ส่งอ้อม" (intermediary, two consequences, when to use, complexity cost, figure 5.6 redrawn) | taught |
| 5.7 Direct messaging with HTTP | p.145-146 | 5.2 "ทำไม HTTP และหาเซอร์วิสเจอได้ยังไง" (HTTP for messages not data, POST, figure 5.7 in prose) | taught |
| 5.7.1 Why HTTP? | p.146 | 5.2 "ทำไม HTTP และหาเซอร์วิสเจอได้ยังไง" (web foundation, REST APIs, every language) | taught |
| 5.7.2 Directly targeting messages at particular microservices | p.146-147 | 5.2 "ทำไม HTTP และหาเซอร์วิสเจอได้ยังไง" (DNS reminder, route reminder, container name = hostname, IP private network, Kubernetes ch6; figure 5.8 in prose) | taught |
| 5.7.3 Sending a message with HTTP POST | p.147-148 | 5.2 "ส่งข้อความ viewed ด้วย POST" (listing 5.6, five-step walk-through, JSON + payload terms, event handler, --snip-- filled by us) | taught |
| 5.7.4 Receiving a message with HTTP POST | p.148-149 | 5.2 "รับข้อความด้วย route ของ Express" (listing 5.7, req.body, JSON middleware + order before route, Express docs on Content-Type, run: non-JSON POST -> 500) | taught |
| 5.7.5 Testing the updated application | p.149-150 | 5.2 "ลองดูข้อความวิ่งจริง" + h3 "ถ้า history ไม่อยู่" (down between examples, run log, mongosh output, videos vs history collection, run: history stopped -> message lost) | taught |
| 5.7.6 Orchestrating behavior with direct messages | p.150 | 5.2 "ใช้ข้อความตรงคุมลำดับงาน" (controller, why "synchronous", easy to follow, figure 5.9 redrawn) | taught |
| 5.7.7 What have we achieved? | p.151 | 5.2 "ใช้ข้อความตรงคุมลำดับงาน" (command not notification, three downsides incl. single point of failure, lost message tied to the coupling downside) | taught |
| 5.8 Indirect messaging with RabbitMQ | p.151-152 | 5.3 opening + "ตัวกลางชื่อ RabbitMQ" (decoupling, harder to understand vs five benefits attributed to the book with the two this chapter shows, one server many queues; figure 5.10 in prose) | taught |
| 5.8.1 Why RabbitMQ? | p.152 | 5.3 "ตัวกลางชื่อ RabbitMQ" (mature, decade, author's go-to, AMQP, broker, libraries, amqplib, open source) | taught |
| 5.8.2 Indirectly targeting messages to microservices | p.152-154 | 5.3 "ส่งเข้าคิว แล้วผู้รับดึงออกเอง" (queue on the server, DNS for rabbit, never talk directly, push vs pull, figures 5.11/5.12 redrawn as one; exchange deferred to 5.4) | taught |
| 5.8.3 Creating a RabbitMQ server | p.154 | 5.3 "เพิ่มเซิร์ฟเวอร์ RabbitMQ ในไฟล์ Compose" (Erlang, Docker Hub like mongo, listing 5.8 fields) | taught |
| 5.8.4 Investigating the RabbitMQ dashboard | p.154-156 | 5.3 "ดูข้างในผ่าน dashboard" (up, localhost:15672 guest/guest, book's "no queues yet" attributed + example-3 asserts at startup + amq.* defaults, debugging value, plain image option, dashboard in production behind private network, how we checked it) | taught |
| 5.8.5 Connecting our microservice to the message queue | p.156-158 | 5.3 "ต่อเซอร์วิสเข้า RabbitMQ" + h3 "รอให้ RabbitMQ พร้อมก่อน" (amqplib install, listing 5.9, channel + why (RabbitMQ docs), listing 5.10, RABBIT URI + guest note ch10, depends_on (Docker docs), startup order, wait-port + npx + listing 5.11 + run, not robust ch11, MongoDB driver reconnects in one sentence) | taught |
| 5.8.6 Single-recipient indirect messaging | p.158-161 | 5.4 "ข้อความถึงผู้รับคนเดียว" + h3 ฝั่งรับ / ฝั่งส่ง / ลองรัน (สมมุติ job pool first, one-to-one, assert (amqplib term) vs create, listing 5.12 (typo + run in an expander), ack, Buffer, binary payload, listing 5.13, exchange + routing key + default exchange (RabbitMQ docs), run incl. queued messages while history stopped, durable vs persistent) | taught |
| 5.8.7 Multiple-recipient messages | p.161-164 | 5.4 "ข้อความถึงทุกคนที่สนใจ" + h3 ฝั่งรับ / ฝั่งส่ง / ลองรันแบบกระจาย (broadcast, recommendations snuck in, figure 5.14 redrawn, listing 5.14 five steps incl. routing key ignored by fanout, exclusive/memory leak, only bound queues get copies, listing 5.15 + name typo run, run with exchange/bindings, competing consumers = load balancing) | taught |
| 5.8.8 Emergent behavior with indirect messages | p.164-165 | 5.5 "ไม่มีใครคุม แต่แอปก็ทำงานได้" (no response, no central control, river figure 5.15 redrawn, emergent term, single point of failure vs queues, RabbitMQ can fail, unacked -> replica) | taught |
| 5.8.9 What have we achieved? | p.165 | 5.5 "ทำไมไม่ไปทางนี้ตั้งแต่แรก" (broadcast fits viewed, experience) | taught |
| 5.9 Microservices communication review | p.166 | 5.5 opening (สมมุติ view counter) + "เลือกให้ตรงงาน" (extensible without touching the sender, table 5.2 condensed: ten rows merged into six in our words, cited p.166, load-balancer note marked as ours) | taught |
| 5.10 Continue your learning | p.166-167 | 5.5 "ปิดบท" expander "อ่านต่อที่ไหน" (four Manning books, amqplib docs, wait-port repo) + production next in ch6 | expander |
| Summary | p.167-168 | not restated (recap); every point is taught where it belongs: volumes + nodemon 5.1, direct/indirect 5.2, RabbitMQ 5.3-5.4, wait-port until ch11 5.3, table 5.2 in 5.5 "เลือกให้ตรงงาน" | brief |

Counts: taught 33 · brief 3 · expander 2 · skipped 0 (38 rows).

## Key points per section (plain words, as a reader would say them after reading)

### Intro, 5.1-5.4 (p.129-133)
- Small services only add up to features if they can talk; we already used one HTTP call in 4.2. -> 5.1 h2 1
- New service history records what users watched; video-streaming tells it with a "viewed" message. -> 5.1 h2 1
- Tools: Compose, HTTP 1.1, RabbitMQ 3.12.4, amqplib 0.10.3; repo chapter-5, four examples. -> 5.1 h2 1 table
- video-storage is dropped for this chapter and returns after it. -> 5.1 h2 1

### 5.5 Live reload (p.133-143)
- Code copied into an image cannot change; good for production (supply chain), slow in development. -> 5.1 h2 2
- history starts as a stub; nodemon as dev dependency; start:dev; --legacy-watch polls (WSL2/VM). -> 5.1 h2 3
- Dockerfile-dev (no COPY src, npm install at start from cache, start:dev) vs Dockerfile-prod (npm ci --omit=dev, COPY src, npm start). -> 5.1 h2 4 + table
- Compose uses Dockerfile-dev and two volumes (code, npm cache); :z; six-step recipe for every service. -> 5.1 h2 5 + figure
- Edit -> only that service restarts; break on purpose to learn errors; save/touch/compose restart forces a restart. -> 5.1 h2 6 + expander
- Test production mode locally every few hours with a separate compose file and -f. -> 5.1 h2 7

### 5.6-5.7 Direct messaging with HTTP (p.143-151)
- Direct = named receiver + immediate response, tight coupling; indirect = intermediary, no reply, loose coupling, harder to trace. -> 5.2 h2 1 + figure
- Messages are notifications or commands; direct suits commands and sequences. -> 5.2 h2 1
- HTTP is everywhere; DNS turns the container name into a private IP. -> 5.2 h2 2
- Listing 5.6 sends a POST with a JSON payload to http://history/viewed; listing 5.7 receives it on a POST route and stores it. -> 5.2 h2 3-4
- Test: video plays, log shows both sides, database gets a record per view. -> 5.2 h2 5
- Direct messages let one controller orchestrate others; downsides: one target at a time, coupling, single point of failure. -> 5.2 h2 6 + figure

### 5.8-5.8.5 RabbitMQ setup (p.151-158)
- A queue in the middle decouples sender and receiver; harder to understand, many side benefits. -> 5.3 h2 1
- RabbitMQ: mature, AMQP, libraries everywhere, amqplib, open source, Erlang. -> 5.3 h2 1 + h2 3
- Messages go to a queue or exchange on the server; push (HTTP) vs pull (queue). -> 5.3 h2 2 + figure
- Listing 5.8: management image, ports 5672/15672, restart always; dashboard at 15672 with guest/guest. -> 5.3 h2 3-4
- Listings 5.9-5.10: connect + channel, RABBIT URI, depends_on; wait-port (listing 5.11) until ch11; MongoDB driver reconnects. -> 5.3 h2 5 + h3

### 5.8.6-5.8.7 Queues and exchanges (p.158-164)
- Single-recipient: each message to one receiver; assert queue, consume, parse, store, ack; publish to the queue. -> 5.4 h2 1 + h3s
- Multiple-recipient: fanout exchange; each receiver binds its own anonymous exclusive queue; publish to the exchange. -> 5.4 h2 2 + figure + h3s
- Shared queue = receivers compete (load balancing); broadcast is generally more useful. -> 5.4 last h3

### 5.8.8-5.10, Summary (p.164-168)
- Indirect messages have no central control; behaviour emerges; no single point of failure; unacked messages are redelivered. -> 5.5 h2 1 + figure
- Broadcast fits "viewed"; the detour was for experience. -> 5.5 h2 2
- Table 5.2: when to use HTTP vs RabbitMQ. -> 5.5 h2 3 (rewritten)
- Resources and next chapter (production). -> 5.5 h2 4

## Where each key point lands (2026-12-02)

All key points above are placed; none is missing. Kept short on purpose: the zip download URL and git clone line in 5.2 (named as the chapter-5 repo), the bind-mount docs URL (named, not linked), the RabbitMQ server GitHub URL (named as open source), the amqplib and wait-port URLs in 5.10 (named), figure 5.13 (a dashboard screenshot; described, not redrawn).

## Book issues flagged in the episodes (all run-verified)
- p.140 says the stub prints "Hello world!"; listing 5.1 prints "Microservice online.": 5.1 "ลองแก้โค้ดตอนแอปรันอยู่".
- Listings 5.3/5.4 use node:18.5.0, listing 5.11 uses 18.17.1; we used 18.17.1 throughout and did not try 18.5.0: 5.1 Dockerfile h2.
- p.150 says to look in the `videos` collection; listing 5.7 writes to `history`: 5.2 "ลองดูข้อความวิ่งจริง".
- Listings 5.12 and 5.14 print `async (msg) {` without `=>` (SyntaxError): 5.4 ฝั่งรับ, expander.
- Listing 5.15 defines `broadcastViewedMessage` but calls `sendViewedMessage` (ReferenceError, HTTP 500): 5.4 ฝั่งส่ง (exchange). The sentence before the listing cites `chapter-4/example-4`; not mentioned in the episode (no learning value).
- `version: '3'` obsolete warning in Compose v5 (still runs): 5.1.

## We filled in (by design, not book errors)
- Listing 5.7 leaves out `app.use(express.json())` and sends the reader to the repo (p.149); we show it, and the run shows a non-JSON POST -> 500: 5.2 "รับข้อความด้วย route ของ Express".
- `--snip--` bodies of listing 5.6 (console.log lines) and the chapter's video-streaming for example-1.

## Run status
- example-1 to 4 ran on Windows 11, Docker Desktop 29.6.2, Compose v5, node:18.17.1, rabbitmq:3.12.4-management, mongo:7.0.0.
- Stand-in video-storage for examples 2-4; the book's chapter-5 video-streaming serves the video itself instead (p.132). Stated in one sentence in the tone lines of 5.2, 5.3, 5.4 and in the file comments.
- Claims from official docs, not the book or the run (cited in the text): depends_on waits only for "running" (docs.docker.com/compose/how-tos/startup-order), :z is an SELinux label (docs.docker.com/engine/storage/bind-mounts), express.json parses only matching Content-Type (expressjs.com/en/5x/api/express), default exchange + routing key, fanout ignores routing key, durable vs persistent, amq.* pre-declared (rabbitmq.com/tutorials/amqp-concepts), channels share one TCP connection and unacked deliveries are requeued on channel close (rabbitmq.com/docs/channels).
- Not run (and said so where it matters): the production compose file with -f, `docker compose build history` on its own, nodemon without --legacy-watch, RabbitMQ still booting (ECONNREFUSED) case, competing consumers on one queue, a receiver crashing mid-message, the dashboard in a browser (checked through its HTTP API instead).
