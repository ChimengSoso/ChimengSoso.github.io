# Coverage map · Understanding Distributed Systems · Chapter 4 "Discovery" (p.31-34)

Topics only, no book text. B numbers = ideas in the unit's digest. Episode: `chapter-4-1` (p.31-34), about 7 min.
Status: filled 2026-12-24 by the writer, updated by the fixer the same day. Not built. The chapter has no sub-headings, so the rows follow its topics.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Name to address** | p.31-32 | | |
| B1 A lookup before the connection | p.31 | 4-1 · h2 "ชื่อเดียวกัน พาไปคนละเครื่อง", paragraph 1 | taught |
| B24 Other clients work much like a browser | p.31 | same paragraph, one clause | brief |
| B3 Copies in several places, and why that works | p.31-33 | same h2, paragraph 4 | taught |
| B5 Eventually consistent | p.31 | same h2, after the copies in several places | brief (chapter 10 teaches it) |
| B13 A layered key-value store | p.31 | 4-1 · h2 "ถ้าไม่มีสำเนาเลย ใครรู้คำตอบ", paragraph 6 | brief |
| B8 The resolver asks for the client | p.31-32 | same h2, paragraphs 3-4 | taught |
| B9, B10, B11 Authoritative, TLD and root servers | p.32 | same h2, paragraphs 1-2 (from the answer upwards) + quiz 3 | taught |
| B12, B14 Iterative; starts with only a root address | p.32 | same h2, paragraph 3 | taught |
| B16 One level deeper | p.32 | same h2, expander (only when delegated: RFC 1034) | brief |
| **Plain or encrypted** | p.32 | | |
| B22, B23 Plain questions over UDP; encrypted ways | p.32 | 4-1 · h2 "คำถามที่คนกลางอ่านออก", from the encrypted question back to the plain one (HTTPS and DNSSEC are ours) | taught |
| The remark that the industry has mostly moved to encrypted DNS | p.32 | nowhere | skipped: disputed and undated; much of the traffic is still plain, so the page only says that the standards exist |
| **Caching and TTL** | p.32-33 | | |
| B15 Without copies: several trips, and a load nobody could carry | p.32-33 | h2 "ถ้าไม่มีสำเนาเลย ใครรู้คำตอบ", paragraph 5 | taught |
| B4 TTL | p.33 | h2 "ชื่อเดียวกัน พาไปคนละเครื่อง", paragraph 2 | taught |
| B7 A long TTL delays a change | p.33 | same h2, paragraphs 2-3, run of our model; figure in the next h2 | taught |
| B2 Some go on past the expiry | p.33 | 4-1 · h2 "เลย 24 ชั่วโมงแล้วยังมาอีก" + quiz 2 | taught |
| B6 Price of a short TTL | p.33 | 4-1 · h2 "ย้ายครั้งหน้า เริ่มก่อนวันย้าย", last paragraph (the count is ours); what to do when the old machine is dead is ours too | taught |
| **Name server down** | p.33-34 | | |
| B18 Healthy but unreachable; single point of failure | p.34 | 4-1 · h2 "สิบห้านาทีที่ไม่มีใครตอบชื่อ", paragraph 1, quote | taught |
| B21 Shorter TTL, more clients hit | p.33-34 | same h2, table (computed on the page) | taught |
| B19 Static stability | p.34 | same h2, after the table, from the hung screen of 1-2 | taught |
| B20 Rather an expired answer than none | p.34 | same h2, next paragraph (RFC 8767 and the risk are ours) | taught |
| B17 The attack on Dyn | p.34 | same h2, last paragraph, one credited sentence (year from the title of the book's link) | brief |
| Figure 4.1 | p.33 | own figure: copies running out after the move | not redrawn |

Ours, not in the book: the move, the model and its numbers, the timetable, the program that looks up once, open connections, forwarding from the old machine, several name servers.
Sources opened: RFC 1034, 1035, 2181, 2182, 2308, 4033, 7858, 8484, 8767, 9156; Oracle Java 21 "Networking Properties". The Mirai paper's abstract does not name Dyn, so nothing beyond the book is said about it.
