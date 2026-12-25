# Coverage map · Understanding Distributed Systems · Chapter 5 "APIs" (p.35-49) and the summary of Part I (p.51)

Topics only, no book text. B numbers = ideas in the unit's digest. Episodes: `chapter-5-1` (p.35-37), `5-2` (5.1, p.37-39), `5-3` (5.2-5.4, p.39-43, REST from the chapter's opening), `5-4` (5.5-5.6, p.43-46), `5-5` (5.7, p.46-49, and p.51).
Status: filled 2026-12-24 by the writer, updated by the fixer the same day. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening of the chapter** | p.35-37 | | |
| B25, B26 Request-response; both must be up | p.35-36 | 5-1 · h2 "ต้องได้คำตอบเดี๋ยวนี้ไหม", paragraph 1, table | taught |
| B28, B29 Through a broker, and when that fits | p.35 | same h2, paragraphs 2-3 | taught (chapter 23 goes deeper) |
| B27 Two families: direct and indirect | p.35 | same h2, paragraph 4 | taught |
| B30, B31 A waiting thread; synchronous | p.36 | 5-1 · h2 "ระหว่างรอ ใครยืนเฉย", paragraphs 1-2 | taught |
| B32, B33 async/await, callback, asynchronous | p.36 | same h2, code, run, paragraph after it (Go in the expander, from Effective Go) | taught |
| B37 Serialization, no tie to one language | p.36 | 5-1 · h2 "ออเดอร์เดียวกัน 33 ไบต์ กับ 64 ไบต์", paragraph 1 | taught |
| B35, B34 Text and binary formats | p.36 | same h2, .proto and figure first, then JSON, measured bytes | taught (speed not measured, said so) |
| B36 What the format decides | p.36 | same h2, last paragraph | taught |
| B38, B39, B40 HTTP outside, gRPC inside | p.36-37 | 5-1 · h2 "ใครจะเป็นคนเรียก" | taught |
| B41 Looks like a function call | p.36, p.51 | 5-1 · h2 "บรรทัดที่หน้าตาเหมือนกัน", quote | taught |
| B42 Server adapter and API | p.35 | same h2, last paragraph | brief (taught in 1-1) |
| **REST and stateless** | p.37-38 | | |
| B75 Stateless | p.37-38 | 5-3 · h2 "คำขอที่พกทุกอย่างมาเอง", paragraphs 1-2 | taught |
| B76 May a response be cached | p.37 | same h2, paragraph 3 | brief (chapter 14) |
| B77 REST, RESTful | p.37 | same h2, paragraph 4 | taught |
| **5.1 HTTP** | p.37-39 | | |
| B46, B47 One after another; connection stays open | p.38 | 5-2 · h2 "ใครอยู่ข้างหน้า" | taught |
| B43, B44, B45 Readable text; parts of a message; TCP, HTTPS | p.37-39 | 5-2 · h2 "เปิดดูของที่วิ่งในสาย", raw messages of our run | taught |
| B48, B49 Several connections; pipelining | p.38-39 | 5-2 · h2 "สองทางออกที่คนลองกันก่อน", run, quote | taught |
| B50, B51 Streams; binary | p.39 | 5-2 · h2 "ถ้าทุกชิ้นบอกได้ว่าเป็นของใคร", paragraph 1, figure | taught |
| B52, B54, B53 A lost packet in HTTP/2 and HTTP/3 | p.39 | same h2, after the figure; table in the next h2; quiz 1-2 | taught |
| B55 Share of sites on HTTP/2 | p.39 | same h2, expander, with the 2024 count | brief |
| **5.2 Resources** | p.39-41 | | |
| B69, B70, B71, B72, B73 URL, resource, nesting, endpoint, parts | p.40-41 | 5-3 · h2 "อ่านที่อยู่ให้ออก", figure, paragraphs 1, 2 and 4 (resource already in the h2 before) | taught |
| B74 Representation | p.40 | same h2, paragraph 3 | brief |
| **5.3 Request methods** | p.41-42 | | |
| B65 Safe | p.41 | 5-3 · h2 "ลิงก์ที่ปิดรอบเอง", paragraphs 2-3 + quiz 2 | taught |
| B68, B67 Verb and noun; the four methods | p.41 | same h2, table (from what a second sending does), quote | taught |
| B64, B66 Idempotent; which method is what | p.41-42 | same h2, after the table | taught |
| **5.4 Status codes** | p.42-43 | | |
| B57, B56, B58 Server's fault, kinds, caller's fault | p.42-43 | 5-3 · h2 "รหัสเดียวที่สั่งผิด" | taught |
| B59, B60, B62, B63 Single codes | p.42-43 | 5-3 · h2 "รอ แก้ หรือไปขอสิทธิ์", table + quiz 1, 3 | taught |
| B61 Upstream and downstream | p.43 | same h2, after the table | taught |
| **5.5 OpenAPI** | p.43-45 | | |
| B87, B89, B88 OpenAPI, what is generated, IDL (from what the shop wants from the file) | p.44-45 | 5-4 · h2 "เขียนข้อตกลงไว้ให้คนกับเครื่องอ่าน" | taught |
| B90 The thin adapter | p.43 | same h2, one paragraph | brief |
| **5.6 Evolution** | p.45-46 | | |
| B78 A changed message | p.46 | 5-4 · h2 "สคริปต์เก่าเจอคำตอบใหม่", run | taught |
| B79, B80, B81 A changed endpoint; two places; clients that are not yours | p.45-46 | 5-4 · h2 "ฝั่งขาเข้าก็พังได้" | taught |
| B84, B83, B85, B86 Keep old clients working; versions; practical | p.45-46 | 5-4 · h2 "เพิ่มได้ อย่าแก้ของเดิม", quote | taught |
| B82 Other formats | p.46 | same h2, expander, run with protoc | brief |
| **5.7 Idempotency** | p.46-49 | | |
| B94, B91, B92, B93 Harmless by nature; creating; repeating; not knowing | p.46-47 | 5-5 · h2 "เอา 12 กับ เพิ่มอีก 3" | taught |
| B99, B97, B96 The key; client or server side | p.47 | 5-5 · h2 "ใครรู้ว่าเป็นใบเดิม" + quiz 1 | taught |
| B98, B103, B101, B100 Store it; one transaction; crash between; atomic | p.47-48 | 5-5 · h2 "สองบรรทัดที่ต้องไปด้วยกัน", code, table, figure + quiz 2 | taught |
| B107, B106, B104, B105, B95 The answer to a repeat | p.48-49 | 5-5 · h2 "10:31 กดซ้ำ ควรได้คำตอบอะไร", run + quiz 3 | taught |
| B108 Keys can be cleared | p.47 | same h2, paragraph before the last | taught |
| B102 Work that reaches another service | p.48 | 5-5 · h2 "จอครัวไม่ได้อยู่ใน transaction" | brief (chapter 13) |
| **Summary of Part I** | p.51 | | |
| B109, B110, B111 The call that is not made | p.51 | 5-5 · h2 "คำถามที่ไม่ต้องถาม", quote | taught |
| Figures and tables of the book | p.35-49 | own figures and tables only | not redrawn |

Ours, not in the book: the shop's cases and all runs; asynchronous is not indirect; 501, 429, 408, 409, 504 and Retry-After; 5xx does not mean "not done"; PUT replaces, PATCH, 308; the steps for retiring a field, unknown fields, reused Protobuf numbers, silent change of meaning; one key per intention; two requests at once; what PRIMARY KEY does without a transaction; same key with other content; the round's date in the request; a refusal is not stored; whose key it is; a changed order after a timeout; how long keys are kept; the kitchen screen; what stays open (another phone, slip printed twice, lost disk).
Not run, said on the page: the way the kitchen screen catches up. The crash test kills the program, not the machine.
Sources opened: RFC 5789, 6585, 8259, 9000, 9110, 9111, 9112, 9113, 9114; Web Almanac 2024 (HTTP); Fielding 2000 chapter 5; nginx upstream; OpenAPI 3.2.1; protobuf.dev proto3 guide; gRPC over HTTP/2 and gRPC-Web; Effective Go; Stripe "Idempotent requests"; AWS Builders' Library on idempotent APIs; SQLite (transactions, autoincrement); Python sqlite3; PostgreSQL "Index Uniqueness Checks"; Microsoft Learn "gRPC-Web in ASP.NET Core".
