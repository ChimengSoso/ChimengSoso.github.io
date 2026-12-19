# Coverage map · Akka in Action, 2nd ed. · Chapter 8 "Clustering"

Book pages p.138-170 (PDF pages 162-194; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-8-1` (opener, 8.1, 8.2, 8.2.1-8.2.3 up to the third seed joining), `chapter-8-2` (Figure 8.7, 8.2.4-8.2.6, gossip and failure detector sidebars), `chapter-8-3` (8.3, 8.3.1), `chapter-8-4` (8.4-8.4.4), `chapter-8-5` (8.5-Summary). The brief planned the same five cuts; Figure 8.7 (lifecycle) moved from 8-1 to the top of 8-2 because 8-2 walks its Leave/Down paths.
Code: the book's code fixed to compile (slips listed in each episode's expander and in ch08-run.md); `processTask`, `merge`, `parallelism` filled where the book prints `...`. Run on Akka 2.6.20 (Scala 2.13.16, akka-management 1.1.4) and Pekko 1.7.1 (Scala 2.13.18, pekko-management 1.2.1), Java 22, Windows 11, several JVMs on 127.0.0.1, ports 28xxx, 2026-12-03. Run notes: `.reads-src/akka-in-action/ch08-run.md` (gitignored). Failure-detector defaults and the SBR class names read by the writer from the reference.conf / JAR of akka-cluster 2.6.20 and pekko-cluster 1.7.1.
Status: filled 2026-12-03 by the writer; revised 2026-12-03 by the fixer after the review panel (log in the chapter's fix-log). 30 rows: 26 taught, 3 brief, 1 expander, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050): 8, 6, 6, 7, 7.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" | p.138 | 8-1 · opening paragraph + h2 "คลัสเตอร์คือ ActorSystem ชื่อเดียวกันหลายตัว" (peer to peer, no single point of failure, grow/shrink, bigger cluster = more failure risk so node state must be watched and changed) | taught |
| 8.1 On top of Akka Cluster (cluster modules; Akka Management tools; two categories) | p.138-139 | 8-1 · h2 "Akka Cluster กับเครื่องมือรอบตัว" (two families in one line, what this chapter uses) + expander with the six modules and four management tools | brief (a map of modules the book itself only lists; sharding points to ch.9) |
| NOTE: source code (chapter08a, chapter08b) | p.139-140 | 8-1 · end of h2 "Akka Cluster กับเครื่องมือรอบตัว" (two projects, same split in my runs) | brief (only a repository pointer) |
| 8.2 Why use clustering? (location transparency, Figure 8.1, membership, partition points, use cases, Figure 8.2) | p.140-141 | 8-1 · h2 "คลัสเตอร์คือ ActorSystem ชื่อเดียวกันหลายตัว" + own SVG (Figure 8.1 redrawn with three real nodes); Figure 8.2 is the same as 8.10, redrawn in 8-4 | taught |
| 8.2.1 Cluster membership: Joining a cluster (seed nodes, JOIN, Figure 8.3, three ways to define seeds, first seed, Figure 8.4) | p.141-143 | 8-1 · h2 "seed node: ใครตั้งคลัสเตอร์ ใครเข้าทีหลัง"; Figure 8.3 merged into the formation SVG in h2 "เริ่มคลัสเตอร์" | taught |
| 8.2.2 Minimal cluster example (provider, remote, seed nodes, Listing 8.1) | p.143-144 | 8-1 · h2 "ค่าตั้งสามส่วนที่ทำให้เป็นโหนด" (Listing 8.1 + roles, dependency) | taught |
| Sidebar: Keeping the addresses exactly the same | p.144 | 8-1 · h3 "ทำไมเขียน 127.0.0.1 ไม่เขียน localhost" | taught |
| Artery transports, canonical hostname and port, dependency | p.144-145 | 8-1 · h2 "ค่าตั้งสามส่วน" (tcp, tls-tcp, aeron-udp; port 0; 127.0.0.1 local only) | taught (only tcp run, said so) |
| 8.2.3 Starting the cluster (REPL, Listing 8.2, Figure 8.5, leader, Figure 8.6, join logs) | p.145-148 | 8-1 · h2 "เริ่มคลัสเตอร์: seed แรก join ตัวเอง" (runs: first seed log with the 5 s seed-node-timeout wait, second seed both sides) + own SVG (Figures 8.3, 8.5, 8.6 merged) | taught (REPL replaced by a program running the same lines, said so) |
| Figure 8.7 node lifecycle | p.148 | 8-2 · h2 "สถานะของโหนด ตั้งแต่เข้าจนถูกลบ" + own SVG | taught |
| 8.2.4 Leaving the cluster (Leave, logs, Figure 8.8) | p.148-149 | 8-2 · h2 "ออกแบบบอกลา: Leave" (runs both nodes; extra run: the old first seed rejoins via Welcome from 28552) | taught (book slip: the ActorSystem did shut down; the REPL keeps the JVM alive) |
| Sidebar: Gossip protocol | p.150 | 8-2 · h3 "โหนดอื่นรู้ได้ยังไง: gossip" (gossip, convergence, SBR assists convergence, leader by address order, matched by the run) | taught |
| Figure 8.9 | p.150 | 8-2 · the top-row path of the lifecycle SVG (Joining-Up-Leaving-Exiting-Removed) | taught (not redrawn separately: it is the leave path of Figure 8.7) |
| 8.2.5 Unreachable | p.150-151 | 8-2 · h2 "หายไปเฉย ๆ: unreachable" (run: 6.6 s to UNREACHABLE, stays Up, nothing happens for 11 s; reasons; WeaklyUp only; restart via Main) | taught |
| 8.2.6 Downing a reachable node (Listing 8.3, SBR) | p.151-152 | 8-2 · h2 "สั่งให้ลง: Down" (run: Down, removed, quarantine; restarted process rejoins; missing "Leader can perform its duties again"; SBR config for both engines) | taught (SBR not run, said so; chapter 13) |
| Sidebar: Failure detector | p.152-153 | 8-2 · h2 "รู้ได้ยังไงว่าพัง: failure detector" (phi accrual, suspicion level, tuning trade-off, defaults from reference.conf, three measured times, GC pauses) | taught |
| Wrap paragraph before 8.3 | p.153 | 8-2 · last paragraph | brief |
| 8.3 Akka Management and the Cluster HTTP extension (deps, defaults, Main, ports, Table 8.1, read-only, Listing 8.4, DELETE) | p.153-156 | 8-3 · h2 "Akka Management", "ถามสถานะ", "สั่งผ่าน HTTP" (runs: start log, GET JSON, one member, 405, DELETE/PUT Down/POST join, unreachable shape, shards 404, /ready /alive) + own SVG (two ports per node) + table 8.1 with a "real result" column | taught (PUT operation=Leave not run, said so) |
| 8.3.1 Cluster subscriptions (Listing 8.5, manager vs subscriptions) | p.156-157 | 8-3 · h2 "ให้แอคเตอร์รับข่าวเอง: subscriptions" (runs: both MemberRemoved branches, late subscriber gets current state replayed, chatty events) | taught |
| 8.4 Clustered job processing (master/worker, roles, Figures 8.10-8.12) | p.157-159 | 8-4 · h2 "master แจก worker นับ" + own SVG (Figures 8.10-8.12 merged); Figure 8.11/8.13 flow told in prose in h2 "master" | taught |
| Sidebar: Some caveats for the example | p.159 | 8-4 · expander "ข้อตกลงของตัวอย่างนี้" | expander |
| 8.4.1 In practice (Listing 8.6) | p.159-160 | 8-4 · h2 "หน้าตาตอนทำงาน" (run: count 1, 2, 3; worker logs; 20 texts split 14/6 by the random router) | taught |
| 8.4.2 The code (Listing 8.7, runMain, Listing 8.8, SelfUp, Listing 8.9) | p.160-162 | 8-4 · h2 "จุดเริ่ม", "รอให้ครบก่อนค่อย Up" (run: no Up with one aggregator, four Up in one second), "guardian" (6 workers) | taught |
| 8.4.3 Work distribution in the master (protocol, timer, parallelism, Listings 8.10-8.12, Figure 8.13) | p.162-165 | 8-4 · h2 "master: ทุกวินาทีสร้างงาน..." + h3 "worker" + h3 "ข้อความแรกที่ไม่มีใครรับ" (run: dropped first message goes to lag) | taught |
| 8.4.4 Starting the cluster | p.166 | 8-4 · h2 "จุดเริ่ม" (runMain block labelled p.161, 166; one clause that 8.4.4 repeats the four commands as `App`) | taught |
| 8.5 Resilient job | p.166-167 | 8-5 · h2 "ฆ่า aggregator ทิ้งทั้งสองตัว" (run + own lag chart from the log) + h2 "aggregator ตัวใหม่เข้ามาแบบ WeaklyUp" (run; 105 texts = this -> 105; abstraction point) | taught (one-aggregator variant not run, said so) |
| 8.5.1 Serialization | p.167-168 | 8-5 · h2 "ข้อความข้าม JVM ต้องแปลงเป็นไบต์" + h3 "ลองถอด trait ออก" (negative run) | taught |
| 8.5.2 Testing is no different (Listing 8.13, multi-JVM NOTE) | p.168-169 | 8-5 · h2 "เทสต์ไม่ต้องมีคลัสเตอร์" (run passes on both; application-test.conf link to 7-2) | taught |
| Closing paragraphs | p.169 | 8-5 · h2 "ปิดบท" | taught |
| Summary | p.169-170 | 8-5 · expander "บทสรุปของเล่ม" | taught (four points mapped to where each was taught; the expander only points back) |

## Key points per section (our words) and where they land

**Opener, 8.1-8.2** (8-1)
- A cluster = ActorSystems with the same name in separate JVMs, peer to peer, no single point of failure → h2 คลัสเตอร์คือ... + SVG (run: three nodes).
- Code talks to remote actors the same way (location transparency, akka-remote underneath) → same h2.
- Two families: akka-cluster modules, akka-management tools; this chapter uses cluster-typed + management-cluster-http → h2 Akka Cluster กับเครื่องมือรอบตัว.

**8.2.1-8.2.3** (8-1)
- Seeds are first contacts; only the first seed may form a new cluster; seeds via config (dev), Bootstrap (cloud), or code → h2 seed node.
- provider cluster + artery + seed list; 127.0.0.1 literal, no DNS → h2 ค่าตั้งสามส่วน + h3.
- Join = Joining then the leader moves it to Up; the first seed waits seed-node-timeout (5 s) before joining itself → h2 เริ่มคลัสเตอร์ (runs) + SVG.

**Figure 8.7, 8.2.4-8.2.6, sidebars** (8-2)
- States and who moves them (commands vs leader) → h2 สถานะของโหนด + SVG.
- Leave: Leaving → Exiting → new leader removes; next leader by address order; gossip and convergence → h2 Leave + h3 gossip (runs).
- Crash: unreachable after a few seconds, stays Up, leader blocked (only WeaklyUp) → h2 unreachable (run).
- Down: removed and quarantined; a new process may rejoin; SBR in real apps → h2 Down (runs).
- Phi accrual failure detector: suspicion level vs threshold, GC pauses → h2 failure detector.

**8.3-8.3.1** (8-3)
- GET /cluster/members gives the cluster view; each node needs its own HTTP port → h2 Akka Management + h2 ถามสถานะ (runs) + SVG.
- Writes are off by default (405); with read-only=false DELETE/PUT/POST work; the reply only acknowledges the command → h2 สั่งผ่าน HTTP (runs).
- Subscribe an actor to cluster events; a new subscriber gets the current state first → h2 subscriptions (runs).

**8.4** (8-4)
- master (director) sends each text to a random worker (aggregator) via a group router; workers register with the receptionist, shared across the cluster → h2 master แจก worker นับ + SVG.
- min-nr-of-members holds every Joining node until two aggregators joined; SelfUp then spawns router + master → h2 รอให้ครบ (run) + h2 guardian.
- ask with 3 s timeout; failure → FailedJob → lag; batches of up to 20 → h2 master; first dropped message ends up in lag → h3 (run).

**8.5** (8-5)
- Killing all aggregators loses nothing: texts wait in lag; a new aggregator (WeaklyUp, dead ones not downed) drains it → h2 ฆ่า aggregator + h2 WeaklyUp (runs + chart).
- Messages crossing JVMs need a serializer; bind a marker trait to jackson-cbor; without it sending fails loudly → h2 serialization + h3 (negative run).
- Business logic tests need no cluster → h2 เทสต์ (run on both).
