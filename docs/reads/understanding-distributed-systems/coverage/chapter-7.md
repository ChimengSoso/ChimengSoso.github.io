# Coverage map · Understanding Distributed Systems · Chapter 7 "Failure detection" (p.61-62)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds6/digest.md). Status: filled 2026-12-24 by the writer, updated 2026-12-25 by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B51, B52 Silence has several causes; only an answer is certain | p.61 | 7-1 · h2 "214 ที่ไม่ขยับ บอกอะไรบ้าง", figure + quiz 1 | taught |
| B53 Waiting for ever | p.61 | 7-1 · h2 "บรรทัดที่รอมาตั้งแต่ 10:06", run | taught |
| B57 The timeout is the caller's setting | p.61 | same h2, before the table | taught |
| B60, B61 Too long, too short | p.61 | same h2, table; and h2 "ทำไมสิบห้าวินาที ไม่ใช่ห้า" + quiz 3 | taught |
| B55 Error or retry | p.61 | same h2 as the table, next to last paragraph | taught |
| B56, B58 Treated as unreachable; a well-founded guess | p.61 | same h2, last paragraph | taught |
| B59 No perfect failure detector | p.61 | 7-1 · h2 "ทำไมสิบห้าวินาที ไม่ใช่ห้า", quote and next paragraph | taught |
| B65, B66, B67 Heartbeat | p.62 | 7-1 · h2 "ให้ความเงียบมีความหมาย", code and run | taught |
| B68, B69, B70 Ping | p.62 | same h2, two paragraphs on asking | taught |
| B62, B63, B64 When not to watch, when it pays, knowing before the call | p.61-62 | 7-1 · h2 "คู่ไหนต้องเฝ้า คู่ไหนไม่ต้อง" + quiz 2 | taught |
| Figure 7.1 | p.62 | own figure: one silence, four stories | not redrawn |

Ours: the total inside the heartbeat, the arithmetic of false alarms and the run with losses in bunches, the table of timeouts, Python and Linux defaults, timeout per wait and not per call (run-notes/trickle.py).
Sources opened: Chandra, Toueg 1996; Python 3.13 docs (urllib.request, socket); tcp(7).
