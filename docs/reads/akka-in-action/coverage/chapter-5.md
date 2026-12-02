# Coverage map · Akka in Action, 2nd ed. · Chapter 5 "Fault tolerance"

Book pages p.82-107 (PDF pages 106-131; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-5-1` (opener, 5.1, 5.1.1, 5.1.2), `chapter-5-2` (5.2, 5.3, 5.3.1, 5.3.2, 5.3.3 up to restartWithBackoff), `chapter-5-3` (5.3.3 restartWithBackoff, 5.3.4), `chapter-5-4` (5.4), `chapter-5-5` (5.5, 5.5.1, 5.5.2, Summary). Split by coverage: the brief planned four; backoff + custom strategy carry two more runs and compile fixes, so they got their own episode.
Code: every listing and snippet that can run was run on Akka 2.6.20 and Pekko 1.7.1 (Scala 2.13.16 both, sbt 1.9.9, Java 22, 2026-12-02). Run notes: `.reads-src/akka-in-action/ch05-run.md` (gitignored). 5.1 has only pseudocode.
Status: filled 2026-12-02 by the writer, before the review panel. 32 rows: 29 taught (some with a not-run part, marked), 1 brief, 2 expander, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050): 9, 7, 5, 4, 6.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" | p.82 | 5-1 · h2 "ระบบที่ไม่เคยพังไม่มีจริง" (first paragraph names the three topics) | brief: a roadmap the episode titles carry |
| NOTE: source code location (chapter05) | p.82 | 5-1 · expander "ผมแก้อะไรจากเล่ม" | expander |
| 5.1 Ideal vs reality, recovery hard to test, return codes vs exceptions, parts outside our control, responsibility, telco origin of let it crash, four guidelines | p.83-84 | 5-1 · h2 "ระบบที่ไม่เคยพังไม่มีจริง" | taught |
| 5.1 No silver bullet + Table 5.1 (eight strategies) | p.84 | 5-1 · silver bullet in h2 "ระบบที่ไม่เคยพังไม่มีจริง"; table in h3 "แปดอย่างที่อยากได้เมื่อมีของพัง" (moved after the log example by the panel fix) | taught |
| 5.1 Why not plain objects and exceptions (exceptions back out, not recover) | p.84-85 | 5-1 · same h3, closing paragraphs | taught |
| NOTE: catastrophic failure needs a cluster (chapter 8) | p.85 | 5-1 · same h3, last paragraph | taught |
| 5.1.1 Log app (Figure 5.1), three wishes for a broken connection | p.85 | 5-1 · h2 "ลองกู้ด้วย object กับ exception ธรรมดา" + own SVG (Figure 5.1) | taught |
| 5.1.1 Setup pseudocode (Figures 5.2-5.3), encapsulation of the connection | p.85-86 | 5-1 · same h2, CodeBlock "pseudocode" | taught |
| 5.1.1 Call stack and DbBrokenConnectionException (Figures 5.4-5.5), where to catch | p.86-87 | 5-1 · same h2 + own SVG (Figures 5.4-5.5 merged) | taught |
| 5.1.1 Breaking encapsulation/IoC/SRP, tangling, other threads, cross-thread exceptions | p.88 | 5-1 · same h2 | taught |
| 5.1.1 The eight requirements checked against objects; three missing fundamentals | p.88-89 | 5-1 · same h2 (three bullets) + comparison table in h3 "กลับไปเทียบกับแปดข้อ" | taught |
| 5.1.2 Let it crash: no catching, happy path only, mailbox suspended, Figure 5.6 | p.89-90 | 5-1 · h2 "ห่อไว้แล้วปล่อยให้พัง" + own SVG (Figure 5.6) | taught |
| 5.1.2 Restart / Resume / Stop; failed message not reprocessed; poisoned mailbox | p.90-91 | 5-1 · same h2 (list + poisoned mailbox paragraph) | taught |
| 5.1.2 Benefits per requirement; dangerous actors low in the hierarchy | p.91 | 5-1 · h3 "กลับไปเทียบกับแปดข้อ" (table) + last paragraphs | taught |
| 5.2 Actor lifecycle events: setup, PreRestart/PostStop, messages vs signals, children stop, watching mentioned | p.91-92 | 5-2 · h2 "วงจรชีวิตของแอคเตอร์ กับสัญญาณ" + h3 "restart แม่ ลูกถูกหยุดด้วย" (real run) | taught |
| 5.3 Supervision strategies and signals (stop/PostStop, restart/PreRestart) | p.92 | 5-2 · same h2, last paragraph | taught |
| 5.3.1 Uneventful resuming: message lost, NOTE (keep it = try/catch), Figure 5.7, supervisor wraps (matryoshka), overrides next behavior, supervise/onFailure, resume keeps state | p.92-93 | 5-2 · h2 "resume" + h3 "supervisor คือ Behavior ห่อ Behavior" (real run, own Worker) | taught |
| 5.3.1 Fatal errors (ThreadDeath, OOM), akka.jvm-exit-on-fatal-error; typed onFailure[...] | p.93-94 | 5-2 · h3 "exception แบบไหนถูกจัดการ" (typed case run for real; fatal not run, Pekko key read from reference.conf) | taught (fatal part: brief, not run) |
| 5.3.2 Stopping and PostStop: default, why safest, Figure 5.8, receiveSignal snippet, signatures, signals only from the system, mailbox deleted | p.94-95 | 5-2 · h2 "stop กับสัญญาณ PostStop" (stop + default runs) | taught |
| 5.3.3 Restart and PreRestart: new incarnation, same ActorRef, stashed messages, Figure 5.9, state lost (chapter 9), restart snippet | p.95-96 | 5-2 · h2 "restart กับสัญญาณ PreRestart" (real run) + own SVG (three strategies side by side) | taught |
| 5.3.3 restartWithBackoff: min/max exponential, randomFactor, signature, withResetBackoffAfter | p.96-97 | 5-3 · h2 "restart แบบเว้นระยะ" + h3s + own SVG (timeline from the run) | taught (reset not run, said so) |
| 5.3.4 Custom strategy: nesting, stop for Z is default, DbWriter.supervisorStrategy | p.97 | 5-3 · h2 "ผสมหลายกลยุทธ์ในตัวเดียว" (real run) + own SVG (nested layers) | taught |
| 5.4 Watching: context.watch, Terminated / ChildFailed / custom class, order of cases | p.98 | 5-4 · h2 "เฝ้าดูแอคเตอร์ตัวอื่น" + h2 "Terminated กับ ChildFailed" (Boss run, wrong-order run) + own SVG | taught (custom class: one line, not run) |
| 5.4 Figure 5.10 (same as 5.1), Listing 5.1, MonitoringExample test, receiveMessagePartial unhandled | p.98-99 | 5-4 · h2 "file watcher ฉบับย่อ" (test passes on both; unhandled run) | taught |
| 5.4 DeathPactException (forgot vs on purpose) | p.99-100 | 5-4 · h2 "เฝ้าแล้วไม่รับสัญญาณ" (real run both) | taught |
| 5.5 Back to the initial use case | p.100 | 5-5 · opening + h2 "แบบที่ 1" | taught |
| 5.5.1 Initial design: guardian creates all, refs chain, restart not stop, Figures 5.11-5.12, disadvantages | p.100-101 | 5-5 · h2 "แบบที่ 1" + strategy table + own SVG (both designs) | taught (design 1 not run: no code in the book) |
| 5.5.2 Alternative design: Figures 5.13-5.14, advantages | p.101-102 | 5-5 · h2 "แบบที่ 2" + own SVG | taught |
| 5.5.2 Listing 5.2 + spawnAnonymous NOTE + Nothing protocol | p.102-103 | 5-5 · h2 "ร่างแบบที่ 2 เป็นโค้ด" | taught |
| 5.5.2 Listing 5.3 exceptions, serializable | p.103-104 | 5-5 · h3 "exception ของแอปนี้" | taught |
| 5.5.2 Listings 5.4-5.6 FileWatcher (NewFile and FileModified; FileModified named, cut from our run), LogProcessor, DbWriter, backoff reasoning, resume on columns | p.104-106 | 5-5 · h3 "file watcher, log processor และ writer" + h3 "ผลรันจริง" (filled-in sketch run on both) | taught |
| Summary | p.106-107 | 5-5 · expander "บทสรุปของเล่ม" | expander |

## Key points per section (our words) and where they land

**Opener + 5.1** (5-1)
- Big systems will fail somewhere outside our control (network, other services, servers, disks); the goal is to stay up → h2 ระบบที่ไม่เคยพังไม่มีจริง.
- Eight things a fault-tolerant system needs (containment, structure, redundancy, replacement, reboot, lifecycle, suspend, separation of concerns) → h3 แปดอย่าง.
- Exceptions are for backing out, not for recovering; machine-level disasters need a cluster (ch.8) → same h3.

**5.1.1** (5-1)
- In the log app, the exception climbs the call stack and no level has what recovery needs (rows done, URL, the thread itself) → h2 ลองกู้ + SVG.
- Fixing that breaks encapsulation/IoC/SRP, tangles code, needs locks and hand-made cross-thread signalling → same h2.
- Missing: rebuild-and-swap, isolation, separate recovery code → same h2 (three bullets).

**5.1.2** (5-1)
- Let it crash: the actor has only happy-path code, a supervisor behavior wraps it and picks restart/resume/stop; the mailbox waits → h2 ห่อไว้ + SVG.
- The failing message is dropped to avoid a poisoned mailbox → same h2.
- Actors cover all eight needs; keep risky actors low in the tree → h3 กลับไปเทียบ (table + restaurant example).

**5.2-5.3.3 first half** (5-2)
- The system warns an actor with a signal (PreRestart, PostStop); signals are not messages and only the system sends them → h2 วงจรชีวิต + h2 stop.
- resume: same instance, state kept (15 → 16), failing message lost → h2 resume (run).
- supervise wraps the behavior, catches, and picks the next behavior because the actor's own return is never reached → h3 supervisor คือ Behavior ห่อ Behavior.
- onFailure[T] handles only T and subtypes; others fall to stop; fatal errors end the JVM → h3 exception แบบไหน (run).
- stop is the default (default run = stop run); PostStop to close resources; queued messages go to dead letters → h2 stop (runs).
- restart: new instance, same ActorRef, state lost (total 1), queued messages handled by the new one, no PostStop → h2 restart (run) + SVG.
- Children stop when the parent restarts → h3 restart แม่ (run).

**5.3.3 second half + 5.3.4** (5-3)
- restartWithBackoff waits longer each failure (1, 2, 4 s in the run); messages sent while waiting were kept in our runs → h2 restart แบบเว้นระยะ + SVG.
- randomFactor spreads restarts; withResetBackoffAfter goes back to the minimum after a quiet period → h3 ตัวสุ่ม.
- Nest supervise per exception type; anything unlisted gets stop; the book's DbWriter function in action → h2 ผสม (run) + SVG.

**5.4** (5-4)
- context.watch any actor; Terminated when it stops; ChildFailed (with cause) when a child fails → h2 เฝ้าดู + h2 Terminated กับ ChildFailed (runs) + SVG.
- ChildFailed first, or Terminated swallows it → h3 สลับลำดับ (run).
- Listing 5.1 + test prove the watcher reacts → h2 file watcher ฉบับย่อ (test passes).
- Watching without receiveSignal = DeathPactException; on purpose it ties the watcher's fate to the watched → h2 DeathPactException (run).

**5.5 + Summary** (5-5)
- Design 1: guardian creates and watches all, refs chain needs restart, guardian knows too much, children of others do not stop → h2 แบบที่ 1 + table.
- Design 2: each actor creates and watches the next; decisions near the data; guardian watches only file watchers → h2 แบบที่ 2 + SVG.
- Sketch: Nothing protocol, spawnAnonymous vs named spawn, serializable exceptions, each actor's strategy matches what its failure means → h2 ร่าง + h3s.
- Our filled-in run shows resume on parse, restart of the watcher stopping its subtree and rebuilding it, writer backoff → h3 ผลรันจริง.
- Summary (six bullets) → expander.

## Notes for a later review
- Book typos/compile errors (all real compiler output on both runtimes): `IndexOutOfBoundException` (p.94, p.96); `restartWithBackoff(minBackoff = 3, ...)` and `withResetBackoffAfter(15)` need durations (p.97, p.106); `.onFailure[...].SupervisorStrategy.resume` (p.97, p.106); `Behavior.supervise` (p.97); blank line splitting `.onFailure[...]` from its argument (p.96, likely layout); `Class MonitoringExample` (p.99); `new logProcessor(dbWriter)` in Figure 5.3; Figure 5.9 step 4 says "stop strategy". All listed in the episode expanders.
- 5.1.2 says messages are stashed while the actor is down; runs show they are processed under resume and restart (and backoff); under stop they go to dead letters. Flagged in 5-1, shown in 5-2.
- 5.1.2 promises a way to keep the failed message "later, with restart"; 5.3.3 never shows it, only the 5.3.1 NOTE (catch it yourself). Said in 5-1 and the 5-2 expander.
- The Akka 2.6.20 API doc of restartWithBackoff says messages during back-off are dropped; the withStashCapacity doc in the same file (and reference.conf restart-stash-capacity = 1000) says they are stashed, which matches both runs. 5-3 explains the stash and warns it drops past capacity.
- 5.2 says keeping children on restart is configurable with examples "at the end of the section"; no such example in the book. 5-2 names `withStopChildren(false)` from the Akka source, not run.
- 5.4 says Terminated/ChildFailed hold only the ActorRef; ChildFailed also has `cause` (run). The custom-class option is the `watchWith` method (from source; not run). A non-child watched actor that crashes was not tested.
- 5.5.2 contradicts itself: p.101 says one log processor per directory, p.102 and p.105 say one per file; Listing 5.4 spawns one in setup. Our fill follows p.101 and the listing (said in the 5-5 body and expander).
- p.95 text says the next behavior on stop is Behavior.stopped, Figure 5.8 says behaviors.failed (5-2 expander).
- p.104 "all actors must also be serializable" not checked; p.104 uses both FileWatchingAbilities and FileListeningAbilities.
- Not run: fatal errors / jvm-exit-on-fatal-error (Pekko key `pekko.jvm-exit-on-fatal-error` confirmed only in reference.conf of pekko-actor 1.7.1); withResetBackoffAfter reset; design 1 (no code); LogProcessor switching to the backup URL (writer was only restarted, never terminated).
- Pekko in this chapter ran on Scala 2.13.16 with sbt 1.9.9 without complaint (chapter 4 needed 2.13.18 under sbt 1.10.3). The episodes state the versions used and do not claim more.
- Figures were not checked in a browser by the writer: eight own SVGs (5-1: three, 5-2: one, 5-3: two, 5-4: one, 5-5: one) need the coordinator's centring/contrast/overlap pass. The call-stack figure in 5-1 uses viewBox min-x -20 as a guess at balance.
