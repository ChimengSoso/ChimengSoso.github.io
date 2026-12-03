# Coverage map · Akka in Action, 2nd ed. · Chapter 15 "Akka betting house, part 2"

Book pages p.306-324 (PDF pages 330-348; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-15-1` (opener to 15.1.1: database projection and its gRPC query), `chapter-15-2` (15.1.2-15.1.3: Kafka projection and Main), `chapter-15-3` (15.2-15.3 + Summary: configuration and deployment).
Code: Akka 2.6.20 + akka-persistence-jdbc 5.0.4 + akka-projection 1.2.5 + akka-stream-kafka 3.0.1 + akka-management 1.1.4 + sbt-akka-grpc 2.1.6 (Scala 2.13.16) and Pekko 1.7.1 + pekko-persistence-jdbc 1.4.0 + pekko-projection 1.1.0 + pekko-connectors-kafka 1.1.0 + pekko-management 1.1.0 + pekko-grpc 1.1.1 (Scala 2.13.18), Java 22, Windows 11, 2026-12-03. Postgres 18.6 and Kafka 3.7.0 (local images) in Docker, single node, two phases (run, restart). Run notes: `.reads-src/akka-in-action/ch15-run.md` (gitignored).
Not run: 15.3.2 Kubernetes (RUN-PENDING, see SCRATCH akka15/gpu-rows.md), the bet/wallet/market gRPC servers and README calls, crash mid-transaction, crash between Kafka send and offset write, the proposed serialize fix, `sbt betting-house/run`, the book's own compose/SQL files.
Status: filled 2026-12-03 by the writer. 34 rows: 27 taught (3 of them not run or not run in a pod), 7 brief, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050, rounded): 6, 6, 6.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + Figure 15.1 | p.306-307 | 15-1 · opening + h2 "ภาพรวม: สอง projection ต่อจาก entity" (figure redrawn) | taught |
| 15.1 Projections + NOTE source code | p.307 | 15-1 · h2 "ภาพรวม" last paragraph (journal both, write side differs; ch.14 link); repository pointer in expander | brief (repository pointer) |
| 15.1.1 Database projection: row per BetOpened, query per result, example table, risk cap | p.307-308 | 15-1 · h2 "ตารางเดียวที่ตอบว่าต้องจ่ายคืนเท่าไร" + own table at h3 "ลองถามยอดของ m1" (run: 204/100/60) | taught |
| Listing 15.1 BetRepositoryImpl (upsert, ON CONFLICT, sum per result) | p.308 | 15-1 · same h2 (ScalikeJDBC, connection pool glossed; stake x odds vs ch.12 settle paying stake only; our SQL file) | taught |
| Listing 15.2 BetProjectionHandler | p.308-309 | 15-1 · h2 "handler รับแค่ Bet.Opened" | taught |
| Source provider, jdbc-connection-settings, session, tags for parallelism | p.309 | 15-1 · same h2 (tags missing from ch.12 code, our tagger shown) | taught |
| Listing 15.3 createProjection, exactlyOnce / effectively-once | p.309-310 | 15-1 · same h2 + h2 "ลองรัน: 27 event ได้ 4 แถว" (run: 4 rows of 27, offset 27 includes ignored events, restart reads only b5; mid-transaction crash not run) | taught |
| Session not passed to handler; pool created in Main | p.310 | 15-1 · same h2 last paragraph (link 15-2 Main) | taught |
| gRPC wrap: .proto, implementation, server; bet.proto; SumStakes rows | p.310-311 | 15-1 · h2 "เปิดตารางให้ถามผ่าน gRPC" (proto with our 4 lines) | taught |
| NOTE blocking calls and blocking-jdbc-dispatcher | p.311 | 15-1 · same h2 (thread pool glossed, สมมุติ 8 threads) | taught |
| Listing 15.4 BetProjectionServer; ScalikeJdbcSetup.init before server | p.311-312 | 15-1 · same h2 + h3 "ลองถามยอดของ m1" (run: list, m1, m3, unknown {}; proto3 drops defaults) | taught |
| 15.1.2 Kafka projection: purpose (settle, notify), two parts | p.312 | 15-2 · h2 "projection ที่เขียนลง Kafka" (settler still not written, link 12-3) | taught |
| Producer settings (String key, byte array value) and SendProducer | p.312 | 15-2 · h3 "SendProducer: producer ที่ไม่ต้องอยู่ใน stream" | taught |
| Producer registry claim and CoordinatedShutdown, three user phases | p.312-313 | 15-2 · h2 "ปิด producer ก่อนปิดระบบ" + own SVG of 12 phases (run: printed from config) + h3 "ถ้าไม่ปิด จะเปิดใหม่ไม่ได้จริงไหม" (run: two producers same client.id both send; JMX WARN on Akka only) | taught |
| Listing 15.5 createProducer | p.313 | 15-2 · same h2 (run: shutdown 1.2-1.3 s) | taught |
| Handler process, ProducerRecord, Done either way | p.313-314 | 15-2 · h2 "handler: แปลง event เป็น record" | taught |
| serialize with PbAny, projection.proto | p.314-315 | 15-2 · same h2 (Any glossed) + h3 "event ที่บอกว่าทิ้ง แต่ก็ส่งไป" (run: Updated sent as 41-byte Empty; fix proposed, not run) + h2 "ลองรัน: ห้า record ใน topic" (type URL without package) | taught |
| Listing 15.6, ExecutionContext.global comment | p.315 | 15-2 · same h2 (thread count not measured) | brief |
| init with ShardedDaemonProcess for both projections, ProjectionBehavior.Stop | p.315-316 | 15-2 · h2 "หนึ่ง projection ต่อหนึ่งป้าย" (run: six Starting projection lines) | taught |
| (ours) Kafka run: five records, restart without duplicates, order per key | n/a | 15-2 · h2 "ลองรัน: ห้า record ใน topic" (at-least-once duplicate case reasoned, not run) | taught |
| 15.1.3 Entry point, Listing 15.7 | p.316-317 | 15-2 · h2 "Main: ประกอบบ้านพนันทั้งหลัง" + h3 "เปิดครั้งแรกแล้วปิดตัวเองทันที" (run: akka-http-spray-json clash, fix) + h3 "Main เดียว ใช้ได้สองที่" (run: bootstrap bails out with seed nodes) | taught |
| 15.2 Configuration: local.conf and application.conf | p.317 | 15-3 · opening (run: Kubernetes file on the laptop dies on ca.crt) + h2 "สองไฟล์ ไฟล์ไหนถูกอ่าน" | taught |
| 15.2.1 Persistence, Listing 15.8, three tables | p.317-318 | 15-3 · h2 "persistence: สองไฟล์แทบเหมือนกัน" (real table names event_journal, event_tag, snapshot) | taught |
| 15.2.2 Cluster local, Listing 15.9, seed port = canonical.port | p.319 | 15-3 · h2 "คลัสเตอร์บนเครื่องเดียว" (run: SBR + JOINING itself; printed missing quote noted, not run as printed) | taught |
| Serialization bindings and HTTP/2 explanation | p.319 | 15-3 · same h2 last paragraph (link 15-1 grpcurl list) | brief |
| 15.2.3 Cluster Kubernetes, Listing 15.10 | p.319-320 | 15-3 · h2 "คลัสเตอร์บน Kubernetes" (0.0.0.0 glossed; run: Artery default 25520 in log; parsed only in a pod sense; management binds LAN address without hostname, run) | taught (not run in a pod) |
| 15.2.4 Services, sharding, projections, Listing 15.11 | p.320-321 | 15-3 · h2 "service, sharding และ Kafka" + own table of local vs Kubernetes differences | taught |
| akka.kafka.producer passthrough to ProducerConfig | p.321 | 15-3 · same h2 (run: producer connected via kafka-clients block) | brief |
| 15.3 Deployment | p.321 | 15-3 · h2 "รันบนเครื่องเรา" opening | brief |
| 15.3.1 Running local | p.321-322 | 15-3 · h2 "รันบนเครื่องเรา" (run with our compose/SQL and java -cp; README calls not run) | taught |
| 15.3.2 Running in Kubernetes: prerequisites, role.yml, deployment.yml, deployment name | p.322 | 15-3 · h2 "รันบน Kubernetes" (RUN-PENDING marker) | taught (not run) |
| Creating the image with the JAR: plugins, ports order, docker:publish | p.322-323 | 15-3 · h3 "สร้าง image" (base image glossed; 2552 vs 25520; port order follows Listing 15.11, p.323 list order flagged) | taught (not run) |
| Starting the application: namespace, Postgres deployment + service, port-forward, SQL, Strimzi, topic, role, deployment, pods | p.323-324 | 15-3 · h3 "ฐานข้อมูล ตาราง และ Kafka" + own SVG + h3 "เปิดแอป" (Service, port-forward, Strimzi glossed; get deploy vs get pod output noted, unverified) | brief (not run) |
| Summary | p.324 | 15-3 · expander "บทนี้ทั้งบทในสองประโยค" (own two-sentence summary) | brief |

Pekko: every episode has a "ฝั่ง Pekko" h3 with a diff (15-1 dispatcher/dialect/table names; 15-2 SendProducer/PekkoManagement/spray-json; 15-3 Artery default 17355 vs 25520 (management stays 8558 because Listing 15.10 sets it; 7626 only if removed), persistence block name, discovery module).

## Key points per section (our words) and where they land

**Opener, 15.1, 15.1.1** (15-1)
- Two projections hang off the entities: market events to Kafka, bet events to a table → h2 ภาพรวม + SVG.
- One row per Bet.Opened, one SELECT sums stake x odds per result = what the house pays back per outcome → h2 ตารางเดียว + table (run 204/100/60).
- The projection reads by tag; chapter 12's entities need tags first → h2 handler (our tagger).
- The stored offset includes ignored events; exactlyOnce writes row and offset in one transaction; ON CONFLICT absorbs a re-read → h2 ลองรัน (run offset 27; crash not run).
- Restart resumes from the offset → h2 ลองรัน (run b5 only).
- The query is a gRPC service; blocking DB calls go to blocking-jdbc-dispatcher; proto3 JSON drops 0 → h2 เปิดตารางให้ถาม + h3 (run).

**15.1.2-15.1.3** (15-2)
- Kafka projection = same shape, handler sends ProducerRecord via SendProducer → h2 projection ที่เขียนลง Kafka.
- Close the producer in CoordinatedShutdown before-actor-system-terminate; the 12 phases → h2 ปิด producer + SVG (run).
- The book's "restart will fail" did not happen; only a JMX warning → h3 ถ้าไม่ปิด (run).
- Printed serialize sends Empty for ignored events → h3 event ที่บอกว่าทิ้ง (run) + fix (not run).
- Five records, no duplicates after restart, order only per market → h2 ลองรัน (run).
- One projection per tag via ShardedDaemonProcess → h2 หนึ่ง projection ต่อหนึ่งป้าย (run).
- Main wires everything; version clash; bootstrap bails out with seed nodes → h2 Main + two h3 (run).

**15.2-15.3, Summary** (15-3)
- Two files; -Dconfig.resource picks local.conf; the Kubernetes file only works in a pod → opening + h2 สองไฟล์ (run).
- Persistence identical except the host; three tables → h2 persistence.
- Local cluster needs canonical host/port and matching seed → h2 คลัสเตอร์บนเครื่องเดียว (run).
- Kubernetes: no seed, Bootstrap via API, management on 0.0.0.0:8558; Artery on 25520; management on a laptop binds the LAN address → h2 คลัสเตอร์บน Kubernetes (run on laptop).
- Only bootstrap.servers differs in 15.11; producer passthrough → h2 service, sharding และ Kafka + table.
- Local run steps → h2 รันบนเครื่องเรา (run).
- Kubernetes steps: image, ports, namespace, Service names = config hosts, port-forward, Strimzi, role, deployment → h2 รันบน Kubernetes + SVG (not run).
