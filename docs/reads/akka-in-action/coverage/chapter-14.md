# Coverage map · Akka in Action, 2nd ed. · Chapter 14 "Connecting to systems with Alpakka"

Book pages p.284-305 (PDF pages 308-329; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-14-1` (opener to 14.1.2: plainSource and Kafka concepts), `chapter-14-2` (14.1.3-14.1.4: auto-commit and committable source), `chapter-14-3` (14.2: pushing to Kafka), `chapter-14-4` (14.3: effectively-once), `chapter-14-5` (14.4 + Summary: CSV).
Code: Akka 2.6.20 + akka-stream-kafka 3.0.1 + akka-stream-alpakka-csv 4.0.0 (Scala 2.13.16) and Pekko 1.7.1 + pekko-connectors-kafka 1.1.0 + pekko-connectors-csv 1.1.0 (Scala 2.13.18), Java 22, Windows 11, 2026-12-03. Kafka ran for real: local image apache/kafka:3.7.0, single node, Docker, port 34092. Akka Kafka results come from three partial runs (one broker crash); every behaviour shown was seen at least once; Pekko ran 11/11 in one run. Not run: kcat, the book's docker-compose, multi-partition / multi-consumer, bootstrap failure, crash mid-transaction, throughput comparison, Alpakka File connector, Listing 14.6 as printed. Run notes: `.reads-src/akka-in-action/ch14-run.md` (gitignored).
Status: filled 2026-12-03 by the writer; review panel fixes applied 2026-12-03 by the fixer (see SCRATCH/akka14/fix-log.md). 59 rows: 49 taught (2 of them not run), 10 brief, 0 expander-only, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050, rounded): 6, 6, 5, 6, 5 (after panel fixes).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" (Alpakka connectors, Reactive Streams, Kafka infinite vs CSV finite) | p.284 | 14-1 · opening paragraphs (Alpakka, connector glossed; link 10-1; panel fix: one-paragraph recap of Kafka, topic, producer, consumer) | taught |
| NOTE: source code chapter14 | p.284-285 | 14-1 · h2 "อ่าน แล้วปิด แล้วเปิดใหม่" (repo docker-compose and kcat vs our setup) | brief (repository pointer) |
| 14.1 Alpakka Kafka: built on Kafka Streams, why not Kafka Streams, Jackson, dependencies | p.285 | 14-1 · h2 "dependency และสามค่าที่ consumer ต้องตั้ง" (why not Kafka Streams in body; the "built on Kafka Streams" contradiction with p.288 moved to the expander; Jackson unused) | taught |
| Consumer settings: deserializers, group ID, bootstrap server; key and partition; UTF-8 | p.285 | 14-1 · same h2 (list of three; deserializer, group ID, bootstrap server, broker, record glossed; key null) | taught |
| groupId, offset, committing; plainSource does not commit | p.286 | 14-1 · same h2 (commit glossed, offset linked to 10-2) | taught |
| Config from the ActorSystem (akka.kafka.consumer), defaults, ConsumerConfig access | p.286 | 14-1 · same h2 | taught |
| plainSource + Subscriptions.topics + Sink.ignore | p.286 | 14-1 · same h2 (paragraph after Listing 14.1) | taught |
| Listing 14.1 | p.287 | 14-1 · same h2 (fixed: type args, ConsumerRecord import) | taught |
| 14.1.1 Consuming from Kafka in action: docker compose, six topics, log output, kcat -P, ConsumerRecord fields | p.287-288 | 14-1 · h2 "อ่าน แล้วปิด แล้วเปิดใหม่" (our Kafka 3.7.0; book log explained: empty topic so end = 0) | taught |
| Four-step restart test | p.288 | 14-1 · same h2 + own offset SVG (run: only four, offset 4 Pekko / 13 Akka; cause: no commit + auto.offset.reset unset = latest; describe shows nothing committed) | taught |
| Key Kafka concepts: Kafka consumers (failover, TCP leak) | p.288-289 | 14-1 · h2 "สามเรื่องของ Kafka" h3 consumer (link to 14-2 30 s shutdown) | taught |
| Offsets and consumer positions, committed position | p.289 | 14-1 · same h2 h3 offset | taught |
| Consumer groups and topic subscriptions, rebalancing, pairing figure | p.289 | 14-1 · same h2 h3 consumer group + own SVG (figure redrawn; consumer group glossed; rebalance linked to 9-2; not run) | taught (not run) |
| 14.1.2 Detecting consumer failures: polling, poll-timeout, bootstrap list vs proxy, start at end | p.290 | 14-1 · h2 "เมื่อ consumer หายไป" (poll glossed; poll-timeout vs session.timeout.ms in one line, detail in expander; not run) | taught |
| 14.1.3 Auto-commit: default false, interval 5 s, NOTE, code | p.290 | 14-2 · h2 "auto-commit" (run: default false, offset at end after 8 s, restart gets only c) | taught |
| Auto-commit loss scenario | p.290 | 14-2 · h2 "ช่องโหว่ของ auto-commit" + own timeline SVG (run: 12 s jobs, offset 3 committed at 9 s with nothing done) | taught |
| 14.1.4 Committable sources: at-least-once, CommittableMessage, committableOffset | p.290-291 | 14-2 · h2 "committable source" (at-least-once and CommittableMessage glossed) | taught |
| Committer.flow, withMaxBatch, CommitterSettings, flow signature | p.291-292 | 14-2 · same h2 (batch glossed; signature explained) | taught |
| maxBatch / maxInterval / maxParallelism defaults and two scenarios | p.292 | 14-2 · same h2 (list; run: defaults 1000 / 10 s / 100 printed) | taught |
| DrainingControl, full committable snippet | p.292 | 14-2 · h3 "DrainingControl" (code first, then toMat / Sink.seq / execution context explained with links to 10-1; drain glossed; run: "-" at 6 s, 3 after drain, restart gets m4; Akka extra three from partial run explained) | taught |
| (not in book) every shutdown takes the 30 s stop-timeout | n/a | 14-2 · h3 "ปิด stream ทีไรรอ 30 วินาที" (run 30.0-30.6 s both; reference.conf comment quoted; setting 0 not tried) | taught |
| Committer.sink, telemetry after the flow | p.293 | 14-2 · h2 "Committer.sink" (telemetry glossed; run: offset 4; printed bracket fixed) | taught |
| 14.2 Pushing to Kafka: ETL | p.293 | 14-3 · opening (ETL linked to 10-2) | brief |
| 14.2.1 At-most-once: ProducerRecord, plainSink, producer settings | p.293 | 14-3 · h2 "plainSink" (producer, serializer glossed) | taught |
| plainSink signature, fan-out to several topics | p.294 | 14-3 · same h2 (object Consumer corrected to Producer; fan-out glossed) | taught |
| Listing 14.2, kcat -C, sbt testOnly output | p.294-295 | 14-3 · h3 "ลองเขียน 1 ถึง 10" (run: 1..10 read back; book's kcat output described; "at-most-once" reason marked as our reading) | taught |
| 14.2.2 At-least-once: flexiFlow, plainSink implementation, Message envelope, passThrough | p.295-296 | 14-3 · h2 "ข้างใน plainSink" (passThrough, flexiFlow glossed; envelope linked to 9-1; library source not diffed) | taught |
| committableSink signature, passThrough as Committable | p.296 | 14-3 · h2 "committableSink" | taught |
| ConsumerProducerAtLeastOnce snippet, ProducerMessage.single | p.297 | 14-3 · same h2 (merged with Listing 14.3) + own SVG | taught |
| Sidebar: other ProducerMessage methods (multi, passThrough) | p.297 | 14-3 · h3 "ซองแบบอื่น" (run: multi x-1 x-2 y-1 y-2; passThrough not run separately) | taught |
| Listing 14.3 + run command | p.297-298 | 14-3 · h2 "committableSink" (fixed: name, stray colon, two-arg sink, ec; run: v1..v5 copied, offset 5; duplicate case reasoned, not run) | taught |
| 14.3 Effectively-once: no exactly-once anywhere; at-least-once + dedup | p.298 | 14-4 · h2 "เล่มบอกว่า exactly-once ไม่มีจริง" (dedup glossed; effectively-once linked to 10-3) | taught |
| A to B to C example | p.298-299 | 14-4 · same h2 + own SVG | taught |
| Transactional.source / TransactionalMessage / Transactional.sink; transactional ID; ProducerFencedException | p.299 | 14-4 · h2 "สามชิ้นที่เปลี่ยน กับ ID หนึ่งตัว" + h2 "สองตัวใช้ ID เดียวกัน" (run: older stream fenced on its next write) | taught |
| (ours, from Kafka docs) How a transaction hides the duplicate: write + offset commit atomic, aborted on restart with the same ID, read_committed skips it | n/a | 14-4 · h3 "transaction ทำให้ตัวซ้ำไม่โผล่ได้ยังไง" (สมมุติ crash case; not run yet, `<!-- CRASH-RUN -->` placeholder after the t1..t5 run for the coordinator) | taught (not run) |
| Listing 14.4 | p.299 | 14-4 · h3 "โค้ดแบบ transaction" (printed parts work once isolation.level is moved and the elided parts filled) + h3 run t1..t5 | taught |
| NOTE isolation.level | p.299 | 14-4 · h3 "transaction ทำให้ตัวซ้ำไม่โผล่ได้ยังไง" (isolation level glossed) + h3 "โค้ดแบบ transaction" (consumer property, read_committed; book placement in expander) | taught |
| eos-commit-interval 100 ms | p.299-300 | 14-4 · h3 "โค้ดแบบ transaction" (run: default printed 100ms) | taught |
| Trade-off: performance | p.300 | 14-4 · h2 "ราคาที่จ่าย และทางเลือกอื่น" (not measured, no numbers) | brief |
| Run command with transactional ID 12345 | p.300 | 14-4 · h3 "ลองคัดลอก t1 ถึง t5" | brief |
| Defer deduplication to the last component | p.300 | 14-4 · h2 "ราคาที่จ่าย" (สมมุติ upsert example, link 10-2) | taught |
| Kafka again in ch.15; CSV and S3 note | p.300 | 14-4 · same h2 (ch.15 = betting house part 2, verified from the TOC, link 12-1); S3 absent noted in the expander | brief |
| 14.4 Alpakka CSV: delimiter, encodings, dependencies | p.300 | 14-5 · h2 "ByteString เข้า รายการช่องออก" (CSV, delimiter glossed) | taught |
| ByteString | p.300 | 14-5 · same h2 (glossed; prints as byte numbers, run) | taught |
| Listing 14.5 | p.300-301 | 14-5 · same h2 (merged with 14.7; run LINES) | taught |
| lineScanner type | p.301 | 14-5 · same h2 | taught |
| Listing 14.6 onComplete + ExecutionContext | p.301 | 14-5 · h3 "รอผลของ Future ในเทสต์" (wrong expectations shown; not run as printed; our guess why it passed marked as a guess) | taught |
| Listing 14.7 ScalaFutures, NOTE FutureConcept | p.302 | 14-5 · same h3 (ScalaFutures glossed) | taught |
| 14.4.1 Mapping by column: toMap vs withHeaders, Listing 14.8 | p.302-303 | 14-5 · h2 "เรียกช่องด้วยชื่อคอลัมน์" (header glossed; run: withHeaders keeps line 1, toMap eats it) | taught |
| Sidebar: Strings as values (toMapAsStrings, StringOps) | p.303 | 14-5 · same h2 (Strings easier, toInt; StringOps detail dropped as trivia; withHeadersAsStrings takes Charset first, run; name correction in expander) | taught |
| 14.4.2 Reading and writing with FileIO: dependency | p.303 | 14-5 · h2 "อ่านไฟล์ กรอง แล้วเขียนไฟล์ใหม่" (alpakka-file not needed for FileIO, run without it) | brief |
| Input file and goal | p.303-304 | 14-5 · same h2 | taught |
| CsvFormatting.format, FileIO.fromPath / toPath | p.304 | 14-5 · same h2 + own pipeline SVG | taught |
| Listing 14.9 | p.304 | 14-5 · same h2 (run: two lines, CRLF, 35 bytes written; > 18 vs "younger than 18"; Map column order reasoned) | taught |
| format extras (separator, quote, end of line) | p.304-305 | 14-5 · h3 "format เลือกตัวคั่นและท้ายบรรทัดได้" (run: quoting, semicolon, \n) | taught |
| FileSystems.getDefault | p.305 | 14-5 · h3 "FileIO กับ File connector ของ Alpakka" | brief |
| FileIO vs Alpakka File connector | p.305 | 14-5 · same h3 (File connector not run) | brief |
| Summary | p.305 | 14-5 · expander "ทั้งบทในสามบรรทัด" (our own three-line recap linking each episode, not a bullet-by-bullet retelling; beginning-or-end claim qualified in 14-1) | brief |
| (ours) Running Kafka in Docker for transactions: two listeners, inter-broker listener, broker crash | n/a | 14-4 · expander "ถ้ารัน Kafka ใน Docker เอง" (listener glossed) | brief |

## Key points per section (our words) and where they land

**Opener, 14.1, 14.1.1-14.1.2** (14-1)
- Alpakka connectors turn external systems into Sources, Flows and Sinks; Kafka is an infinite stream, CSV a finite one → opening.
- A consumer needs deserializers, a group ID and a bootstrap server; extra Kafka settings pass through withProperty → h2 dependency.
- plainSource commits nothing; with auto.offset.reset unset, a group with no commit starts at the end, so records sent while it was down are skipped → h2 อ่าน แล้วปิด + SVG (run).
- The committed offset is per group and is what a restart resumes from → h3 offset (run: describe shows nothing for the plain group).
- Partitions are shared among a group's consumers; extras idle; joins and leaves trigger a rebalance → h3 consumer group + SVG.
- Keep a list of bootstrap servers; poll-timeout is not the reassignment timer → h2 เมื่อ consumer หายไป.

**14.1.3-14.1.4** (14-2)
- Auto-commit saves the position every 5 s, so a restart resumes → h2 auto-commit (run).
- Auto-commit commits what was polled, not processed; a crash loses the rest → h2 ช่องโหว่ + SVG (run).
- committableSource + Committer.flow commits after processing, in batches (maxBatch or maxInterval) → h2 committable (run).
- DrainingControl lets in-flight work commit before stopping; every stop waited the 30 s stop-timeout → h3 DrainingControl + h3 30 วินาที (run).
- Committer.sink when commit is last; flow when optional work follows → h2 Committer.sink (run).

**14.2** (14-3)
- ProducerRecord carries its topic, so one plainSink can fan out → h2 plainSink (run).
- plainSink = Message envelope + flexiFlow + Sink.ignore; passThrough rides along and comes out after the write → h2 ข้างใน plainSink.
- committableSink writes first and commits the passed-through offset second: no loss, duplicates possible → h2 committableSink + SVG (run).
- multi writes several records per input; passThrough only commits → h3 ซองแบบอื่น (run multi).

**14.3** (14-4)
- Exactly-once delivery does not exist; effectively-once = at-least-once + dedup → h2 เล่มบอกว่า exactly-once ไม่มีจริง + SVG.
- (ours) A transaction makes the write and the offset commit one unit; a crashed attempt is aborted and read_committed hides it → h3 transaction ทำให้ตัวซ้ำไม่โผล่ (สมมุติ; crash run pending).
- Three swaps plus a transactional ID; isolation.level read_committed belongs to the consumer → h2 สามชิ้น (run).
- Two instances with one ID: the older one is fenced on its next write → h2 สองตัวใช้ ID เดียวกัน (run).
- Transactions cost speed; dedup at the last component is the alternative → h2 ราคาที่จ่าย.

**14.4, Summary** (14-5)
- lineScanner turns bytes into one field list per line; values stay ByteString → h2 ByteString (run).
- futureValue makes the assertion part of the test; Listing 14.6's expectations are wrong → h3 รอผล (run of 14.7).
- toMap uses line 1 as header, withHeaders takes names; AsStrings variants give Strings → h2 ชื่อคอลัมน์ (run).
- FileIO.fromPath → lineScanner → toMapAsStrings → filter/map → format → FileIO.toPath; output has CRLF and no header → h2 อ่านไฟล์ + SVG (run).
- format quotes fields when needed and takes a delimiter and end of line → h3 format (run).
