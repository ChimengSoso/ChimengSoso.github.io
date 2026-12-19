# Coverage map · Akka in Action, 2nd ed. · Chapter 4 "Akka test kit"

Book pages p.65-81 (PDF pages 89-105; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-4-1` (opener, 4.1, 4.2-4.2.3), `chapter-4-2` (4.3, 4.3.1 + Monitoring sidebar, 4.3.2), `chapter-4-3` (4.3.3, 4.3.4, Summary). Split by coverage: sync tools / async tools with probes / logs in async tests.
Code: every listing and snippet of the chapter was run for real on Akka 2.6.20 (Scala 2.13.16) and Pekko 1.7.1 (Scala 2.13.18), sbt 1.10.3, Java 22, 2026-12-02. Run notes: `.reads-src/akka-in-action/ch04-run.md` (gitignored); code in `ch04-akka-code/` and `ch04-pekko-code/`.
Status: filled 2026-12-02 by the writer; revised the same day by the fixer after the review panel (fix log in the coordinator's scratch). 21 rows: 19 taught, 1 brief, 1 expander, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050): 8, 6, 6.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: integration tests lose ease and speed; three reasons actors help (BDD, systems, messaging) | p.65 | 4-1 · h2 "เทสต์แอคเตอร์ยากตรงไหน" | taught |
| Opener: two methods (stubbed system vs real context) | p.65-66 | 4-1 · h2 "ชุดเครื่องมือเทสต์ของ Akka" | taught |
| "This chapter covers" list | p.65 | 4-1 · opening paragraph names the topic | brief: a three-item roadmap the episode titles already carry |
| 4.1 ScalaTest (xUnit style) and the three difficulties (order, hidden state, eavesdropping) | p.66 | 4-1 · h2 "เทสต์แอคเตอร์ยากตรงไหน" | taught |
| 4.1 akka-testkit: sync (BehaviorTestKit, TestInbox), async (ActorTestKit, TestProbe), multi-JVM (not covered, URL) | p.66 | 4-1 · h2 "ชุดเครื่องมือเทสต์ของ Akka" | taught (multi-JVM: one line, as in the book) |
| 4.1 async preferred; classic unit tests over mocking (insertClient example) | p.66-67 | 4-1 · same h2 + h3 "ตรวจผลลัพธ์ ไม่ตรวจไส้ใน" | taught |
| NOTE: chapter source code location | p.67 | 4-1 · h2 "เตรียมโปรเจกต์ให้เทสต์ได้" (+ our build.sbt, Pekko Scala 2.13.18 error) | taught |
| 4.2 Sync testing: isolation, white box, sequential, limits, three things to test | p.67 | 4-1 · h2 "เทสต์แบบ sync" | taught |
| 4.2.1 Effects: definition, about a dozen types, SimplifiedWorker (Behaviors.ignore), SimplifiedManager CreateChild | p.67-68 | 4-1 · h2 "effect: แอคเตอร์สั่ง context ทำอะไร" | taught |
| 4.2.1 Three steps + Listing 4.1 + command + output | p.68-69 | 4-1 · same h2 + h3 "อ่านชื่อเทสต์ให้ออก" (real output) | taught |
| NOTE: test naming is ScalaTest, not Akka | p.69 | 4-1 · h3 "อ่านชื่อเทสต์ให้ออก" | taught |
| 4.2.1 Stubbed ActorSystem, StubbedActorContext, effects queue, determinism + Figure 4.1; other methods (childInbox, childTestKit, logEntries) | p.69-70 | 4-1 · h3 "ข้างใน BehaviorTestKit" + own SVG | taught |
| 4.2.2 More than one actor: Forward, TestInbox, expectMessage + NOTE (consumes) | p.70-71 | 4-1 · h2 "ข้อความที่ส่งต่อ: TestInbox" | taught |
| 4.2.3 Testing the logs: Log, logEntries, CapturedLogEvent; limits of BehaviorTestKit | p.71-72 | 4-1 · h2 "log: logEntries กับ CapturedLogEvent" + closing paragraph | taught |
| 4.3 Async testing: real system, no order, black box, ActorTestKit, TestProbe richer API + Figure 4.2 | p.72 | 4-2 · h2 "เทสต์แบบ async" (Figure 4.2 told as a numbered list; its parts are in the own SVG of the fishing section) | taught |
| 4.3.1 Using probes: three differences, Listing 4.2, shutdown | p.72-74 | 4-2 · h2 "probe ตัวแรก" + real log lines | taught |
| Sidebar: Monitoring (Behaviors.monitor signature + test) | p.74-75 | 4-2 · h2 "monitor: วาง probe ไว้หน้าแอคเตอร์" | taught |
| 4.3.2 Fishing: Listing 4.3, four strategies + Figure 4.3, Listing 4.4, ScalaTestWithActorTestKit | p.75-77 | 4-2 · h2 "fishing" + own SVG (Figure 4.3) + own SVG (whole async setup) + h3 "ScalaTestWithActorTestKit" | taught |
| 4.3.3 Logging: logback sidebar, LoggingTestKit, Listing 4.5, system-wide expectation; dead letters, Behaviors.stopped, Listing 4.6 | p.77-79 | 4-3 · h2 "LoggingTestKit" + h2 "จับข้อความที่หายไปที่ dead letters" (real log lines, regex read piece by piece, counter caveat) | taught |
| 4.3.3 closing paragraph: async testing is like sync but differs in creating the ActorSystem, real actors, scheduled messages | p.79 | 4-2 opener + h2 "เทสต์แบบ async" (real system, timer) and 4-3 opener | taught |
| 4.3.4 Log capturing: noise, logback config, LogCapturing | p.79-80 | 4-3 · h2 "log ตอนเทสต์ผ่านคือเสียงรบกวน" + h3s + own SVG + our pass/fail runs | taught |
| Summary | p.81 | 4-3 · expander "ทั้งบทในสี่บรรทัด" (four lines in our words, each pointing to its episode) | expander |

## Key points per section (our words) and where they land

**Opener + 4.1** (4-1)
- Testing one part is easy, testing parts together is slow; actors help because they are behaviour, live in systems, and any situation can be simulated by sending messages → h2 เทสต์แอคเตอร์ยากตรงไหน.
- ScalaTest alone struggles with message order, hidden state and listening in between actors → same h2.
- Sync tools: BehaviorTestKit + TestInbox, fake system, deterministic; async tools: ActorTestKit + TestProbe, real system, indeterministic → h2 ชุดเครื่องมือ.
- The book focuses on async: closest to production, finds what a stub hides → same h2.
- Test outside behaviour, not inside (insertClient: mock tests break when the DB becomes a web service) → h3 ตรวจผลลัพธ์.

**4.2-4.2.3** (4-1)
- Sync test = one actor, white box, step by step; no timers, scheduler, async calls or real teamwork; checks effects, messages, logs → h2 เทสต์แบบ sync.
- Effect = a record of what the actor asked its context to do; NoEffects before run, Spawned after CreateChild → h2 effect.
- ScalaTest names `must`/`in` become the printed sentence → h3 อ่านชื่อเทสต์.
- BehaviorTestKit uses a stub system and a stubbed context that turns calls into queue entries; expectEffect takes the next one → h3 ข้างใน + SVG.
- TestInbox is a fake actor with an inbox; expectMessage removes the message → h2 TestInbox.
- logEntries returns CapturedLogEvent so tests do not depend on the logging library → h2 log.
- BehaviorTestKit cannot test scheduled messages or several actors → closing paragraph.

**4.3-4.3.2** (4-2)
- Async = real ActorSystem, parallel, any order, black box; ActorTestKit + TestProbe → h2 เทสต์แบบ async.
- spawn and createTestProbe through the test kit; one test kit per spec, shut down in afterAll → h2 probe ตัวแรก.
- Behaviors.monitor copies every message the actor gets to a probe → h2 monitor.
- Fishing: decide per message: complete, continue, continueAndIgnore, fail; time out = fail → h2 fishing + SVG.
- Pause(1), wait 3 s, Resume completes; wait must exceed the pause → same h2 + run.
- ScalaTestWithActorTestKit creates and shuts down the kit; spawn/createTestProbe without prefix → h3.

**4.3.3-4.3.4 + Summary** (4-3)
- LoggingTestKit intercepts logs while the trigger code runs; needs logback; no CapturedLogEvent → h2 LoggingTestKit.
- The expectation covers the whole ActorSystem, not one actor → same h2.
- Dead letters can be caught by regex; the 2 is the counter, so the test proves two messages were lost → h2 dead letters.
- Logs are noise when tests pass; CapturingAppender holds them, LogCapturing flushes them through CapturingAppenderDelegate to STDOUT when a test fails → h2 เสียงรบกวน + h3s + SVG.
- Summary → expander, four short lines in our words pointing back to the episodes.

## Notes for a later review
- Listing 4.1 names the test "spawning takes place" while the printed output says "must record spawning"; we use the output's name. Unused import `Scheduled` dropped. Text says `testkit.expectedEffect`; the method is `expectEffect`. All in the 4-1 expander.
- Monitor test: `createTestProbe[String]` without `()` and `testkit.spawn` (lowercase k); fixed. Listing 4.4 omits the imports of `FishingOutcomes` and `scala.concurrent.duration._`. Listing 4.3 elides parts of CounterTimer; we filled them (Increase counts, Resume while running is ignored, other messages while paused are ignored) and dropped `private[fishing]`. All in the 4-2 expander.
- The book says the monitor's probe "intercepts and forwards"; the Akka API docs (not a run) say the decorator copies each message to the monitor before invoking the wrapped behaviour, which the book's own Summary also says. 4-2 tells it as a copy; the wording note sits in the 4-2 expander "ผมแก้อะไรจากเล่ม".
- 4.3.4 says AsyncLogSpec comes from Listing 4.3; it is Listing 4.5. The book's logback pattern lacks `%n`, so flushed logs run together on one line (seen in our run); the fixer re-ran CaptureFailSpec on Akka with `%n` added: one event per line (shown in 4-3).
- Pekko: the test kit forces Scala 2.13.18 (real sbt error quoted in 4-1); logback 1.5.18; dead-letter text says pekko:// and `pekko.log-dead-letters`; CapturingAppender class names under `org.apache.pekko.`.
- Not run: multi-JVM testing (book only gives a URL). Our test classes CapturePassSpec and CaptureFailSpec are ours, marked in 4-3.
- "The dead-letter counter is per ActorSystem" in 4-3 is labelled as my observation; not separately tested.
- Added by the fixer, checked outside the book: TestProbe.expectMessage waits 3 s by default (`single-expect-default = 3s` in reference.conf of both test kit jars); `Behaviors.ignore` returns one shared object and `Spawned` compares behaviour, so `Spawned(SimplifiedWorker(), "adan")` matches (Akka 2.6.20 sources); `Behaviors.monitor` is declared `monitor[T: ClassTag]` (same sources).
