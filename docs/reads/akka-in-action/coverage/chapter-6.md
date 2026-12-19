# Coverage map · Akka in Action, 2nd ed. · Chapter 6 "Discovery and routing"

Book pages p.108-125 (PDF pages 132-149; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-6-1` (opener, 6.1, 6.2), `chapter-6-2` (6.3, 6.3.1, 6.3.2, 6.3.3), `chapter-6-3` (6.3.4, 6.4, 6.4.1, 6.4.2, Summary). Split as the brief planned; each episode stays under ten minutes.
Code: every listing and snippet that can run was run on Akka 2.6.20 (Scala 2.13.16) and Pekko 1.7.1 (Scala 2.13.18, needed by the test kit), sbt 1.10.3, Java 22, 2026-12-02. 5 specs, 10 tests, all pass on both. Run notes: `.reads-src/akka-in-action/ch06-run.md` (gitignored).
Status: filled 2026-12-02 by the writer; updated 2026-12-02 by the panel fixer (see fix-log). 23 rows: 20 taught, 1 brief, 2 expander, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050): 7, 6, 8.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" (stats collector problem, receptionist, routers) | p.108 | 6-1 · opening paragraph + h2 "รู้จักแค่ตัวที่สร้างหรือมีคนบอก" | taught |
| NOTE: source code location (chapter06) | p.109 | 6-1 · expander "ผมแก้อะไรจากเล่ม" (last bullet) | expander |
| 6.1 Receptionist as an extension; ServiceKey (type + name = unique); hotel example; VIPGuest Register | p.109-110 | 6-1 · h2 "ลงชื่อไว้กับ ServiceKey" (code run) | taught |
| 6.1 Subscribe, Listing not in the protocol, ListingResponse + messageAdapter, Listing 6.1 | p.110-111 | 6-1 · h2 "สมัครรับรายชื่อ: Subscribe กับ adapter" + own SVG | taught |
| 6.1 Listing 6.2 test (ReceptionistUsageSpec) + sbt command | p.111 | 6-1 · h3 "ลองรันจริง" (passes on both; output explained) | taught (sbt testOnly line of the author's repo not shown: we ran our own project) |
| 6.1 Find (one-time, current registrations) | p.111 | 6-1 · h2 "Find, Deregister และการหยุด" (run: found 3, found 1) | taught |
| 6.1 Deregister; stopping deregisters automatically | p.112 | 6-1 · same h2 (run: 3 -> 2 -> 1) | taught |
| DEFINITION Routers are proxies; scale up/out; three reasons announced; use built-in routers for performance | p.112 | 6-1 · h2 "router: ตัวกลางที่ส่งต่อข้อความ" + last paragraph of next h2 | taught |
| 6.2 Integration router pattern: speeding-ticket example, Figures 6.1-6.3 | p.112-114 | 6-1 · h2 "สามเหตุผลที่ต้องคุมทางเดินของข้อความ" + own SVG (three figures merged) | taught |
| 6.2 Three reasons (performance, content, state); routees | p.114 | 6-1 · same h2 (list + routee gloss) | taught |
| 6.3 Balancing load: scale up/out, routing decision, Figure 6.4 (same as 6.1), DEFINITION routing strategy, router logic vs router actor | p.114-115 | 6-2 · h2 "router กับกติกาเลือกตัวรับ" | taught (Figure 6.4 not redrawn: same as 6.1, drawn in 6-1) |
| 6.3 Pool vs group; routee stopped by default, better restart | p.115 | 6-2 · h2 "pool กับ group" | taught |
| 6.3.1 When a pool fits (routees only in the router's domain, no other interaction, simple routees) | p.116 | 6-2 · h2 "pool กับ group" (pool bullet) | taught |
| 6.3 Figure 6.5 actor hierarchies | p.115-116 | 6-2 · own SVG | taught |
| 6.3 Table 6.1 router logic options | p.116 | 6-2 · own table (defaults merged from p.117-118) | taught |
| 6.3.1 Pool router: spawn a pool, Manager snippet, PoolRoutersSpec | p.116-117 | 6-2 · h2 "pool router: สั่งจำนวนแล้วส่งได้เลย" (run: exact round-robin) | taught |
| 6.3.1 Stopped child + Terminated race -> deadLetters; pool and routees stop together; restart strategy advice | p.117 | 6-2 · h3 "routee ที่พังแล้วหาย" (run: stop vs restart, 0 vs 2) | taught (the Terminated race itself not reproduced) |
| 6.3.2 Changing strategies: withRandomRouting, withBroadcastPredicate (level > 5), HighWayPatrol by type | p.117-118 | 6-2 · h2 "เปลี่ยนกติกา: random กับ broadcast" (random run, broadcast run on String) | taught (level and HighWayPatrol fragments not run, said so) |
| 6.3.3 Group router: routees outside, receptionist, default random, PhotoProcessor + Camera, nothing registered, Listing 6.3 | p.118-119 | 6-2 · h2 "group router: หา routee ผ่าน receptionist" + h3 "ถ้ายังไม่มีใครลงชื่อ" (both run) | taught |
| 6.3.4 Consistent hashing: aggregator problem (Figure 6.6), industry use, cache-server origin, group not pool, Figure 6.7 four steps, virtual nodes (two reasons, factor), Aggregator protocol, DataEnricher, spawnAnonymous remark, NOTE on merge code | p.120-123 | 6-3 · h2 "สองครึ่งที่ต้องกลับมาเจอกัน" + h2 "consistent hashing: key เดิม ไปที่เดิม" + h3 "ทำไมต้องมี virtual node" + h2 "ประกอบเป็นโค้ด" + h3 "ลองรันจริง" + own SVGs (Figure 6.6 redrawn; own ring example for 6.7) | taught |
| 6.4 Router pattern with plain actors; 6.4.1 content-based (Figure 6.8); 6.4.2 state-based (Figure 6.9), PhotoProcessorSketch; closing (clusters, chapter 8) | p.123-125 | 6-3 · h2 "router ที่เป็นแอคเตอร์ธรรมดา" + h3 "ตามเนื้อหา" + h3 "ตามสถานะ" (sketch run) | taught (6.4.1 brief by nature: the book has no code; Figures 6.8-6.9 drawn in 6-1) |
| Summary | p.125 | 6-3 · expander "บทสรุปของเล่ม" | expander |
| Book name "integration router pattern" | p.112 | 6-1 · expander "ชื่อ router pattern มาจากไหน" (our addition, EIP: Hohpe & Woolf, Addison-Wesley 2003, cited to the publisher page and enterpriseintegrationpatterns.com) | brief |

## Key points per section (our words) and where they land

**Opener + 6.1** (6-1)
- An actor reaches only actors it created, was given, or was told about; the receptionist lets any actor find others by key → h2 รู้จักแค่ตัวที่สร้าง.
- ServiceKey = message type + name; register = put my ActorRef under the key → h2 ลงชื่อ.
- Subscribe gives the whole current list on every change (Mr.Wick printed twice), first an empty one; Listing needs an adapter → h2 สมัครรับ + h3 ลองรันจริง + SVG.
- Find = one answer now; Deregister or simply stop removes the entry → h2 Find (run).

**6.1 end + 6.2** (6-1)
- Router = proxy forwarding to routees; key to scaling → h2 router.
- Three reasons: performance, content, state (camera, photo processor, data checker); built-in routers for performance → h2 สามเหตุผล + SVG.

**6.3-6.3.3** (6-2)
- Routing strategy; logic separate from the router actor → h2 router กับกติกา.
- Pool creates its routees as children; group finds them via receptionist → h2 pool กับ group + SVG + table.
- Round-robin exact (hi0,hi4,hi8 ...); random differs per run; broadcast predicate sends to all only when true → h2 pool router + h2 เปลี่ยนกติกา (runs).
- Failing routees stop by default; last one stopped -> pool stops -> dead letters; restart keeps the pool working → h3 routee ที่พัง (run).
- Group router: pass only the key, count = registered routees; needs its first Listing; nothing registered -> dropped with a log line → h2 group router + h3 ถ้ายังไม่มีใครลงชื่อ (runs).

**6.3.4** (6-3)
- Split work must merge at one aggregator; round-robin/random can split halves → h2 สองครึ่ง + SVG.
- Four steps: message -> key (our mapping) -> hash -> virtual node -> routee; virtual nodes spread load and let routees come and go; factor 10 = ten per routee; mostly with group → h2 consistent hashing + h3 virtual node + own ring SVG (สมมุติ).
- Run: six ids each merged at one aggregator on both libs; assignment differs between libs; small samples are uneven → h3 ลองรันจริง.

**6.4 + Summary** (6-3)
- Content-based = pattern matching in a normal actor → h3 ตามเนื้อหา.
- State-based = switch behaviors ready/busy; run shows p2 sent back → h3 ตามสถานะ (run).
- Summary (four bullets) → expander.

## Notes for a later review
- Book slips (all fixed in the episodes' expanders): "Ms.Perkins " with trailing space and `Guest.EnterHotel` (p.111); `HotelDesk.goldenKey` (p.112); Manager ends in foreach without a Behavior (p.117); `pool ! url` and "a pool of PhotoProcessors" for a group (p.118-119); `PhotoProcessor.Key`, `TestProbe[String]` without `()`, missing braces (Listing 6.3); "constant hashing" (p.121); key typo "photo-procesor-sketch-key" (p.124, kept).
- Listing 6.2 mixes in LogCapturing (needs the chapter 4 logback setup); we used plain console logback.
- Not run: `withBroadcastPredicate(violation => violation.level > 5)` and HighWayPatrol (fragments); the Terminated-vs-send race of p.117; Akka's real hash ring (Figure 6.7 internals); routers across nodes (cluster, chapter 8+).
- The ring in 6-3 is an invented example (labelled สมมุติ); the ring-walk rule and "factor = virtual nodes per routee" match Akka's ConsistentHash as I know it but were not inspected in source during this run. The book's own wording on the factor is ambiguous ("factor multiplied by the number of routees" = total nodes); both readings agree with "ten per routee".
- 6-3 states, as my own unrun reasoning (said so in the text), that two routers seeing different routee lists could split the halves.
- The consistent hashing origin expander and the EIP expander were checked by the fixer against primary sources and now cite them in the page: Crossref/ACM record DOI 10.1145/258533.258660 (STOC '97 p.654-663, six authors incl. Tom Leighton and Daniel Lewin); akamai.com/company/company-history (incorporated 20 Aug 1998 by Leighton and Lewin); informit.com publisher page (Addison-Wesley, 10 Oct 2003, ISBN 978-0-321-20068-6); enterpriseintegrationpatterns.com (Message Router, Content-Based Router, Aggregator). Cut as unconfirmed: "MIT team" as the paper's affiliation, "the work became the basis of Akamai", "the Akka book uses the same set of names" (now: chapter 6 uses content-based routing and aggregator, no reference).
- The round-robin etymology in 6-2 is hedged in the text ("ยังไม่มีหลักฐานยืนยันชัด").
- Figures were not checked in a browser by the writer: five own SVGs (6-1: two, 6-2: one, 6-3: two) need the coordinator's centring/contrast/overlap pass. 6-1 figure 2 and 6-2 use viewBox min-x 5, the ring in 6-3 uses min-x 47, as computed balance guesses.
