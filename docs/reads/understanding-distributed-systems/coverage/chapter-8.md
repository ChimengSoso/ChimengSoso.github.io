# Coverage map · Understanding Distributed Systems · Chapter 8 "Time" (p.63-69)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds6/digest.md). Status: filled 2026-12-24 by the writer, updated 2026-12-25 by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Introduction** | p.63 |  |  |
| B71 Time is used everywhere | p.63 | 8-1 · h2 "ใครมาก่อน ถ้ามาคนละเครื่อง", table | brief |
| B86, B87, B88, B90 Order; hard without it; no shared clock; things run at once | p.63 | same h2 + quote | taught |
| B93 Another family of clocks | p.63 | same h2, last paragraph | taught |
| B95 A simple program has no question of order | p.63 | 8-2 · h2 "เรื่องที่แน่ใจได้โดยไม่ดูนาฬิกา" | taught |
| **8.1 Physical clocks** | p.63-65 |  |  |
| B72, B73 The clock jumps; later event, earlier time | p.64 | 8-1 · opening run and h2 "เช้านั้นมี 10:29 สองครั้ง" (can jump, not always: RFC 5905, chrony) | taught |
| B74, B75, B76, B77, B78 Quartz, wall clock, skew, drift, causes | p.63-64 | 8-1 · h2 "สองนาทีครึ่งมาจากไหน" | taught |
| B79 Atomic clocks | p.64 | 8-1 · h2 "ถามเวลาคนอื่น", last paragraph; the figure of 1 s in 3 million years left out, it depends on the kind | brief |
| B80, B81, B82 Comparing, NTP, unknown travel time | p.64 | same h2, computed example | taught |
| B83, B84, B85 Monotonic clock | p.64 | 8-1 · h2 "งานที่ใช้เวลาติดลบ 121 วินาที" + quizzes 1-2 | taught |
| B89 No reliable order from wall clocks | p.64 | 8-1 · h2 "ใครมาก่อน" + quiz 3 | taught |
| B94, B96, B99 One thread; happened-before; a clock built on both facts | p.64-65 | 8-2 · h2 "เรื่องที่แน่ใจได้โดยไม่ดูนาฬิกา", then "นับงานแทนนับวินาที" | taught |
| **8.2 Logical clocks** | p.65-67 |  |  |
| B98 A message links two processes | p.65 | 8-2 · h2 "เรื่องที่แน่ใจได้โดยไม่ดูนาฬิกา" | taught |
| B100, B101, B102, B103, B104, B105 Counter, unit, Lamport rules | p.65-66 | 8-2 · h2 "นับงานแทนนับวินาที", code and figure + quiz 2 | taught |
| B106, B107 What the numbers say | p.66 | 8-2 · h2 "เลข 2 เกิดทีหลังเลข 5" + quote + quiz 1 | taught |
| B108, B109 Ties and total order | p.66 | 8-2 · h2 "อยากได้รายการเดียว แต่เลขเท่ากัน" + quiz 3 | taught |
| B110, B111 Saving the counter; crash-stop | p.66 | 8-2 · h2 "เปิดใหม่แล้วเลขเหลือศูนย์" | taught |
| **8.3 Vector clocks** | p.67-69 |  |  |
| B112, B113, B114, B115 Concurrent, comparison, partial order, smaller means before | p.67-68 | 8-3 · h2 "ใบไหนใหม่กว่า", figure and code + quiz 1 + exercise | taught |
| B117, B118, B119, B120, B121, B122 The row and its rules | p.67 | 8-3 · h2 "แถวนี้โตมาจากไหน" + quiz 2 | taught |
| B123, B124, B125 Price; dotted version vectors | p.68 | 8-3 · h2 "แถวที่ยาวขึ้นทุกคนที่เข้ามา" | taught / brief |
| B116 It feels abstract, used later | p.68-69 | nowhere | skipped: a remark to the reader, nothing to learn from it |
| B91, B92 Wall clock for logs; the main point again | p.69 | 8-1 · h2 "ใครมาก่อน", table and next paragraph | taught |
| Figures 8.1, 8.2 | p.66, p.68 | own figures with other events, numbers and a message back | not redrawn |

Ours: every case of the shop, the stored closing with the five-second beat, the NTP sums, the size of a row.
Sources opened: RFC 5905; chrony FAQ; Python 3.13 docs (time); clock_gettime(2); Spanner 2012; Lamport 1978; Dotted Version Vectors 2010 (arXiv 1011.5808).
