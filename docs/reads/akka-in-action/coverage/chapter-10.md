# Coverage map · Akka in Action, 2nd ed. · Chapter 10 "Streams, persistence queries, and projections"

Book pages p.192-216 (PDF pages 216-240; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-10-1` (opener, 10.1-10.1.8), `chapter-10-2` (10.2-10.2.1), `chapter-10-3` (10.3-10.3.3 up to Listing 10.8 + 10.4 single-node run), `chapter-10-4` (end of 10.3.3, 10.3.4-10.3.6, 10.4 second node, closing bridge, Summary). The projection run is told in 10-3 before ShardedDaemonProcess so the reader sees a working projection first; 10-3 says plainly that who starts the three projections is the next episode.
Code: the book's listings fixed to compile (slips listed in each episode's expander and in ch10-run.md). Run on Akka 2.6.20 (Scala 2.13.16) + akka-persistence-jdbc 5.0.4 + akka-projection 1.2.5 and Pekko 1.7.1 (Scala 2.13.18) + pekko-persistence-jdbc 1.4.0 + pekko-projection 1.1.0, Postgres 18.6 in Docker (port 55432), Java 22, Windows 11, 2026-12-03. The book's chapter09b SPContainer, ScalikeJdbcSetup/Session and SQL scripts are not in the text; the runner wrote stand-ins (said in each episode). Run notes: `.reads-src/akka-in-action/ch10-run.md` (gitignored).
Status: filled 2026-12-03 by the writer. 30 rows: 27 taught, 3 brief, 0 expander, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050): 7, 6, 6, 5.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" (read journal, views, Streams under Query and Projections) | p.192 | 10-1 · h2 "สามเครื่องมือของบทนี้" | taught |
| NOTE: source code chapter10a / 10b / 10c | p.192, p.199, p.204 | 10-1 · h2 "สามเครื่องมือของบทนี้" (all three projects named) | brief (repository pointer) |
| 10.1 Akka Streams (streams, infinite vs finite, fast producer: memory or resend, Reactive Streams, async, backpressure, upstream/downstream, Figure 10.1) | p.193 | 10-1 · h2 "ปลายทางรับไม่ทัน แล้วจะทำยังไง" + own backpressure run and timeline SVG | taught |
| 10.1.1 Basic semantics (source/sink/flow, Figure 10.2, akka-stream dependency) | p.194 | 10-1 · h2 "Source, Flow, Sink" + own SVG (Figures 10.1/10.2 merged) | taught |
| 10.1.2 Finite streams (even values into fake DB, three stages) | p.194 | 10-1 · h2 "Source, Flow, Sink" | taught |
| 10.1.3 Source (typical sources, lazy, blueprint/graph pure function, Future[Done], ch.16, runForeach snippet, Source[Int, NotUsed]) | p.194-195 | 10-1 · h2 "Source, Flow, Sink" (list) + h2 "แบบที่ยังไม่รัน..." (lazy shown by run) | taught |
| 10.1.4 Flow (processor, Flow[Int, Int, NotUsed]) | p.195 | 10-1 · h2 "Source, Flow, Sink" | taught |
| 10.1.5 Sink (Sink[Int, Future[Done]], materialized value, Done vs Int confusion) | p.195 | 10-1 · h2 "Source, Flow, Sink" + h3 "NotUsed, Future[Done] และ Keep" | taught |
| 10.1.6 Blueprint (RunnableGraph, composable, run at will) | p.195-196 | 10-1 · h2 "แบบที่ยังไม่รัน และการรันแต่ละครั้ง" | taught |
| 10.1.7 Materialization (instance per run, ActorRef analogy, stream = one actor, implicit ActorSystem, NOTE terminate/test kit/execution context, NotUsed, toMat Keep left/right, Listing 10.1) | p.196-197 | 10-1 · h2 "แบบที่ยังไม่รัน..." (run: before run empty, second run List(2, 2)) + h3 "NotUsed..." (run: Keep.right vs Keep.left) | taught |
| 10.1.8 Infinite streams (examples, Cancellable, Listing 10.2, Keep.both, unique test names) | p.197-198 | 10-1 · h2 "stream ที่ไม่มีวันจบ ต้องหยุดเองได้" (run: cancel -> Success(Done); tick repeats one value, book's "random" claim corrected) | taught |
| Bridge paragraph (journal optimized for writing; query then projection) | p.198 | 10-1 · last paragraph before the expander | brief |
| 10.2 Akka Persistence Query: ReadJournal, standard vs current queries, "all infinite" | p.198-199 | 10-2 · h2 "current กับไม่มี current ต่างกันตรงไหน" (run: current completes, live stays, 4th event only in live) | taught (book's description reversed; corrected from the run) |
| Table 10.1 methods; tag + offset; offset vs sequence_number; Offset.noOffset | p.199 | 10-2 · list of real signatures + h2 "อ่านตามป้าย และตำแหน่งที่อ่านถึง" + own SVG (offset = ordering, exclusive) | taught (table garbled in the book; offset claim corrected from the run) |
| Plugins (Cassandra, Couchbase, JDBC), Listing 10.3 config, Slick profile, reference.conf pointer | p.199-200 | 10-2 · h2 "ให้ Akka อ่าน journal ใน Postgres" (run: config worked, port changed, read-journal block added) | taught (reference.conf pointer not repeated) |
| Table 10.2 journal rows; persistenceIds output; JdbcReadJournal via PersistenceQuery (databases supported); Listing 10.4 | p.200-201 | 10-2 · h2 "ให้ Akka อ่าน..." (run: real rows) + h2 "ถามว่า journal มี entity ไหนบ้าง" (run) | taught |
| eventsByTag reasons (filter by type, scale out), Table 10.3, eventsByTag snippet, EventEnvelope fields | p.201-202 | 10-2 · h2 "อ่านตามป้าย และตำแหน่งที่อ่านถึง" (run: envelopes) | taught |
| 10.2.1 Where the rubber meets the road (side effects, totalWeight vs journal, decouple, Figure 10.3 cluster, store command, upsert DEFINITION, enrichment of hazardous cargo, Figure 10.4, ETL, projection as higher abstraction) | p.202-204 | 10-2 · h2 "อ่าน journal ไปทำอะไร" + own SVG (Figures 10.3/10.4 merged) | taught (enrichment and three-node cluster not run; said so) |
| 10.3 Projections (map metaphor, storages incl. Kafka/gRPC, offset handled, effectively-once, parallelism limited by tags, only eventsByTag) | p.204 | 10-3 · h2 "projection คืออะไร" | taught |
| Two sides + Listing 10.5; 10.3.1 Reading (EventSourcedProvider, readJournalPluginId, Cassandra alternative, tags must match) | p.205 | 10-3 · h2 "ฝั่งอ่าน กับฝั่งเขียน" | taught (read side of Listing 10.5 shown as code; the write side is the same as Listing 10.8; handler constructor contradiction in expander) |
| 10.3.2 Writing (JdbcHandler, process, Listing 10.6, upsert, Listing 10.7, interface for testing with a Map, ScalikeJDBC, withinTx commit/rollback, implicit DBSession, ScalikeJdbcSetup) | p.205-207 | 10-3 · h2 "handler กับ repository" | taught (Map test double not run; said so) |
| 10.3.3 Putting everything together (createProjectionFor, Listing 10.8, index -> tag) | p.207-208 | 10-3 · h2 "หนึ่ง projection ต่อหนึ่งป้าย" | taught |
| 10.3.3 cont. (one projection per tag on different nodes; ShardedDaemonProcess vs Sharding: fixed count, no region, receptionist secondary) | p.208-209 | 10-4 · h2 "คล้าย sharding แต่ไม่มีใครส่งข้อความหา" | taught |
| 10.3.4 The ShardedDaemonProcess (MiniCluster output, rebalance line, Listing 10.9, LoggerBehavior, Listing 10.10, tags fixed vs from config) | p.209-211 | 10-4 · h2 "ตัวอย่างเล็ก LoggerBehavior สามตัว" (run) + h3 "ย้ายตัวเดียว ใช้เวลาเกินหนึ่งนาที" (run: 60 s hand-off wait not in the book; Stop variant) + own timeline SVG | taught |
| 10.3.5 Back to the SPContainer projection (ProjectionBehavior wrap, Listing 10.11, ShardedDaemonProcessSettings keep-alive 10 s, ProjectionBehavior.Stop) | p.211-212 | 10-4 · h2 "กลับมาที่ projection ของตู้" | taught (keep-alive interval told from the book, not measured; said so) |
| 10.3.6 All the main parts (ActorSystem with port, DB setup, Listing 10.12, NonFatal) | p.212-213 | 10-4 · h2 "main ของแอป" | taught |
| 10.4 Projections in action, first part (docker compose, psql tables, sbt chapter09b/run console entries, Table 10.4, projection tables, runMain 25525, Starting projection output, offset from beginning, upsert, Tables 10.5, 10.6, new events picked up) | p.213-215 | 10-3 · h2 "ลองรันบนโหนดเดียว" + h3 "เริ่มครั้งแรก ล้มสามรอบ" (three omissions) + h3 "รอบที่ทำงาน" + own SVG + h3 "ปิดแล้วเปิดใหม่" (restart 0 events, new event exactly 1, ordering gap wait) | taught (console replaced by the runner's writer; psql via docker exec; offsets corrected) |
| 10.4 second node (runMain 25526, takes over one tag, log line) | p.215 | 10-4 · h2 "เพิ่มโหนดที่สอง" (run) | taught |
| Closing bridge to chapter 11 (console vs HTTP/gRPC endpoints) | p.215-216 | 10-4 · last paragraph before the expanders | brief |
| Summary | p.216 | 10-4 · expander "บทสรุปของเล่ม" | brief (only the two points not said earlier: query is used through projections, projection sources/sinks; "infinite stream" point qualified) |

## Key points per section (our words) and where they land

**Opener, 10.1** (10-1)
- The consumer asks for items and the producer waits (backpressure), so a fast producer cannot drown a slow consumer → h2 ปลายทางรับไม่ทัน (run + timeline SVG).
- A stream is Source → Flow → Sink, data downstream, demand upstream → h2 Source, Flow, Sink + SVG.
- Connecting stages builds a blueprint that does nothing until run() → h2 แบบที่ยังไม่รัน (run: empty before run).
- Every run() is a new materialization; the same blueprint runs again → same h2 (run: List(2, 2)).
- Each stage carries a materialized value; toMat + Keep picks which to keep → h3 NotUsed (run).
- Infinite streams return a Cancellable; cancel completes the stream normally → h2 stream ที่ไม่มีวันจบ (run).
- Source.tick repeats one element, so Listing 10.2 does not produce random numbers per tick → same h2 (run).

**10.2-10.2.1** (10-2)
- The JDBC plugin config of chapter 9 also serves reading → h2 ให้ Akka อ่าน journal (run).
- persistenceIds lists entities; ReadJournal via PersistenceQuery → h2 ถามว่า journal มี entity ไหนบ้าง (run).
- current* queries return what is there and complete; the others stay live → h2 current กับไม่มี current ต่างกันตรงไหน (run).
- eventsByTag filters and splits reading; offset = journal ordering, exclusive → h2 อ่านตามป้าย (run + SVG).
- Build separate stores from the journal instead of growing the entity; upsert; ETL → h2 อ่าน journal ไปทำอะไร + SVG.

**10.3-10.3.3 + 10.4 one node** (10-3)
- A projection reads one tag and writes a view, remembering its offset (effectively-once) → h2 projection คืออะไร.
- Read side EventSourcedProvider, write side handler + session; tags must match → h2 ฝั่งอ่าน กับฝั่งเขียน.
- Handler thin, repository holds the upsert in a transaction; interface allows DB-free tests → h2 handler กับ repository.
- createProjectionFor builds one projection per tag → h2 หนึ่ง projection ต่อหนึ่งป้าย.
- Three settings missing from the book; "Starting projection" lines appear even when broken → h3 เริ่มครั้งแรก ล้มสามรอบ (run).
- View and offset tables after the run; restart reads nothing old, a new event exactly once → h3 รอบที่ทำงาน, h3 ปิดแล้วเปิดใหม่ (run + SVG).

**10.3.3 end-10.3.6 + 10.4 second node + Summary** (10-4)
- ShardedDaemonProcess: fixed number, spread over the cluster, no messages in → h2 คล้าย sharding.
- MiniCluster spawns and rebalances; without a stop message the hand-off waits up to 60 s → h2 ตัวอย่างเล็ก + h3 ย้ายตัวเดียว (run + SVG).
- Projections run as ProjectionBehavior under ShardedDaemonProcess with a Stop message; keep-alive → h2 กลับมาที่ projection.
- main wires ActorSystem, DB and projections → h2 main ของแอป.
- A second node takes over one tag → h2 เพิ่มโหนดที่สอง (run).
