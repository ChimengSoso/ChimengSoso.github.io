# Coverage map · Akka in Action, 2nd ed. · Chapter 2 "Up and running"

Book pages p.27-43 (PDF pages 51-67; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-2-1` (opener, 2.1, 2.2), `chapter-2-2` (2.3), `chapter-2-3` (2.4, 2.5, Summary). Split by coverage: 2.2 alone carries the whole first program, 2.3 the first state, 2.4 and 2.5 share the WalletOnOff code.
Code: every listing the argument rests on was run for real on Akka 2.6.20 and on Pekko 1.7.1 (Scala 2.13.16, sbt 1.9.9, Java 22, 2026-12-02). Run notes: `.reads-src/akka-in-action/ch02-run-chapter-2-1.md`, `-2-2.md`, `-2-3.md` (gitignored). Code: scratchpad `akka-ch2-code/` (akka, pekko, checks, checks-pekko).
Status: filled 2026-12-02, revised after the review panel (round 2, same day). 26 rows: 22 taught, 4 brief, 0 expander-only, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (wallet as the running example, part of a betting app later) | p.27-28 | 2-1 · opening paragraphs | taught |
| Note: appendix A installs the tools | p.27 | 2-1 · h2 "ก่อนเริ่ม: Java กับ sbt" (what to install; our versions in the expander after the first run) | brief: the appendix is a tool list |
| Three wallet variants overview + source repo note | p.28 | 2-1 · opening paragraph (the four wallets) + expander "รุ่นที่ผมใช้ โปรเจกต์ของเล่ม และไฟล์ build.sbt" (repo, one file per object) | taught |
| 2.1 Printing money (target output) | p.28 | 2-1 · h2 "เป้าหมาย: กระเป๋าที่แค่พิมพ์เงิน" | taught |
| 2.2 Starting to code (an actor needs a message type) | p.28 | 2-1 · h2 "protocol: แอคเตอร์รับข้อความชนิดไหน" (+ object, def apply, Behavior as a recipe) | taught |
| 2.2.1 The protocol of the actor | p.28 | 2-1 · same h2 | taught |
| 2.2.2 Creating an application and instantiating the actor (App, ActorSystem apply, generics, apply sugar) | p.29 | 2-1 · h2 "สร้างแอปกับ ActorSystem" (+ extends App, val, guardian = first actor and the ActorSystem as its address) | taught |
| 2.2.3 Sending messages (tell, !, compile-time type check, refactoring benefit) | p.29-30 | 2-1 · h2 "ส่งข้อความด้วย !" + h3 "คอมไพเลอร์ช่วยจับ" (real compile error) | taught |
| 2.2.4 Implementing the actor: receiving messages (Behaviors.receive, context, log, Behaviors.same, Russian dolls) | p.30-31 | 2-1 · h2 "รับข้อความ: Behaviors.receive" + nesting SVG | taught |
| 2.2.5 Terminating the system (terminate, readLine hook, sbt shell note) | p.31 | 2-1 · h2 "ปิดระบบให้เรียบร้อย" | taught |
| 2.2.6 The application (Listing 2.1) | p.31-32 | 2-1 · h2 "รันจริง" (full code with Behavior[Int] + real output; typo `Behavior.Receive` in errata expander after the listing) | taught |
| 2.2.7 The solution in Git (build.sbt, subprojects, four parts) | p.32 | 2-1 · expander "รุ่นที่ผมใช้ โปรเจกต์ของเล่ม และไฟล์ build.sbt" after the first run (moved there by the panel) | taught |
| 2.2.8 Running the app (sbt shell, Listing 2.2, project chapter02, run, Listing 2.3 menu) | p.32-33 | 2-1 · h2 "รันจริง" (sbt run menu from our run) | taught |
| 2.3 Keeping state with a variable (state is hard, sequential per message, limits 0..2) | p.33-34 | 2-2 · opening + h2 "โจทย์: กระเป๋าที่มีเพดาน" | taught |
| Definitions: trait, sealed trait | p.34 | 2-2 · h2 "protocol แบบที่ใช้กันจริง" (sealed, trait, final, case class, extends, match, _ ; + real exhaustiveness warning) | taught |
| Protocol as Command with Increase/Decrease | p.34 | 2-2 · same h2 | taught |
| Note: negative Increase loophole | p.34 | 2-2 · paragraph in the same h2 | brief |
| Listing 2.4 Application that creates a wallet + output | p.35 | 2-2 · h2 "รันจริง" (typo `Increase` without amount in errata expander after the listing; Stopping-period and `Behavior.receive` notes in one parenthetical) | taught |
| Passing initial values through apply; carrying state by returning apply(current, max) | p.35-36 | 2-2 · h2 "ส่งยอดต่อไปกับพฤติกรรมถัดไป" (trace table first, then relay SVG, then call-stack point) + relay SVG | taught |
| Behaviors.stopped; note on deadLetters; not recursion | p.36 | 2-2 · h2 "หยุดเมื่อเกินเพดาน" + 3-line expander on the fourth message and the guardian ending the system | taught |
| Listing 2.5 Wallet actor with state | p.36-37 | 2-2 · full code in h2 "รันจริง" (Decrease is our own version, the book leaves it to the repo) | taught |
| Protocol belongs to the actor (its API) | p.37 | 2-2 · h2 "protocol เป็นของแอคเตอร์" | taught |
| 2.4 Keeping state with behaviors (when to use, proxy example, FSM note, WalletOnOff protocol and app, Listings 2.6-2.8) | p.37-40 | 2-3 · h2 "สองพฤติกรรม: เปิดกับปิด" + h2 "รันจริง: WalletOnOff" + state x message table + FSM SVG + boolean-flag answer; proxy example in one line; book typos (`case object Increase(...)`, `WalletResume`, `case Increase =>`, `resume`) in an errata expander after the listing, three separate compiles | taught |
| FSM comes from the actor axiom (designate next behavior); think in messages, not waiting | p.40 | 2-3 · last paragraph of "รันจริง: WalletOnOff" (axiom); the time-thinking line dropped as vague (panel), the no-waiting point is taught in 2.5 | brief |
| 2.5 Scheduling a message (WalletTimer, private Activate, public/private API, withTimers, startSingleTimer, FiniteDuration, Listing 2.9) | p.41-42 | 2-3 · h2 "ตั้งเวลาให้แอคเตอร์ส่งหาตัวเอง" + h3 "ข้อความภายใน (private)" + h3 "withTimers กับ startSingleTimer" (why inside receive, `.second` import) + timeline SVG + real run with timestamps + expander with the outer-withTimers variant (ours, run on both) | taught |
| Summary | p.42-43 | 2-3 · h2 "สรุปของบท" (one line per point, the 'how often' point explained) | brief |

## Key points per section (our words) and where they land

**Opener / 2.1** (2-1)
- The chapter builds one tiny wallet four times, each time adding one Akka idea → opening.
- First goal: an actor that just logs every amount it gets → h2 เป้าหมาย.

**2.2** (2-1)
- An actor declares up front the one message type it accepts; that type is its protocol (`Behavior[Int]`) → h2 โปรโตคอล.
- `ActorSystem(Wallet(), "wallet")` starts the system and makes the wallet its first actor (guardian); `Wallet()` is Scala shorthand for `Wallet.apply()` → h2 สร้างแอปกับ ActorSystem.
- What you get back is an address (`ActorSystem[Int]` is also an `ActorRef[Int]`); `!` (tell) drops a message and moves on → h2 ส่งข้อความด้วย ! (+ our run: "Press ENTER" printed before the actor's logs).
- Sending the wrong type does not compile, which also catches stale code after a protocol change → h3 คอมไพเลอร์ช่วยจับ (real error).
- A behavior is built from factories: `Behaviors.receive` gets (context, message), returns the behavior for the next message; `Behaviors.same` keeps it → h2 รับข้อความ.
- Behaviors nest like Russian dolls → same h2 + SVG.
- Terminate the system so modules holding connections can close; the example waits for Enter → h2 ปิดระบบ.
- build.sbt says the Scala version and the Akka Typed dependency; sbt downloads both; `run` lists the main classes → h2 โปรเจกต์ของบท, h2 รันจริง.

**2.3** (2-2)
- State in actors is easy because an actor handles one message at a time → opening.
- Real protocols are a sealed trait (Command) with case classes; sealed lets the compiler warn on a missing case → h2 โปรโตคอลจริง.
- Initial values go in `apply(total, max)`; the next state is carried by returning `apply(newTotal, max)` as the next behavior → h2 ส่งสถานะต่อ.
- That return is not recursion: receive returns a new function, nothing nests → same h2.
- Past the limit the actor returns `Behaviors.stopped`; later messages go to deadLetters → h2 หยุดเมื่อเกินเพดาน.
- Messages belong to their actor as its API → h2 โปรโตคอลเป็นของแอคเตอร์.

**2.4** (2-3)
- Use several behaviors when the same message must mean different things, not just to change a number → h2 สองพฤติกรรม.
- WalletOnOff: activated adds, deactivated refuses; Activate/Deactivate switch; `Behaviors.same` where nothing changes → same h2 + SVG + run.
- This is a finite state machine, and actors give it for free (axiom from chapter 1) → paragraph.

**2.5** (2-3)
- Instead of waiting, schedule a message: `Behaviors.withTimers` + `startSingleTimer(Activate, 3.second)`; the actor keeps working meanwhile → h2 ตั้งเวลา + timeline SVG + run (3 s gap in timestamps).
- `private` messages make a private API only the actor itself can send → h3 ข้อความลับ (real compile error from outside).

**Summary** (2-3) → h2 สรุปของบท.

## Book typos found by compiling (all real, logs in the run notes)
- p.32 Listing 2.1 `Behavior.Receive[Int]` does not exist in 2.6.20; `Behaviors.Receive[Int]` compiles.
- p.35 Listing 2.4 `WalletState.Increase` without an amount: type mismatch; needs `Increase(1)`.
- p.35 snippet writes `Behavior.receive` (should be `Behaviors.receive`) · not compiled separately, mentioned only in run notes.
- p.38 `final case object Increase(amount: Int)`: "traits or objects may not have parameters"; Listing 2.8 has `case class`.
- p.38 `WalletResume.Command`: no object of that name in the chapter; the app uses `WalletOnOff`.
- p.39-40 `case Increase =>` in deactivated: "pattern type is incompatible"; `case Increase(_)` compiles.
- p.40, p.42 `resume(current)`: "not found: value resume"; `activated(current)`.
- Listing 2.9 (withTimers inside receive) works as written; the deactivated behavior must match `Deactivate(_)` because Deactivate now carries seconds (keeping `case Deactivate =>` gives "pattern type is incompatible", check c8).

## Notes for a later review
- WalletState's Decrease branch and its log text are ours (the book points to the repo).
- Our run of WalletStateApp: the stopped wallet is the guardian, so the whole ActorSystem shut down about 40 ms later; the dead-letter line for a fourth message appeared in 3 of 6 runs (race with shutdown). Told in an expander in 2-2.
