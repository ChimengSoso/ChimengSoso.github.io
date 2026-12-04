# Coverage map: chapter 12 "Pathways to scalability" (p.381-421)

Episodes: 12.1 = `chapter-12-1.astro` (intro, 12.1-12.2.4, p.381-389, 5 min), 12.2 = `chapter-12-2.astro` (12.2.5-12.2.7, p.389-394, 5 min), 12.3 = `chapter-12-3.astro` (12.3-12.3.7, p.394-403, 8 min), 12.4 = `chapter-12-4.astro` (12.4-12.5.2, p.403-410, 8 min), 12.5 = `chapter-12-5.astro` (12.6-12.7.3, p.410-416, 8 min), 12.6 = `chapter-12-6.astro` (12.8-12.10, Summary, p.417-421, 4 min; closes the book).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Run notes: none. Owner's decision 2026-12-03: the chapter is told from the book (mostly conceptual; the Terraform, GitHub Actions, Kubernetes, git filter-branch and meta parts were not run on this machine). Checked against current official docs: `.reads-src/bootstrapping-microservices/ch12-web-check.md`. Episodes 12.1-12.4 say so in their tone line and carry a `RUN-PENDING` comment; 12.5 and 12.6 have no code. What to run later is in the chapter's gpu-rows list (12 rows).

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.381-382 | 12.1 opening + "บทนี้ไม่ได้ให้ลงมือ" (shortcuts taken, where to now, scalability glossed) | taught |
| 12.1 Our future is scalable | p.382 | 12.1 "บทนี้ไม่ได้ให้ลงมือ" (not needed yet, good problems to have, not hands-on, experiment on a fresh ch10 copy) | taught |
| 12.2 Scaling the development process | p.382-383 | 12.1 "สูตรเดิมติดขัดตรงไหน" (two-step process, three problems table) | taught |
| 12.2.1 Multiple teams | p.383-384 | 12.1 "แบ่งทีมตามเซอร์วิส" (สมมุติ 30-person team, split along service seams, no overlap, figures 12.1-12.2 told in prose and in our repo/team figure, own full lifecycle, scales without limit) | taught |
| 12.2.2 Independent code repositories | p.384-387 | 12.1 "repo เดียวไปได้ไกลแค่ไหน" (monorepo + per-service pipelines from 10.5, independent deployment from 1.1, push monorepo as far as it goes, split when it hurts, quote p.386, zoom-in view of complexity, Davis sympathises, tradeoffs) | taught |
| 12.2.3 Splitting the code repository | p.387 | 12.1 "แยก repo ทีละเซอร์วิส" (repo per service + Terraform repo, our figure from 12.5, git init + copy, sidebar filter-branch, git docs now recommend git-filter-repo per web-check) | taught |
| 12.2.4 The meta-repo | p.388-389 | 12.1 "meta-repo รวมกลับมาเหมือน repo เดียว" (meta-repo glossed, meta tool, listing 12.1 fixed to valid JSON with the fix stated, repos do not exist, `.meta.yaml` in current README per web-check, `meta git pull`, personal and team meta-repos with Compose) | taught |
| 12.2.5 Creating multiple environments | p.389-391 | 12.2 "ที่ลองโค้ดที่ไม่ใช่ของลูกค้า" (need for production-like env, figure 12.7 in our branch/env figure + list, development environment vs 2.1 meaning, test environment from 11.4) + "ตัวแปร environment ใน Terraform" (app_name from 7.4/7.5, listing 12.2, locals, registry no-hyphen caveat from 7.5, listing 12.3 with trailing backslash removed and stated, one project many envs) | taught |
| 12.2.6 Production workflow | p.391-393 | 12.2 "branch ละ environment" (our figure from 12.7+12.8, main/test/production cadence, push often = CI from 8.1, reconciled with the 8.4 plan, with or without automated tests, listing 12.4, branches+paths both must match per web-check, separate Terraform state per env, azurerm backend + Entra ID preference per web-check) | taught |
| 12.2.7 Separating application configuration from microservices configuration | p.393-394 | 12.2 "แยก config ของทั้งแอปไว้อีก repo" (current colocated config, app-config repo, สมมุติ gateway 1.4.2 -> 1.4.3, two phases from figure 12.9, old-version typo risk, five benefits, promote glossed) | taught |
| 12.3 Scaling performance | p.394-395 | 12.3 "ขยายเฉพาะส่วนที่ช้าได้" (measure per service, figure 12.10 dashboard + archived/Headlamp from 11.2, monolith only vertical, vertical/horizontal glossed, six ways table, "easy" joke, risky, blue-green pointer) | taught |
| 12.3.1 Vertically scaling the cluster | p.395-397 | 12.3 "ขยายคลัสเตอร์: เครื่องใหญ่ขึ้น หรือเครื่องมากขึ้น" (cluster maxes out, our figure from 12.11-12.12, listing 12.5, B2s 2 vCPU/4 GiB vs B4ms 4 vCPU/16 GiB per web-check, still one VM, IaC from 1.2, costs more) | taught |
| 12.3.2 Horizontally scaling the cluster | p.397-398 | 12.3 same h2 (listing 12.6, many small VMs usually cheaper, both at once possible, book's B2s/B2ms mix and Bv1 retirement per web-check) | taught |
| 12.3.3 Horizontally scaling an individual microservice | p.398-399 | 12.3 "ขยายเซอร์วิสตัวเดียว" (สมมุติ gateway overloaded, figure 12.13 in prose, listing 12.7 shown as the changed lines, same file as 11.5, redundancy and performance) | taught |
| 12.3.4 Elastic scaling for the cluster | p.399 | 12.3 "ให้ขยายเองอัตโนมัติ" (11.5 promise of 1,000 uploads, elastic scaling + autoscaler glossed, listing 12.8, auto_scaler_profile at cluster level, azurerm 4.0 rename, AKS adds nodes for unschedulable pods, no manual node count, all per web-check) | taught |
| 12.3.5 Elastic scaling for an individual microservice | p.400 | 12.3 same h2 h3 "ระดับเซอร์วิส" (burstable, listing 12.9, scaleTargetRef, metrics optional, default 80% average CPU per autoscaling/v2 API reference; Metrics Server (glossed) + CPU requests (resources.requests) needed) | taught |
| 12.3.6 Scaling the database | p.400-402 | 12.3 "ขยายฐานข้อมูล" (4.4 rule recalled, shared DB bottleneck and coupling, our figure from 12.14-12.17, one server many DBs is fine, move a heavy DB, sharding glossed with figure 12.18 in prose, expander: mongos, replica sets, shard key, resharding since 5.0 per web-check) | taught |
| 12.3.7 Don't scale too early | p.402-403 | 12.3 "อย่ารีบขยาย" (สมมุติ guessed upload growth, overengineering glossed, slows features, harder real scaling, keep it simple) | taught |
| 12.4 Mitigating problems caused by changes | p.403 | 12.4 "ปัญหามาจากไหน" (11.4 recalled, where problems come from, uncontrollable vs our pushes) | taught |
| 12.4.1 Automated testing and deployment | p.403 | 12.4 "ด่านก่อนถึง production" first paragraph (deploy fades into background, essential for scale, gate that slams shut) | taught |
| 12.4.2 Branch protection | p.404 | 12.4 same h2 (branch protection glossed, 8.4 promise, PR + tests + review) | taught |
| 12.4.3 Deploying to our test environment | p.404 | 12.4 same h2 (test env from 12.2, shakedown, bugs only seen in production-like env) | taught |
| 12.4.4 Rolling updates | p.404-405 | 12.4 "rolling update เปลี่ยนทีละสำเนา" (สมมุติ three gateway replicas, rolling update glossed, our step figure, listing 12.10 field by field, readiness from 11.3, halt and debug, defaults 25%, both 0 not allowed, ProgressDeadlineExceeded with no auto rollback, `kubectl rollout status/undo` marked as not from the book) | taught |
| 12.4.5 Blue-green deployments | p.405-407 | 12.4 "blue-green สองชุดสลับกัน" (7.5 and 4.2 promises, our figure from 12.19-12.20, labels don't matter, Terraform env variable from 12.2, normal service updates still fine on blue, switch and switch back, roles swap, stateless cluster requirement, data outside the cluster) | taught |
| 12.5 Basic security | p.407-408 | 12.4 "ความปลอดภัยพื้นฐาน" (Microservices Security in Action, 6.5 promise answered honestly, authentication/authorization/encryption glossed, privacy rules, gateway-only exposure = 4.2 promise, RabbitMQ/MongoDB closed, auth at gateway + HTTPS via Cloudflare, security proportional, both ends of the org, defensive mindset from 11.5, "how would someone attack this") | taught |
| 12.5.1 Trust models | p.408-409 | 12.4 "เซอร์วิสไว้ใจกันแค่ไหน" (internal trust / trust the network, figure 12.21 in prose, simple is safer, more security can be worse, zero trust glossed, figure 12.22 in prose, multi-cluster) | taught |
| 12.5.2 Sensitive configuration | p.409-410 | 12.4 "ค่าลับเก็บที่ไหน" (8.4 GitHub secrets, 2.3 promise, no secrets in code, Kubernetes Secret glossed, Vault with current docs URL, Secrets are base64 only and unencrypted by default per web-check) | taught |
| 12.6 Refactoring to microservices | p.410 | 12.5 opening + "ทีละชิ้น และต้องใช้ได้ตลอดทาง" (1.1 promise delivered, iteration from 2.1, figure 12.23 in prose, no big bang, keep shipping) | taught |
| 12.6.1 Do you really need microservices? | p.410-411 | 12.5 "ถามก่อนว่าต้องใช้จริงไหม" (big question + three questions) | taught |
| 12.6.2 Plan your conversion and involve everyone | p.411 | 12.5 "วางแผน และให้ทุกคนมีส่วน" (documented vision, DDD from 1.2, near future, work backward, Moltke glossed, revise the plan, plan with the team, communicate company-wide) | taught |
| 12.6.3 Know your legacy code | p.411 | 12.5 "เตรียมสามอย่างก่อนแยก" (table row + legacy code glossed) | taught |
| 12.6.4 Improve your automation | p.411-412 | 12.5 same h2 (table row + paragraph: start now, mindset hardest, can't afford automation = can't afford microservices) | taught |
| 12.6.5 Build your microservices platform | p.412 | 12.5 same h2 (table row + paragraph: platform for extracted services, figure 12.24 in prose, template microservice per type, test pipeline, docs) | taught |
| 12.6.6 Carve along natural seams | p.412-413 | 12.5 "แยกตามรอยต่อ เอาตัวที่คุ้มก่อน แล้วทำซ้ำ" (seam glossed, figure 12.25 in prose, ball of mud / spaghetti from 1.1, refactor with tests, messy) | taught |
| 12.6.7 Prioritize the extraction | p.413 | 12.5 same h2 (changes often or perf/scale benefit, early wins, convince others) | taught |
| 12.6.8 And repeat . . . | p.413 | 12.5 same h2 (repeat, figure 12.26 in prose, years, doable) | taught |
| 12.7 The spectrum of possibilities | p.414 | 12.5 "โมโนลิธหรือไมโครเซอร์วิส ดีกว่ากัน" (developer's utopia glossed, industry argument, spectrum, FaaS glossed, our figure from 12.27) | taught |
| 12.7.1 It doesn't have to be perfect | p.414-415 | 12.5 "ไม่ต้องสมบูรณ์แบบ และไม่ต้องไปให้สุดทาง" first paragraph (perfection doesn't exist, focus on needs, every step should pay, stop and reassess) | taught |
| 12.7.2 The diminishing return on investment | p.415-416 | 12.5 same h2 (ROI glossed, our curve figure from the idea of 12.28, big early wins, costs outweigh benefits when services too small, stop when happy, smaller monolith + services, "if it does the job") | taught |
| 12.7.3 The hybrid approach | p.416 | 12.5 "แบบผสม: โมโนลิธกับเซอร์วิสช่วยงาน" (hard to keep the ideal, hybrid = monolith + constellation, Davis's default, our figure from 12.29 with his FlixTube example, best of both worlds) | taught |
| 12.8 Microservices on a budget | p.417-418 | 12.6 "ไมโครเซอร์วิสแบบงบน้อย" (why popular now, still complex for small teams, all 12 tips in a table with the episode that taught each, testing tips and automation explained) | taught |
| 12.9 From simple beginnings . . . | p.418 | 12.6 "จากเซอร์วิสตัวเดียว", last h2 of the book after the quiz (journey, our figure from 12.30, complexity management, farewell, mailing list) | taught |
| 12.10 Continue your learning | p.419 | 12.6 "อ่านต่อ" (Evans, DDD Quickly, Security in Action, seven books in expander) | taught |
| Summary | p.419-421 | 12.6 "ทั้งบทในตารางเดียว" (more than one public gateway point, startups/small teams/solo devs, chapter table: need, tool, episode; every other summary bullet is taught in 12.1-12.6 above) | brief |

## Key points per section (plain words, as a reader would say them after reading)

### Intro, 12.1-12.2.4 (p.381-389) -> 12.1
- This chapter is a look ahead, not hands-on; experiment on a fresh copy, never on production. -> 12.1 h2 1
- The one-repo, push-to-production recipe breaks with a big team in three ways. -> 12.1 h2 2
- Split the team along service boundaries; each team owns its services end to end. -> 12.1 h2 3
- Keep the monorepo until it hurts; split too early and you pay before you benefit. -> 12.1 h2 4
- Each service gets its own repo (plus one for Terraform); keep history with filter-branch (now filter-repo). -> 12.1 h2 5 + figure
- A meta-repo (.meta + `meta git pull`) gives back monorepo convenience. -> 12.1 h2 6

### 12.2.5-12.2.7 (p.389-394) -> 12.2
- Code passes development -> test -> production environments before customers see it. -> 12.2 h2 1
- One Terraform project with an `environment` variable builds every environment. -> 12.2 h2 2
- One branch per environment; merges get rarer towards production; each env needs its own state. -> 12.2 h2 3 + figure
- A separate app-config repo means two-phase deploys: more steps and mistakes, but one place, history, promote without rebuild, access control. -> 12.2 h2 4

### 12.3 (p.394-403) -> 12.3
- Microservices let us measure and scale each part; a monolith scales only as a whole. -> 12.3 h2 1
- Vertical = bigger VMs (vm_size), horizontal = more VMs (node_count). -> 12.3 h2 2 + figure
- replicas scales one service; elastic scaling (autoscaler, HPA) adds and removes as load changes. -> 12.3 h2 3-4
- One database per service, one server is fine, move heavy ones out, sharding for huge ones. -> 12.3 h2 5 + figure
- Don't scale early; overengineering for a guessed future hurts. -> 12.3 h2 6

### 12.4-12.5 (p.403-410) -> 12.4
- Most problems are our own pushes; gates: automated tests, branch protection, test env. -> 12.4 h2 1-2
- Rolling update swaps replicas one by one, each must be ready first; a stuck rollout needs a manual undo. -> 12.4 h2 3 + figure
- Blue-green: build green next to blue, switch DNS, switch back if bad; needs a stateless cluster. -> 12.4 h2 4 + figure
- Basic security: only the gateway is exposed; add auth and HTTPS; internal trust vs zero trust; secrets out of code. -> 12.4 h2 5-7

### 12.6-12.7 (p.410-416) -> 12.5
- Convert a monolith in small, tested steps while it keeps working. -> 12.5 h2 1
- Ask if you need it; plan with everyone; know the code, automate, build the platform first. -> 12.5 h2 2-4
- Cut along natural seams, highest-value pieces first, repeat for years. -> 12.5 h2 5
- It is a spectrum, not two camps; perfection doesn't exist; returns diminish; hybrid is Davis's default. -> 12.5 h2 6-8 + figures

### 12.8-12.10, Summary (p.417-421) -> 12.6
- The book's shortcuts make microservices affordable for small teams. -> 12.6 h2 1
- The journey: Node.js -> Docker -> Compose -> Kubernetes in the cloud. -> 12.6 h2 2 + figure
- Further reading; chapter summary table. -> 12.6 h2 3-4

## Forward promises from earlier episodes, delivered

| Promise (episode) | Delivered in |
|---|---|
| 1.1 refactoring an existing app is left for ch12 | 12.5 (whole) |
| 2.3 secrets in environment variables, back in ch12 | 12.4 "ค่าลับเก็บที่ไหน" |
| 4.1 scaling Kubernetes in ch12 | 12.3 |
| 4.2 choosing which services face outside is a security tool | 12.4 "ความปลอดภัยพื้นฐาน" (first bullet) |
| 4.2 blue-green deployment | 12.4 "blue-green สองชุดสลับกัน" |
| 4.4 databases and scaling | 12.3 "ขยายฐานข้อมูล" |
| 6.1 adding nodes | 12.3 "ขยายคลัสเตอร์" (node_count) |
| 6.5 whether attaching the registry suits production | 12.4 "ความปลอดภัยพื้นฐาน": stated plainly that ch12 gives general principles and does not return to it |
| 7.3 parameters for development/test/production | 12.2 "ตัวแปร environment ใน Terraform" |
| 7.5 adding nodes; flixtube-prod/test; changing in-use infrastructure safely | 12.3 (node_count), 12.2 (environment names + registry caveat), 12.4 (blue-green) |
| 8.4 separate production branch for CD, branch protection, recipe for the whole app | 12.2 "branch ละ environment" (with the difference stated), 12.4 "ด่านก่อนถึง production" |
| 10.1 split into many repos when the app grows | 12.1 |
| 10.5 two future topics: more users, bigger team | 12.1-12.2 (team), 12.3 (users) |
| 11.4 how to create a test environment | 12.2 |
| 11.5 replicas for capacity; autoscaling for 1,000 uploads | 12.3 "ขยายเซอร์วิสตัวเดียว", "ให้ขยายเองอัตโนมัติ" |
