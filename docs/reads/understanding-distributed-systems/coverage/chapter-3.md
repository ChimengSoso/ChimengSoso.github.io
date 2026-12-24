# Coverage map · Understanding Distributed Systems · Chapter 3 "Secure links" (p.25-30, p.30 blank)

Topics only, no book text. B numbers = ideas in the unit's digest. Episodes: `chapter-3-1` (p.15, p.25-26, p.28-29), `chapter-3-2` (p.15, p.26-29). About 6 / 6 min.
Status: filled 2026-12-24 by the writer, updated the same day by the fixer after the panel. Not built. "case" = carried by our own story, without the book's wording.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **3 opening** | p.25 | | |
| B53 TCP data is readable on the way | p.25 | 3-1 · opening and h2 "เข้ารหัสแล้วก็ยังเป็น 24", paragraph 1 | taught |
| B55 Three promises, place between TCP and HTTP | p.15, p.25 | 3-1 · h2 "ของสำเร็จรูปชื่อ TLS" | taught |
| B57 Security belongs to the core (Part I opening) | p.15 | 3-1 · h2 "สายในครัวต้องใส่ด้วยไหม", paragraph 3 | brief |
| **3.1 Encryption** | p.25-26 | | |
| B56 Only the two ends can read | p.25 | 3-1 · h2 "ของสำเร็จรูปชื่อ TLS" (what stays visible is ours) + quiz 3 | taught |
| B62, B63 A shared secret that never travels; key pairs | p.25-26 | 3-1 · h2 "กุญแจมาอยู่สองฝั่งได้ยังไง" + toy run with both sides computed, figure, quote | taught |
| B61 Pairs only at the start, one shared key for the data | p.26 | same h2, next to last paragraph + quiz 2 | taught |
| B64 Keys are changed | p.26 | same h2, last paragraph | brief |
| B65 Small cost, use it inside too | p.26 | 3-1 · h2 "สายในครัวต้องใส่ด้วยไหม" + exercise | taught |
| **3.2 Authentication** | p.26-28 | | |
| B66 Expiry stops everybody at once | p.28 | 3-2 · h2 "หมดอายุวินาทีเดียว หยุดทั้งร้าน", quote | taught |
| B67 What the client checks (the name is ours) | p.28 | same h2 + run | taught |
| B69 A secret line to the wrong party | p.26 | 3-2 · h2 "ปิดการตรวจแล้วเหลืออะไร", paragraph 3 (client certificates, mTLS: paragraph 5) | taught |
| B74, B75 A bare key has no owner; contents of a certificate | p.26 | same h2, paragraphs 1-2 | taught |
| B76 Signature | p.26 | same h2, paragraph 4 + quiz 3 | taught |
| B72, B73 Climbing and checking; what the server sends | p.27-28 | 3-2 · h2 "ใบกลางที่หายไป" + figure, quiz 2 | taught |
| B70 Trusted store | p.27 | same h2, paragraphs 2 and 7 | taught |
| B71 CA, chain, root | p.26-27 | same h2, paragraphs 2-3 (why a middle certificate exists is ours) | taught |
| B68 Watch and renew automatically | p.28 | 3-2 · h2 "ครั้งหน้าใครจะรู้ก่อน 10:05" + code | taught |
| Figure 3.1 | p.27 | own figure of a chain with a missing middle | not redrawn |
| **3.3 Integrity** | p.28-29 | | |
| B54 Unreadable is not unchangeable | p.28 | 3-1 · h2 "เข้ารหัสแล้วก็ยังเป็น 24" + run | taught |
| B58, B59 Check value; damaged or changed, cannot tell | p.28 | 3-1 · h2 "ค่าตรวจที่คนกลางคิดใหม่เองไม่ได้" + run, table, quiz 1 | taught |
| B60 The rate a TCP checksum misses | p.28-29 | same h2, expander, counted for the shop's 4 GB | taught |
| **3.4 Handshake** | p.29 | | |
| B77 One or two round trips, order not fixed | p.29 | 3-2 · h2 "เปิดสายหนึ่งครั้ง ตอนนี้กี่เที่ยว" + figure | taught |
| B80 Certificate first, then data; client certificates | p.29 | 3-2 · h2 "หมดอายุวินาทีเดียว หยุดทั้งร้าน", paragraph 2 (checked before data goes out); client certificates in h2 "ปิดการตรวจแล้วเหลืออะไร" | taught |
| B78, B79 Shared secret, cipher suite | p.29 | 3-2 · h2 "เปิดสายหนึ่งครั้ง ตอนนี้กี่เที่ยว", two paragraphs after the figure; two parts of a suite named, key exchange and signatures taught in 3-1 and earlier in 3-2 | brief |
| B81 A new connection is never free | p.29 | same h2, last paragraph | brief |
| **Part I opening, teasers** | p.15 | | |
| B82, B83 DNS; APIs | p.15 | 3-2 · h2 "เช็กใบหนึ่งใบวันนี้", last paragraph | brief |

Ours, not in the book: all cases, code, runs and figures; why the check value needs a key; the person in the middle who exchanges keys with both; the name check; missing middle certificates; mTLS by name; the shrinking lifetime of certificates; TLS 1.3 details.
Sources opened: RFC 2104, 5280, 8446, 9525; CA/Browser Forum Baseline Requirements (table of dates, 6.3.2); letsencrypt.org/certificates; Python 3.13 docs, ssl; title page data of Stone and Partridge 2000 (the range of rates is also in its published abstract, checked by the book reviewer through OpenAlex); RFC 6066, RFC 9849; letsencrypt.org/certificates again for the offline root.
