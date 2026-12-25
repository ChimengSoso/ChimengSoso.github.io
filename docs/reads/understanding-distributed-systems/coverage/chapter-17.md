# Coverage map · Understanding Distributed Systems · Chapter 17 "File storage" (p.163-167)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds16/digest.md). Status: filled 2026-12-25 by the writer, updated by the fixer. Not built. English names of the parts: expander in "ตามรูป 0063 ลงไป".

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening** | p.163 |  |  |
| B61, B62, B63, B64, B65 What belongs in a rented file store | p.163 | 17-1 · h2 "รูปออกไป ออเดอร์อยู่ต่อ" | taught |
| B66, B67 Open files and the CDN | p.163 | 17-1 · h2 "เปลี่ยน 0063 เป็น 0064" + quiz 1 (closed by default, expiring link are ours) | taught |
| **17.1 Blob storage architecture** | p.163-167 |  |  |
| B97, B98, B102 Example system, what else it stores, why look inside | p.163-164 | 17-1 · h2 "ตามรูป 0063 ลงไป" | brief |
| B68, B69, B70, B71 Address, account, file name, DNS | p.164 | 17-1 · h2 "ตามรูป 0063 ลงไป" | taught |
| B72, B73 Door and map | p.166 | 17-1 · h2 "ตามรูป 0063 ลงไป", figure | taught |
| B74, B75, B76, B77 Index in stretches, entries | p.165-166 | 17-1 · h2 "ตามรูป 0063 ลงไป" | taught |
| B78, B79, B80 Extent, stream, append-only | p.164-165 | 17-1 · h2 "ตามรูป 0063 ลงไป" | taught |
| B81, B82, B83, B84, B95 Who chooses the copies, all three before the answer, racks | p.164-165 | 17-1 · h2 "ก่อนตอบว่าเก็บแล้ว" (parallel sending from the 2011 paper) | taught |
| B85 A lost copy | p.165 | 17-1 · h2 "ก่อนตอบว่าเก็บแล้ว" (sealing from the paper) | taught |
| B86, B87 Three layers, moving stretches | p.164, p.166 | 17-1 · h2 "ตามรูป 0063 ลงไป" (layers), "คนจัดการยืนอยู่ข้างทาง" + quiz 3 | taught |
| B88, B89, B90, B91, B92, B96 Location service, new account | p.164 | 17-1 · h2 "คนจัดการยืนอยู่ข้างทาง" | taught |
| B93, B94 Copy in a second cluster, behind the answer | p.166 | 17-1 · h2 "คนจัดการยืนอยู่ข้างทาง" + quiz 2 | taught |
| B99, B100 Consistency of the stores | p.166-167 | 17-1 · h2 "อัปโหลดทับแล้วเปิดดูทันที" (date 1 Dec 2020 from AWS) | taught |
| B101 Patterns together | p.166 | 17-1 · h2 "ของเดิมที่ร้านเคยเจอ", table | taught |
