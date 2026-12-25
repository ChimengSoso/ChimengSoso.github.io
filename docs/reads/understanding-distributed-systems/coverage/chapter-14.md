# Coverage map · Understanding Distributed Systems · opening of Part III (p.139-143) and Chapter 14 "HTTP caching" (p.145-149)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds14/digest.md). Status: filled 2026-12-25 by the writer, updated by the fixer the same day. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Part III, introduction** | p.139-143 |  |  |
| B1, B2, B3 What fills up on one machine, two loads of a database | p.140 | 14-1 · h2 "ซื้อเครื่องแรงขึ้น หรือแยกเครื่อง" | taught |
| B4, B5, B6 No slower under more load, not everybody has to grow, millions a second | p.139-140 | 14-1 · same h2, last two paragraphs | brief |
| B8 How most systems begin | p.139 | 14-1 · same h2 | brief |
| B7 One machine is enough to try an idea; one breakdown ends it | p.140 | 14-1 · same h2 (only the ceiling and the cost of a second machine) | mentioned |
| B9 What a first visit costs | p.140 | 15-1 · h2 "เจ็ดเที่ยวเท่ากัน", figure | taught |
| B10, B11, B12, B13 A stronger machine, which part helps | p.140-141 | 14-1 · same h2, table | taught |
| B14, B15 Division by job | p.141 | 14-1 · same h2; 15-1 · h2 "สามท่าที่ใช้ทั้งภาค" | taught |
| B16, B17 Several machines in the long run, the price | p.139, p.141 | 14-1 · same h2 | taught |
| B94, B95, B96, B98 Three patterns, combined, more and more effort | p.141 | 15-1 · h2 "สามท่าที่ใช้ทั้งภาค", figure | taught |
| B99, B100, B101, B102 One application that grows, people online, cattle | p.139 | 15-1 · same h2 | brief |
| B103-B111 Outlook on chapters 14 to 23 | p.141-143 | 15-1 · same h2, one sentence | mentioned |
| **14, before 14.1** | p.145-148 |  |  |
| B18, B19, B28 A copy at the client, the cache in the way | p.145 | 14-1 · h2 "แยกของที่เปลี่ยนออกจากของที่ไม่เปลี่ยน", table of runs | taught |
| B20, B21, B22, B23 Methods, static and dynamic | p.145 | 14-1 · h2 "เก่าได้แค่ไหน เจ๊หงส์ตอบได้" (exact rule from RFC 9110, 9111 is ours) | taught |
| B24, B35, B36 A replica nobody informs, not strongly consistent, accepted | p.145-146 | 14-1 · same h2, table + quiz 3 | taught |
| B25, B30, B31, B32, B33, B34 Fresh, stale, ETag, conditional request, 304 or new | p.146-147 | 14-1 · h2 "ของค้างอาจยังไม่เสีย", run and figure + quiz 1, 2 | taught |
| B26 Cache-Control and the lifetime | p.146 | 14-1 · h2 "ของค้างอาจยังไม่เสีย", before the log | taught |
| B27, B29 Who decides, Age | p.145-146 | 14-1 · h2 "ร้านไม่บอกอายุ cache ก็เดาเอง" | taught |
| B37 Only headers | p.148 | 14-1 · quote | taught |
| B38, B39, B41, B42 New name, immutable, one entry, atomic | p.147-148 | 14-2 · h2 "ไม่มีไฟล์ไหนผิด", "ของใหม่ต้องได้ชื่อใหม่", figure and table + quiz 2, 3 + exercise (conditions are ours) | taught |
| B40 One year | p.147 | 14-2 · same h2 (the old rule corrected in one clause, slipcheck row 5) | taught |
| B47, B48, B49, B50 Reads and writes, CQRS | p.148 | 14-2 · h2 "ทางอ่านกับทางเขียน" | taught |
| B58 The step after the copy at the client | p.148 | 14-2 · h2 "สำเนาเดียวให้ทุกคนใช้ร่วมกัน" | brief |
| **14.1 Reverse proxies** | p.148-149 |  |  |
| B43, B44 One copy for all | p.148 | 14-2 · h2 "สำเนาเดียวให้ทุกคนใช้ร่วมกัน", two runs (one at a time, overlapping) | taught |
| B45, B46 What it is, clients do not notice | p.148 | 14-2 · h2 "สำเนาเดียวให้ทุกคนใช้ร่วมกัน" and "คนใช้ไม่รู้ว่ามีประตู", quote | taught |
| B51, B52, B53, B54, B55, B56, B57 Other duties, products | p.149 | 14-2 · same h2 | brief |
| B59 Can be rented | p.149 | 14-2 · last paragraph | mentioned |
| (ours) Private or shared | - | 14-2 · h2 "ออเดอร์ของชั้น 11 บนจอชั้น 5", run + quiz 1 | taught |
