# Coverage map · Akka in Action, 2nd ed. · Chapter 12 "Real-world example: An Akka betting house"

Book pages p.238-263 (PDF pages 262-287; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-12-1` (opener, 12.1-12.1.2: wallet and market), `chapter-12-2` (12.1.3 first half: protocol, states, constructor, open, events), `chapter-12-3` (12.1.3 second half: market and funds validation, settle, the p.253 NOTE), `chapter-12-4` (12.2-12.2.1 ports, Main, closing bridge, Summary).
Code: the book's listings fixed to compile (slips listed in each episode's expander and in ch12-run.md). Run on Akka 2.6.20 (Scala 2.13.16) and Pekko 1.7.1 (Scala 2.13.18) with the persistence test kit's in-memory journal and snapshot store, single-node cluster on ports 32001-32004; gRPC with sbt-akka-grpc 2.1.6 / pekko-grpc-sbt-plugin 1.1.1 on port 32902, grpcurl; Java 22, Windows 11, 2026-12-03. Not run: Postgres/JDBC persistence, projections (ch.15), Listing 12.16 Main with Akka Management / Cluster Bootstrap. Run notes: `.reads-src/akka-in-action/ch12-run.md` (gitignored).
Status: filled 2026-12-03 by the writer. 42 rows: 36 taught, 6 brief, 0 expander-only, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050): 7, 6, 6, 6 (after the panel fix, 2026-12-03).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" (elaborate use case; entities and ports) | p.238 | 12-1 · opening paragraphs | taught |
| The three actors: market (event with odds, Liverpool vs Real Madrid, home/away/draw), wallet (balance), bet (money on a market secured by a wallet) | p.238 | 12-1 · h2 "แอปรับพนันมีสามแอคเตอร์" (odds, market, wallet glossed) | taught |
| Entities in a cluster; ports: two gRPC, one Akka HTTP; Figure 12.1 big picture | p.238-239 | 12-1 · same h2 + own SVG (redrawn fig 12.1) | taught |
| First step of a professional project; boundaries and actors will evolve | p.239 | 12-1 · paragraph after the figure | brief |
| NOTE: source code (betting-house folder) | p.239 | 12-1 · paragraph after the figure | brief (repository pointer) |
| 12.1 The actors / 12.1.1 The wallet intro (ReserveFunds; one message at a time, no race; FundsReserved / FundsReservationDenied; AddFunds; CheckFunds) | p.239 | 12-1 · h2 "wallet: กันเงินได้ก็ต่อเมื่อเงินพอ" + h3 "ขอกันเงินพร้อมกันสามครั้ง ใครได้บ้าง" (run: three reservations of 60 on 100; reserve explained before the run) | taught |
| Wallet commands and events snippet; Response / UpdatedResponse; Accepted / Rejected simplify matching; CurrentBalance | p.239-240 | 12-1 · same h2 | taught |
| State(balance); sharding for millions of wallets; EntityTypeKey; Listing 12.1 | p.240-241 | 12-1 · same h2 (CborSerializable, typeKey) | taught |
| Durable state with Akka Persistence; Listing 12.2 constructor (State(0), snapshot every 100 keep 2, restartWithBackoff 10-60 s); parameters are an optimization problem | p.241-242 | 12-1 · same h2 (run: 250 events, snapshots State(100), State(200)) | taught (back-off not run; pointer to 9.4) |
| Listing 12.3 command handler (accept if amount <= balance; AddFunds always; CheckFunds nothing to persist) + event handler | p.242-243 | 12-1 · same h2 (run: 30 / 100 / exactly 70; journal incl. FundsReservationDenied) | taught (ReplyEffect glossed) |
| Possible extensions (gambling-law check with third parties, customer entity) | p.243 | 12-1 · end of h3 "ขอกันเงินพร้อมกันสามครั้ง" | brief |
| 12.1.2 The market (odds holder; kinds of markets; only soccer home/away/draw; Fixture and Odds) | p.243 | 12-1 · h2 "market: แอคเตอร์ที่ตอบตามสถานะ" (fixture glossed) | taught |
| Listing 12.4 market commands (Open, Update, Close, Cancel, GetState); Cancel vs Close and the reason field | p.243-244 | 12-1 · same h2 | taught |
| Responses (Accepted, CurrentState, RequestUnaccepted); states (Uninitialized, Open, Closed, Cancelled); Status and Status.empty | p.244 | 12-1 · same h2 (Status field slip in expander) | taught |
| apply with UninitializedState; the market as a finite state machine; handleCommands over (state, command) | p.245 | 12-1 · h2 "ห้าคำสั่ง สี่สถานะ" + own state-machine SVG (run: wrong-order commands) | taught |
| Figure 12.2 command, state and event interactions; open method; same structure in every handler | p.245-246 | 12-1 · paragraph after the state-machine figure | taught |
| Market events (Opened, Updated, Closed, Cancelled; same root name) | p.246 | 12-1 · same h2 + event code block | taught |
| Listing 12.5 event handler; full circle; protocol + command handler + event handler give the whole behaviour | p.246-247 | 12-1 · same h2 (run: journal and respawn) | taught |
| Listing 12.6 remaining handlers (open, update, close, cancel, tell, invalid; tell/invalid persist nothing) | p.247-248 | 12-1 · h2 "ห้าคำสั่ง สี่สถานะ" code + h3 "สิ่งที่โค้ดยอมให้ทำ" (run: cancel after close, cancel uninitialized, opensAt dropped, path in reason) | taught (call slips in expander) |
| 12.1.3 The bet intro (coordinator; verify odds and funds; open until settlement; validations within seconds with a scheduled check; ask market vs tell wallet; chaining asks is a losing battle; most complicated actor) | p.248-249 | 12-2 · h2 "bet ต้องเช็กสองอย่าง" (stake and coordinator glossed) | taught |
| Two kinds of commands: ReplyCommand (public) and private | p.249 | 12-2 · h2 "คำสั่งที่รอคำตอบ กับข้อความที่ bet ส่งหาตัวเอง" | taught |
| Public protocol (Open, Settle, Cancel, GetState; settle pays stake x odds per text); responses | p.249-250 | 12-2 · same h2 + expander "รหัสผลการแข่งของ bet กับ market ไม่ตรงกัน" | taught |
| Private protocol (MarketOddsAvailable, RequestWalletFunds, ValidationsTimedOut, Fail, Close as the two endings) | p.250 | 12-2 · same h2 | taught |
| States (Status, Status.empty, UninitializedState, OpenState with marketConfirmed / fundsConfirmed, Settled, Cancelled, Failed, Closed; flags only in OpenState) | p.250-251 | 12-2 · h2 "สถานะของ bet" (Option glossed in 12-1, linked) | taught |
| Initialization (withTimers, setup, sharding, context and timer passed to the handler) | p.251-252 | 12-2 · h2 "constructor และตารางคำสั่ง" | taught |
| Handling commands: Open; Listing 12.7 (cancel anywhere, reject, invalid "not on the menu") | p.252 | 12-2 · same h2 (CheckMarketOdds slip, unprinted helpers, added GetState case) | taught |
| Listing 12.8 opening the bet (timer "lifespan" 10 s, persist Opened, thenRun market + funds, thenReply Accepted); persisting Opened does not mean thenRun ran | p.253 | 12-2 · h2 "เปิด bet" + own sequence SVG (run: five Opens all Accepted, open twice rejected) | taught |
| NOTE: timer lost when the entity respawns; None read as "not true" | p.253 | 12-3 · h2 "ถ้า entity หยุดทันทีหลังเก็บ Opened" (run: Akka and Pekko b-crash; fundsConfirmed None after the wallet was asked) | taught (placed after the validations so the reader knows both checks; entity stop, not a real JVM crash) |
| Events and the event handler: Listing 12.9 events, Listing 12.10 handler; MarketConfirmed / FundsGranted flip flags; ValidationsPassed after the timeout | p.254-255 | 12-2 · h2 "event พกสถานะไปทั้งก้อน" (run: b-ok journal with embedded OpenState) | taught |
| Validating the market: 3-second business rule; MarketOddsAvailable(true/false, odds); Listing 12.11; no event recorded for the self-message; validateMarket | p.255-256 | 12-3 · h2 "เช็ก market: ask ที่รอได้ไม่เกิน 3 วินาที" (oddsDoMatch is ours, shown) | taught |
| Validating the funds: tell is cleaner, chains of calls; requestFundsReservation with messageAdapter; validateFunds | p.256-257 | 12-3 · h2 "เช็กเงิน: tell แล้วรอคำตอบ" + h2 "ห้า bet หลังผ่านไป 1.5 วินาที" + own table SVG + h2 "ครบ 10 วินาที" (run: funds leak wb/wd, order race, timer never cancelled) | taught |
| Handling commands: Settle (bet's point of view); NOTE blank Settle vs millions of calls; projection + unwritten listener; NOTE bets per market from another projection (ch.15) | p.257-258 | 12-3 · h2 "ตัดสินผล (settle)" (settle glossed) | taught |
| Listing 12.12 settle (auxCreateRequest, isWinner, ask to leave a trail, Close / Fail, Effect.none) | p.258-259 | 12-3 · same h2 (run: no reply, +40 stake only vs text stake x odds, loser stays open, Settled never produced, cancel after close) | taught |
| 12.2 The ports (gRPC for ordered frequent updates and reflection; Akka HTTP for the wallet; only the market port shown) | p.259 | 12-4 · h2 "ทำไม market กับ bet ใช้ gRPC" | taught |
| 12.2.1 The market: Listing 12.13 .proto (messages, enum Result, opensAt, service with streaming Update); NOTE CloseMarket vs generated close() | p.259-260 | 12-4 · h2 ".proto ของ market" + own mapping SVG (enum and uint64 glossed; added header lines; third result coding) | taught |
| Listing 12.14 MarketServiceImplSharding (shardingRegion, getState ask/mapTo/map, destructuring); entity created if missing | p.260-261 | 12-4 · h2 "service ที่แปลงไปแปลงกลับ" (run: unknown id -> empty market; result never set) | taught (other four rpcs are ours) |
| context.ask inside entities vs entityRef.ask outside an actor | p.261 | 12-4 · h3 "ask ข้างนอกแอคเตอร์ กับ ask ในแอคเตอร์" | taught |
| Listing 12.15 MarketServiceServer; implicit inputs; NOTE on implicit | p.261-262 | 12-4 · h2 "เซิร์ฟเวอร์และ main ของแอป" + h2 "ลองเรียก port" (run: HTTP/2 switch needed on both Akka and Pekko, not printed) | taught |
| Listing 12.16 Main (betting-house, AkkaManagement, ClusterBootstrap, three servers); services ports 9000-9002; README | p.262-263 | 12-4 · same h2 | brief (not run: needs management/bootstrap config the book does not print) |
| grpcurl -list and GetState one-liner | p.263 | 12-4 · h2 "ลองเรียก port ของ market" (run: list, list service, GetState with full name) | taught (short name and -list form not tried; said so) |
| Closing bridge (first part of a microservice; ch.13 clustering for Kubernetes) | p.263 | 12-4 · last paragraph before the expanders | brief |
| Summary | p.263 | 12-4 · expander "บทสรุปของเล่ม (p.263)" | brief |


## Key points per section (our words) and where they land

**Opener, 12.1.1, 12.1.2** (12-1)
- Three actors (market, wallet, bet) as sharded entities in one cluster, reached from outside through ports → h2 สามแอคเตอร์ + SVG.
- A reservation passes only if amount <= balance; a refusal is also an event → h2 wallet (run).
- One message at a time means no race on the balance → h3 ส่งพร้อมกันสามครั้ง (run: Accepted, Rejected, Rejected).
- Same persistence settings as ch.9 (snapshots every 100 keep 2, back-off) → h2 wallet (run: 250 events, two snapshots).
- "Reserve" only subtracts and never returns money → end of h3 (sets up 12-3).
- The market is a finite state machine written as a match on (state, command); everything else goes to invalid → h2 ห้าคำสั่ง + SVG (run).
- Command → event → next state; events named after commands; the event handler is easier to read → same h2 (run: journal, respawn).
- The printed handler allows cancel after close and drops opensAt → h3 สิ่งที่โค้ดยอมให้ทำ (run).

**12.1.3 first half** (12-2)
- Open answers Accepted before any check; the real result comes from GetState → hook + h2 เปิด bet + SVG (run).
- Public ReplyCommands vs private self-messages → h2 คำสั่งที่รอคำตอบ.
- Two Option flags remember which check answered → h2 สถานะ.
- open = timer, persist Opened, ask market, tell wallet, reply → h2 เปิด bet.
- Events carry the whole OpenState and the handler uses the embedded copy → h2 event พกสถานะ (run: journal).

**12.1.3 second half** (12-3)
- Market check: ask with a 3-second limit; an unknown market answers odds -1 → h2 เช็ก market + h2 ห้า bet (run).
- Funds check: tell plus messageAdapter → h2 เช็กเงิน.
- The checks run in parallel and nothing refunds: failed bets keep the wallet debited → h2 ห้า bet + SVG (run).
- The 10-second timer is never cancelled → h2 ครบ 10 วินาที, placed after settle to follow the run's real order (run).
- Settle pays back only the stake, never replies, and leaves losers open → h2 ตัดสินผล (run).
- After a stop right after Opened the timer is gone and None can hide money already taken → h2 ถ้า entity หยุด (run on both).

**12.2-Summary** (12-4)
- gRPC for market and bet because streams keep order and reflection lists calls; HTTP for the wallet → h2 ทำไม.
- The .proto mirrors the market commands; Update is a bidirectional stream → h2 .proto + SVG.
- The service converts proto types to actor messages and back via entityRefFor + ask; unknown ids create entities → h2 service (run).
- entityRef.ask is fine outside an actor; inside, context.ask keeps the callback on the actor → h3 ask.
- The server needs the HTTP/2 switch the book does not print (Akka and Pekko both); refusals come back as plain REJECTED messages → h2 ลองเรียก (run).
