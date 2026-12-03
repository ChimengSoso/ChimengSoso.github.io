# Coverage map · Akka in Action, 2nd ed. · Chapter 16 "Akka Streams, part 2"

Book pages p.325-349 (PDF pages 349-373; book page = PDF page - 24). Titles and page ranges only, no book text. Last chapter of the book (appendices A and B are not part of this chapter).
Episodes: `chapter-16-1` (opener to 16.1.2 mapAsyncUnordered), `chapter-16-2` (16.1.2 external services: HTTP and database, 16.2 actor), `chapter-16-3` (16.3-16.3.3), `chapter-16-4` (16.3.4, 16.4, Summary).
Code: Akka 2.6.20 + akka-http 10.2.9 (+ spray-json, http2-support) + sbt-akka-grpc 2.1.6 (Scala 2.13.16, logback 1.2.11) and Pekko 1.7.1 + pekko-http 1.1.0 + pekko-grpc-sbt-plugin 1.1.1 (Scala 2.13.18, logback 1.5.18); ScalikeJDBC 3.5.0 with H2 2.2.224 in memory; Java 22, Windows 11, 12 hardware threads, 2026-12-03. Pure sbt, no Docker. Mains instead of the book's ignored specs. Run notes: `.reads-src/akka-in-action/ch16-run.md` (gitignored).
Not run: Postgres in Docker (H2 with the same 7 rows instead), the book's own HttpServer/LocatorServiceImpl (own versions), a graceful gRPC server stop, the full 90 s run and the 30-restart limit, Supervision.Restart, a no-log run, dropTail, real Kafka topics for divertTo.
Status: filled 2026-12-03 by the writer. 33 rows: 29 taught, 4 brief, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050, rounded): 6, 7, 4, 7.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: three layers (Flow API, GraphDSL, GraphStage), NOTE source code | p.325-326 | 16-1 · h2 "Akka Streams มีสามชั้น" (list; fan-out link); repository pointer not repeated (spec/main note in expander) | taught (NOTE: brief) |
| 16.1 Processing elements through services (two situations) | p.326 | 16-1 · h2 "งานที่กินซีพียูของเครื่องเรา" first paragraph (CPU-bound glossed) | taught |
| 16.1.1 CPU-bounded services: map, run output, Await, when a stream stops, running the specs | p.326-327 | 16-1 · same h2 (our parsingDoc; run 12.8 s vs book 18 s) + expander (ignore/in, testOnly) | taught |
| mapAsync: order kept, Future + ExecutionContext, 12 threads, output, hyperthreading, context switching | p.327-328 | 16-1 · h2 "mapAsync: เริ่มหลายงานพร้อมกัน" (run 2.84 s, each call 2.6 s; book's one-thread explanation plus our hedged reading; 4.5x vs book 2.5x vs test name "3 times") | taught |
| 16.1.2 Non-CPU bounded services, Listing 16.1, 512 KB per thread, service capacity | p.328-329 | 16-1 · h2 "งานที่รออยู่ที่เครื่องอื่น" (Promise glossed; run 1000 per second, 5.36 s; our fake holds no thread, said) | taught |
| mapAsyncUnordered, Figure 16.1 | p.329-330 | 16-1 · h2 "mapAsyncUnordered: ตัวเร็วไม่ต้องรอตัวช้า" (own experiment 3068 vs 1249 ms; Figure 16.1 redrawn as a slot timeline of the run; Q/S naming explained) | taught |
| Connecting to external services: HTTP server, RootJsonFormat, Unmarshal, throttle, max-open-requests | p.330-331 | 16-2 · h2 "เรียก HTTP จาก stream" (own server, threshold > 10; throttle glossed) | taught |
| Listing 16.2 Calling an HTTP service from an Akka stream, running it | p.331-332 | 16-2 · same h2 (run 3.3 s, 90 of 100; no throttle fails in 27 ms) + h3 "ถ้าบริการตอบช้า throttle ยังกันอยู่ไหม" (own table: slow server fails, mapAsync(32) works, 25.7 s with 4 connections) | taught |
| Connecting to an external database: why direct, mapAsync + Future, chapter09b database, Table 16.1 | p.332 | 16-2 · h2 "ถามฐานข้อมูลตรง ๆ" (table described in words, not copied; link 9-4) | taught |
| ScalikeJdbc, HikariCP vs commons-dbcp2 (SLF4J/logback analogy), pool settings, poolMaxSize, Symbol("containers") | p.332-333 | 16-2 · same h2 (HikariCP glossed; settings block) | taught |
| NamedDB readOnly, query, myGetPersistenceId, DBs.setup/close, output | p.333-334 | 16-2 · same h2 (H2 instead of Postgres; run 70 Some / 30 None in blocks of ten; blocking note linked to 15-1, marked as ours) | taught |
| 16.2 Connecting to an actor: actors keep state, windowing, user session (time and domain windows) | p.334-335 | 16-2 · h2 "ถามแอคเตอร์จากกลาง stream" (windowing glossed) | taught |
| Listing 16.3 Cap actor, max 10 / current 8 example | p.335 | 16-2 · same h2 (cap glossed) | taught |
| ActorFlow.ask, tuple to message, proxy replyTo, Listing 16.4 | p.335-336 | 16-2 · same h2 + own SVG (run 1, 3, 3, ...; implicit Timeout: the book's spec gets it from the test kit; our plain main must declare it, error shown) | taught |
| TIP short form, parallelism of 2 | p.336 | 16-2 · same h2 (run: short form same output; ask(10) with Cap(0, 10) gives 1, 3, 6, 10, ...) | taught |
| Transition: actors and race conditions | p.334 | 16-2 · same h2 first paragraph | brief |
| 16.3 Dealing with exceptions: supervision like actors, log first, Listing 16.5, output | p.337 | 16-3 · opening + h2 "ชิ้นเดียวพัง ทั้ง stream หยุด" (run: -100 then Failure; log order not guaranteed; no-log case not run, said) | taught |
| recover with default value, output, actor comparison | p.337-338 | 16-3 · h2 "recover: เปลี่ยน exception เป็นค่า" (run: -100, 0, Success, element 1 never runs) | taught |
| 16.3.1 Alternative 1: Deciders, attributes, riskyHandler v2, Listing 16.6, output | p.338-339 | 16-3 · h2 "ทางที่หนึ่ง: decider" (decider and attribute glossed; run matches) + h3 "ต้องแปะ attribute ตรงไหน" (own placement experiment) | taught |
| 16.3.2 Alternative 2: Modeling exceptions as data | p.339-340 | 16-3 · h2 "ทางที่สอง: ให้ความผิดพลาดเป็นข้อมูล" | taught |
| 16.3.3 divertTo: Kafka topics example, simplified signature, Listing 16.7, advantage | p.340-341 | 16-3 · h2 "divertTo: แยกของเสียออกไปอีกทาง" (divert glossed; own SVG; run three lines, value = input 0) + own comparison table | taught |
| Transition: exceptions at the source | p.341 | 16-4 · opening | brief |
| 16.3.4 Restarting the source: plan, Listing 16.8 locator.proto, dummy car service | p.341 | 16-4 · h2 "บริการที่ส่งตำแหน่งรถมาไม่หยุด" (server streaming glossed; proto with our 3 lines) | taught |
| Starting the server with latitude, server streaming vs unary, grpcurl output | p.341-342 | 16-4 · same h2 (link 11-3; own LocatorServiceImpl in the end expander; run grpcurl lat 1-4) | taught |
| Client settings and LocatorServiceClient | p.342 | 16-4 · h2 "client และ RestartSource" (TLS link) | taught |
| RestartSettings, RestartSource.withBackoff, futureSource | p.343 | 16-4 · same h2 (RestartSource glossed; book's `client.follow()` compiled: error "not enough arguments" with client typed LocatorService; generated signatures shown) | taught |
| minBackoff, maxBackoff, withMaxRestarts, randomFactor | p.343 | 16-4 · same h2 (backoff link 5-3; randomFactor glossed with jitter) | taught |
| Listing 16.9, output with UNAVAILABLE, restart with latitude 10, NOTE randomFactor | p.343-345 | 16-4 · h2 "ลองปิดบริการกลางทาง" (run: hard crash instead of manual stop; reset vs refused; Pekko ms gaps 1.07/2.32/3.42/3.23; counter continues at [6], not in book) | taught |
| futureSource explained | p.345 | 16-4 · h2 "client และ RestartSource" paragraph on Source.futureSource | brief |
| 16.4 Adding elements dynamically: Source.queue, inventory example, Listing 16.10 | p.346 | 16-4 · h2 "เติมของเข้า stream ที่วิ่งอยู่แล้ว" (Source.queue glossed) | taught |
| bufferSize, signature, materialized value, Keep.left, comparison with Source.tick | p.346-347 | 16-4 · same h2 (closes the loop opened in 10-1 about other materialized values) | taught |
| Output, buffer 2 | p.347 | 16-4 · same h2 (run: 2..20; buffer 2 gives 2, 4) | taught |
| OverflowStrategy, SourceQueue, dropHead with throttle, output, not deterministic | p.347-348 | 16-4 · h3 "เมื่อ buffer เต็ม: ทิ้งตัวเก่าหรือตัวใหม่" (OverflowStrategy glossed; run 2,4,14..20 stable in 4 runs; our explanation; own SVG of the four outcomes; dropTail from Akka docs, not run) | taught |
| queue.offer results Enqueued/Dropped, dropNew output, retry | p.348 | 16-4 · same h3 (run: enqueued 1-6, dropped 7-10, interleaving varies) | taught |
| Summary | p.348-349 | 16-4 · expander "บทสรุปของเล่ม (p.348-349)" with episode links, after a two-line h2 "ปิดเล่ม" closing the book | brief |

Pekko: every episode has a "ฝั่ง Pekko" h3 (16-1 module/imports and timings; 16-2 pekko-http modules, spray-json and ScalikeJDBC unchanged, same exception text; 16-3 Supervision package and logger name; 16-4 pekko-grpc plugin, no akka-discovery/http2-support lines, HTTP/2 key under preview needed on both with the real 501 PRI failure, Akka-only mixed-version error).

## Key points per section (our words) and where they land

**Opener, 16.1, 16.1.1** (16-1)
- Three layers; the chapter stays on the Flow API → h2 สามชั้น.
- `map` runs one heavy element at a time (12.8 s for 10) → h2 งานที่กินซีพียู (run).
- `mapAsync(n)` + Future on a pool runs them together (2.8 s), each single call slower, CPU work capped by hardware threads, more threads add switching → h2 mapAsync (run).
- mapAsync keeps order → same h2, picked up in the unordered section.

**16.1.2 first half** (16-1)
- Waiting-for-another-machine work scales with parallelism / latency, not cores (1000 per second) → h2 งานที่รออยู่ที่เครื่องอื่น (run).
- Limits: memory per blocked thread (512 KB, book) and the service's capacity → same h2.
- mapAsyncUnordered frees slots as results finish; one slow element no longer holds the line (3068 vs 1249 ms) → h2 mapAsyncUnordered + figure (run).

**16.1.2 second half, 16.2** (16-2)
- Akka HTTP client allows 32 open requests; 100 at once fails with BufferOverflowException → h2 เรียก HTTP (run).
- Throttle limits start rate, not open requests; mapAsync parallelism is the real cap; 4 connections make a slow service take 25 s → h3 throttle (run, own table).
- DB lookups: Future in mapAsync, pool settings, readOnly query returning Option → h2 ฐานข้อมูล (run on H2).
- Blocking JDBC wants its own threads (ours, linked to 15-1) → same h2 last paragraph.
- ActorFlow.ask: element + proxy replyTo → actor message, reply is the next element, implicit Timeout, default parallelism 2 → h2 แอคเตอร์ + figure (run).

**16.3-16.3.3** (16-3)
- One failing element fails the stream; log the risky stage → h2 ชิ้นเดียวพัง (run).
- recover emits one last value then completes → h2 recover (run).
- Decider as attribute: Resume drops silently, Stop ends; attribute placement matters → h2 decider + h3 (run).
- Exceptions as data; the risky function owns its failure → h2 ทางที่สอง.
- divertTo routes invalid results to another sink early; stream completes → h2 divertTo + figure + table (run).

**16.3.4, 16.4, Summary** (16-4)
- Server streaming gRPC: one request, endless replies → h2 บริการที่ส่งตำแหน่งรถ (grpcurl run).
- RestartSource.withBackoff recreates the inner source with growing waits, jitter, and a restart limit → h2 client และ RestartSource + h2 ลองปิดบริการ (run both sides).
- Book slip follow() vs follow(Empty()), mixed akka-discovery, HTTP/2 switch → same h2s + ฝั่ง Pekko (compile run for follow(); error logs moved to the end expander).
- Source.queue returns a queue as materialized value (Keep.left), offer from anywhere; full buffer drops by strategy → h2 เติมของ (run).
- dropHead vs dropNew, offer result to retry → h3 เมื่อ buffer เต็ม + figure (run).
