# Coverage map · Understanding Distributed Systems · Chapter 12 "Transactions" (p.111-125)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds12/digest.md). Status: filled 2026-12-25 by the writer, corrected by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Introduction** | p.111 |  |  |
| B3, B4, B5 One database, a single step from outside, seen in MySQL or PostgreSQL | p.111 | 12-1 · h2 "ส่งซ้ำแล้วครัวมี 19" | taught |
| B105, B106 Several services, distributed transaction | p.111 | 12-5 · h2 "ตอบว่าพร้อมไปแล้ว ถอนไม่ได้" | taught |
| **12.1 ACID** | p.112-113 |  |  |
| B1, B2, B6 Steps that belong together, repairs by hand, failure cases that vanish | p.112-113 | 12-1 · h2 "ส่งซ้ำแล้วครัวมี 19", table of runs + exercise | taught |
| B7, B9, B10 Atomicity, any reason, the database cleans up | p.112 | 12-1 · same h2 + quiz 1 | taught |
| B19, B22 ACID, isolation as a promise | p.112-113 | 12-1 · h2 "สี่ตัวอักษร กับหนึ่งตัวที่เป็นงานของเรา" | taught |
| B23, B24, B25, B26, B27 Consistency is our rule, third meaning of the word | p.112 | 12-1 · same h2 + quiz 2 (B25: the book's example replaced by the closing rule) | taught |
| B28 Why the letter is there | p.112 | 12-1 · same h2 | mentioned as hearsay |
| B20, B21 Durability, copies | p.113 | 12-1 · h2 "COMMIT แล้วอยู่รอดแค่ไหน" + quote | taught |
| B30 One store first, then several | p.113 | 12-1 · last paragraph before the exercise | mentioned |
| **12.2 Isolation** | p.113-116 |  |  |
| B31, B32, B33, B34 Getting in each other's way, one by one is safe and wasteful | p.113-114 | 12-2 · h2 "เช็กแล้วจริง ทั้งสองใบ", figure | taught |
| B35, B36, B37, B38 Fuzzy read, dirty read, phantom, dirty write | p.113-114 | 12-2 · h2 "ถ้าครอบด้วย BEGIN กับ COMMIT ล่ะ" (seen in the table, then named) + exercise | taught |
| B39, B40, B41, B44 Levels by what they rule out, thinking in names | p.114-115 | 12-2 · same h2, table from a run | taught |
| B42, B49, B50, B51 Price of the strong levels | p.114-115 | 12-2 · h2 "serializable ต้องจ่ายอะไร" + quiz 2 | taught |
| B43, B45, B46, B47 Serializable, which order, strict | p.115 | 12-2 · same h2 | taught |
| B48, B52, B53, B54, B55, B56 Defaults, vendors, Jepsen, in doubt the strictest | p.115 | 12-2 · h2 "ของคุณตั้งไว้ระดับไหน" + quote | taught |
| **12.2.1 Concurrency control** | p.115-119 |  |  |
| B57, B58, B73 Two families, what they are after | p.115-116 | 12-3 · h2 "ยี่สิบคนกับของชิ้นเดียว" + gloss | taught |
| B84, B85, B86 Which when | p.117 | 12-3 · same h2, table of a simulation + quote + exercise | taught |
| B71, B72, B74, B75, B76, B77, B78, B79, B80, B81 Locks, 2PL, strict 2PL, cascading abort | p.116 | 12-3 · h2 "ถือล็อกไว้จนจบ" | taught |
| B82, B83 Deadlock | p.116 | 12-3 · h2 "รอกันเป็นวง", run and figure + quiz 3 | taught |
| B87, B88 Latches | p.117 | 12-3 · same h2 | expander |
| B64, B65, B66, B67, B68, B69, B70 OCC | p.116-117 | 12-3 · h2 "แม่ครัวสองคนกับน้ำซุป 50 ถ้วย", code and run + quiz 2 | taught |
| B59, B60, B61, B62, B63 Version number, compare-and-swap | p.119 | 12-3 · opening and h2 "หนึ่งแถว หรือศูนย์แถว", code + quiz 1 | taught |
| B89, B90, B91 Readers wait or are thrown out | p.117-118 | 12-4 · h2 "กล่องที่ถูกนับสองครั้ง" | taught |
| B92, B93, B94, B95, B96, B97, B98 MVCC, versions, snapshot | p.118 | 12-4 · h2 "เขียนใหม่ไม่ทับของเดิม", figure and code + quote + quiz 1 | taught |
| B99, B100 Writers still need a protocol | p.118 | 12-4 · h2 "หม้อนึ่งกับเตาอบถูกจองพร้อมกัน" (write skew is ours) + quiz 2 | taught |
| B101, B102, B103 Widespread, its price, not built by us | p.118-119 | 12-4 · h2 "ต้องรู้ลึกแค่ไหน" | taught |
| B104 Pointer to a database course | p.118-119 | none | skipped: reading advice, teaches nothing by itself |
| **12.3 Atomicity** | p.119-120 |  |  |
| B8, B11 Commit, abort, rollback | p.119 | 12-1 · h2 "ส่งซ้ำแล้วครัวมี 19" + quiz 3 | taught |
| B12, B13, B14, B15, B16, B18 Write-ahead log, undo, redo | p.119-120 | 12-1 · h2 "ใครไปลบเจ็ดกล่องนั้น", log and figure | taught |
| B17 The same log for durability | p.119 | 12-1 · h2 "COMMIT แล้วอยู่รอดแค่ไหน" | taught |
| B29 Inside one store only | p.120 | 12-1 · last paragraph before the exercise | mentioned |
| B107, B108 Both or neither, two separate transactions do not give it | p.120 | 12-5 · h2 "ตอบว่าพร้อมไปแล้ว ถอนไม่ได้" | taught |
| **12.3.1 Two-phase commit** | p.120-122 |  |  |
| B109, B112, B117, B118 Coordinator, the question, the promise | p.120 | 12-5 · opening table and same h2, figure | taught |
| B110, B111, B113, B114, B115 Name, phases, one no, silence, all yes | p.120 | 12-5 · h2 "ใครดับ แล้วใครค้าง" + quiz 2 | taught |
| B119, B120, B121, B122 Who hangs, orders repeated, final decision | p.120-121 | 12-5 · same h2, table of six crashes + quote (B122 corrected in one sentence) | taught |
| B123, B124, B125 Slow, everybody must speak it, divided opinions | p.121-122 | 12-5 · h2 "ค่าใช้จ่ายที่ไม่อยู่ในตาราง" | taught |
| B116, B126, B127, B128, B129 Who leads, copied by Raft, not the same task | p.120, p.122 | 12-5 · h2 "ใครควรเป็นคนตัดสิน" | taught |
| B130, B131, B132, B133 Uniform consensus | p.122 | 12-5 · same h2 | expander |
| **12.4 NewSQL** | p.122-125 |  |  |
| B134, B135, B136 NoSQL, NewSQL, Spanner's place | p.122 | 12-6 · h2 "ถ้าไม่มีนาฬิกาอะตอม" | expander |
| B137, B138, B139, B140, B141, B142, B143, B144, B145, B146, B147 The parts of Spanner | p.122-123 | 12-6 · h2 "ชิ้นส่วนที่เหลือคุ้นหน้าทั้งนั้น", table + quiz 3 | taught |
| B148, B149 One counter for all, clocks that differ | p.123 | 12-6 · h2 "ทำทีหลัง แต่ได้เลขน้อยกว่า", first run | taught |
| B150, B151, B152, B153, B154 TrueTime, commit wait, stamp, effect | p.123-124 | 12-6 · h2 "รอจนแน่ใจ", second run, code and figure + quiz 1, 2 | taught |
| B155, B156, B157 GPS and atomic clocks, wide interval slow writes, size | p.124-125 | 12-6 · h2 "ซื้อความแน่ใจด้วยฮาร์ดแวร์" + quote | taught |
| B158, B159 Hybrid logical clock, CockroachDB | p.125 | 12-6 · h2 "ถ้าไม่มีนาฬิกาอะตอม" | taught |
