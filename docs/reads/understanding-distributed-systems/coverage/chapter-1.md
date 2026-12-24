# Coverage map · Understanding Distributed Systems · Chapter 1 "Introduction" (p.1-10, p.10 blank)

Topics only, no book text. B numbers = ideas in the unit's digest. Episodes: `chapter-1-1` (p.1-2, p.7-9), `chapter-1-2` (p.1-3, p.5-6), `chapter-1-3` (p.3-7). About 7 / 6 / 7 min.
Status: filled 2026-12-24 by the writer, updated the same day by the fixer. Not built. "case" = carried by our own story, without the book's wording.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening** | p.1-2 | | |
| B1, B2 What a distributed system is; the elastic word "node" | p.1 | 1-1 · h2 "เครื่องเดียว แต่มีสองโปรแกรม" + quiz 1 | taught |
| B7 Spread out by nature | p.1 | 1-1 · h2 "รวมให้เหลือโปรแกรมเดียวได้ไหม", paragraph 2 | taught |
| B6 Distance (60 ms is computed by us) | p.2 | same h2, paragraph 3 | taught |
| B5 Survival, with durability against availability (ours) | p.1 | same h2, paragraphs 4-6 | taught |
| B4 Volume | p.2 | same h2, last paragraph | brief |
| Four company examples | p.1-2 | none | skipped: the book's own examples, no source given |
| B31 Lamport's remark | p.1 | 1-2 · h2 "ปลั๊กหลังตู้เย็น" (sense only; year from the 1987 message) | taught |
| B21 Aim of the book, five challenges | p.2 | 1-1 · h2 "เล่มนี้พาไปไหน", last paragraph | brief |
| **1.1 Communication** | p.2 | | |
| B30 A library hides the layers until it fails | p.2 | 1-2 · h2 "หนึ่งบรรทัดที่ซ่อนไว้หลายเรื่อง", paragraph 1 | taught |
| B28 Outage, flipped bits | p.2 | same h2, paragraph 2 | brief |
| B27 Same format on both ends | p.2 | same h2, paragraph 3 (3/4 as a date, case) | brief |
| B26, B29 Finding the address; eavesdropping | p.2 | same h2, last paragraph | brief |
| **1.2 Coordination** | p.3 | | |
| B22 The sender cannot tell | p.3 | 1-2 · h2 "พังสามแบบ มือถือเห็นเหมือนกัน" + run, table, figure, quiz 1 | taught |
| B23, B24 Confirmations move the doubt; no number is enough | p.3 | 1-2 · h2 "ฝั่งครัวก็ไม่แน่ใจเหมือนกัน" + quiz 2 | taught |
| B25, B63 Coordination, Part II | p.3 | same h2, last paragraph | taught (B63 brief) |
| **1.3 Scalability** | p.3-5 | | |
| B43, B44 Load, no single unit | p.3-4 | 1-3 · h2 "600 ต่อวัน หรือ 80 ต่อนาที" | taught |
| B45, B46, B48 Useful answers only; beyond the limit | p.4 | 1-3 · h2 "ทำงานเต็มที่ แต่แทบไม่มีใครได้คำตอบทัน" + figure of our model, quiz 1 | taught |
| B40, B41, B42 Response time, throughput, performance | p.3-4 | same h2, paragraphs after the figure | taught (B42 brief) |
| B47 Capacity, one scarce resource | p.4 | 1-3 · h2 "ซื้อเครื่องใหม่ดีไหม", paragraph 1 + quiz 2 | taught |
| B49 Where capacity comes from | p.5 | same h2, last paragraph | brief |
| B51, B52 More machines, a stronger machine | p.5 | same h2, figure and the two paragraphs after it | taught |
| B53 Renting machines, 2006 | p.5 | same h2, paragraph on EC2 | brief |
| B50, B64 Scalable; Part III | p.5 | same h2, last paragraph | taught (B64 brief) |
| Figure 1.1 | p.4 | own figure with our model's numbers | not redrawn |
| **1.4 Resiliency** | p.5-6 | | |
| B33 Failures are not independent | p.5 | 1-2 · h2 "ปลั๊กหลังตู้เย็น" (the hung screen) and the paragraph after the quote in "แปดชิ้นที่ต้องทำงานครบ" | taught |
| B32 More parts and more operations, more failures | p.5 | 1-2 · h2 "แปดชิ้นที่ต้องทำงานครบ" + table, quote | taught |
| B36, B38, B39 Availability, table, nines | p.6 | 1-2 · h2 "43 นาทีต่อเดือน อยู่ตรงไหนของเดือน" + own monthly table, quiz 3 | taught |
| B37 It falls if nothing is done | p.6 | 1-2 · h2 "แปดชิ้นที่ต้องทำงานครบ", last sentence | brief |
| B34, B35, B65 Resilient; three families; Part IV | p.5-6 | 1-2 · h2 "ปลั๊กหลังตู้เย็น", last two paragraphs | taught (B65 brief) |
| Table 1.1 rows per day | p.6 | replaced by our table per month | not copied |
| **1.5 Maintainability** | p.6-7 | | |
| B56, B58, B54 Release, settings, every change may be an incident | p.6-7 | 1-3 · h2 "วันศุกร์ขอปิดรับ 10:15" + run, quote, quiz 3 | taught |
| B57, B60 What operators do; on call for one's own system | p.7 | same h2 | taught (B57 brief) |
| B55 Three test levels | p.6-7 | 1-3 · h2 "กันไว้ก่อนวันศุกร์ได้ไหม" | taught |
| B59 Separate teams, then DevOps | p.7 | 1-3 · h2 "วันศุกร์ขอปิดรับ 10:15", after the on-call paragraph | brief |
| B61, B62, B66 Cost after the first version; three aims; Part V | p.6-7 | 1-3 · h2 "กันไว้ก่อนวันศุกร์ได้ไหม", last paragraph (no percentage: the book gives no source) | brief |
| **1.6 Anatomy of a distributed system** | p.7-9 | | |
| B8, B9, B10, B11 Three views, none the correct one | p.7 | 1-1 · h2 "ใบเตยกับนัทวาดคนละรูป" + figure, exercise | taught |
| B3 Server and client are roles | p.8 | 1-1 · h2 "เครื่องเดียว แต่มีสองโปรแกรม" + quiz 2 | taught |
| B13-B18 Business logic, interfaces, adapters, direction of dependency | p.7-9 | 1-1 · h2 "สั่งตอน 10:40 แล้วผ่าน" + run, own left-to-right figure, quiz 3 | taught |
| B12 Scope | p.7 | 1-1 · h2 "เล่มนี้พาไปไหน" | brief |
| B19, B20 Two simplifications | p.8 | 1-1 · h2 "เล่มนี้ขอสมมุติให้ง่ายไว้สองข้อ" | taught |
| Figure 1.2 | p.9 | own figure, different shape and names | not redrawn |

Ours, not the book's: the shop, all code and numbers from code, the 60 ms, the request-based availability, durability and backup, making a second press harmless, early rejection, the warnings on settings.
Sources opened for our additions: Lamport's message of 28 May 1987; Gray 1978, 5.8.3.3.1; Spolsky 2002; Cockburn 2005; AWS Reliability Pillar "Availability"; Google SRE book ch.3 and ch.21; Amazon S3 "Data protection"; Python 3.13 docs, datetime (`time.fromisoformat`).
