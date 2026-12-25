# Coverage map · Understanding Distributed Systems · Chapter 21 "Microservices" (p.197-207)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds21/digest.md). Status: filled 2026-12-25 by the writer, corrected by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening** |  |  |  |
| B1 Parts of one program grow together | p.197 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B2 The wishes of the business do not end | p.197 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B3 One part harms another in one process | p.198 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B4 A small change releases the whole | p.198 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B5 Going back undoes others' work | p.198 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B6 Nobody knows the whole | p.197-198 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B7 The name microservices | p.199 | 21-1 · h2 "ร้านผลไม้เป็น service มาตั้งแต่ปีใหม่" | taught |
| B8 Services by job, released alone | p.198 | 21-1 · h2 "แก้ยี่สิบครั้ง ข้ามเส้นกี่ครั้ง" | taught |
| B9 Little outside, much inside | p.199 | 21-1 · h2 "ร้านผลไม้เป็น service มาตั้งแต่ปีใหม่" | taught |
| B10 Borders inside a process are easy to pass | p.198 | 21-1 · h2 "แยกแล้วแต่ยังติดกัน" | taught |
| B11 A service that does next to nothing | p.199 | 21-1 · h2 "ร้านผลไม้เป็น service มาตั้งแต่ปีใหม่" | taught |
| B12 One team owns and runs it | p.198 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B13 Own code, own calendar | p.199 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B14 Ways between people | p.198-199 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B15 Free choice of language | p.199 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B16 Less to read for the new one | p.199 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B17 Own store | p.199 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B18 Trying something new | p.199 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| **21.1 Caveats** |  |  |  |
| B19 Loose coupling | p.200 | 21-1 · h2 "แก้ยี่สิบครั้ง ข้ามเส้นกี่ครั้ง" | taught |
| B20 The cut is dear, pays with many teams | p.199 | 21-1 · h2 "ข้อดีของการแยกที่ร้านสองคนยังใช้ไม่ได้" | taught |
| B21 Three ties | p.200 | 21-1 · h2 "แยกแล้วแต่ยังติดกัน" | taught |
| B22 Distributed monolith | p.200 | 21-1 · h2 "แยกแล้วแต่ยังติดกัน" | taught |
| B23 The one program was never alone | p.200 | 21-1 · h2 "แยกแล้วแต่ยังติดกัน" | taught |
| B24 Calls over the network | p.200 | 21-1 · h2 "แยกแล้วแต่ยังติดกัน" | taught |
| B25 A certain sameness | p.200 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B26 Every team its own language | p.199-200 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B27 A comfortable way instead of a decree | p.200 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B28 Common code once per language | p.200 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B29 Automatic setup | p.200-201 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B30 Machines easy to get | p.200 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B31 One road for releases | p.201 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B32 Behaviour only under real load | p.201 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B33 Testing together is hard | p.201 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B34 Changes in two stores | p.201 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B35 Data in more than one place | p.201 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B36 Hunting a fault | p.201 | 21-1 · h2 "กระดาษก่อนโปรแกรมที่สองจะเปิด" | taught |
| B37 Clean parts inside one program | p.201 | 21-1 · h2 "ออกทีละตัว" | taught |
| B38 Begin with one program | p.201 | 21-1 · h2 "ออกทีละตัว" | taught |
| B39 One service at a time | p.201 | 21-1 · h2 "ออกทีละตัว" | taught |
| **21.2 API gateway** |  |  |  |
| B40 One screen, several requests | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| B41 Whom the customer's program talks to | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| B42 Public addresses live long | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| B43 Programs of others | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| B44 Outside knows the inside | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| B45 API gateway | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| B46 One more layer | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| **21.2.1 Core responsibilities** |  |  |  |
| B47 Inner address may change | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| B48 Routing table | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| B49 Right service | p.202 | 21-2 · h2 "โปรแกรมเก่าไม่รู้ว่าเราแยก" | taught |
| B50 Ask once | p.203 | 21-2 · h2 "หน้าเดียว สองคนตอบ" | taught |
| B51 Composition | p.203 | 21-2 · h2 "หน้าเดียว สองคนตอบ" | taught |
| B52 Each service its own data | p.203 | 21-2 · h2 "หน้าเดียว สองคนตอบ" | taught |
| B53 Parts that contradict | p.203-204 | 21-2 · h2 "ช่องไหนว่างได้" | taught |
| B54 More parts, more failures | p.203 | 21-2 · h2 "ช่องไหนว่างได้" | taught |
| B55 Not everybody needs the same | p.204 | 21-2 · h2 "สี่คนดูข้าวมื้อเดียวกัน" | taught |
| B56 Translation REST and gRPC | p.204 | 21-2 · h2 "สี่คนดูข้าวมื้อเดียวกัน" | taught |
| B57 An API for each kind of use | p.204 | 21-2 · h2 "สี่คนดูข้าวมื้อเดียวกัน" | taught |
| B58 Requests on phones | p.204 | 21-2 · h2 "สี่คนดูข้าวมื้อเดียวกัน" | taught |
| B59 The asker names the fields | p.204 | 21-2 · h2 "สี่คนดูข้าวมื้อเดียวกัน" | taught |
| B60 Schema and graph | p.204 | 21-2 · h2 "สี่คนดูข้าวมื้อเดียวกัน" | taught |
| B61 GraphQL | p.204 | 21-2 · h2 "สี่คนดูข้าวมื้อเดียวกัน" | taught |
| B62 Still an API | p.204 | 21-2 · h2 "สี่คนดูข้าวมื้อเดียวกัน" | taught |
| B63 Saves new APIs | p.204 | 21-2 · h2 "สี่คนดูข้าวมื้อเดียวกัน" | taught |
| **21.2.3 Caveats** |  |  |  |
| B64 Bears all traffic | p.207 | 21-2 · h2 "ประตูที่รู้มากขึ้นทุกเดือน" | taught |
| B65 One more thing to run | p.207 | 21-2 · h2 "ประตูที่รู้มากขึ้นทุกเดือน" | taught |
| B66 Inner change, work at the door | p.206-207 | 21-2 · h2 "ประตูที่รู้มากขึ้นทุกเดือน" | taught |
| B67 Build or rent | p.207 | 21-2 · h2 "ประตูที่รู้มากขึ้นทุกเดือน" | taught |
| B68 Worth it with many services | p.207 | 21-2 · h2 "ประตูที่รู้มากขึ้นทุกเดือน" | taught |
| **21.2.2 Cross-cutting concerns** |  |  |  |
| B69 Authorization | p.205 | 21-3 · h2 "โอ๊ตยืนหน้าตึก แล้วอ่านว่า "ไม่มีสิทธิ์"" | taught |
| B70 Authentication | p.205 | 21-3 · h2 "โอ๊ตยืนหน้าตึก แล้วอ่านว่า "ไม่มีสิทธิ์"" | taught |
| B71 Roles | p.205 | 21-3 · h2 "โอ๊ตยืนหน้าตึก แล้วอ่านว่า "ไม่มีสิทธิ์"" | taught |
| B72 Principal | p.205 | 21-3 · h2 "เมื่อคนที่เคาะประตูเป็นโปรแกรม" | taught |
| B73 HTTP forgets | p.205 | 21-3 · h2 "อีก 430 นาที" | taught |
| B74 Session | p.205 | 21-3 · h2 "อีก 430 นาที" | taught |
| B75 Cookie | p.205 | 21-3 · h2 "อีก 430 นาที" | taught |
| B76 Entry with a random number | p.205 | 21-3 · h2 "อีก 430 นาที" | taught |
| B77 Who and which roles in the entry | p.205 | 21-3 · h2 "อีก 430 นาที" | taught |
| B78 Common jobs at the door | p.204 | 21-3 · h2 "เมื่อคนที่เคาะประตูเป็นโปรแกรม" | taught |
| B79 Who are you, at the door | p.205 | 21-3 · h2 "โอ๊ตยืนหน้าตึก แล้วอ่านว่า "ไม่มีสิทธิ์"" | taught |
| B80 Whose job is it | p.205 | 21-3 · h2 "โอ๊ตยืนหน้าตึก แล้วอ่านว่า "ไม่มีสิทธิ์"" | taught |
| B81 May they, in each service | p.205 | 21-3 · h2 "โอ๊ตยืนหน้าตึก แล้วอ่านว่า "ไม่มีสิทธิ์"" | taught |
| B82 Cache and rate limits | p.204 | 21-3 · h2 "เมื่อคนที่เคาะประตูเป็นโปรแกรม" | taught |
| B83 Checking inside | p.206 | 21-3 · h2 "อีก 430 นาที" | taught |
| B84 Token handed on | p.206 | 21-3 · h2 "อีก 430 นาที" | taught |
| B85 Transparent token | p.206 | 21-3 · h2 "บัตรที่ไม่มีใครต้องถามใคร" | taught |
| B86 Opaque token | p.206 | 21-3 · h2 "อีก 430 นาที" | taught |
| B87 Two kinds of token | p.206 | 21-3 · h2 "อีก 430 นาที" | taught |
| B88 Signature and trust | p.206 | 21-3 · h2 "บัตรที่ไม่มีใครต้องถามใคร" | taught |
| B89 JWT | p.206 | 21-3 · h2 "บัตรที่ไม่มีใครต้องถามใคร" | taught |
| B90 Public APIs with keys | p.206 | 21-3 · h2 "เมื่อคนที่เคาะประตูเป็นโปรแกรม" | taught |
| B91 API key | p.206 | 21-3 · h2 "เมื่อคนที่เคาะประตูเป็นโปรแกรม" | taught |
| B92 Only the beginning, further book | p.206 | 21-3 · h2 "เมื่อคนที่เคาะประตูเป็นโปรแกรม" | taught |
