# Coverage map · Understanding Distributed Systems · Chapter 13 "Asynchronous transactions" (p.127-133) and summary of Part II (p.135-136)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds13/digest.md). Status: filled 2026-12-25 by the writer, updated by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Introduction** | p.127-128 |  |  |
| B37, B38, B39, B40, B41, B42, B43, B44 Why 2PC does not fit long work or other firms | p.127 | 13-2 · h2 "ทำไมไม่ให้ทุกฝ่ายถือล็อกไว้จนครบ" | taught |
| B13, B14, B15, B16, B17 Persistent message, not lost, effect once, older than computers | p.127-128 | 13-1 · h2 "ครั้งเดียว ที่ทำได้จริง" + quote (exactly once made precise) | taught |
| B18 Nobody waits, both end up done | p.128 | 13-1 · h2 "ให้บริษัทมาร่วม COMMIT ด้วยไม่ได้หรือ" | taught |
| B30 The chapter rests on this one idea | p.128 | 13-1 · h2 "ครั้งเดียว ที่ทำได้จริง", sentence before the cheque | mentioned |
| B66, B67 All or nothing but visible, the two ends do not add up | p.128 | 13-3 · h2 "ถอยครบแล้ว แต่มีคนเห็นไปก่อน" | taught |
| **13.1 Outbox pattern** | p.128-130 |  |  |
| B1, B3 Two writes, a crash between them | p.128-129 | 13-1 · h2 "สลับบรรทัดก็แค่เปลี่ยนคนเสีย", table of runs + quiz 1 | taught |
| B2, B22, B23 The same data in several stores | p.128 | 13-1 · h2 "ร้านทำแบบนี้มาก่อนรู้จักชื่อ" | brief |
| B4, B5, B6 Message in the same transaction | p.129 | 13-1 · h2 "จดหนี้ไว้ข้างใบยกเลิก", code + exercise | taught |
| B7, B8, B9, B10, B11, B12 Relay, strike off after confirmation, twice, key | p.129 | 13-1 · h2 "ส่งแล้วค่อยขีดออก", figure and table + quiz 2, 3 | taught |
| B19, B20, B21 2PC here, XA, differing for a while | p.129 | 13-1 · h2 "ให้บริษัทมาร่วม COMMIT ด้วยไม่ได้หรือ" | taught |
| B24, B25, B26, B27, B28 Channel, order, several receivers, products | p.129-130 | 13-1 · h2 "ถ้าคนรอข้อความมีหลายราย" (order per partition is ours) | taught |
| B29 Likeness to state machine replication | p.130 | 13-1 · same h2 | expander |
| **13.2 Sagas** | p.130-133 |  |  |
| B31, B32, B33, B34, B35, B36 Half done, refusals, one result from many services, outbox not enough | p.130-131 | 13-2 · opening and h2 "ทางถอยของแต่ละขั้น" | taught |
| B45, B46, B47, B48 Compensation, saga, the promise, "atomic" | p.130 | 13-2 · same h2, figure + quiz 3 + exercise | taught |
| B49, B50, B51, B52 Guess, apology, airlines | p.131 | 13-2 · h2 "ข้อความที่เรียกคืนไม่ได้" + quote (airlines: one credited sentence) | taught |
| B53, B54 Orchestrator, participants | p.131 | 13-2 · h2 "ทำต่อจากบรรทัดสุดท้าย" | taught |
| B55, B56, B57 The outcomes | p.131 | 13-2 · h2 "เงียบ ไม่ได้แปลว่าไม่", table | taught |
| B58, B59, B60, B62, B63 Saved state, restart, state machine, repeats | p.131-132 | 13-2 · h2 "ทำต่อจากบรรทัดสุดท้าย", code and run + quiz 2 | taught |
| B61 No answer: send again | p.132 | 13-2 · h2 "เงียบ ไม่ได้แปลว่าไม่" + quiz 1 | taught |
| B64, B65 Channels between them, ready-made engines | p.131-133 | 13-2 · h2 "ตัวพางานสำเร็จรูป" | taught |
| **13.3 Isolation** | p.133 |  |  |
| B68, B69 Isolation given up on purpose | p.133 | 13-3 · h2 "ถอยครบแล้ว แต่มีคนเห็นไปก่อน" | taught |
| B70, B71, B72 Mark, semantic lock, partly makes up | p.133 | 13-3 · h2 "ติดป้ายว่ายังไม่จบ" + quiz 1 (the paper is only named, it could not be opened) | taught |
| B73 The mark goes when the whole is over | p.133 | 13-3 · h2 "ป้ายที่อยู่นานเกินไป", figure and table + quiz 2 | taught |
| B74, B75 Wait or give up | p.133 | 13-3 · h2 "เจอป้ายแล้วทำอะไร", table | taught |
| **Summary of Part II** | p.135-136 |  |  |
| B76, B77, B78, B79, B80, B81 Agreement is expensive, three ways to do less | p.135-136 | 13-3 · h2 "ตกลงกันให้น้อยที่สุดที่งานยอม", table + quote + quiz 3 | taught |
| B82, B83, B84, B86 Failures, Raft without them, Part IV | p.135 | 13-3 · same h2 | taught |
| B87, B88 Why know it if one never writes it | p.135 | 13-3 · same h2, last paragraph | mentioned |
| B85, B89 Being surprised is normal, more to read elsewhere | p.135 | - | skipped (no content for the reader) |
