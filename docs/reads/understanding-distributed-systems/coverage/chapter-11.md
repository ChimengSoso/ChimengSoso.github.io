# Coverage map · Understanding Distributed Systems · Chapter 11 "Coordination avoidance" (p.95-110)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds11/digest.md). Status: filled 2026-12-25 by the writer, corrected by the fixer the same day. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Introduction** | p.95-96 |  |  |
| B1, B2, B4 Why not ask, what is given up | p.95-96 | 11-1 · h2 "ติ๊กได้โดยไม่ถามใคร" | taught |
| B80, B81, B82, B83, B84 Same messages in the same order, two halves, as hard as consensus | p.95, p.98 | 11-4 · h2 "ได้ยินครบ แต่คนละลำดับ" + quiz 3 | taught |
| B85 Consensus against one register | p.95 | 11-4 · same h2 | expander |
| **11.1 Broadcast protocols** | p.96-98 |  |  |
| B61, B62, B63, B64, B65, B66 The loop and what it promises | p.96 | 11-4 · opening table and h2 "ลูปไม่ใช่คำสัญญา" + quote + exercise | taught |
| B67, B68, B69, B70 Everybody passes it on, promise, price | p.96-97 | 11-4 · h2 "ใครได้ยิน บอกต่อทุกคน", code and runs + quiz 1 | taught |
| B71, B72, B73, B74, B75 Gossip | p.97 | 11-4 · h2 "ร้อยเครื่อง บอกต่อแค่ไม่กี่คน", figure + quiz 2 | taught |
| B78, B79 Order | p.97-98 | 11-4 · h2 "ได้ยินครบ แต่คนละลำดับ" | taught |
| **11.2 Conflict-free replicated data types** | p.98-102 |  |  |
| B3, B14, B15, B16, B17, B18 Any copy takes writes; the three moves | p.98, p.100 | 11-1 · h2 "ติ๊กได้โดยไม่ถามใคร" | taught |
| B5, B6 Differ for a time | p.98 | 11-1 · h2 "ส่งเลขกล่อง อย่าส่งยอด", table of 120 orders | taught |
| B9, B10, B20 A fixed rule, three checks | p.99-100 | 11-1 · h2 "สามข้อที่ต้องลองกับการรวม", table + quote + quiz 1 | taught |
| B7, B8, B11, B12, B13, B19, B21, B22, B23, B24 Convergence, semilattice, CRDT | p.98-100 | 11-1 · h2 "ใครได้ข่าวเท่ากัน ก็เหมือนกัน", figure + quiz 2; only upwards: h2 "ติ๊กผิดชั้น เอาออกยังไง" + quiz 3 | taught |
| B25 Ready types | p.101 | 11-1 · h2 "กล่องสำรองไม่มีเลข" + exercise | taught |
| B26, B27, B28, B29, B33 The clash, register, LWW, its weak spot | p.99, p.101 | 11-2 · h2 "เครื่องพอใจ แต่คนไม่" | taught |
| B30, B31, B32 The number | p.101 | 11-2 · h2 "คำว่า ล่าสุด เชื่อได้แค่ไหน", run + quiz 1 | taught |
| B34, B35, B36, B37 Keep both | p.101-102 | 11-2 · h2 "เก็บไว้ทั้งคู่ แล้วบอกว่าชน", figure, code + quiz 2 | taught |
| B38, B39, B40 Agree only on clashes | p.99 | 11-2 · h2 "ให้เครื่องตกลงกันเฉพาะตอนที่ชน" | taught |
| B41, B42 Built out of each other | p.102 | 11-2 · h2 "การ์ดใบเดียวเป็นยังไง ทั้งชุดก็เป็นอย่างนั้น" + quote + quiz 3 | taught |
| B76, B77 Compare from time to time | p.101 | 11-4 · h2 "ร้านให้มือถือกลับมาเทียบเอง" | taught |
| B89 What such a store is made of | p.102 | 11-5 · h2 "ใครใช้แบบนี้อยู่" | taught |
| **11.3 Dynamo-style data stores** | p.103-105 |  |  |
| B86, B87, B88, B90 No leader, Dynamo, who took after it, LWW or MV | p.103 | 11-5 · opening, h2 "ไม่มีใครเปิดดู ก็ไม่มีใครซ่อม" (Dynamo introduced) and h2 "ใครใช้แบบนี้อยู่" | taught |
| B91, B92, B93, B94, B95, B96, B97, B98, B99 N, W, R | p.103 | 11-5 · h2 "เขียนกี่เครื่อง อ่านกี่เครื่อง", table + quiz 3 + exercise | taught |
| B100, B101, B102 Overlap is not strong | p.103 | 11-5 · h2 "ซ้อนกันแล้ว ก็ยังถอยหลังได้", figure, code, table of runs by how many machines are written back + quiz 1 | taught |
| B103, B104, B105, B106, B107, B108, B109, B110 Repairs | p.104-105 | 11-5 · h2 "ไม่มีใครเปิดดู ก็ไม่มีใครซ่อม", runs + quote + quiz 2 | taught |
| **11.4 The CALM theorem** | p.105-106 |  |  |
| B43, B44, B45 Two kinds of question | p.105 | 11-3 · h2 "คำตอบไหนต้องถอนคืน", figure, table, code + quiz 1 | taught |
| B60 CRDTs, state against question | p.105 | 11-3 · h2 "รอให้ครบก่อนค่อยเอ่ยชื่อ" + quiz 2 | taught |
| B54, B55, B56, B58, B59 Two shapes of one task | p.105-106 | 11-3 · h2 "บอกว่าเพิ่มเท่าไหร่ หรือบอกว่าเป็นเท่าไหร่", table | taught |
| B46, B47, B48, B49, B50, B51, B52, B53, B57 The theorem, the other "consistent" | p.105-106 | 11-3 · h2 "เมื่อไหร่ไม่ต้องตกลงกันเลย" + quote | taught |
| **11.5 Causal consistency** | p.106-110 |  |  |
| B111 Effect first | p.106-107 | 11-6 · opening | taught |
| B112, B113, B114, B115, B116, B117, B118, B119, B120, B121, B122 The promise and where it stands | p.106-108 | 11-6 · h2 "สัญญาแค่ว่าเหตุมาก่อนผล", run + quiz 2 | taught |
| B126, B128, B129, B131, B132 What a write carries and who waits | p.108-109 | 11-6 · h2 "มาถึงแล้ว แต่ยังไม่ขึ้นจอ", figure, code + quiz 1 | taught |
| B133, B134, B135, B136 The same key | p.108-109 | 11-6 · h2 "สองใบที่แตะช่องเดียวกัน", run | taught |
| B123, B124, B125, B127, B130, B137, B138, B139, B140 COPS, speed and loss | p.108-110 | 11-6 · h2 "ตอบเร็ว แลกกับอะไร" + quiz 3 | taught |
| **11.6 Practical considerations** | p.110 |  |  |
| B141, B142, B143, B144, B145 | p.110 | 11-6 · h2 "กระดาษแผ่นใหม่ข้างเตา", table + quote + exercise | taught |

Corrected kindly, each with a small example: updates may only move the state upwards (p.100, 11-1); no transaction needed for one object (p.103, 11-5). Taught right without naming the book: strong convergence has nothing to do with saving to disk (p.99, 11-1); causal+ settles only writes to the same key (p.108, 11-6).
Ours: the three checks do not say that the total is right (11-1); an undone tick takes "floor complete" back (11-3); how many machines a reader writes back to (11-5). Ours: the story, all runs (reads-scratch/uds11/run-notes/ticks.py, card.py, ask.py, tell.py, quorum.py, after.py), tombstones, the clock that runs ahead, "ครบแล้ว รอบนี้", writing back before the answer, the table by the stove.
Told, not run: the shop's page and phones, ทับทิม pressing for a dead phone, the button "รับทราบ"; computed, not measured: the milliseconds in 11-5 (from 10-4).
Sources opened: Shapiro et al. 2011 and RR-7506; Hellerstein and Alvaro; Laddad et al. 2022; Chandra and Toueg 1996; Attiya, Bar-Noy, Dolev 1990 (TM-423); DeCandia et al. 2007; Elhemali et al. 2022 (read by the book check, not again by the fixer); Cassandra docs; Lloyd et al. 2011; Mahajan et al. 2011; Jepsen causal page; Azure Cosmos DB consistency levels.
