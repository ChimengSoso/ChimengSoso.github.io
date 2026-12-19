# Coverage map · Build Financial Software with Generative AI · Chapter 3 "Getting started with Docker"

Book pages p.65-93 (PDF pages 85-113; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-3-1` (opener, 3.1-3.2.1), `chapter-3-2` (3.2.2-3.2.4 + Table 3.1), `chapter-3-3` (3.3.1-3.4.1), `chapter-3-4` (3.5-3.6.3), `chapter-3-5` (3.7-3.8 + Summary). Reading time 6 / 6 / 7 / 6 / 5 min.
Runs: SCRATCH fin3/run-notes/run.md (runner, 2026-12-06): Windows 11, Docker Engine 29.6.2, Compose v5.3.1, compose project `fin3`, host ports 18001/18003/18080 (book: 8000/3000/8080). Screenshots by headless Edge (CloudBeaver start + query, health.html before/after CORS fix).
Reconstructions (said in each episode): db/Dockerfile, init.sql, api/Dockerfile, the `/` and `/health/status` endpoint bodies, the nginx mount (book prints none of them); health.html is listing 3.7 with our port and an added `.catch`; origins gets `http://localhost:18003` added; slim Dockerfile and the psycopg[binary] image are our experiments; CloudBeaver admin env vars are our test values to skip today's setup wizard.
Book text issues told plainly: compose user `admin` (3.2.2) vs code user `postgres` (listing 3.8) breaks with the book's own error; listing 3.4 as printed in our copy lacks a colon after `postgres_data` (fails validation); Table 3.1 gives CloudBeaver internal port 8080 vs listing 3.3's 8978; `POSTGRESS_PASSWORD` typo p.90; the CORS sidebar says preflight requests trigger the error but our simple GET was blocked too; our image sizes reverse the book's slim/alpine order (446 vs 418 MB), not a book error: our slim ran Python 3.12 vs alpine's 3.15, said in the episode.
Status: filled 2026-12-06 by the writer. 44 rows: 36 taught, 6 brief, 1 expander, 1 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (factors: size vs experience, requirements, risk, infrastructure; constructive feedback) | p.65-66 | 3-1 · h2 "งานหลายชิ้น เริ่มชิ้นไหนก่อน" (four-item list + feedback paragraph) | taught |
| 3.1 Where to begin (comfortable piece, unknown piece, whole project as Hello Worlds) | p.66-67 | 3-1 · same h2 + own figure "แผนของบทนี้" | taught |
| Figure 3.1 Overview of ACH system components | p.67 | 3-1 · own figure (web, API, DB, CloudBeaver as Hello World) + Next.js said to come later | brief: chapter 1-1 already redrew the Next.js/FastAPI/Postgres overview; ours shows this chapter's stack |
| Docker in Action pointer, explore without installing | p.67 | 3-1 · paragraph after the figure | brief |
| Sidebar: Is the monolith dead? | p.67-68 | 3-1 · expander "monolith ตายแล้วหรือยัง" (สมมุติ payroll monolith, PoC, right time) | expander |
| 3.2 Creating a docker-compose.yml file (container as mini-VM, pom.xml/Maven, Compose) | p.68 | 3-1 · h2 "Docker Compose: ไฟล์เดียวคุมหลาย container" | taught |
| Listing 3.1 (Copilot, comments only) | p.68 | 3-1 · same h2, one sentence | brief: nothing to run |
| Listing 3.2 (ChatGPT four services) + annotations | p.69 | 3-1 · same h2: skeleton CodeBlock, book's two flags (version, Dockerfile.fastapi), our `docker compose config` run, missing ./nginx ./app, wrong image name | taught |
| Lesson: started too big, short feedback loops | p.69-70 | 3-1 · same h2 last paragraph | taught |
| 3.2.1 Creating a CloudBeaver container (why first, pgAdmin, DataGrip, IDE) | p.70 | 3-1 · h2 "container แรก: CloudBeaver" | taught |
| Listing 3.3 + version tag obsolete + prompt to remove it | p.70-71 | 3-1 · CodeBlock + port mapping figure (own) + our warning run + "feed back into the system" | taught |
| docker-compose vs docker compose | p.71 | 3-1 · paragraph after the port figure (both print v5.3.1 here) | taught (our addition) |
| Port already allocated, netstat / tasklist | p.71 | 3-1 · h3 "พอร์ตที่ถูกจองไปแล้ว" (our clash on 18095, netstat run; tasklist not run) | taught |
| Figure 3.2 CloudBeaver welcome screen | p.71 | 3-1 · h3 "หน้าแรกของ CloudBeaver วันนี้ไม่เหมือนในเล่ม" (today's wizard, our env vars, our screenshot with callouts, login needed) | taught: book image replaced by our screenshot |
| 3.2.2 Create a PostgreSQL container + Listing 3.4 | p.72 | 3-2 · h2 "ฐานข้อมูลที่เล็กที่สุดที่พอใช้" (skeleton, volume, exposed 5432, as-printed validation error) | taught |
| Sidebar: What is YAGNI? (+ MVP) | p.72-73 | 3-2 · same h2 (สมมุติ Excel export, MVP, DB still required) | taught |
| Minimal postgres service, network and volume removed | p.73 | 3-2 · same h2 CodeBlock + paragraph | taught |
| SQL script that creates health_check on first build | p.73 | 3-2 · h3 "ให้ฐานข้อมูลมีข้อมูลตั้งแต่เกิด" (our init.sql + db Dockerfile, initdb.d, runs once) | taught |
| Sidebar: Health checks (Kubernetes, readiness/liveness) | p.73-74 | 3-2 · expander "health check" | brief: in an expander, 3.8 is taught in 3-5 |
| Four commands build / up / stop / down + chaining | p.74 | 3-2 · h3 "สี่คำสั่งที่ใช้ทั้งบท" (list, our stop run, down resets table, own lifecycle figure) | taught |
| 3.2.3 API container (image, Dockerfile, FROM/COPY/RUN/CMD, Uvicorn/ASGI) | p.74-75 | 3-2 · h2 "container ของ API: Dockerfile ตัวแรก" (our Dockerfile) | taught |
| latest tag vs pinned versions, development project | p.75 | 3-2 · h3 "latest ของวันนี้กับพรุ่งนี้อาจไม่ตรงกัน" (our Python 3.15.2 / PostgreSQL 19.0) | taught |
| Sidebar: Python requirements.txt (version specifiers, VCS/URL/local, pip freeze) | p.75-76 | 3-2 · same h3 (our example specifiers labelled, pip freeze) | taught |
| Hello World at localhost:8000 | p.76 | 3-2 · same h2 end (our curl on 18001) | taught |
| 3.2.4 Web server container (nginx vs Apache, port 3000:80) | p.76 | 3-2 · h2 "หน้าเว็บบน nginx กับพอร์ต 3000:80" | taught |
| 3.3 Connecting our containers (intro) + Table 3.1 | p.76-77 | 3-2 · end of same h2, own stack figure "(ปรับจาก Table 3.1)" + table's 8080/8978 mismatch + teaser | taught |
| 3.3.1 Connecting to the database + Listing 3.5 | p.77 | 3-3 · h2 "API อ่านตาราง health_check" (psycopg[c], connection string, our endpoint, runs OK then two rows, CloudBeaver screenshot) | taught |
| Returning all rows; uppercase SQL | p.77 | 3-3 · paragraph after the screenshot | brief |
| Sidebar: Exposed ports and internal networks | p.78 | 3-3 · h3 "postgres ไม่มีพอร์ตบนเครื่อง ..." (our ps output, own inside/outside figure) | taught |
| 3.3.2 Troubleshooting PostgreSQL and FastAPI (logs, server running?, localhost, password, NameError) | p.78-79 | 3-3 · h2 "เมื่อต่อไม่ติด อ่าน log ก่อน" + h3 "ชื่อผู้ใช้ที่เล่มเขียนไว้ไม่ตรงกันเอง" (our error runs, admin/postgres mismatch, dbname=admin finding; NameError told, not reproduced) | taught |
| 3.4 Calling our API (why a page, d3, listings 3.6-3.7, d3 v6->v7, URL from outside) | p.79-81 | 3-3 · h2 "หน้าเว็บเรียก API" | taught |
| CORS error + sidebar (headers, simple vs preflight) | p.81 | 3-3 · h3 "CORS: server ตอบแล้ว ..." (our console text, curl shows browser blocks, own sequence figure, four headers, preflight claim vs our simple GET) | taught |
| Listing 3.8 + least privilege ("less is more") | p.82 | 3-3 · same h3 (CORS part of listing, our preflight POST -> 400, our origin fix, before/after screenshots) | taught |
| 3.4.1 Troubleshooting our web site (allow-all, WSO2, SSL, 404/405, daemon) | p.82-83 | 3-3 · h3 "error อื่นที่เจอได้ฝั่งหน้าเว็บ" | taught |
| 3.5 Container security (vulnerabilities, Snyk, Docker Scout, ports, ${API_PORT:-8080}, three flags) | p.83-85 | 3-4 · h2 "image ทางการก็มีช่องโหว่ได้" + h3 "สามกลุ่มที่ลดสิ่งที่ container ทำได้" (our flag runs, our port variable run; Snyk not run) | taught |
| Figure 3.3 Snyk results | p.84 | 3-4 · same h2, one sentence | skipped: product screen that needs an account; told in words |
| Sidebar: least privilege and defense in depth; OWASP cheat sheet; role in big vs small companies | p.85 | 3-4 · expander "least privilege กับ defense in depth" + paragraph after it | taught |
| 3.6 Optimizing Docker + 3.6.1 General maintenance (image ls, dangling, prune, ancestor filter) | p.85-87 | 3-4 · h2 "Docker กินที่ไปเท่าไร" (book output trimmed, our dangling count, prune not run with reason) | taught |
| 3.6.2 Optimizing image size + sidebar Slim vs alpine + apk lines | p.87-88 | 3-4 · h2 "ทำ image ให้เล็กลง" + h3 "ลองรันจริงแล้วลำดับกลับกัน" (book numbers, our 446/418/93.6 MB, docker history, own bar chart, make it work/right/fast) | taught |
| 3.6.3 Optimizing build time (Scout, dive, layers, cache order, cache busting, squash, .dockerignore, minify) + Figure 3.4 | p.88-89 | 3-4 · h2 "build ให้เร็วขึ้น: ลำดับของ layer" (own cache figure, docker history stands in for Figure 3.4) | taught |
| 3.7 Removing the hardcoded username/password (hardcoded vs magic numbers, env_file, file naming, .gitignore, documentation) | p.89-91 | 3-5 · h2 "ค่าที่ฝังอยู่ในโค้ด" + h2 "ย้ายไปไว้ใน env_file" (own figure, our run) | taught |
| os.getenv default on purpose; dbname = user; host/port left | p.91 | 3-5 · h3 "ไม่ใส่ค่าเริ่มต้น โดยตั้งใจ" (our missing-variable run) + h3 "ทำไม dbname กับ user ..." | taught |
| 3.8 Health checks (statuses, docker ps format, HEALTHCHECK pg_isready, Swarm/Kubernetes) | p.92-93 | 3-5 · h2 "health check ระดับ Docker" (own timing figure, our docker ps + inspect run; unhealthy case not run) | taught |
| Summary | p.93 | 3-5 · end of h2 "health check ระดับ Docker", one paragraph | brief: the book's recap restates the chapter; we keep the one point a reader most needs (fixer 2026-12-06, recap rule) |

Counts: taught 36 · brief 6 (Figure 3.1, Docker in Action pointer, listing 3.1, health-check sidebar, all-rows/uppercase note, Summary) · expander 1 (monolith) · skipped 1 (Figure 3.3). No blank status.

## Key points per section

### Opener + 3.1 (p.65-68)
- Weigh project size vs team skill, requirement clarity, risk tolerance, existing infra; give feedback kindly: 3-1 first h2.
- Authors start by getting every piece talking as a Hello World, then grow each: same h2 + figure.
- Docker lets us try tech without installing it; not a Docker expert book: paragraph after figure.
- Don't rewrite a working monolith for fashion; monoliths suit PoCs: expander.

### 3.2-3.2.1 (p.68-71)
- Compose declares all containers in one YAML file; container ~ declarative mini-VM, like pom.xml: 3-1 second h2.
- Copilot gave comments only; ChatGPT's 4-service file has stale version and odd names, and (our run) refers to missing files and a wrong image name: same h2.
- Asking for four containers at once broke the short-loop rule; start with one: same h2.
- CloudBeaver first because a web page is visible proof: third h2.
- Port mapping host:container; version warning; port clash and netstat: third h2 + figure + runs.
- Today's CloudBeaver needs setup and login before a connection: h3 + screenshot.

### 3.2.2-3.2.4 + Table 3.1 (p.72-77)
- Keep only what we need now (YAGNI, MVP); keep Postgres because the real system uses it: 3-2 first h2.
- Init script fills health_check once, only on a fresh database: h3.
- build/up/stop/down and why down for init changes: h3 + figure + run.
- Image vs container; Dockerfile FROM/COPY/RUN/CMD; Uvicorn: 3-2 second h2.
- latest vs pinned versions in images and requirements.txt; pip freeze: h3.
- nginx on 80 mapped to 3000; port sheet; postgres has no host port: third h2 + figure.

### 3.3-3.4.1 (p.77-83)
- API connects with psycopg by service name; endpoint returns rows; insert shows two rows: 3-3 first h2.
- Compose network: containers reach each other by name; host ports only for outside: h3 + figure.
- Read logs; localhost inside a container is the container; credentials must match: second h2 + h3.
- Browser code runs outside the network, so it calls localhost:port: third h2.
- CORS is enforced by the browser; server must allow the origin; keep origins/methods narrow: h3 + figures + runs.
- Other web errors (SSL, 404/405, daemon off): last h3.

### 3.5-3.6.3 (p.83-89)
- Images carry vulnerabilities; scan with Snyk / Docker Scout: 3-4 first h2.
- Limit containers: read-only, resources, no new privileges; ports as variables: same h2 + h3.
- Least privilege and defense in depth: expander.
- Clean dangling images carefully: second h2.
- Smaller base images help, but what you install matters most (our measurement): third h2 + h3 + chart.
- Layer order and cache; .dockerignore; squash; minify: fourth h2 + figure.

### 3.7-3.8 + Summary (p.89-93)
- Hardcoded values leak and rot; move them to an env_file shared by services: 3-5 first two h2.
- No default value so a misconfiguration fails (our run: fails as user "None"): h3.
- dbname=user because the image creates a DB named after the user: h3.
- Docker-level health check with pg_isready; docker ps shows (healthy); orchestrators self-heal: last h2 + figure + run.
