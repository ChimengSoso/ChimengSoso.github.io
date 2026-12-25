# Coverage map · Understanding Distributed Systems · Chapter 16 "Partitioning" (p.155-161)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds16/digest.md). Status: filled 2026-12-25 by the writer, updated by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening** | p.155-157 |  |  |
| B2, B3 Why cut, names | p.155 | 16-1 · h2 "คิดเลขก่อนตัด" | taught |
| B1 Several machines answer more | p.155 | 16-1 · h2 "รูปเดียวที่ทุกคนเปิด" | taught |
| B4, B5, B6, B7 The key, how many values, two main ways | p.156-157 | 16-1 · h2 "ทุกรูปใหม่ลงที่เดียวกัน" (what the key is, B7) and "เลือก key จากคำถาม", table | taught |
| B26 One busy piece spoils the gain | p.156 | 16-1 · h2 "รูปเดียวที่ทุกคนเปิด" | taught |
| B27, B28, B29 Changes across pieces, questions about everything, price | p.155-156 | 16-1 · h2 "งานที่เครื่องเดียวไม่เคยต้องทำ" | taught |
| B30, B31, B32, B33, B34 Router and map | p.155 | 16-1 · h2 "งานที่เครื่องเดียวไม่เคยต้องทำ" (Redis, Cassandra are ours); several parts on one machine: h2 "รูปเดียวที่ทุกคนเปิด" | taught |
| B35, B36 Why caches escape most of it | p.156 | 16-1 · h2 "งานที่เครื่องเดียวไม่เคยต้องทำ", last paragraph | brief |
| B40 Changing the number while open | p.156 | 16-2 · h2 "รูปอยู่ครบ แต่ไปหาผิดเครื่อง" | brief |
| **16.1 Range partitioning** | p.157-158 |  |  |
| B8, B9, B11 Cut by date, hotspot, range | p.157 | 16-1 · h2 "ทุกรูปใหม่ลงที่เดียวกัน" | taught |
| B10, B12, B13, B14 Neighbours, uneven keys, where to cut | p.157 | 16-1 · h2 "ทุกรูปใหม่ลงที่เดียวกัน" | taught |
| B15, B16 Random prefix and its price | p.157 | 16-1 · h2 "เลือก key จากคำถาม", after the figure | taught |
| B42, B43, B44, B45, B46 Rebalancing, up and down, little and open | p.157-158 | 16-2 · h2 "ตะกร้า 12 ใบกับกระดาษหนึ่งแผ่น" (B46 in the h2 before) | taught |
| B51, B52, B53 Static partitioning | p.158 | 16-2 · h2 "ตะกร้า 12 ใบกับกระดาษหนึ่งแผ่น", code and figure | taught |
| B54, B55, B60 What a fixed number cannot do | p.158 | 16-2 · h2 "เลข 12 นี้แก้ทีหลังไม่ได้ง่าย ๆ" + quiz 2 | taught |
| B56, B57, B58, B59 Dynamic partitioning | p.158 | 16-2 · h2 "เลข 12 นี้แก้ทีหลังไม่ได้ง่าย ๆ" | taught |
| **16.2 Hash partitioning** | p.158-161 |  |  |
| B17, B18, B19, B20 Hash, even shares | p.158-159 | 16-1 · h2 "เลือก key จากคำถาม", hashrun output (Python hash() is ours) | taught |
| B21, B22 Order lost across pieces, kept inside | p.160 | 16-1 · h2 "เลือก key จากคำถาม" + quiz 1 | taught |
| B23, B24, B25 One hot key | p.159 | 16-1 · h2 "รูปเดียวที่ทุกคนเปิด", table + quiz 2 | taught |
| B37, B38, B39, B41 Remainder, cost of moving, K/N | p.158-159 | 16-2 · h2 "รูปอยู่ครบ แต่ไปหาผิดเครื่อง", table | taught |
| B47, B48, B49, B50 Consistent hashing | p.159-161 | 16-2 · h2 "วงกลมที่ไม่ต้องมีกระดาษ", figure, table + quiz 3 (many points are ours) | taught |
