# Coverage map · Understanding Distributed Systems · Chapter 9 "Leader election" (p.71-76)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds9/digest.md). Status: filled 2026-12-25 by the writer, updated by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Introduction** | p.71 |  |  |
| B1, B2, B4, B5 The leader, its typical jobs, how long it stays, picked from several | p.71 | 9-1 · h2 "เครื่องที่สองขยันเกินไป" | taught |
| B63 Liveness | p.71 | 9-2 · h2 "ถ้าทุกเครื่องลงสมัครพร้อมกัน" (with its conditions, from the Raft paper) | taught |
| B64 Safety | p.71 | 9-2 · h2 "ใต้โต๊ะตื่น แล้วยังคิดว่าตัวเองนำ": one per term, two may overlap | taught |
| B65 Shown on Raft | p.71 | 9-2 · h2 "หัวหน้าค้างยี่สิบวินาที" | taught |
| B66 Both names are general | p.71 | 9-2 · h2 "แล้วร้านต้องเขียนเองหรือเปล่า" | taught |
| **9.1 Raft leader election** | p.72-73 |  |  |
| B39, B40, B41 One vote, more than half of all | p.72 | 9-2 · h2 "ซื้อเครื่องที่สามมาออกเสียง", table and code + quizzes 1-2 + exercise | taught |
| B42 One leader per term | p.72 | 9-2 · h2 "ใต้โต๊ะตื่น" + quote | taught |
| B43, B44 Terms, numbered, each begins with an election | p.72 | 9-2 · h2 "หัวหน้าค้างยี่สิบวินาที" and the term card | taught |
| B45, B46, B47, B48 Three roles, one at a time | p.72 | same h2, figure | taught |
| B49, B50, B51, B52, B61 Silence, heartbeat, raising the term, asking, winning | p.72-73 | same h2, run output | taught |
| B53 First start | p.72 | 9-2 · h2 "ถ้าทุกเครื่องลงสมัครพร้อมกัน", last paragraph | taught |
| B54, B55, B56, B62 Split vote, giving up on a round, random wait, how long one stays a candidate | p.72-73 | same h2, table of 3 x 1,000 runs | taught |
| B57, B58, B59 Somebody else won; how one can miss it; lower term | p.73 | 9-2 · h2 "ใต้โต๊ะตื่น", third paragraph | taught |
| B60 A leader steps down | p.73-74 | same h2, run output + quiz 3 | taught |
| **9.2 Practical considerations** | p.73-76 |  |  |
| B67, B68, B69 Hardly ever written by hand; why Raft; when to build it in | p.73 | 9-2 · h2 "แล้วร้านต้องเขียนเองหรือเปล่า" | taught |
| B6, B8, B9, B10, B11 Lease and compare-and-swap | p.73-74 | 9-1 · h2 "กุญแจที่คืนตัวเองได้", code, table of the four steps of the job + quiz 2 | taught |
| B12 What the store must be able to do | p.73 | 9-1 · h2 "แล้วใครเป็นคนเก็บกุญแจ" | taught |
| B13 Expiry watched by the clients | p.74-75 | same h2, expander | brief |
| B20, B21, B22, B23, B24, B25, B26, B27 A lease alone does not exclude; pauses, network, clocks, margin | p.75 | 9-1 · h2 "มีกุญแจแล้ว ก็ยังมาสองข้อความ", figure, table of 10,000 runs + quote + quiz 1 | taught |
| B28, B29, B31 Version check; plan for the rest | p.75-76 | 9-1 · h2 "ให้คนรับเป็นคนจับซ้ำ", code | taught |
| B30 Harmless clash | p.76 | 9-1 · h2 "เครื่องที่สองขยันเกินไป", nightly copy + quiz 3 | taught |
| B3, B32, B33, B34, B35, B36, B38 What a leader buys and costs; one per part; rule of thumb | p.76 | 9-1 · h2 "ก่อนจะให้ใครเป็นหัวหน้า" | taught |
| B16, B37 The keeper itself needs copies | p.76 | 9-1 · h2 "แล้วใครเป็นคนเก็บกุญแจ" | taught |
| **From 10.2, taught here** | p.82-83 |  |  |
| B7, B14, B15, B17, B18, B19 Ready-made services | p.82-83 | 9-1 · h2 "แล้วใครเป็นคนเก็บกุญแจ" (B18 in the expander; etcd v3 has a flat key space, its docs) | taught |

Ours: the fruit shop, the day on the message, the simulations (reads-scratch/uds9/run-notes/fruit.py, vote.py), fencing token expander, the vote must be on disk, table of group sizes.
Told, not run: etcd on the three machines, the talk with the fruit shop.
Sources opened: Ongaro and Ousterhout 2014 (Raft); Kleppmann 2016; Redis docs on distributed locks; DynamoDB Lock Client README; etcd 3.5 and ZooKeeper 3.8 docs.
