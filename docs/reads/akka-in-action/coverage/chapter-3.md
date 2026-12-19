# Coverage map · Akka in Action, 2nd ed. · Chapter 3 "One actor is no actor"

Book pages p.44-64 (PDF pages 68-88; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-3-1` (opener, 3.1-3.1.2), `chapter-3-2` (3.1.3-3.1.8), `chapter-3-3` (3.2-3.2.5), `chapter-3-4` (3.2.6-3.3 + Summary).
Code: every listing of the chapter was run for real on Akka 2.6.20 and Pekko 1.7.1 (2026-12-02); run notes in `.reads-src/akka-in-action/ch03-run-*.md` (gitignored).
Status: filled 2026-12-02, revised after the review panel the same day. 31 rows: 27 taught, 2 brief, 1 expander, 1 skipped. Reading minutes (body Thai chars / 1050): 5, 5, 7, 5.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (Suzuki ant quote, "one actor is no actor") | p.44 | 3-1 · h2 "มดตัวเดียวไม่ใช่มด" | taught |
| "This chapter covers" list | p.44 | none | skipped: a roadmap of topics that the episode titles already carry; cut on review as filler |
| 3.1 intro: locality and hierarchy, delegation, ActorSystem as singleton root | p.45 | 3-1 · h2 "สองนิสัยของแอคเตอร์: ตัดสินใจเอง และอยู่ในต้นไม้" | taught |
| NOTE: where the chapter's source code lives | p.45 | 3-1 · ak-box under h2 "แอปแยกคำของเล่ม" | brief: a URL and a naming rule |
| 3.1 Simple parser example + Figure 3.1 (creation tree) | p.45 | 3-1 · h2 "แอปแยกคำของเล่ม" + own combined SVG (left half) | taught |
| Figure 3.2 (direction of messages) + endpoints note (ch. 11) | p.46 | 3-1 · same SVG (right half); the one-line pointer to ch. 11 endpoints was cut on review | taught (endpoint pointer dropped) |
| 3.1.1 Coding the app (Start, ErrorKernelApp, output) | p.46-47 | 3-1 · h2 "ข้อความแรกเข้าทางไหน" (code + line bullets) + h2 "รันดู" (real output after the code) + expander of changes from the book | taught |
| 3.1.1 spawn and Behaviors.setup (the two new tools) | p.47 | 3-1 · h2 "เครื่องมือใหม่สองชิ้น: spawn กับ Behaviors.setup" | taught |
| 3.1.2 Coding the guardian and spawning (Listing 3.1) | p.47-48 | 3-1 · same h2 + h3 "อ่าน Guardian ทีละบรรทัด" | taught |
| 3.1.3 Sending messages back and forth: adapting responses | p.48 | 3-2 · h2 "ปัญหา: ลูกน้องตอบกลับด้วยแบบฟอร์มของตัวเอง" | taught |
| Figure 3.3 (manager's four parts in time order) | p.48 | 3-2 · four-part list in the same h2; folded into the adapter SVG | taught (figure folded into one SVG) |
| 3.1.4 The protocol with the adapter's message (private) | p.49 | 3-2 · h2 "ชิ้นที่ 1: ข้อความของ adapter" + real compile error | taught |
| 3.1.5 The adapter's function + Figure 3.4 | p.49 | 3-2 · h2 "ชิ้นที่ 2: ตัว adapter" + own SVG (steps 1-3 with types) + real adapter path | taught |
| 3.1.6 Delegating (worker protocol, replyTo, Listing 3.2) | p.49-51 | 3-2 · h2 "ชิ้นที่ 3 และ 4: แจกงาน แล้วรับคำตอบ" | taught |
| 3.1.7 A protocol with commands and responses as traits | p.51 | 3-2 · h2 "Command เข้า Response ออก" + real compile error | taught |
| 3.1.8 Coding the worker (Listing 3.3) | p.51-52 | 3-2 · h2 "ฝั่ง worker" | taught |
| (ours) full errorkernel run on Akka and Pekko | n/a | 3-2 · h2 "รันจริงทั้งก้อน" + h3 Pekko | taught |
| 3.2 Asking and expecting a reply (Timeout, Try/Success/Failure) + Figure 3.5 | p.52-53 | 3-3 · h2 "ถาม คือส่งไปแล้วรอคำตอบภายในเวลาที่ตั้งไว้" + own SVG (top lane) | taught |
| 3.2.1 A simple question (happy and unhappy outputs) | p.53-54 | 3-3 · h2 "รันดู: ทางราบรื่นกับทางสะดุด" (real Pekko and Akka outputs) | taught |
| Three things in the timeout case, ephemeral intermediate actor, Figure 3.6 | p.54-55 | 3-3 · h2 "คำตอบที่มาช้าหายไปไหน" + own SVG (bottom lane) + real `/temp/...` path | taught |
| Dead letters are best effort, at-most-once; exception means timeout and no dead letter | p.55 | 3-3 · same h2, h3 "ส่งครั้งเดียว ไม่รับประกันว่าถึง" + real exception run | taught |
| 3.2.2 Coding the manager (steps) | p.55 | 3-3 · h2 "โค้ดฝั่ง manager" | taught |
| 3.2.3 The protocols (Report, Parse(replyTo), Done) | p.56 | 3-3 · same h2 | taught |
| 3.2.4 Asking (context.ask call, implicit Timeout) | p.56-57 | 3-3 · same h2, h3 "ตั้งเวลารอด้วย implicit" | taught |
| Sidebar: Scala implicits | p.57 | 3-3 · h3 "ตั้งเวลารอด้วย implicit" (taught in the text, since the code depends on it) | taught |
| Listing 3.4 Manager that asks | p.58 | 3-3 · full code block + h3 "อ่าน Manager ทีละบรรทัด" + expander "ผมแก้อะไรจาก Listing 3.4" with the real compiler error | taught |
| 3.2.5 Coding the worker (Listing 3.5, 2-4 s fake parsing, about half time out) | p.58-59 | 3-3 · h2 "ฝั่ง worker" + real 30-ask count | taught |
| 3.2.6 Using context | p.59 | 3-4 · paragraph before the Summary expander | brief: a recap of four uses of context |
| 3.2.7 Ask signature (type parameters, createRequest, apply sugar, mapResponse, implicit timeout, NOTE classTag) | p.59-61 | 3-4 · h2 "อ่าน ask ให้ออก: สองช่องที่สำคัญ" + h2 "Worker.Parse กลายเป็นฟังก์ชันได้ยังไง" + own SVG; classTag, binary compatibility and the Scala-scopes book pointer cut on review as not needed to follow ask | taught (classTag note dropped) |
| 3.3 Ask with a payload (empty vs loaded ask, currying, auxCreateRequest, NOTE fictitious name) | p.61-63 | 3-4 · h2 "ถามพร้อมแนบของ: ปัญหาที่ต้องแก้" + h2 "currying: รับพารามิเตอร์ทีละชุด" (+ placeholder syntax, run) + h2 "auxCreateRequest: ฟังก์ชันที่ ask ต้องการ" (+ h3 lambda alternative) + own SVG + real runs | taught |
| Summary | p.63-64 | 3-4 · expander "บทสรุปของเล่ม" | expander |

## Key points per section (our words) and where they land

**Opener + 3.1 intro** (3-1)
- Actors are useful in groups, like an ant colony: one ant does little, a million organized ants act like one organism → h2 มดตัวเดียวไม่ใช่มด.
- Each actor decides locally, and actors form a parent-child tree: whoever creates an actor is its parent → h2 สองนิสัยของแอคเตอร์.
- Local decisions + hierarchy make delegation easy; traditional Akka apps are built on delegation → same h2.
- ActorSystem is a one-per-system top actor with two jobs: root of the tree and controller of the whole system → same h2.

**3.1-3.1.2** (3-1)
- The parser app: guardian creates a manager, the manager creates one worker per text; the work flows down, "done" flows back up → h2 แอปแยกคำของเล่ม + SVG.
- Real apps get their input from endpoints like HTTP/gRPC (ch. 11); here the App sends it directly → dropped on review (editor: not needed here); 3-1 only says the App sends Start itself.
- The first message enters through the ActorSystem, which carries the guardian's protocol (`Start`) → h2 ข้อความแรกเข้าทางไหน.
- `context.spawn(behavior, name)` creates a child from inside an actor and returns its ActorRef → h2 เครื่องมือใหม่สองชิ้น.
- `Behaviors.setup` runs once when the actor starts and hands it the ActorContext; it is where the guardian spawns its manager → same h2.
- After setup, `Behaviors.receiveMessage` handles each message; the guardian wraps the texts in the manager's own message `Delegate` → h3 อ่าน Guardian ทีละบรรทัด.

**3.1.3-3.1.8** (3-2)
- Each actor understands only its own protocol, so a worker's reply (Worker.Response) cannot land in the manager directly → h2 ปัญหา.
- Fix: a private adapter message in the manager's protocol plus an adapter ref made with `context.messageAdapter` → h2 ชิ้นที่ 1, ชิ้นที่ 2.
- The adapter message is private so no other actor can claim a text was parsed → h2 ชิ้นที่ 1 (+ compile error).
- The adapter is an ActorRef[Worker.Response] that knows the manager; worker replies to it, it wraps and forwards → h2 ชิ้นที่ 2 + SVG.
- Create the adapter once, in setup → same h2.
- The request carries `replyTo`, the address to answer to; the manager passes the adapter there → h2 ชิ้นที่ 3 และ 4.
- A protocol can have two traits: Command (what the actor accepts) and Response (what it sends); responses cannot be sent to the actor itself → h2 Command เข้า Response ออก (+ compile error).
- The worker parses, replies Done, and stops → h2 ฝั่ง worker.

**3.2-3.2.5** (3-3)
- Ask = send a message and expect an answer within a time limit; you set a Timeout and handle Success or Failure (Try) → h2 ถาม คือส่งไปแล้วรอ + SVG.
- Outputs differ per run: happy path, or some texts time out → h2 รันดู.
- On timeout: the manager records a failure, the worker still finishes, and its late reply goes to dead letters → h2 คำตอบที่มาช้าหายไปไหน.
- Ask goes through a short-lived intermediate actor that stops after the timeout; that is why the late reply has nowhere to go → same h2 + SVG + real `/temp` path.
- Dead letters are best effort; delivery is at-most-once → h3 ส่งครั้งเดียว.
- If the worker throws, the manager just sees a timeout and nothing reaches dead letters → same h3 + run.
- Manager: spawn a worker per text, ask it, turn the result into a private Report sent to itself, then log it → h2 โค้ดฝั่ง manager.
- Worker gets its text at creation; Parse carries only replyTo; Done is a case object → same h2.
- Timeout is given as an implicit value that Scala fills in → h3 ตั้งเวลารอด้วย implicit.
- Fake parsing takes 2-4 s against a 3 s timeout, so about half time out → h2 ฝั่ง worker.

**3.2.6-3.3 + Summary** (3-4)
- Context lets an actor log, ask, spawn and get its own reference/path → closing paragraph of 3-4.
- ask's signature: [Req, Res] placeholders; createRequest is a function ActorRef[Res] => Req (how Akka fills replyTo); mapResponse Try[Res] => T; implicit timeout → h2 อ่าน ask ให้ออก + SVG.
- A case class companion has an apply method, so `Worker.Parse` can stand in for the function createRequest needs; Akka fills replyTo with the intermediate actor → h2 Worker.Parse กลายเป็นฟังก์ชัน.
- Empty ask (message holds only replyTo) vs ask with payload (message holds data too) → h2 ถามพร้อมแนบของ: ปัญหาที่ต้องแก้.
- A two-parameter Parse does not fit createRequest; currying fills the text and leaves replyTo open → h2 currying + SVG + run.
- The book says Scala needs separate parameter lists; true for `multiplication(4) _`, but placeholder syntax `multiplication2(4, _)` also works (run) → same h2.
- `auxCreateRequest(text)` replaces `Worker.Parse`, and the worker no longer needs the text at creation, so one worker could parse many texts → h2 auxCreateRequest + run.
- Summary (five bullets): hierarchy, adapters convert responses, context.messageAdapter, ask with timeout and callback, currying for richer adapters → expander.

## Notes for a later review
- Book listings have naming slips (`Guardian !` for the val `guardian`, `forms`/`form`/`files`/`file`/`task` for `text`). Our run versions fix the names only; the episodes say so once.
- Listing 3.4 prints `context.ask(worker, Worker.Parse)(timeout) {`; on Akka 2.6.20 and Pekko 1.7.1 this is a type error (the second parameter list is mapResponse). The book's own text on p.57 uses an implicit val, which compiles. Stated in 3-3 with the real compiler message.
- p.61 says `Res` is `Worker.Done`; the compiler message shows `Try[simplequestion.Worker.Response]`, i.e. Res is the reply type `Worker.Response` (Done is its only case). 3-4 says Res = Worker.Response and notes the difference.
- p.54 says the late reply cannot arrive "because the manager has stopped"; from the surrounding text and Figure 3.6 it is the intermediate actor that stopped. 3-3 tells it as the intermediate actor and notes the wording.
- Book's printed output names `worker-one-`; with `s"worker-$text"` and text `-one-` the real name is `worker--one-` (our run).
- Pekko difference found in the run: the late ask reply is logged by `PromiseActorRef` against the temp actor's path with config key `pekko.log-dead-letters`; Akka 2.6.20 logs `DeadLetterActorRef` against `/deadLetters`.
- Pekko run needs logback 1.3+ (we used 1.5.18): with 1.2.11, SLF4J 2 falls back to NOP and `context.log` prints nothing.
- Review round (2026-12-02): code before output in 3-1, line-by-line bullets for Manager/Worker, errata moved to expanders after the code, callback/Try/exception/implicit rules defined before use, 3-4 restructured around the payload problem, titles of 3-1 and 3-4 changed.
- Additions the book lacks, marked as ours: the placeholder-syntax run (p.62 claim), the adapter path and replyTo path log lines, the duplicate-name experiment, the exception experiment, the 30-ask count, the lambda alternative to currying, Haskell Curry as the origin of the word.
