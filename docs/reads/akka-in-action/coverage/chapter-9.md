# Coverage map · Akka in Action, 2nd ed. · Chapter 9 "Sharding and persistence"

Book pages p.171-191 (PDF pages 195-215; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-9-1` (opener, 9.1-9.1.3), `chapter-9-2` (9.1.4-9.1.6), `chapter-9-3` (9.2-9.2.3 + sidebar "Buffering in Akka"), `chapter-9-4` (9.3-9.4 + Summary). Same four cuts as the brief.
Code: the book's code fixed to compile (slips listed in each episode's expander and in ch09-run.md); `...` filled in; my additions to the Container (`Where`, `Count`, `Crash`, log lines). Run on Akka 2.6.20 (Scala 2.13.16) and Pekko 1.7.1 (Scala 2.13.18), Java 22, Windows 11, ports 195xx, 2026-12-03. **Persistence on the persistence test kit's in-memory journal and snapshot store, not on the book's Postgres / akka-persistence-jdbc (chapter09b); no Docker.** Run notes: `.reads-src/akka-in-action/ch09-run.md` (gitignored). Defaults (number-of-shards 1000, idle-entity.timeout 120s, rebalance-interval 10 s, buffer-size 100000), the shard-id formula (abs(hashCode) % shards) and the backoff formula (min * 2^n, capped, plus random) read by the writer from the akka-cluster-sharding(-typed) and akka-actor-typed 2.6.20 JARs and sources. Actor size (~300 bytes) from doc.akka.io/docs/akka/2.6/general/actor-systems.html.
Status: filled 2026-12-03 by the writer. 27 rows: 23 taught, 3 brief, 0 expander, 1 skipped. Reading minutes (body Thai chars incl. quiz / 1050): 6, 6, 6, 9.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" (two of seven microservice tools, Akka microservices view, appendix B) | p.171 | 9-1 · h2 "สองเครื่องมือของบทนี้" (which question each tool answers) + expander (names of the other five tools, Akka microservices, appendix B) | brief (a map; the other tools are ch.10-11) |
| NOTE: source code chapter09a / chapter09b | p.171, p.181 | 9-1 · end of h2 "สองเครื่องมือของบทนี้" | brief (repository pointer) |
| 9.1 Akka sharding and stateful systems (entity, unique, shard DEFINITION, relocation, hash NOTE, two benefits, state lost on move) | p.172 | 9-1 · h2 "entity กับ shard" (shard-id formula from Akka source, e1/e21 worked example matching the 9-2 run) | taught |
| 9.1.1 The big picture (SR, shards, SC, Figures 9.1, 9.2, unreachable before move, SBR ch.13, SC not a bottleneck, two ways to send, buffering during rebalance vs node loss) | p.172-174 | 9-1 · h2 "ใครถือ shard และใครรู้ว่า shard อยู่ไหน" + own SVG (Figures 9.1/9.2 merged with the routing steps) | taught (SC single instance, region caching and node-loss message loss told from the book, not run; said so. Book says the SC passes shard homes to all SRs; Akka 2.6.20 ShardCoordinator answers only the asking region, corrected with source. SC failover as cluster singleton added from Akka source) |
| 9.1.2 An example: A shipping container (story, dependency, protocol, EntityTypeKey + id, Listing 9.1, SR + ShardingEnvelope snippet) | p.174-176 | 9-1 · h2 "ตู้คอนเทนเนอร์ที่ไม่ต้อง spawn" | taught |
| Entity created on first message; EntityRef vs ActorRef; EntityContext vs ActorContext | p.176 | 9-1 · h2 "ลองส่งให้ตู้ที่ยังไม่มีใครสร้าง" (run: id-1, id-2, brand-new) + h3 "entity มีเครื่องมือน้อยกว่า..." | taught |
| 9.1.3 The simplicity of the sharded entities (no watch, self ActorRef caveat, Listing 9.2) | p.176-177 | 9-1 · h2 "ลองส่งให้..." (Listing 9.2 run) + h3 "entity มีเครื่องมือน้อยกว่าแอคเตอร์ทั่วไป" | taught |
| Listing 9.3 Container configuration + ActorSystem name = spec name | p.177-178 | 9-1 · h2 "ค่าตั้งของคลัสเตอร์ที่ต้องมี" | taught |
| 9.1.4 Rebalancing configuration (number-of-shards, 10 per node, Figures 9.3, 9.4) | p.178 | 9-2 · h2 "ควรมีกี่ shard" + own SVG (arithmetic 2,2,2,2,1,1 vs 9,9,8,8,8,8) | taught (figures are arithmetic, five-node cluster not run; said so) |
| LeastShardAllocationStrategy, rebalance-relative-limit 0.1 | p.179 | 9-2 · h2 "โหนดที่สองเข้ามา แล้วตู้ก็ย้าย" (run + own chart: 40 entities, 2 nodes, 20 shards, moved entities empty, whole shards, at most 2 shards per ~2.5 s sample) + h3 "ทำไมย้ายทีละน้อย" | taught (book's 10% claim attributed and corrected: in Akka 2.6.20 / Pekko 1.7.1 relative-limit only applies when rebalance-absolute-limit > 0, default 0, so the old algorithm moves 1 shard per 2 s round; source: reference.conf, ClusterShardingImpl.defaultShardAllocationStrategy, ShardCoordinator.LeastShardAllocationStrategy) |
| 9.1.5 Passivation (memory, idle timeout 120 s, disabled by remember-entities, buffering while passivated, only SR messages count) | p.179 | 9-2 · h2 "พักตู้ที่ไม่มีใครใช้" (run: stopped, restarted empty; deprecation warning and new key on both engines; 300 KB vs ~300 bytes) | taught (buffer limit not run; said so) |
| 9.1.6 Remembering entities (store ddata/eventsourced, passivation disabled, state not restored) | p.179 | 9-2 · h2 "จำตู้ไว้แล้วปลุกขึ้นมาเอง" (run: no passivation) + 9-3 · h3 "กลับไปที่ตู้ว่างของตอนที่แล้ว" (run: eventsourced store + persistent entity restarts by itself with state) | taught (plain entity crash + remember not run; said so) |
| NOTE at-most-once, order per SR | p.179 | 9-2 · last paragraph of h2 "จำตู้ไว้..." | brief (book note; not run) |
| 9.2 Persistence (ES, event DEFINITION, journal, command validation, Figures 9.5, 9.6) | p.180 | 9-3 · h2 "ตู้ที่ถูกหยุดแล้วสร้างใหม่ยังจำของได้" (run: PContainer stop/respawn, journal contents) + own SVG (Figures 9.5/9.6 merged) | taught |
| 9.2.1 The ingredients (dependencies, EventSourcedBehavior four params three types, persistenceId uniqueness, state) | p.180-182 | 9-3 · h2 "ส่วนผสมของแอคเตอร์ที่เก็บเหตุการณ์" | taught (emptyState naming noted) |
| 9.2.1 cont. (command handler, effects, side effects with thenRun, event handler, no side effects there, flow, Listing 9.4, ofUniqueId) | p.182-184 | 9-3 · h2 "command handler ตัดสิน event handler แค่ลงบัญชี" + h3 "side effect ต้องอยู่ฝั่ง command handler" (run: replay prints event handler line again) | taught |
| 9.2.2 Persistence combined with sharding (PersistenceId(typeKey.name, id), SR) | p.184 | 9-3 · h2 "persistent entity: persistence บนคลัสเตอร์" (persistence id string from the run) | taught |
| 9.2.3 Available effects (persist, none, unhandled, thenRun, persist-after-effect warning, thenReply, withEnforceReplies, thenStop) | p.184-185 | 9-3 · h2 "effect ที่มีให้ใช้" (run: every effect) | taught (withEnforceReplies, persist after another effect, atomic failure not run; said so) |
| Sidebar: Buffering in Akka (stash, thenUnstashAll, in-memory, onPersistFailure keeps it, automatic stash during persist) | p.185-186 | 9-3 · h3 "พัก command ไว้ก่อน: stash" | taught (stash not run; said so; buffered command survival shown in 9-4 run) |
| 9.3 Customizing the persistent entity + 9.3.1 Failure (onPersistFailure, restartWithBackoff, buffered commands kept, delay series) | p.186 | 9-4 · h2 "persist ล้ม: เริ่มใหม่แบบถอยรอ" (run: failed command lost, Get kept, 1071 ms) + h3 rejected event (run, not in book) | taught (book's 20/30/40/50 series contradicts the Akka 2.6.20 formula; corrected with source, only first delay measured) |
| 9.3.2 Recovery (RecoveryCompleted always, RecoveryFailed, JournalFailureException, causes) | p.186-187 | 9-4 · h2 "สัญญาณเมื่อฟื้นเสร็จ" (run: state 0 then 5) | taught (RecoveryFailed not triggered; said so) |
| 9.3.3 Snapshotting (snapshotWhen, snapshotEvery, keepNSnapshots, SnapshotFailed, SnapshotSelectionCriteria.none) | p.187 | 9-4 · h2 "snapshot: ไม่ต้องเล่นซ้ำตั้งแต่ต้น" (run + own SVG: snapshots 5/10/13, replay 1 vs 14; retention had deleted nothing after 14 events, explained from source: deletion only after count-based snapshots, up to seqNr - 2x5, first at 15; snapshot at 14 = Akka snapshots right after a recovery that replayed >= snapshotEvery events) | taught |
| 9.3.4 Tagging | p.188 | 9-4 · h2 "tag: ป้ายให้คนอ่าน journal" | taught (tags invisible in the in-memory journal; said so) |
| 9.3.5 A peek at serialization and schema evolution | p.188-189 | 9-4 · h2 "event รุ่นเก่ากับคลาสรุ่นใหม่" (run: Option -> None, String -> null, removed field ignored, ser id 33) | taught (event adapters out of the book's scope; JacksonMigration not run) |
| 9.4 Running example (tagger/retention/onPersistFailure on SPContainer, Postgres + 3 tables, console, NOTE ch.11, three messages, Tables 9.1, 9.2, ser ids, tag join, ch.10) | p.189-191 | 9-4 · h2 "ประกอบทุกอย่างเข้าด้วยกัน" (run: the three messages on the in-memory journal, passivation + recovery) + h3 "ตารางในฐานข้อมูลของเล่ม" (columns told from the book) | taught (Postgres, console and real tables not run; said so) |
| Summary | p.191 | 9-4 · expander "บทสรุปของเล่ม" | taught (five points mapped to where each was taught) |
| Figure 9.3/9.4 five-node clusters as a run | p.178 | none | skipped: needs five JVMs for a picture the book itself draws as arithmetic; the arithmetic is taught in 9-2 |

## Key points per section (our words) and where they land

**Opener, 9.1-9.1.3** (9-1)
- Sharding places entities for you; at most one entity per type key + id → h2 entity กับ shard.
- Entities sit in shards chosen by abs(hashCode) % shards; shards are the unit that moves → same h2 (e1/e21 example).
- Each node has a shard region per entity type that routes; one coordinator knows shard locations and regions cache it → h2 ใครถือ shard + SVG.
- Unreachable nodes must be removed before their shards move (SBR, ch.13) → same h2.
- First message creates the entity; EntityRef, not ActorRef; ShardingEnvelope or EntityRef → h2 ลองส่ง (run).
- EntityContext has only key and id; direct ActorRef messages don't count for passivation → h3.
- Sharding needs cluster config even with one node; ActorSystem name = spec name → h2 ค่าตั้ง.

**9.1.4-9.1.6** (9-2)
- Moved plain entities restart empty; shards move one per rebalance round with the 2.6.20 default algorithm (book's relative limit 0.1 needs absolute-limit > 0) → h2 โหนดที่สองเข้ามา (run + chart) + h3 ทำไมย้ายทีละน้อย.
- About 10 shards per node keeps load even when nodes change; default 1000 → h2 ควรมีกี่ shard + SVG.
- Passivation stops idle entities to save memory; next message brings back a fresh one; old key deprecated → h2 พักตู้ (run).
- Remember entities restarts entities by itself and disables passivation, but does not restore state → h2 จำตู้ไว้ (run) and 9-3 h3 (persistent version run).

**9.2-9.2.3, Buffering** (9-3)
- Event sourcing: journal of events, replayed on restart → h2 ตู้ที่ถูกหยุด... (run) + SVG.
- EventSourcedBehavior: persistenceId, emptyState, command handler, event handler → h2 ส่วนผสม.
- Command handler decides and runs side effects; event handler only updates state, replayed on recovery → h2 command handler ตัดสิน + h3 side effect (run).
- Sharding makes persistence ids unique across the cluster; PersistenceId(typeKey.name, id) → h2 persistent entity.
- Effects: persist/none/unhandled + thenRun/thenReply/thenStop; don't announce before persisting → h2 effect (run).
- Stash in memory; automatic during persist → h3 stash.

**9.3-9.4, Summary** (9-4)
- onPersistFailure + restartWithBackoff: failed command lost, buffered commands kept, delay doubles → h2 persist ล้ม (run + formula).
- RecoveryCompleted after every recovery; RecoveryFailed on unreadable journal → h2 สัญญาณ (run).
- Snapshots shorten recovery; retention; skip snapshots with SnapshotSelectionCriteria.none → h2 snapshot (run + SVG).
- Tags let journal readers filter and parallelize → h2 tag.
- Events are facts: don't rewrite the journal; read old versions with defaults (Option) → h2 event รุ่นเก่า (run).
- The running example combines all of it; Postgres tables and ser id 33 → h2 ประกอบ (run) + h3 tables.
