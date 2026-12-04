# Coverage map: chapter 10 "Shipping FlixTube" (p.306-343)

Episodes: 10.1 = `chapter-10-1.astro` (intro, 10.1-10.4, p.306-312, 5 min), 10.2 = `chapter-10-2.astro` (10.5-10.6, p.312-317, 5 min), 10.3 = `chapter-10-3.astro` (10.7-10.7.3, p.317-323, 6 min), 10.4 = `chapter-10-4.astro` (10.7.4-10.7.6, p.324-332, 6 min), 10.5 = `chapter-10-5.astro` (10.8-10.12, Summary, p.332-343, 7 min).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Run notes: none. Owner's decision 2026-12-03: the whole chapter is told from the book (Compose, Jest, Playwright, local Kubernetes, AKS, GitHub Actions were not run on this machine). Checked against current official docs: `.reads-src/bootstrapping-microservices/ch10-web-check.md`. Every episode says so in its tone line; 10.2-10.5 carry a `RUN-PENDING` comment; what to run later is in the chapter's gpu-rows list (7 rows).

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.306 | 10.1 opening (assemble the whole app, run ch9 tests, deploy via CD) | taught |
| 10.1 No new tools! | p.306-307 | 10.1 "ไม่มีเครื่องมือใหม่" (table 10.1 with today's versions from web-check, minimum toolset, learn deeper later) | taught |
| 10.2 Getting the code | p.307 | 10.1 same h2 (zip or git clone, Git in 2.1) | taught |
| 10.3 Revisiting essential skills | p.308 | 10.1 "ทักษะที่กลับมาใช้" (skills table mapped to our episodes, figure 10.1 told in prose, practise advice) | taught |
| 10.4 Overview of FlixTube | p.309 | 10.1 "FlixTube ตัวเต็มมีอะไรบ้าง" (สมมุติ play request path, figure 10.2 redrawn, one DB server many databases) | taught |
| 10.4.1 FlixTube microservices | p.309-310 | 10.1 same h2 (table 10.2 with where each was first met) | taught |
| 10.4.2 Microservice project structure | p.310 | 10.1 "เซอร์วิสทุกตัวหน้าตาเหมือนกัน" (figure 10.3 as a text tree, links to 5.1 and 9.2-9.3) | taught |
| 10.4.3 The FlixTube monorepo | p.310-312 | 10.1 "ทุกเซอร์วิสอยู่ใน repo เดียว" (monorepo glossed, figure 10.4 as a text tree, shared files, four reasons, lost independent deploy, per-folder pipelines with สมมุติ, ch12 split) | taught |
| 10.5 Running FlixTube in development | p.312 | 10.2 "เปิดเซอร์วิสตัวเดียว" first paragraph (figure 10.5 told in prose: mock-storage + fixtures) | brief |
| 10.5.1 Booting an individual microservice | p.312-313 | 10.2 same h2 (npm install/start, production mode, env var errors, table of PORT/DBHOST/DBNAME/RABBIT, start:dev, three ways to handle MongoDB/RabbitMQ) | taught |
| 10.5.2 Booting the entire FlixTube application | p.314-315 | 10.2 "เปิดทั้งแอปในคำสั่งเดียว" (listing 10.1, version line obsolete, mongo 5.0 and rabbitmq 3.9 EOL, yml/yaml naming, up --build, wait for online, five-step UI tour, Ctrl-C + down --volumes) | taught |
| 10.6 Testing FlixTube in development | p.315 | 10.2 "เทสต์เซอร์วิสด้วย Jest" first paragraph (manual vs automated, tests copied from ch9, demo not full coverage) | brief |
| 10.6.1 Testing a microservice with Jest | p.315-316 | 10.2 same h2 (npm install, npm test, figure 10.6 = three passed, test:watch) | taught |
| 10.6.2 Testing the application with Playwright | p.316-317 | 10.2 "เทสต์ทั้งแอปด้วย Playwright" (root npm install, compose up, wait, second terminal npm test, one test x three browsers, npx playwright install, npm test means different tools + our figure) | taught |
| 10.7 FlixTube deep dive | p.317 | 10.3 opening (six aspects, split over 10.3 and 10.4) | brief |
| 10.7.1 Database fixtures | p.317-319 | 10.3 "fixture ใช้ได้ทั้งเทสต์และโชว์ผลงาน" (manual tests and demos, how unit/integration/e2e got data, db-fixture-rest-api origin, listing 10.2, file = collection, folder = fixture name, bad name, many files, JS vs JSON with ObjectId) | taught |
| 10.7.2 Mocking the storage microservice | p.319-322 | 10.3 "แทน azure-storage ด้วย mock-storage" (whole-service mock, figure 10.8 redrawn, convenience/speed/no interference, others unaware, too big for one computer + drop history, NOTE retold in own words, listing 10.3 explained, :z = SELinux shared label per Docker docs, npm-cache line, listing 10.4 swap back + env vars, Entra ID note, listing 10.5, drop-in replacement glossed, our path-traversal caution) | taught |
| 10.7.3 The gateway | p.322-323 | 10.3 "gateway ประตูเดียวของแอป" (single entry, UI + REST API, no auth yet, figure 10.9 redrawn, backends for frontends glossed, prefer one gateway, when to split, subdomains + DNS, forwarding, merging responses example) | taught |
| 10.7.4 The FlixTube UI | p.324-326 | 10.4 "หน้าเว็บแบบดั้งเดิม" (figure 10.10 told in prose, MPA/SPA/SSR glossed, React/Angular/Vue, tradeoffs, out of scope (framework-war joke cut), Express + Handlebars + vanilla JS, listing 10.6, Tailwind glossed, listing 10.7 explained, link to 9.6 test) | taught |
| 10.7.5 Video streaming | p.326-328 | 10.4 "เส้นทางของวิดีโอ จากคลาวด์ถึงจอ" (figure 10.11 redrawn with viewed message, listings 10.8-10.11 cut to key lines, video-storage name hides mock vs real, viewed -> history decoupled, missing async in printed listings noted and fixed) | taught |
| 10.7.6 Video upload | p.328-332 | 10.4 "เส้นทางของการอัปโหลด จากจอถึงคลาวด์" (figure 10.12 redrawn with uploaded message, figure 10.13 told in prose, listing 10.12, why fetch not Axios: build process + XMLHttpRequest glossed + old browsers, listings 10.13-10.15 cut to key lines, ObjectId id, video uploaded -> metadata, SDK calls still current per web-check) | taught |
| 10.8 Deploying FlixTube to our local Kubernetes | p.332-333 | 10.5 "ซ้อมบน Kubernetes ในเครื่องก่อน" (Compose easier for dev, practice before production, skippable, figure 10.14 told in prose, mock-storage) | taught |
| 10.8.1 Prerequisites for local deployment | p.333 | 10.5 same h2 (Docker Desktop Kubernetes + kubectl from 6.2, current Create cluster UI, no registry needed) | taught |
| 10.8.2 Local deployment | p.333-334 | 10.5 same h2 (local-kub/deploy.sh, WSL2, hardcoded and duplicated, build/apply/YAML) | taught |
| 10.8.3 Testing the local deployment | p.334 | 10.5 same h2 (get pods/deploy/services, NodePort >= 30000, localhost:port) | taught |
| 10.8.4 Deleting the local deployment | p.334 | 10.5 same h2 (delete.sh, reset, turn local Kubernetes off) | taught |
| 10.9 Manually deploying FlixTube to production | p.334-335 | 10.5 "ขึ้น production ด้วยมือ" (manual before automatic, harder, figure 10.15 told in prose, mock-storage in production only for ease) | taught |
| 10.9.1 Prerequisites for production deployment | p.335-336 | 10.5 same h2 (registry 3.4/7.4, cluster 6.4/7.5, attach 6.5, kubectl auth 6.4; AKS versions and attach-acr ABAC caveat from web-check) | taught |
| 10.9.2 Production deployment | p.336 | 10.5 same h2 (export CONTAINER_REGISTRY, docker login, production-kub/deploy.sh, WSL2, push + envsubst + pipe to kubectl) | taught |
| 10.9.3 Testing the production deployment | p.336 | 10.5 same h2 (kubectl checks, gateway EXTERNAL-IP) | taught |
| 10.9.4 Destroying the production deployment | p.337 | 10.5 same h2 (delete.sh) | taught |
| 10.10 Continuous deployment to production | p.337 | 10.5 "ให้ pipeline deploy ทีละเซอร์วิส" (hardest step, GitHub Actions as ch8, glorified shell script, figure 10.16 told in prose) | taught |
| 10.10.1 Prerequisites for continuous deployment | p.338 | 10.5 same h2 (GitHub account, registry + cluster, Base64 kubeconfig from 8.4) | taught |
| 10.10.2 Setting up your own code repository | p.338 | 10.5 same h2 (fork, four secrets table) | taught |
| 10.10.3 Deploying infrastructure | p.338 | 10.5 same h2 (infrastructure.sh, MongoDB + RabbitMQ once, stateless and managed DB advice from ch4) | taught |
| 10.10.4 One CD pipeline per microservice | p.339-340 | 10.5 same h2 (listing 10.16, NAME/DIRECTORY, paths gateway/**, workflow_dispatch default-branch note, our figure + สมมุติ, independent schedule, checkout@v7 and kubectl version updates, our notes: no test step, shared scripts/cd outside paths) | taught |
| 10.10.5 Testing the CD pipeline | p.340 | 10.5 same h2 (push console.log to main or Actions UI, trigger all services, kubectl checks, focus on features) | taught |
| 10.11 FlixTube in the future | p.340-341 | 10.5 "FlixTube วันหน้า" (two ch12 questions, figure 10.17 as a table of six ideas) | taught |
| 10.12 Continue your learning | p.341-342 | 10.5 "ทบทวน และฝึกต่อ" (practise, break it, roller coaster, revisit chapters, ch11/ch12 lead) + expander book list | taught |
| Summary | p.342-343 | 10.5 "ทบทวน และฝึกต่อ" (table of the chapter's scripts; every summary bullet is taught in 10.1-10.5 above, not restated) | brief |

## Key points per section (plain words, as a reader would say them after reading)

### 10.1-10.4 (p.306-312) -> 10.1
- Chapter 10 uses only tools met before; the book's versions are old today (Node 18, Kubernetes 1.25/1.27 out of support). -> 10.1 h2 1
- FlixTube = gateway, video-streaming, history, metadata, video-upload, azure-storage (+ mock-storage for dev); one DB server, many databases. -> 10.1 h2 3 + figure
- Every service is a Node.js project with the same layout. -> 10.1 h2 4
- Monorepo = one repo, many projects; GitHub Actions per-folder pipelines keep independent deploy. -> 10.1 h2 5

### 10.5-10.6 (p.312-317) -> 10.2
- npm start needs env vars PORT, DBHOST, DBNAME, RABBIT plus MongoDB and RabbitMQ; start:dev for live reload; three ways to supply dependencies. -> 10.2 h2 1
- docker compose up --build runs the whole app at localhost:4000; down --volumes to clean up; version line obsolete. -> 10.2 h2 2
- npm test runs Jest in metadata and Playwright at the repo root (one test x three browsers). -> 10.2 h2 3-4 + figure

### 10.7-10.7.3 (p.317-323) -> 10.3
- Fixtures: folder = fixture name, file = collection; useful for manual tests and demos too. -> 10.3 h2 1
- mock-storage replaces azure-storage under the same name and API so the app fits one computer; swap back via Compose comments. -> 10.3 h2 2 + figure
- Gateway is the only door; backends for frontends gives each kind of frontend its own gateway, only when their needs differ. -> 10.3 h2 3 + figure

### 10.7.4-10.7.6 (p.324-332) -> 10.4
- UI is an MPA rendered by the gateway with Handlebars and styled with Tailwind. -> 10.4 h2 1
- Video streams storage -> video-streaming -> gateway -> browser; viewed message reaches history. -> 10.4 h2 2 + figure
- Upload goes browser (fetch) -> gateway -> video-upload (new ObjectId, uploaded message to metadata) -> azure-storage. -> 10.4 h2 3 + figure

### 10.8-10.12, Summary (p.332-343) -> 10.5
- Practise on local Kubernetes, then deploy by hand to AKS, then automate; step back when stuck. -> 10.5 h2 1-2
- Production script adds push to registry and envsubst; gateway reached by its external IP. -> 10.5 h2 2
- Infrastructure (MongoDB, RabbitMQ) is applied once; each service has its own workflow scoped by paths. -> 10.5 h2 3 + figure
- Keep practising; ch11 health, ch12 scale. -> 10.5 h2 4-5
