# Coverage map: chapter 4 "Data management for microservices" (p.89-128)

Episodes: 4.1 = `chapter-4-1.astro` (chapter intro, 4.1-4.3, 10 min), 4.2 = `chapter-4-2.astro` (4.4, 10 min, not run), 4.3 = `chapter-4-3.astro` (4.5-4.5.2, 9 min), 4.4 = `chapter-4-4.astro` (4.5.3-4.7, Summary, 5 min).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Run notes: `.reads-src/bootstrapping-microservices/ch04-run.md` (4.3 and 4.5 ran; 4.4 did not run, see Run status).

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.89-90 | 4.1 opening + "บทนี้แอปจะโตจากหนึ่งเป็นสาม" (files vs database, second service, metadata excuse) | taught |
| 4.1 New tools | p.90 | 4.1 "บทนี้แอปจะโตจากหนึ่งเป็นสาม" (tool list with versions; why Compose: 10 services) | taught |
| 4.2 Getting the code | p.91 | 4.1 "บทนี้แอปจะโตจากหนึ่งเป็นสาม" last paragraph (git clone chapter-4, example-1 to 3, we typed the code) | brief |
| 4.3 Developing microservices with Docker Compose | p.91-92 | 4.1 opening hook + "บทนี้แอปจะโตจากหนึ่งเป็นสาม" (figure 4.2 redrawn; db is a container but not a microservice) | taught |
| 4.3.1 Why Docker Compose? | p.92-93 | 4.1 "ทำไมต้อง Docker Compose" (two earlier ways, local Kubernetes too heavy, simulate Kubernetes, bundled, Go/Python) | taught |
| 4.3.2 Creating our Docker Compose file | p.93-96 | 4.1 "ไฟล์เดียวที่จดทุกอย่างไว้" (definition, folder per service, listing 4.1, field table, dockerfile explicit, 4000+ ports, restart "no", figure 4.3/4.13 redrawn) | taught |
| sidebar: YAML | p.96 | 4.1 "ไฟล์เดียวที่จดทุกอย่างไว้" (YAML term popover: recursive acronym, like JSON, human readable) | brief |
| 4.3.3 Booting our microservices application | p.96-97 | 4.1 "บูตด้วยคำสั่งเดียว" (up, --build trap, log prefix, book vs real log, version warning, localhost:4000, 1 vs 20 commands, most important command) | taught |
| 4.3.4 Working with the application | p.98 | 4.1 "ทำงานกับแอปที่รันอยู่" (-d hides output, logs, second terminal, compose ps real output, docker ps vs compose ps scoping) | taught |
| 4.3.5 Shutting down the application | p.99-100 | 4.1 "ปิดแอปให้สะอาด" (stop, Ctrl-C twice problem, stop keeps containers, Exited (137) run, down removes network run, --volumes, reboot chain) | taught |
| sidebar: Shell scripts | p.100 | 4.1 expander "เก็บคำสั่งยาว ๆ ไว้ใน shell script" (up.sh, down.sh, reboot.sh, Windows .bat / WSL2) | expander |
| 4.3.6 Why Docker Compose for development, but not production? | p.100-101 | 4.1 "ทำไมใช้แค่ตอนพัฒนา" (one file one command, local Kubernetes in ch6, switching projects, sub-configurations, Compose on a VM is clunky, ch12, not gospel) | taught |
| 4.4 Adding file storage to our application | p.101-102 | 4.2 opening + "แยกเซอร์วิสมาดูแลที่เก็บไฟล์" (cloud vendors, SoC + SRP, intermediary service, figure 4.5 redrawn) | taught |
| 4.4.1 Using Azure Storage | p.102-103 | 4.2 "เปิดที่เก็บไฟล์บน Azure" (definition, private access, authenticate) | taught |
| sidebar: Why Azure Storage? | p.102-103 | 4.2 expander "ทำไมต้อง Azure Storage" (S3/GCS equal, code differs, porting note p.108); hot-swappable in "เพิ่มเซอร์วิสที่สองในไฟล์ Compose" | expander |
| 4.4.1 sub: Creating an Azure Storage account | p.103-105 | 4.2 h3 "สร้าง storage account" (portal steps, resource group, name, cheaper option, Review + Create, Access Keys: name + one key, no connection string) | taught |
| 4.4.1 sub: Uploading your video to Azure Storage | p.105-106 | 4.2 h3 "อัปโหลดวิดีโอ" (Containers, Azure container is a folder, videos, Private, blob = file, upload) | taught |
| 4.4.1 sub: Creating a microservice to read Azure Storage | p.106-109 | 4.2 "เซอร์วิสที่อ่านไฟล์จาก Azure" (azure-storage naming, layout figure 4.12, npm install, listing 4.2 + part table, async/Express 5) | taught |
| 4.4.1 sub: Testing our new microservice independently | p.109-110 | 4.2 h3 "ทดสอบเดี่ยว ๆ ก่อน" (why test alone, export/set, PowerShell line added, npm start / start:dev, URL) | taught |
| 4.4.2 Updating the video-streaming microservice | p.111-112 | 4.2 "ให้ video-streaming ส่งต่อคำขอ" (listing 4.3 walk-through, phone-transfer analogy, ch5, hardcoded path, mocking ch9/ch10) | taught |
| 4.4.3 Adding our new microservice to the Docker Compose file | p.112-114 | 4.2 "เพิ่มเซอร์วิสที่สองในไฟล์ Compose" (listing 4.4, ${VAR} from shell + unset warning run, container name video-storage abstraction, figure, hot-swap) | taught |
| 4.4.4 Testing the updated application | p.114-116 | 4.2 "บูตสองเซอร์วิส แล้วทดสอบ" (up, book log + note that listings print nothing, 2 terminals / 4 commands vs 1, two test URLs, internal service private in production, ch12) | taught |
| 4.4.5 Cloud storage vs. cluster storage | p.116 | 4.2 "ทำไมไม่เก็บไฟล์ไว้ในคลัสเตอร์" (Kubernetes volumes, cheap/managed, stateless, blue-green, DNS switch back) | taught |
| 4.4.6 What did we achieve? | p.116-117 | 4.2 "ได้อะไรมา" (small app, upload in ch10, swap/multiple providers, spider web ripple note, SoC/SRP responsibilities list) | taught |
| 4.5 Adding a database to our application | p.117-118 | 4.3 opening + "ฐานข้อมูลจะเก็บอะไร" (dynamic data, not a DB design chapter, metadata = path, only video-streaming connects; figure 4.14 in prose) | taught |
| 4.5.1 Why MongoDB? | p.118 | 4.3 "ทำไม MongoDB" (NoSQL, instant via Docker, easy install, schema-free, Mongoose/ORM, query/performance/scale per the author, languages, docs, open source) | taught |
| 4.5.2 Adding a database server in development | p.119 | 4.3 "เพิ่มฐานข้อมูลในไฟล์ Compose" (one server many dbs, layout figure 4.15) | taught |
| 4.5.2 sub: Adding the database server to the Docker Compose file | p.119-121 | 4.3 "เพิ่มฐานข้อมูลในไฟล์ Compose" + h3 "port ของฐานข้อมูลมีสองฝั่ง" (listing 4.5, image not build, renumbered ports, DBHOST/DBNAME, restart always, 4000:27017 both sides, port figure, up -d db run) | taught |
| 4.5.2 sub: Updating the video-streaming microservice to use a database | p.121-123 | 4.3 "ให้ video-streaming ถามฐานข้อมูล" + h3 "ทำไมใช้ id ไม่ใช้ที่อยู่ไฟล์" (driver install, listing 4.6, main/C joke, catch, four steps, flow figure, id vs path reasons incl. attacker) | taught |
| 4.5.2 sub: Loading some test data into our database | p.123-124 | 4.3 "ใส่ข้อมูลทดสอบ" (mocking vs fixture, three ways, Studio 3T names + author's book, steps, listing 4.7, $oid, mongosh run, db created on first write, host driver read) | taught |
| 4.5.2 sub: Testing our updated application | p.124 | 4.3 "ทดสอบทั้งแอป" + h3 port bug, id cases table, crash, data after down | taught |
| 4.5.3 Adding a database server in production | p.124-125 | 4.4 "ฐานข้อมูลบน production" (ch6 in-cluster first, separate VM or managed db, stateless, parallel versions, security/backup, startups) | taught |
| 4.5.4 Database-per-microservice or database-per-application? | p.125-126 | 4.4 "หนึ่งเซอร์วิส หนึ่งฐานข้อมูล" (naming, rule, server shared OK, OOP encapsulation, REST API, invented recommendations case, figure, integration point fragile, breaking the rule, anti-pattern, ch12) | taught |
| 4.5.5 What did we achieve? | p.126 | 4.4 "คำสั่ง Compose ที่ใช้ในบทนี้" (two data methods, abstraction, db per service, first communication, next chapter) | brief |
| 4.6 Docker Compose review | p.126-127 | 4.4 "คำสั่ง Compose ที่ใช้ในบทนี้" (two commands into one, many containers one command, figure 4.16 redrawn, table 4.2 + logs/--volumes) | taught |
| 4.7 Continue your learning | p.127-128 | 4.4 "คำสั่ง Compose ที่ใช้ในบทนี้" (Azure in ch6/7/10, book list summarized, Compose docs, next chapter) | brief |
| Summary | p.128 | 4.4 "คำสั่ง Compose ที่ใช้ในบทนี้" (restates; every bullet is taught in 4.1-4.4) | brief |

Counts: taught 28 · brief 6 · expander 2 · skipped 0 (36 rows).

## Key points per section (plain words, as a reader would say them after reading)

### Chapter intro, 4.1, 4.2 (p.89-91)
- Apps need two kinds of data storage: files (assets, uploads) and a database for data the app creates and changes. -> 4.1 h2 1
- File storage comes with a second microservice; the database records each video's path, mostly as an excuse to have one. -> 4.1 h2 1
- More containers means a new tool; running build/run per container does not scale (10 services). -> 4.1 opening
- Tools: Docker Compose (bundled), Azure Storage + @azure/storage-blob 12.15.0, MongoDB 7.0.0 + mongodb 6.0.0. -> 4.1 list
- Code in the chapter-4 repo, three examples. -> 4.1 last paragraph of h2 1

### 4.3 Docker Compose (p.91-101)
- The app goes from 1 to 3 containers; the db is a container but not a microservice (figure 4.2). -> 4.1 figure + paragraph
- Local Kubernetes is heavy; Compose "simulates" it and builds/runs/manages many services; open source, Go. -> 4.1 "ทำไมต้อง Docker Compose"
- Compose file = script to build an app from many containers, an aggregate of Dockerfiles; each service in its own subfolder; compose file at the root. -> 4.1 "ไฟล์เดียวที่จดทุกอย่างไว้"
- Listing 4.1 fields map to chapter 3's flags; Dockerfile named explicitly for chapter 5; ports from 4000 to avoid clashes; restart "no" so crashes stay visible. -> same h2 (table, paragraphs)
- YAML is a human-readable data format like JSON. -> YAML popover
- `docker compose up --build`; --build avoids testing stale code; log prefix names the container; open localhost:4000/video; 1 command vs 20; the most important command. -> 4.1 "บูตด้วยคำสั่งเดียว"
- -d hides output (logs recovers it); compose ps vs docker ps (scope to the project). -> 4.1 "ทำงานกับแอปที่รันอยู่"
- stop or Ctrl-C (press once); stop keeps containers for debugging (ch11); down removes; --volumes for a clean restart; down && up to reboot; Ctrl-C then down. -> 4.1 "ปิดแอปให้สะอาด"
- Sidebar: wrap long commands in shell scripts; Windows needs WSL2 or .bat. -> expander
- Compose for dev (one file, one command, switch projects); not for production (VM + Docker + Compose is clunky, hard to automate, does not scale); your choice may differ. -> 4.1 "ทำไมใช้แค่ตอนพัฒนา"

### 4.4 File storage (p.101-117)
- Cloud storage is common (Azure, S3, GCS); a separate video-storage service wraps it (SoC, SRP). -> 4.2 h2 1
- Azure Storage hosts private/public files; we keep them private so only our frontend serves them. -> 4.2 h2 2
- Sidebar: any vendor works; code differs; porting is not trivial. -> expander
- Portal: storage account, resource group, name, Review + Create, Access Keys (name + one key). -> h3 "สร้าง storage account"
- Containers in Azure Storage are folders; create "videos", private; a blob is a file; upload the video. -> h3 "อัปโหลดวิดีโอ"
- azure-storage named after the provider; install @azure/storage-blob; listing 4.2 streams a blob by ?path=. -> 4.2 h2 3
- Test a service alone first; set env vars; npm start or start:dev; open localhost:3000/video?path=... -> h3 "ทดสอบเดี่ยว ๆ ก่อน"
- Listing 4.3 forwards the request with Node's http module; path still hardcoded; mocking later (ch9, ch10). -> 4.2 h2 4
- Listing 4.4: env vars passed from the shell; container named video-storage (not azure-storage) so video-streaming does not depend on the vendor; hot-swappable. -> 4.2 h2 5 + figure
- Two services, one command; test at 4001 (both) and 4000 (storage only); internal services are private in production (security, ch12). -> 4.2 h2 6
- Cloud storage over cluster volumes: simple, cheap, managed; stateless clusters enable blue-green with a DNS switch. -> 4.2 h2 7
- Achieved: a small microservices app; storage details hidden in one service; minimal coupling avoids ripple; responsibilities of the two services. -> 4.2 h2 8

### 4.5-4.5.2 MongoDB in development (p.117-124)
- Every app needs a db; not a db design chapter; first use is video metadata (path); only video-streaming uses the db. -> 4.3 h2 1
- MongoDB: popular NoSQL, instant via Docker, schema-free (Mongoose for schema), good query/perf/scale per the author, multi-language, open source. -> 4.3 h2 2
- One db server, many databases; example-3 adds a fixture file. -> 4.3 h2 3
- Listing 4.5: db from the public mongo image (no build), restart always, DBHOST/DBNAME, 4000:27017 (27017 inside, 4000 on the host to avoid clashing). -> 4.3 h2 3 + h3 + figure
- Listing 4.6: connect in main, look up by ObjectId, 404 if missing, forward the stored path. -> 4.3 h2 4 + figure
- IDs not paths: storage can be restructured, other databases reference videos by id, internal paths do not leak (attackers). -> h3 "ทำไมใช้ id ไม่ใช้ที่อยู่ไฟล์"
- Fixture vs mocking; load via code, MongoDB Shell or Studio 3T; create database, collection, insert listing 4.7. -> 4.3 h2 5
- Test at localhost:4002/video?id=5d9e690ad76fe06a3d7ae416. -> 4.3 h2 6

### 4.5.3-4.7, Summary (p.124-128)
- Production: ch6 puts MongoDB in the cluster for ease; prefer a separate VM or managed db; stateless cluster; managed db brings maintenance, protection, backups. -> 4.4 h2 1
- One database per microservice, shared server OK; encapsulate like OOP; sharing a db as an integration point is fragile and blocks independent evolution; break the rule only deliberately (anti-pattern, ch12). -> 4.4 h2 2 + figure
- Achieved: two data methods, abstraction, db per service, first service-to-service call; next chapter: communication and live reload for the whole app. -> 4.4 h2 3
- Compose review: lifecycle up/down (figure 4.16), table 4.2. -> 4.4 h2 3 figure + table
- Continue learning: Azure and MongoDB books, Data Wrangling with JavaScript, Compose docs. -> 4.4 h2 3 (summarized, titles not listed)

## Where each key point lands (2026-12-02)

All key points above are placed; none is missing. Small items kept short on purpose: the three Compose doc URLs and the four book titles in 4.7 (named in one sentence; URLs reduced to docs.docker.com/compose), the "Abracadabra" line (kept as "เหมือนเสกได้"), the walk-button joke and the "recovering C programmer" joke (both cut in the panel round: they slowed the Ctrl-C point and needed C background), Docker Compose's GitHub URL (named as open source, not linked).

## Book issues flagged in the episodes
- Listing 4.5 maps `"4002:3000"` while `PORT=80`: 4.3 h3 "URL ของเล่มใช้ไม่ได้". Run-verified: `Empty reply from server`; `"4002:80"` reaches the service.
- p.97 log shows `/usr/src/app` and `Microservice online`; the real output differs: 4.1 "บูตด้วยคำสั่งเดียว". Run-verified.
- p.114 log lines `Forwarding video requests...` / `Serving videos from...` are not printed by listings 4.2/4.3 (no console.log): 4.2 "บูตสองเซอร์วิส". Read-verified only (not run).
- Listing 4.7 `{"$oid": ...}` is import syntax; mongosh needs `ObjectId("...")`: 4.3 "ใส่ข้อมูลทดสอบ". Run-verified.
- p.99 says containers may get their old filesystem back without --volumes; with mongo:7.0.0 and `down`/`up` the data was gone and the old anonymous volumes were orphaned: 4.3 h3 "ข้อมูลหายไหมหลัง down". Run-verified.
- `version: '3'` is obsolete in Compose v5 (warning, still runs): 4.1. Run-verified.
- Listings 4.3/4.6 do not handle `http.request` errors: with video-storage down the service exits (1): 4.3 h3 "ลองกวนด้วย id แบบต่าง ๆ". Run-verified.

## Run status
- 4.3 (example-1) and 4.5 (example-3 without storage) ran on Windows 11, Docker Desktop 29.6.2, Compose v5.3.1; the book's sample video was replaced by a 5-second ffmpeg file with the same name (66,392 bytes), stated in 4.1.
- 4.4 did NOT run: no Azure account (agreed), and the Azurite image could not be pulled on this machine. Episode 4.2 says so in one line at the top and gives book outputs only. Every spot to update after a run is marked `RUN-PENDING` (Astro comments, not rendered) in `chapter-4-2.astro` (4 spots) and `chapter-4-3.astro` (1 spot: full video with a known id). Prepared code: SCRATCH/bm4/code/example-2 and example-3 (`STORAGE_ENDPOINT` for Azurite).
- The mongosh command shown in 4.3 (`docker exec db mongosh video-streaming --eval '...insertOne(...)'`) is written in the form that was run; its exact flags were not logged in the run notes, only the output.
