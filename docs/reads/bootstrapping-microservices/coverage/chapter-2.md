# Coverage map: chapter 2 "Creating your first microservice" (p.26-56)

Episodes: 2.1 = `chapter-2-1.astro` (Sections 2.1-2.5), 2.2 = `chapter-2-2.astro` (2.6.1-2.6.5), 2.3 = `chapter-2-3.astro` (2.6.6-2.8).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Reviewed and fixed 2026-12-02 against the draft episodes and the run notes `ch02-run-2-2.md`, `ch02-run-2-3.md`.

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.26-27 | 2.1 opening paragraphs; 2.1 "ทำไมต้อง Node.js" (any language works) | brief |
| 2.1 New tools | p.27-28 | 2.1 "โต๊ะทำงานของเซอร์วิสเดียว" > "ของที่ต้องมีก่อนตอนหน้า" + expander "วิธีเช็กและติดตั้ง" (versions) | brief |
| 2.2 Getting the code | p.28 | 2.1 "ของที่ต้องมีก่อนตอนหน้า" (one repo per chapter, example-N folders, run along) | brief |
| 2.3 Why Node.js? | p.28-29 | 2.1 "ทำไมต้อง Node.js" + expander "ชื่อ Node และชื่อ npm" | taught |
| sidebar: What is npm? | p.29 | 2.1 "ทำไมต้อง Node.js" (npm term gloss + bullet) | brief |
| 2.4 Our philosophy of development | p.30-32 | 2.1 "เขียนทีละนิด ให้รันได้ตลอด", "เริ่มง่าย แล้วค่อยซับซ้อน", "แยกบั๊กออกมาหาในโค้ดชุดเล็ก" | taught |
| 2.5 Establishing our single-service development environment | p.33 | 2.1 "โต๊ะทำงานของเซอร์วิสเดียว" (figure 2.3 redrawn) | taught |
| 2.5.1 Installing Git | p.34-35 | 2.1 expander "วิธีเช็กและติดตั้ง" | expander |
| 2.5.2 Cloning the code repository | p.35 | 2.1 expander "วิธีเช็กและติดตั้ง" (clone command, zip alternative) | expander |
| sidebar: New to using the command line? | p.35 | 2.1 "ของที่ต้องมีก่อนตอนหน้า" (what a terminal is, how to open it) + 2.2 "โปรเจกต์ว่าง" (cd, mkdir) | brief |
| 2.5.3 Getting VS Code | p.36 | 2.1 "โต๊ะทำงานของเซอร์วิสเดียว" (any editor works) + expander (download URL) | brief |
| 2.5.4 Installing Node.js | p.36-37 | 2.1 expander "วิธีเช็กและติดตั้ง" (node/npm --version, Node 18 EOL note) | expander |
| sidebar: It's important to know what version you're using | p.37 | 2.2 expander "ในเครื่องเรากับ production ต้องเวอร์ชันเดียวกัน" | expander |
| sidebar: Need to run different versions of Node.js? (nvm) | p.37 | 2.2 same expander (two different nvm programs) | expander |
| 2.6 Building an HTTP server for video streaming (intro) | p.37-38 | 2.2 opening + figure 2.5 redrawn; the book's 3 steps retold as 4 rounds | taught |
| 2.6.1 Creating a Node.js project | p.38-40 | 2.2 "โปรเจกต์ว่าง" (setup commands, npm init -y, figure 2.6 redrawn) | taught |
| sidebar: package.json vs. package-lock.json | p.40 | 2.2 "ทำไมต้องมี package สองไฟล์" (with a real run showing ^ drift) | taught |
| 2.6.2 Installing Express | p.41-43 | 2.2 "โปรเจกต์ว่าง" + expander "เล่มใช้ Express รุ่น beta แล้วเราใช้อะไร" | taught |
| 2.6.3 Creating the Express boilerplate | p.43-44 | 2.2 "รอบ 1: ตอบ Hello" + "ทำไมต้อง src กับ index.js" + expander on port in use | taught |
| sidebar: What is index.js? | p.44 | 2.2 "ทำไมต้อง src กับ index.js" | brief |
| 2.6.4 Running our simple web server | p.44-45 | 2.2 "รอบ 1: ตอบ Hello" (node src/index.js, localhost, Ctrl-C, missing log line) | taught |
| 2.6.5 Adding streaming video | p.45-47 | 2.2 "รอบ 2", "รอบ 3", "รอบ 4", "ทำไมไม่อ่านทั้งไฟล์แล้วค่อยส่ง", expanders on seeking/Safari and REST API | taught |
| 2.6.6 Configuring our microservice | p.47-49 | 2.3 "ตั้งค่าจากข้างนอก" (incl. process.env) + "ไม่มีค่า ก็ไม่ต้องเปิด" + "ตั้งค่ายังไง" + expander "รหัสผ่านก็ส่งทางนี้ได้" | taught |
| 2.6.7 Setting up for production | p.50-51 | 2.3 "เตรียมขึ้น production" + "สองโหมด ต้องการคนละอย่าง" (--omit=dev) | taught |
| 2.6.8 Live reloading for fast iteration | p.51-54 | 2.3 "แก้โค้ดแล้วเห็นผลเลย" + expander "npx และของที่มากับ Node.js อยู่แล้ว" + "สองโหมด" | taught |
| 2.6.9 Running the finished code from this chapter | p.54-55 | 2.3 "สองโหมด ต้องการคนละอย่าง" (table: install/run per mode) | brief |
| 2.7 Node.js review | p.55 | 2.3 expander "ตารางคำสั่งของทั้งบท" | expander |
| 2.8 Continue your learning | p.56 | 2.3 "จบบทที่ 2 ได้อะไรมา" (Docker next); book list dropped | brief |
| Summary | p.56 | 2.3 "จบบทที่ 2 ได้อะไรมา" (restates; nothing new to teach) | brief |

Counts: taught 13 · brief 10 · expander 6 · skipped 0 (29 rows).

## Key points per section

### Chapter intro (p.26-27)
- The first service is a small HTTP server that streams video, the first piece of FlixTube: 2.1 opening.
- The same process will be repeated for every later service: 2.1 opening.
- Any language would do; JavaScript/Node.js is just the book's pick: 2.1 "ทำไมต้อง Node.js" (first line).
- Even Node.js veterans should skim for the dev-environment and production notes: skipped (reader-steering aside, fine).

### 2.1 New tools (p.27-28)
- Tools: Git, Node.js, VS Code: 2.1 "ของที่ต้องมีก่อนตอนหน้า".
- Book gives versions used (Git 2.36.1, Node 18.17.1, VS Code 1.81.1): 2.1 expander.
- Newer versions should work but a major jump can break examples: 2.1 expander.
- Report breakage as a GitHub issue: 2.1 expander.

### 2.2 Getting the code (p.28)
- Every example is a runnable project on GitHub, one repo per chapter: 2.1 "ของที่ต้องมีก่อนตอนหน้า".
- Running the examples is the best way to learn: 2.1 same.
- Log an issue in the repo if something fails: 2.1 expander (same line as 2.1).

### 2.3 Why Node.js? (p.28-29)
- Mixing stacks is possible with Docker; costs some confusion, buys best fit per job: 2.1 "ทำไมต้อง Node.js".
- Network oriented, high performance, lightweight: 2.1 bullet 1.
- Popular, big community for help: 2.1 bullet 2.
- "Node" names its role as a node in a distributed app; JS on the server since 2009: 2.1 expander.
- Trivial to write an HTTP server, so many small services are cheap: 2.1 bullet 1.
- JavaScript everywhere means no mental context switch (full-stack): 2.1 bullet 3.
- JavaScript also reaches desktop, mobile, IoT, data work: 2.1 expander "ชื่อ Node และชื่อ npm".
- TypeScript can mix static and dynamic typing: 2.1 paragraph after bullets.
- npm and a huge package registry (2,625,124 packages at writing, rounded to 2.6 million): 2.1 bullet 4.

### 2.4 Our philosophy of development (p.30-32)
- Three points: iterate, keep it working, move from simple to complex: 2.1 three h2s.
- Personal iterations, smaller than agile sprints: 2.1 "เขียนทีละนิด" (sprint gloss).
- Each iteration gives feedback and allows quick course correction: 2.1 "รอบหนึ่งเล็กแค่ไหน".
- Iteration size: small enough to understand and test easily: 2.1 same.
- Every iteration must end working and tested (most important): 2.1 "เขียนทีละนิด".
- Big code dumps hide bugs even when they seem to work: 2.1 "พังก็เสียแค่รอบเดียว" (second paragraph).
- Commit each iteration so you can roll back cheaply: 2.1 same.
- Don't start with a big-bang design: 2.1 "เริ่มง่าย".
- Code grows complex but each change stays simple: 2.1 same.
- Microservices are a tool for managing complexity; each one stays small: 2.1 same.
- Isolate a problem in a simpler environment (separate project, automated test, tear down around it): 2.1 "แยกบั๊กออกมาหาในโค้ดชุดเล็ก".
- Finding bugs takes longer than fixing them: 2.1 "แยกบั๊กออกมาหาในโค้ดชุดเล็ก".
- Microservices make tearing out parts easier, but it is an advanced, risky move: 2.1 same.
- Data-Forge Notebook and the Rapid Fullstack Development plug: skipped (author's own product promotion).

### 2.5 Development environment (p.33-37)
- Name the setup: development environment, desk image kept: 2.1 "โต๊ะทำงาน" first paragraph (devEnv gloss).
- Chapter 2 runs one service directly on Node.js; Docker waits for ch3/ch4: 2.1 "โต๊ะทำงาน".
- A single-service setup stays useful later for isolating one service: 2.1 same.
- Node.js works on Linux, Windows and macOS, none better; author demos on Ubuntu, works on Windows: 2.1 "โต๊ะทำงาน" paragraph after the figure.
- Figure 2.3: editor > project > Node.js > running service on host OS: 2.1 figure + paragraph.
- Check Git with git --version; install from git-scm.com; zip download alternative: 2.1 expander.
- Clone the chapter repo with git clone; it lands in a chapter-2 folder where the terminal is: 2.1 expander.
- VS Code is the author's pick (lightweight, fast, configurable); any editor works: 2.1 "โต๊ะทำงาน" (plugins point skipped: no use in this book, which needs none).
- Check node/npm versions; npm ships with Node.js: 2.1 expander.
- Match versions between dev and production: 2.2 expander "ไฟล์ lock ไม่ได้คุมรุ่นของ Node.js" (in the package section).
- nvm for several Node versions, two different programs per OS: 2.2 expander.

### 2.6 intro (p.37-38)
- Target: video at localhost:3000/video in the browser: 2.2 opening + figure.
- Steps: create project, add Express server, add /video handler: 2.2 as four rounds.
- Sample video from sample-videos.com, reused through the book: 2.2 "รอบ 3".

### 2.6.1 Creating a Node.js project (p.38-40)
- A Node.js project = source plus configuration: 2.1 "โต๊ะทำงาน" (paragraph under figure).
- mkdir/cd then npm init -y (no questions): 2.2 "โปรเจกต์ว่าง".
- Project layout: package.json, package-lock.json, node_modules, src/index.js, README: 2.2 figure 2.6 redraw.
- Default package.json fields (name from folder, main entry point, scripts, publish-only fields): 2.2 "โปรเจกต์ว่าง".
- package.json lists top-level deps with version ranges; lock records the exact full tree: 2.2 "ทำไมต้องมี package สองไฟล์".
- Without the lock, teammates and production drift apart; commit the lock: 2.2 same.
- Lock file is generated, not hand-edited: 2.2 "ทำไมต้องมี package สองไฟล์" ("since npm 5" skipped: history with no use today).

### 2.6.2 Installing Express (p.41-43)
- Express is the de facto HTTP framework; higher level than the raw Node API: 2.2 "โปรเจกต์ว่าง" + Express gloss.
- npm install adds the package and its own dependencies: 2.2 "โปรเจกต์ว่าง".
- Book used Express 5 beta for async route handlers: 2.2 expander.
- --save is no longer needed: 2.2 expander.
- Plain npm install restores everything listed, so node_modules need not be shared: 2.2 "ทำไมต้องมี package สองไฟล์".
- Listings name their repo file path: skipped (book navigation convention).

### 2.6.3 Express boilerplate (p.43-44)
- Minimal server: get route returns Hello World, listen on 3000: 2.2 "รอบ 1".
- What require/express() do (load the package, create the app): 2.2 "รอบ 1".
- index.js is the conventional entry point, start reading there: 2.2 "ทำไมต้อง src กับ index.js".
- src separates source from config, needed next chapter: 2.2 same.
- Update package.json main for src/index.js, and why it does not affect running: 2.2 "ทำไมต้อง src กับ index.js".
- Ports let several servers share a machine; 3000 in dev, 80 in production: 2.2 "รอบ 1" + expander.
- Change the port if 3000 is busy: 2.2 expander.
- Later services use 4000, 4001, ...: 2.3 "ตั้งค่ายังไง" (instances paragraph).

### 2.6.4 Running the web server (p.44-45)
- node src/index.js, open localhost:3000, Ctrl-C to stop: 2.2 "รอบ 1".
- Book promises a log line the listing never prints: 2.2 "รอบ 1" (run-backed).
- Windows backslash note: skipped (forward slash works on current Windows).

### 2.6.5 Adding streaming video (p.45-47)
- A REST API, at its simplest, is a set of HTTP routes over backend logic; usually JSON: 2.2 expander after "รอบ 2".
- fs is built in: 2.2 "รอบ 3".
- fs.promises returns a Promise, which await can wait on; plain fs uses callbacks: 2.2 "รอบ 3" (Promise gloss).
- Async route handler: 2.2 "รอบ 3" (async/await gloss).
- writeHead with 200, Content-Length, Content-Type: 2.2 "รอบ 4".
- createReadStream piped into the response streams byte by byte: 2.2 "รอบ 4" + memory table.
- Simple streaming fails on older Safari: 2.2 expander.

### 2.6.6 Configuring (p.47-49)
- Options exist (config files, CLI args) but env vars became the standard, supported by all the tools: 2.3 "ตั้งค่าจากข้างนอก".
- Node reads env vars from process.env (undefined when unset): 2.3 "ตั้งค่าจากข้างนอก".
- Fail fast with a message when PORT is missing: 2.3 "ไม่มีค่า ก็ไม่ต้องเปิด".
- Set it with export (Linux/macOS) or set (Windows): 2.3 "ตั้งค่ายังไง" (+ PowerShell, run-backed).
- Configurable port allows several instances side by side: 2.3 same.
- Env vars will wire the DB (ch4) and message queue (ch5): 2.3 expander.
- Secrets can go through env vars, handle with care (ch12): 2.3 expander.

### 2.6.7 Production (p.50-51)
- Production = customer-facing; Kubernetes in this book: 2.3 "เตรียมขึ้น production".
- npm install --omit=dev skips dev dependencies: 2.3 "สองโหมด".
- npm start is the conventional start command, hides entry file and args: 2.3 "เตรียมขึ้น production".
- npm start works on other people's projects too: 2.3 same.
- These are the commands Docker will use in ch3: 2.3 "สองโหมด".
- npm test is the convention for automated tests (ch9): 2.3 "แก้โค้ดแล้วเห็นผลเลย".

### 2.6.8 Live reloading (p.51-54)
- Live reload shortens change-to-result, serving fast iteration: 2.3 "แก้โค้ดแล้วเห็นผลเลย".
- nodemon watches files and restarts: 2.3 same + figure 2.10.
- Install with --save-dev as a dev dependency: 2.3 same + "สองโหมด".
- Keep production lean: bloat at best, security risk at worst: 2.3 "สองโหมด".
- npx runs project-local tools instead of global installs: 2.3 expander.
- start:dev is the author's own convention, so it needs npm run: 2.3 "แก้โค้ดแล้วเห็นผลเลย".
- Dev optimizes for speed, production for performance and security; keep them separate: 2.3 "สองโหมด".
- Live reload pairs well with TDD (ch9); modes matter again in ch6-8: skipped (bare forward references with nothing to learn now; those chapters teach them).

### 2.6.9 Running the finished code (p.54-55)
- example-2 = streaming, example-3 = env config: 2.3 expander "ตารางคำสั่งของทั้งบท".
- npm install / --omit=dev, npm start / npm run start:dev: 2.3 "สองโหมด" table.

### 2.7 Node.js review (p.55)
- Command table: 2.3 expander.

### 2.8 Continue your learning (p.56)
- Three Manning books: skipped (reading list, nothing to learn in the episode; dropped on panel review).
- Node.js online docs: skipped (same reason as the reading list).
- Next: Docker packages the service: 2.3 "จบบทที่ 2 ได้อะไรมา".

## Changes after the review (2026-12-02)
- Fixed: 2.2 now gives the book's reason for Express 5 (p.41, simpler async routes) and marks the 500-vs-crash result as our own run.
- Fixed: process.env, fs.promises with Promise named, require/express(), package.json fields and main, "development environment" named, localhost glossed at first use.
- Reworded to match the run notes: round 2's home page now claims only a 404 (seen on example-2); the safeListen snippet says it was tried with an invalid PORT, not with a busy port.
- Still skipped, with reasons above: the plugins point, "since npm 5", the TDD and chapter 6-8 forward references.
- No "missing" key point remains.

## Panel round (2026-12-02)
- Added at first use: HTTP server with request/response, route and port named in round 1, header, terminal (open on Windows/macOS, cd/mkdir, which folder), package and dependency (why 65 is normal), instance, sprint, feedback, big bang, environment variable in Thai.
- Round 3 rewritten: Promise, then await, then the missing-await run; videos folder and run folder stated; Express 4 vs 5 in one line.
- Reading list expander dropped (2.8 is now brief); REST moved after round 2, nvm moved to the package section.
