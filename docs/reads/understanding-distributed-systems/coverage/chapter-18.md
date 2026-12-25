# Coverage map · Understanding Distributed Systems · Chapter 18 "Network load balancing" (p.169-179)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds18/digest.md). Status: filled 2026-12-25 by the writer, corrected by the fixer the same day. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening** | p.169-171 |  |  |
| B1 Programs without state of their own | p.169 | 18-1 · h2 "ทับทิมล็อกอินทุกครั้งที่กด" | taught |
| B2 Several copies, a load balancer in front | p.169 | 18-1 · opening | taught |
| B3 Machines come and go unseen | p.170 | 18-1 · opening | taught |
| B4 One address for clients | p.170 | 18-1 · opening | taught |
| B5 Scaling out | p.169 | 18-1 · opening | taught |
| B6 Condition: what stands behind must grow too | p.169 | 18-1 · h2 "เครื่องที่สี่ช่วยเรื่องไหน" | taught |
| B7 Double capacity on paper | p.169 | 18-1 · h2 "เครื่องที่สี่ช่วยเรื่องไหน" | taught |
| B8 One machine has an end | p.169 | 18-1 · h2 "เครื่องที่สี่ช่วยเรื่องไหน" | taught |
| B9 Load already moved to files and copies | p.169 | 18-1 · h2 "เครื่องที่สี่ช่วยเรื่องไหน" | taught |
| B10 State left to ready-made services | p.169-170 | 18-1 · h2 "ทับทิมล็อกอินทุกครั้งที่กด" | taught |
| B11 Why stores are harder to copy | p.169 | 18-1 · h2 "ทับทิมล็อกอินทุกครั้งที่กด" | taught |
| B27 Two machines of 99% | p.170 | 18-2 · h2 "แปดตัวเก้าบนกระดาษ" | taught |
| B28 Multiplying the times out of service | p.170 | 18-2 · h2 "แปดตัวเก้าบนกระดาษ" | taught |
| B29 Two readings of availability | p.170 | 18-2 · h2 "แปดตัวเก้าบนกระดาษ" | taught |
| B30 Nines add up if independent | p.170 | 18-2 · h2 "แปดตัวเก้าบนกระดาษ" | taught |
| B31 A sick machine can be left out | p.170 | 18-2 · h2 "แปดตัวเก้าบนกระดาษ" | taught |
| B32 Work of a lost machine falls on the rest | p.170-171 | 18-2 · h2 "แปดตัวเก้าบนกระดาษ" | taught |
| B33 Removal takes time | p.170 | 18-2 · h2 "แปดตัวเก้าบนกระดาษ" | taught |
| **Load balancing** | p.171 |  |  |
| B18 Ways of choosing | p.171 | 18-1 · h2 "กระดานเหนือโต๊ะตักข้าว" | taught |
| B19 Chance against old load numbers | p.171 | 18-1 · h2 "กระดานเหนือโต๊ะตักข้าว" | taught |
| B20 Load numbers are kept for a while | p.171 | 18-1 · h2 "กระดานเหนือโต๊ะตักข้าว" | taught |
| B21 An address that tells the load | p.171 | 18-1 · h2 "กระดานเหนือโต๊ะตักข้าว" | taught |
| B22 Swinging back and forth | p.171 | 18-1 · h2 "กระดานเหนือโต๊ะตักข้าว" | taught |
| B23 Odd effects of old numbers | p.171 | 18-1 · h2 "กระดานเหนือโต๊ะตักข้าว" | taught |
| B24 Going by load is harder than it sounds | p.171 | 18-1 · h2 "กระดานเหนือโต๊ะตักข้าว" | taught |
| B25 Does well in practice | p.171 | 18-1 · h2 "กระดานเหนือโต๊ะตักข้าว" | taught |
| B26 Two at random, the less busy one | p.171 | 18-1 · h2 "กระดานเหนือโต๊ะตักข้าว" | taught |
| **Service discovery** | p.171-172 |  |  |
| B12 A file of addresses | p.172 | 18-1 · h2 "ใครอยู่ในรายชื่อ" | taught |
| B13 Service discovery | p.172 | 18-1 · h2 "ใครอยู่ในรายชื่อ" | taught |
| B14 Registering with an end date | p.172 | 18-1 · h2 "ใครอยู่ในรายชื่อ" | taught |
| B15 Where the list is kept | p.172 | 18-1 · h2 "ใครอยู่ในรายชื่อ" | taught |
| B16 Autoscaling | p.172 | 18-1 · h2 "ใครอยู่ในรายชื่อ" | taught |
| B17 Leaving the list | p.172 | 18-1 · h2 "ใครอยู่ในรายชื่อ" | taught |
| **Health checks** | p.172-174 |  |  |
| B34 Signs met along the way, 503 | p.172 | 18-2 · h2 "เครื่องที่ว่างที่สุดคือเครื่องที่พัง" | taught |
| B35 Passive checks | p.172 | 18-2 · h2 "เครื่องที่ว่างที่สุดคือเครื่องที่พัง" | taught |
| B36 Two kinds of checks | p.172 | 18-2 · h2 "เครื่องที่ว่างที่สุดคือเครื่องที่พัง" | taught |
| B37 Job of a health check | p.172 | 18-2 · h2 "สี่เครื่องไม่พร้อมพร้อมกัน" | taught |
| B38 Answers of a check | p.172 | 18-2 · h2 "สี่เครื่องไม่พร้อมพร้อมกัน" | taught |
| B39 Active checks, health address | p.172 | 18-2 · h2 "สี่เครื่องไม่พร้อมพร้อมกัน" | taught |
| B40 Own values against limits | p.173 | 18-2 · h2 "สี่เครื่องไม่พร้อมพร้อมกัน" | taught |
| B41 Always answering 200 | p.173 | 18-2 · h2 "เครื่องที่ว่างที่สุดคือเครื่องที่พัง" | taught |
| B42 Load balancer that ignores a mass failure | p.173 | 18-2 · h2 "สี่เครื่องไม่พร้อมพร้อมกัน" | taught |
| B43 Empty list | p.173 | 18-2 · h2 "สี่เครื่องไม่พร้อมพร้อมกัน" | taught |
| B44 All fail at one moment | p.173 | 18-2 · h2 "สี่เครื่องไม่พร้อมพร้อมกัน" | taught |
| B45 Left out without being ill | p.173 | 18-2 · h2 "บอกลาก่อน แล้วค่อยปิด" | taught |
| B46 Draining | p.173 | 18-2 · h2 "บอกลาก่อน แล้วค่อยปิด" | taught |
| B47 Rolling update | p.173 | 18-2 · h2 "บอกลาก่อน แล้วค่อยปิด" | taught |
| B48 Restart instead of repair code | p.173 | 18-2 · h2 "ครึ่งดีครึ่งพัง ให้เริ่มใหม่" | taught |
| B49 Slowly eaten up memory | p.173 | 18-2 · h2 "ครึ่งดีครึ่งพัง ให้เริ่มใหม่" | taught |
| B50 Watchdog | p.174 | 18-2 · h2 "ครึ่งดีครึ่งพัง ให้เริ่มใหม่" | taught |
| B51 Self-healing buys time | p.173-174 | 18-2 · h2 "ครึ่งดีครึ่งพัง ให้เริ่มใหม่" | taught |
| B52 Gray failures | p.174 | 18-2 · h2 "ครึ่งดีครึ่งพัง ให้เริ่มใหม่" | taught |
| B53 Bug in the watchdog | p.174 | 18-2 · h2 "ครึ่งดีครึ่งพัง ให้เริ่มใหม่" | taught |
| **18.1 DNS load balancing** | p.174-175 |  |  |
| B54 DNS does not know who is down | p.174 | 18-4 · h2 "ชื่อเดียว สองที่อยู่" | taught |
| B55 Several addresses under one name | p.174 | 18-4 · h2 "ชื่อเดียว สองที่อยู่" | taught |
| B56 Use for data centres in regions | p.175 | 18-4 · h2 "ชื่อเดียว สองที่อยู่" | taught |
| B57 Copies of a DNS answer live on | p.174-175 | 18-4 · h2 "ชื่อเดียว สองที่อยู่" | taught |
| B83 Everything goes through it | p.174 | 18-4 · h2 "ลืมนับประตู" | taught |
| B86 Ready-made ones | p.174 | 18-4 · h2 "ที่อยู่เดียว แต่มีหลายเครื่อง" | taught |
| **18.2 Transport layer load balancing** | p.175-178 |  |  |
| B58 Virtual address (VIP) | p.176 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B59 Works on TCP | p.175 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B60 Server chosen per connection | p.176 | 18-3 · h2 "นับสาย หรือนับคำขอ" | taught |
| B61 Group of servers behind an address | p.176 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B62 Address on network cards | p.175-176 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B63 Hashing connections | p.176 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B64 Four numbers of a connection | p.176 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B65 Direct server return | p.176 | 18-3 · h2 "ไม่อ่าน แล้วได้อะไร" | taught |
| B66 Rewriting addresses | p.176 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B67 Leaving out a silent server | p.176 | 18-3 · h2 "ไม่อ่าน แล้วได้อะไร" | taught |
| B68 What needs HTTP or TLS | p.178 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B69 Speed and its price | p.178 | 18-3 · h2 "ไม่อ่าน แล้วได้อะไร" | taught |
| B85 Rented ones | p.177-178 | 18-4 · h2 "ที่อยู่เดียว แต่มีหลายเครื่อง" | taught |
| B87 Several announce one address | p.177 | 18-4 · h2 "ที่อยู่เดียว แต่มีหลายเครื่อง" | taught |
| B88 Ordinary machines and two routing tricks | p.176-177 | 18-4 · h2 "ที่อยู่เดียว แต่มีหลายเครื่อง" | taught |
| B89 ECMP | p.177 | 18-4 · h2 "ที่อยู่เดียว แต่มีหลายเครื่อง" | taught |
| B90 Anycast | p.177 | 18-4 · h2 "ที่อยู่เดียว แต่มีหลายเครื่อง" | taught |
| **18.3 Application layer load balancing** | p.178-179 |  |  |
| B70 Two TCP connections | p.178 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B71 Reads and passes on | p.178 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B72 Reverse proxy | p.178 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B73 HTTP/2, unequal connections | p.178 | 18-3 · h2 "นับสาย หรือนับคำขอ" | taught |
| B74 Requests of one connection spread | p.178 | 18-3 · h2 "นับสาย หรือนับคำขอ" | taught |
| B75 Cookie and hashing | p.178 | 18-3 · h2 "ให้คนเดิมไปเครื่องเดิม" | taught |
| B76 Sticky session | p.178 | 18-3 · h2 "ให้คนเดิมไปเครื่องเดิม" | taught |
| B77 Unequal visits | p.179 | 18-3 · h2 "ให้คนเดิมไปเครื่องเดิม" | taught |
| B78 State in memory for a visit | p.178-179 | 18-3 · h2 "ให้คนเดิมไปเครื่องเดิม" | taught |
| B79 TLS and limiting by headers | p.178 | 18-3 · h2 "อ่านแค่หน้าซอง หรือแกะอ่าน" | taught |
| B80 Can do more, takes less | p.179 | 18-3 · h2 "ไม่อ่าน แล้วได้อะไร" | taught |
| B81 One behind the other | p.179 | 18-3 · h2 "ไม่อ่าน แล้วได้อะไร" | taught |
| B82 SYN flood | p.179 | 18-3 · h2 "ไม่อ่าน แล้วได้อะไร" | taught |
| B84 Down means all down | p.179 | 18-4 · h2 "ลืมนับประตู" | taught |
| B91 Does what a reading one does, beside the client | p.179 | 18-4 · h2 "หรือให้ทุกโปรแกรมมีประตูของตัวเอง" | taught |
| B92 Sidecar for inside clients | p.179 | 18-4 · h2 "หรือให้ทุกโปรแกรมมีประตูของตัวเอง" | taught |
| B93 Service mesh | p.179 | 18-4 · h2 "หรือให้ทุกโปรแกรมมีประตูของตัวเอง" | taught |
| B94 Limits, identity, measuring | p.179 | 18-4 · h2 "หรือให้ทุกโปรแกรมมีประตูของตัวเอง" | taught |
| B95 No machine in the middle | p.179 | 18-4 · h2 "หรือให้ทุกโปรแกรมมีประตูของตัวเอง" | taught |
| B96 Programs used (2022) | p.179 | 18-4 · h2 "หรือให้ทุกโปรแกรมมีประตูของตัวเอง" | taught |
| B97 Control plane, complexity | p.179 | 18-4 · h2 "หรือให้ทุกโปรแกรมมีประตูของตัวเอง" | taught |

Ours, not in the book: rqlite forwarding and why a fourth voter does not help (18-1), age of load numbers simulated (18-1), what to ask in a check (18-2), order of closing (18-2), requests against connections counted (18-3), browsers trying the next address (18-4), why a fast failing machine gets more than its share and what counting errors leaves over (18-2).
Corrected against the sources: 503 (18-2, RFC 9110), ECMP and BGP "weight" (18-4, RFC 2992, Maglev, RFC 4271, Cisco). Said more exactly without naming a mistake: 18-1 two choices with old numbers, 18-2 availability by time or by request, 18-3 consistent hashing keeps most connections, L4 with TLS, address rewriting (NAT) and what direct return uses instead, 18-4 uses of DNS balancing, mesh without sidecars.
No exercises, no numbered figures left out: Fig 18.1 and 18.2 are not redrawn; own figures instead. p.180 is blank.
