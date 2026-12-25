# Coverage map · Understanding Distributed Systems · Chapter 10 "Replication" (p.77-94)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds9/digest.md). Status: filled 2026-12-25 by the writer, updated by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Introduction** | p.77-78 |  |  |
| B71, B72 Why copies | p.77 | 10-1 · h2 "เครื่องพร้อม แต่ของไม่อยู่" | taught |
| B70, B73, B86 More readers, the strongest promise, Paxos and Raft | p.77 | 10-1 · h2 "ร้านไม่ได้เขียนเอง" | taught |
| B74, B75, B76, B77, B79, B80, B81, B82, B83, B84 State machine replication and why failures are the hard part | p.77-78 | 10-1 · h2 "ทำตามสมุดแล้วต้องได้ของเหมือนกัน", run with three clocks + quiz 3 + exercise | taught |
| B85 Needs patience | p.78 | 10-1 · tone line | brief |
| **10.1 State machine replication** | p.78-81 |  |  |
| B78 An operation may be complicated | p.79 | 10-1 · h2 "ทำตามสมุดแล้วต้องได้ของเหมือนกัน" | taught |
| B87, B88, B89, B90, B91, B92, B93, B94, B95, B96, B97, B100 The log, its entries, the steps, heartbeat | p.79-80 | 10-1 · h2 "จดในสมุดก่อน ลงมือทีหลัง", step table, figure, expander on the empty line of a new term + quote + quiz 2 | taught |
| B98, B99, B101 2f + 1, commit position in later messages, everybody in the end | p.80 | 10-1 · h2 "รอกี่เครื่องถึงบอกลูกค้าได้", runs + quiz 1; entries of an older term: 10-2 expander, run | taught |
| B102, B103, B104, B105, B106 Who may win | p.80-81 | 10-2 · h2 "เล็กขอก่อน แต่ไม่ได้" and "ลองถอดกติกาข้อนั้นออก" + quiz 3 + exercise | taught |
| B107, B108, B109, B110, B111, B112, B113, B114 Catching up | p.81 | 10-2 · h2 "ใต้โต๊ะกลับมาพร้อมของเก่า", code, table + quiz 2 | taught |
| **10.2 Consensus** | p.81-83 |  |  |
| B115, B116, B117, B118, B119, B120, B121, B122, B123 | p.81-82 | 10-2 · h2 "ตกลงกันเรื่องเดียว ทีละบรรทัด" | taught |
| B124, B125 Use a finished one | p.82 | same h2 + quote; the shop's choice in 10-1 | taught |
| B7, B14, B15, B17, B18, B19 etcd, ZooKeeper | p.82-83 | 9-1 · h2 "แล้วใครถือพวงกุญแจ" | taught |
| **10.3 Consistency models** | p.83-85 |  |  |
| B126, B127, B128, B129, B130, B133 Reads have a choice, writes do not | p.83-85 | 10-3 · h2 "เขียนที่หนึ่ง อ่านอีกที่", table of 10,000 customers + quote | taught |
| B131, B132 The two aims pull apart | p.83-84 | 10-3 · h2 "เลือกทีละคำถาม" | taught |
| B134, B135, B136 Between sending and answer | p.83 | 10-3 · h2 "หัวหน้า: เห็นทันที แต่ต้องถามก่อน", figure | taught |
| **10.3.1 Strong consistency** | p.85-86 |  |  |
| B137, B138, B139, B140, B141, B142, B143, B144, B145 | p.85-86 | same h2, run with the sleeping leader + quiz 2 | taught |
| **10.3.2 Sequential consistency** | p.86-87 |  |  |
| B146, B147, B148, B149, B150, B151, B152 | p.86-87 | 10-3 · h2 "สำเนาเดิมทุกครั้ง" + quiz 1; right for a client that only reads, the writing case is ours | taught |
| **10.3.3 Eventual consistency** | p.87-88 |  |  |
| B156 Back in time | p.87 | 10-3 · h2 "เขียนที่หนึ่ง อ่านอีกที่", last column | taught |
| B153, B154, B155, B157, B158 | p.87-88 | 10-3 · h2 "สำเนาไหนก็ได้" (B154 one h2 earlier) + quiz 3 | taught |
| **10.3.4 The CAP theorem** | p.88-90 |  |  |
| B159, B160, B161, B162 Partition and the two ways out | p.88 | 10-4 · opening table and h2 "สองฝั่งที่ต่างคนต่างอยู่", run + quizzes 1, 3 | taught |
| B163, B164, B165, B166, B167, B168, B169, B173, B175 The names and how narrow they are | p.88-89 | 10-4 · h2 "ชื่อที่คนใช้เรียกเรื่องนี้" + quote | taught |
| B170, B171, B176, B177, B178 The price on ordinary days | p.89-90 | 10-4 · h2 "วันที่สายไม่หลุดก็ต้องจ่าย", computed table + quiz 2 | taught |
| B172, B174 Defaults and choices in products | p.89 | 10-4 · h2 "อ่านป้ายก่อนซื้อ" | taught |
| **10.4 Chain replication** | p.90-94 |  |  |
| B179, B180, B181, B182, B184, B185 The row | p.90 | 10-5 · opening figure and paragraph | taught |
| B183, B186, B187, B188, B203, B204, B205, B206, B207 Everyone has it; cheap reads, dear writes | p.90-93 | 10-5 · h2 "ใครรอใคร", computed table + quote + exercise | taught |
| B194, B195, B196, B197, B198, B199, B200, B201, B202 Who dies | p.91-92 | 10-5 · h2 "ใครดับ แล้วของหายไหม", runs + quiz 2 | taught |
| B189, B190, B191, B192, B193, B208, B209, B214, B215, B216, B217 Control plane and data plane | p.90-94 | 10-5 · h2 "คนคุมแถว" + quiz 3 | taught |
| B210, B211, B212, B213 Reads at every member | p.93 | 10-5 · h2 "อ่านได้ทุกเครื่องโดยไม่ได้ของเก่า", code | taught |
| B218 Next question | p.94 | 10-5 · last line before the quiz | brief |

Said to be a slip of the book, kindly and once each: majority "of followers" (p.80, 10-1) and C/2 (p.91, 10-5).
Ours: the story, all runs (reads-scratch/uds9/run-notes/trio.py, trio_day.py, read.py, row.py), waiting for a position, reads and answers chosen per question, one power cut for all three machines.
Told, not run: rqlite in the shop, the cable, the short code on the screen that stands for the key (the case itself is run: trio_day.py, phoned); computed, not measured: all milliseconds.
Sources opened: Ongaro and Ousterhout 2014 (Raft); rqlite docs; Jepsen consistency pages; Brewer 2012; Kleppmann 2015; Abadi 2010; Cassandra and Azure Cosmos DB docs; van Renesse and Schneider 2004; Terrace and Freedman 2009.
