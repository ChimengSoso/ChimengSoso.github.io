# Coverage map · Akka in Action, 2nd ed. · Chapter 1 "Introducing Akka"

Book pages p.1-26 (PDF pages 25-50; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-1-1` (1.1-1.3), `chapter-1-2` (1.4), `chapter-1-3` (1.5), `chapter-1-4` (1.6), `chapter-1-5` (1.7 + Summary + TeamChat run). Split to stay near or under ~10 min each (round 2 after the panel review split 1.6 from 1.7).
The chapter has no code listings. `chapter-1-5` carries our own TeamChat demo (Akka 2.6.20, run 2026-12-02), marked as ours.
Status: filled 2026-12-02. 42 rows: 34 taught, 4 brief, 4 expander (the four book sidebars), 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (goal of the book, what Akka is for) | p.1-2 | 1-1 · h2 "Akka คืออะไร" | taught |
| 1.1 What is Akka? | p.2-4 | 1-1 · h2 "ข้าวกลางวันฟรีหมดแล้ว" (+ h3 ขยายขึ้น กับ ขยายออก, ขยายเท่าไรถึงเรียกว่าคุ้ม, เครื่องมือเดิมทำไม่ได้) | taught |
| Figure 1.1 Demand vs. resources | p.3 | 1-1 · redrawn as left panel of the two-chart SVG | taught |
| Figure 1.2 Complexity vs. resources | p.3 | 1-1 · right panel of the same SVG | taught |
| 1.2 Actors: A quick overview | p.4-5 | 1-1 · h2 "แอคเตอร์ฉบับย่อ" + own actor/mailbox sketch | taught |
| Sidebar: The Reactive Manifesto | p.5 | 1-1 · expander "เกร็ด: Reactive Manifesto" (all six points) | expander |
| 1.3 Two approaches to scaling: Setting up the example | p.5-7 | 1-1 · h2 "โจทย์ของบท: แอปแชตที่หวังจะครองโลก" | taught |
| Table 1.1 Traditional vs. Akka approach | p.6 | 1-1 · own-words table under 1.3 | taught |
| 1.4 Traditional scaling | p.7 | 1-2 · h2 "ทางเดิม รอบที่ 1" opening paragraphs | taught |
| Figure 1.3 Data model design | p.7 | 1-2 · described in prose (Team, User, Conversation, Message) | brief: four boxes, prose carries it |
| 1.4.1 Traditional scaling and durability: Moving everything to the database | p.7-10 | 1-2 · h2 "ทางเดิม รอบที่ 1" + h3 สองเครื่องต้องเห็นข้อมูลตรงกัน, สิ่งที่เปลี่ยนไปทั้งหมด, ใครก็แตะฐานข้อมูลได้ทุกเมื่อ | taught |
| Figures 1.4-1.6 (load balancer, DAOs, DAO interactions) | p.7-9 | 1-2 · folded into the combined architecture SVG (LB, web servers, DAO) + prose for DAO flows | taught |
| 1.4.2 Traditional scaling and interactive use: Polling | p.10-11 | 1-2 · h2 "ทางเดิม รอบที่ 2" | taught |
| Sidebar: This is a dramatization | p.10 | 1-2 · expander "เกร็ด: เล่มยอมรับว่าเล่าเกินจริง" (Wampler quote paraphrased) | expander |
| Figure 1.7 Service component | p.11 | 1-2 · combined architecture SVG (queue, Mentions service + DB, sync, poll) | taught |
| 1.4.3 Traditional scaling: Transactions | p.11-12 | 1-2 · h2 "ทางเดิม รอบที่ 3" (title explained) | taught |
| Figure 1.8 TeamFinder component | p.12 | 1-2 · combined architecture SVG (TeamFinder to Google/Outlook) | taught |
| 1.5 Scaling with Akka | p.12-13 | 1-3 · folded into the opening paragraph of h2 "เก็บบทสนทนาให้รอด ด้วยการส่งข้อความ" | taught |
| Table 1.2 Actors compared to the traditional approach | p.12-13 | 1-3 · own-words table, h2 "ภาพรวม: โจทย์เดิม คำตอบใหม่" | taught |
| 1.5.1 Scaling with Akka and durability: Sending and receiving messages | p.13-15 | 1-3 · h2 "เก็บบทสนทนาให้รอด ด้วยการส่งข้อความ" | taught |
| Figures 1.9-1.10 (persisting / recovering conversations) | p.13-14 | 1-3 · one combined SVG (append, journal, replay) | taught |
| Keeping changes as a sequence of events (journal, event sourcing) | p.14 | 1-3 · h3 "เก็บการเปลี่ยนแปลงเป็นลำดับเหตุการณ์" (+ own passbook example) | taught |
| Spreading out the data: sharding conversations (Figure 1.11) | p.14-15 | 1-3 · h3 "กระจายบทสนทนาไปหลายเครื่อง" + redrawn shard SVG | taught |
| 1.5.2 Scaling with Akka and interactive use: Pushing messages (Figure 1.12) | p.15-16 | 1-3 · h2 "แจ้งเตือนสด ด้วยการส่งเหตุการณ์ไปหา" + SVG of the mention path | taught (figure simplified to the notification path; note says the book's figure has more events) |
| 1.5.3 Scaling with Akka and failure: Asynchronous decoupling | p.16 | 1-3 · h2 "ส่วนหนึ่งพัง ส่วนอื่นไปต่อ" (three advantages) | taught |
| 1.5.4 The Akka approach: Sending and receiving messages (Figure 1.13) | p.16-17 | 1-3 · h2 "เงื่อนไขของการส่งข้อความ และหัวหน้าที่คอยดู" + supervisor tree SVG + note on the p.17 vs p.21 NotifyUser difference | taught |
| 1.6 Actors: One programming model to rule up and out (Figure 1.14) | p.18 | 1-4 · h2 "เขียนเรียงทีละบรรทัด แต่รันพร้อมกัน" + own concurrency/parallelism SVG | taught (fig 1.14 replaced by a timeline that shows the same distinction) |
| 1.6.1 An asynchronous model (Figure 1.15) | p.18-19 | 1-4 · h2 "ต้องไม่รอกัน" (five servers listed in prose) | taught (figure described in prose, not redrawn) |
| 1.6.2 Actor operations (Figure 1.16) | p.19 | 1-4 · h2 "สี่อย่างที่แอคเตอร์ทำได้" | taught (fig 1.16 = same tree as 1.13, not redrawn again) |
| Send | p.20-21 | 1-4 · h3 "1. ส่ง (send)" | taught |
| Sidebar: The actor model, not new | p.20 | 1-4 · expander "เกร็ด: โมเดลแอคเตอร์อายุเกินห้าสิบปีแล้ว" | expander |
| Create (Figure 1.17) | p.21 | 1-4 · h3 "2. สร้าง (create)" | taught (figure described in prose) |
| Designating the next behavior | p.21 | 1-4 · h3 "3. กำหนดพฤติกรรมถัดไป" + own state-machine SVG + demo output | taught |
| Supervise (Figures 1.18-1.19) | p.21-22 | 1-4 · h3 "4. ดูแลลูก (supervise)" | taught (figures described in prose; tree already drawn in 1-2) |
| Sidebar: Actors, decoupled on three levels | p.22 | 1-4 · expander "เกร็ด: แอคเตอร์ไม่ผูกกันสามเรื่อง"; time/location also taught in 1-3 h2 "ส่วนหนึ่งพัง ส่วนอื่นไปต่อ" | expander |
| 1.7 Akka actors | p.22-23 | 1-5 · opening of h2 "ActorSystem: ใครสร้างแอคเตอร์ตัวแรก" | brief: one-paragraph section intro |
| 1.7.1 ActorSystem (Figure 1.20) | p.23-24 | 1-5 · h2 "ActorSystem: ใครสร้างแอคเตอร์ตัวแรก" + h2 "ActorRef กับ ActorPath: ที่อยู่สองแบบ" + tree/path SVG from the real run | taught |
| 1.7.2 ActorRef, mailboxes, and actors (Figure 1.21) | p.24 | 1-5 · h2 "mailbox กับ dispatcher" + combined mailbox/dispatcher SVG + demo output | taught |
| 1.7.3 Dispatchers (Figures 1.22-1.23) | p.24-25 | 1-5 · h2 "mailbox กับ dispatcher" (desk/chairs picture, 2.7 M actors vs 4,096 threads per GB) | taught |
| Sidebar: Callback hell | p.25 | 1-1 · h3 "เครื่องมือเดิมทำไม่ได้" (term) + 1-5 paragraph under "mailbox กับ dispatcher" | brief |
| 1.7.4 Actors and the network | p.26 | 1-5 · h2 "แอคเตอร์กับเครือข่าย" (location transparency defined in text, messages serialized, ch. 6/9) | taught |
| Summary | p.26 | 1-5 · last paragraph of "แอคเตอร์กับเครือข่าย" (one-model point); the rest restates the five episodes | brief |

## Key points per section (our words) and where they land

**Opener / 1.1** (all in 1-1)
- Akka gives one programming model (actors) for both concurrent and distributed code on the JVM → h2 Akka คืออะไร.
- Free lunch of faster CPUs ended around 2005 (Sutter) → h2 ข้าวกลางวันฟรีหมดแล้ว.
- Concurrency is everywhere now, but JVM languages still offer threads, locks, fibers → same h2.
- Scalability defined; scale up vs scale out → h3 ขยายขึ้น กับ ขยายออก.
- Networking is still RPC as in the 1990s, while cloud/multicore make resources abundant (EC2, GCE, Docker, Kubernetes, PaaS, phones) → same h3.
- Cost matters: resources should grow linearly or better with demand, complexity flat or slow with resources (figs 1.1-1.2) → h3 ขยายเท่าไรถึงเรียกว่าคุ้ม + SVG.
- Two goals: low complexity, efficient resource use → paragraph under the SVG.
- Sync RPC blocks threads; async RPC brings callbacks/callback hell → h3 เครื่องมือเดิมทำไม่ได้.
- Threads (up) and RPC (out) are different models you must hardcode; Akka offers one abstraction → same h3.

**1.2** (1-1)
- Actors are like tiny programmable queues, millions of them, idle until sent a message → h2 แอคเตอร์ฉบับย่อ.
- Messages are immutable; one at a time; actors can send; all async → bullet list.
- Actors are not threads; mapping to threads is configurable → paragraph after SVG.
- Apps are built from send/receive; where a message is processed is decided later → bold paragraph.
- Reactive Manifesto and its six drivers → expander.

**1.3** (1-1)
- The running example: a business team chat app, started as an MVP → h2 โจทย์ของบท.
- Two forces that stall it: complexity and inflexibility → bullets.
- Table 1.1 overview of the two approaches → table.

**1.4** (1-2)
- One server, in-memory model Team/User/Conversation/Message; demo goes live too early → h2 ทางเดิม รอบที่ 1.
- Two web servers + LB force "stateless"; logic moves into DAOs/controllers → h3 สองเครื่องต้องเห็นข้อมูลตรงกัน.
- Consequences: calls can fail, consistency via DB library, multi-table operations, slow tests, DB-specific structures, anemic objects, no code reuse → h3 สิ่งที่เปลี่ยนไปทั้งหมด.
- Controllers combine DAO calls freely → unpredictable load, deadlocks; DB calls are blocking RPC, memory locks vs DB locks → h3 ใครก็แตะฐานข้อมูลได้ทุกเมื่อ.
- Not impossible, just suboptimal → same h3.
- Mentions feature: notification table, polling, message queue, separate service with its own DB and a sync job; DB cannot push; queue is a third model → h2 ทางเดิม รอบที่ 2 + architecture SVG.
- Dramatization caveat + Wampler → expander.
- TeamFinder calls external contact APIs one after another; one slow service stalls the lookup; called inside DB flows, so it holds connections and its failure fails the whole flow → h2 ทางเดิม รอบที่ 3.
- Four programming models; must change direction with every challenge → closing paragraphs + SVG legend.

**1.5** (1-3)
- Goal: write once, scale any way, without rewriting core objects → opening paragraph of h2 เก็บบทสนทนาให้รอด.
- Durability via MessageAdded events appended to a log and replayed on start → h2 เก็บบทสนทนาให้รอด + SVG.
- Journal + event sourcing; journal is a uniform, ordered store; serialization deferred to ch. 9 → h3 เก็บการเปลี่ยนแปลงเป็นลำดับเหตุการณ์.
- Sharding/partitioning conversations over servers; details in ch. 9 and 15 → h3 กระจายบทสนทนา + SVG.
- Push events to browsers; events as internal signals; pub-sub decouples components → h2 แจ้งเตือนสด + SVG.
- Conversations keep going while subscribers crash; NotifyUser pushes UserMentioned → h2 ส่วนหนึ่งพัง ส่วนอื่นไปต่อ.
- Three advantages: fewer direct dependencies, loose in time, decoupled in location → bullets.
- Recap: stateful in-memory actors that recover, are partitioned, send/receive → h2 เงื่อนไขของการส่งข้อความ และหัวหน้าที่คอยดู.
- Ordering requires private messages per actor → same h2.
- Local/remote must look the same; Akka tracks where actors live and hands out references (ch. 8, 13) → same h2.
- Supervisor monitors and restarts; continue without Mentions/TeamFinder, restart/stop if Conversation and NotifyUser both fail → h3 ใครคอยดูว่าชิ้นไหนล้ม + SVG. (Book cites ch. 4; TOC says ch. 5 Fault tolerance, noted in the episode.)
- Table 1.2 → table at the end.

**1.6** (1-4)
- Languages are sequential; need a concurrent model → h2 เขียนเรียงทีละบรรทัด.
- Concurrency vs parallelism; time slicing → same h2 + SVG.
- JVM model = objects/methods on threads; threads only scale up; actors pick messaging to decouple from thread/server count → same h2.
- Must be asynchronous; supervisor across five servers would block on one unresponsive server → h2 ต้องไม่รอกัน.
- Four operations: create, send, designate next behavior, supervise; all async → h2 สี่อย่างที่แอคเตอร์ทำได้.
- Send: no shared state, fire-and-forget, ack by reply, no message queue needed, immutability, EditMessage copy, ordering per sender → h3 1. ส่ง.
- Actor model history (1973, Erlang/OTP, AXD 301 nine nines) → expander.
- Create: hierarchy, Supervisor creates all, Conversations recovers and creates each Conversation → h3 2. สร้าง.
- Next behavior: state machines, close-conversation example → h3 3 + SVG + demo.
- Supervise: only own children; restart or take out of service; TeamFinder drops Outlook → h3 4.
- Decoupled in space, time, interface → expander.

**1.7 + Summary** (1-5)
- ActorSystem creates the first (top-level) actor, usually one; hub for extensions like scheduler/remoting/journal → 1-5 h2 ActorSystem.
- ActorSystem returns an ActorRef (address), because the actor may be remote → 1-5 h2 ActorRef กับ ActorPath.
- ActorPath like a URL; unique names among siblings; absolute or relative → h2 ActorRef กับ ActorPath + path SVG from the real run.
- Mailbox holds messages, processed one at a time in arrival order → 1-5 h2 mailbox กับ dispatcher.
- Dispatcher pushes messages through actors; its type sets the threading model; configurable per actor/group/system → same h2 + SVG.
- Actors are light: ~2.7 M per GB vs ~4,096 threads (book figures) → same h2.
- No callback nesting; drop a message and let the dispatcher work → same h2.
- ActorRef is an address; discovery (ch. 6, 9) gives location transparency; scale up to out by configuration, no code change → 1-5 h2 แอคเตอร์กับเครือข่าย.
- Summary: not a silver bullet, one model reduces some complexity → last paragraph.

## Notes for a later review
- Book page refs use printed page numbers. Section 1.5.4 says error recovery is in "chapter 4"; this edition's TOC puts it in chapter 5 (Fault tolerance). The episode says so.
- AXD 301 "nine nines" is the book's claim; it is widely quoted and also disputed elsewhere. The episode attributes it to the book.
- Facts added that the book lacks: origin of "Akka" (Akka docs), free-lunch idiom, Sutter article title, MVP/lean startup (Eric Ries 2011), term roots. Check if the owner wants any trimmed.

- Round 2 (panel review, 2026-12-02): one actor picture (desk + in-tray + private notebook) introduced in 1-1 and reused; terms defined in the prose at first use; book examples no longer marked as ours; sharding consistency claim marked as our inference; Erlang 1986 / OTP ~1996; nine-nines marked as disputed; Akka Typed interface note added in 1-4.
- Pekko (owner request, round 2): license box + sources in 1-1 h3 "เรื่องใบอนุญาต: Akka กับ Apache Pekko"; Pekko names for journal/sharding in 1-3; Pekko 1.7.1 run + diff + module map in 1-5 h2 "รันโปรแกรมเดียวกันบน Pekko". Standing rule in docs/reads/akka-in-action/README.md.
