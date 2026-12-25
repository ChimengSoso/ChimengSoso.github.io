# Coverage map · Understanding Distributed Systems · Chapter 28 "Upstream resiliency" (p.261-271, summary p.273)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds27/digest.md). Status: filled by the writer, corrected by the fixer after the three readers, 2026-12-25. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **28 Upstream resiliency, opening and 28.1 Load shedding (p.261-262)** |  |  |  |
| B75 From those we call to those who call | p.261 | 28-1 · h2 "ยุ่งมาก แต่ตอบไม่ทัน" | taught |
| B61 Cannot choose how many come | p.261 | 28-1 · h2 "ยุ่งมาก แต่ตอบไม่ทัน" | taught |
| B60 The queue of the operating system | p.261 | 28-1 · h2 "คำว่าไม่ ก็มีราคา" | taught |
| B59 Something runs out first | p.261 | 28-1 · h2 "ยุ่งมาก แต่ตอบไม่ทัน" | taught |
| B58 Answers slower and slower | p.261 | 28-1 · h2 "ยุ่งมาก แต่ตอบไม่ทัน" | taught |
| B64 Refuse too much, finish the begun | p.261 | 28-1 · h2 "ใครรอได้" | taught |
| B63 Count what is under way | p.261-262 | 28-1 · h2 "ใครรอได้" | taught |
| B62 Load shedding, 503 | p.262 | 28-1 · h2 "ใครรอได้" | taught |
| B66 Less important first | p.262 | 28-1 · h2 "ใครรอได้" | taught |
| B65 Oldest first | p.262 | 28-1 · h2 "แล้วบอกเขาว่าอะไร" | taught |
| B68 A refusal is work | p.262 | 28-1 · h2 "คำว่าไม่ ก็มีราคา" | taught |
| B67 Refusing eats everything | p.262 | 28-1 · h2 "คำว่าไม่ ก็มีราคา" | taught |
| **28.2 Load leveling (p.262-263)** |  |  |  |
| B72 Only when nobody waits | p.262 | 28-1 · h2 "ข้อความขอบคุณ 1,500 ข้อความ" | taught |
| B71 A channel between | p.262 | 28-1 · h2 "ข้อความขอบคุณ 1,500 ข้อความ" | taught |
| B70 Load leveling | p.262 | 28-1 · h2 "ข้อความขอบคุณ 1,500 ข้อความ" | taught |
| B69 A pile that never ends | p.262 | 28-1 · h2 "ข้อความขอบคุณ 1,500 ข้อความ" | taught |
| B74 They only protect | p.262-263 | 28-1 · h2 "ข้อความขอบคุณ 1,500 ข้อความ" | taught |
| B73 Autoscaling | p.263 | 28-1 · h2 "ข้อความขอบคุณ 1,500 ข้อความ" | taught |
| **28.3 Rate-limiting, opening (p.263-265)** |  |  |  |
| B78 Rate limiting | p.263 | 28-2 · h2 "หนึ่งที่อยู่ ร้อยคน" | taught |
| B80 Requests or bytes | p.263 | 28-2 · h2 "บอกเขาด้วยว่าเพราะเขา" | taught |
| B79 Per user, key or address | p.263 | 28-2 · h2 "หนึ่งที่อยู่ ร้อยคน" | taught |
| B83 Average over the quota | p.263 | 28-2 · h2 "บอกเขาด้วยว่าเพราะเขา" | taught |
| B82 429 | p.263-264 | 28-2 · h2 "บอกเขาด้วยว่าเพราะเขา" | taught |
| B81 Say which quota and when | p.264 | 28-2 · h2 "บอกเขาด้วยว่าเพราะเขา" | taught |
| B77 A good client stops | p.264 | 28-2 · h2 "บอกเขาด้วยว่าเพราะเขา" | taught |
| B76 Clients that repeat by mistake | p.264 | 28-2 · h2 "หนึ่งที่อยู่ ร้อยคน" | taught |
| B100 A price list | p.264 | 28-2 · h2 "บอกเขาด้วยว่าเพราะเขา" | taught |
| B97 Nobody can force them | p.264 | 28-2 · h2 "ถ้าเขาตั้งใจล่ะ" | taught |
| B96 Refusing costs here too | p.264 | 28-2 · h2 "ถ้าเขาตั้งใจล่ะ" | taught |
| B95 Softens an attack only | p.264 | 28-2 · h2 "ถ้าเขาตั้งใจล่ะ" | taught |
| B99 Only size helps | p.264 | 28-2 · h2 "ถ้าเขาตั้งใจล่ะ" | taught |
| B98 Shared gateway | p.264 | 28-2 · h2 "ถ้าเขาตั้งใจล่ะ" | taught |
| B104 Shedding looks at one process | p.264 | 28-3 · h2 "ประตูซ้ายไม่รู้ว่าประตูขวาให้ไปแล้ว" | taught |
| B103 Sum over all instances | p.264-265 | 28-3 · h2 "ประตูซ้ายไม่รู้ว่าประตูขวาให้ไปแล้ว" | taught |
| B102 Somebody has to agree | p.265 | 28-3 · h2 "ตารางกลางหายไป" | taught |
| **28.3.1 Single-process implementation (p.265-267)** |  |  |  |
| B101 First one process, then several | p.265 | 28-3 · h2 "ประตูซ้ายไม่รู้ว่าประตูขวาให้ไปแล้ว" | taught |
| B86 A list per key | p.265 | 28-2 · h2 "หกสิบต่อนาที คือนาทีไหน" | taught |
| B85 Clear the old | p.265 | 28-2 · h2 "หกสิบต่อนาที คือนาทีไหน" | taught |
| B84 The list takes memory | p.265 | 28-2 · h2 "หกสิบต่อนาที คือนาทีไหน" | taught |
| B89 Buckets | p.265 | 28-2 · h2 "หกสิบต่อนาที คือนาทีไหน" | taught |
| B88 Arrival decides the piece | p.265 | 28-2 · h2 "หกสิบต่อนาที คือนาทีไหน" | taught |
| B87 Size stays the same | p.265 | 28-2 · h2 "จำแค่สองเลข" | taught |
| B91 Sliding window | p.265-266 | 28-2 · h2 "จำแค่สองเลข" | taught |
| B90 Weighted sum | p.266-267 | 28-2 · h2 "จำแค่สองเลข" | taught |
| B94 An approximation | p.267 | 28-2 · h2 "จำแค่สองเลข" | taught |
| B93 Older pieces go | p.267 | 28-2 · h2 "จำแค่สองเลข" | taught |
| B92 Two numbers | p.267 | 28-2 · h2 "จำแค่สองเลข" | taught |
| **28.3.2 Distributed implementation (p.267-269)** |  |  |  |
| B106 One's own counter is not enough | p.267-268 | 28-3 · h2 "ประตูซ้ายไม่รู้ว่าประตูขวาให้ไปแล้ว" | taught |
| B105 A shared store | p.268 | 28-3 · h2 "สองบานเขียนพร้อมกัน" | taught |
| B108 Two at once, one lost | p.268 | 28-3 · h2 "สองบานเขียนพร้อมกัน" | taught |
| B107 One transaction | p.268 | 28-3 · h2 "สองบานเขียนพร้อมกัน" | taught |
| B111 Store grows with the traffic | p.268 | 28-3 · h2 "สองบานเขียนพร้อมกัน" | taught |
| B110 All hangs on the store | p.268 | 28-3 · h2 "ตารางกลางหายไป" | taught |
| B109 Atomic increment, compare-and-swap | p.268 | 28-3 · h2 "สองบานเขียนพร้อมกัน" | taught |
| B113 Collect, then send | p.268 | 28-3 · h2 "เกินไปสี่สิบ แล้วยังไง" | taught |
| B112 Less exact, much cheaper | p.268 | 28-3 · h2 "เกินไปสี่สิบ แล้วยังไง" | taught |
| B116 The choice of CAP | p.268 | 28-3 · h2 "ตารางกลางหายไป" | taught |
| B115 Go on with the last numbers | p.268-269 | 28-3 · h2 "ตารางกลางหายไป" | taught |
| B114 Static stability | p.269 | 28-3 · h2 "ตารางกลางหายไป" | taught |
| **28.4 Constant work (p.269-271)** |  |  |  |
| B119 Multi-modal | p.269 | 28-4 · h2 "ช้าที่สุดในวันที่ต้องเร็วที่สุด" | taught |
| B118 Rare bugs, wrong picture | p.269 | 28-4 · h2 "ช้าที่สุดในวันที่ต้องเร็วที่สุด" | taught |
| B123 Few modes | p.269 | 28-4 · h2 "ให้มีแบบการทำงานกี่แบบ" | taught |
| B122 Simple stores in the data plane | p.269-270 | 28-4 · h2 "ให้มีแบบการทำงานกี่แบบ" | taught |
| B117 Slower when it matters | p.270 | 28-4 · h2 "ช้าที่สุดในวันที่ต้องเร็วที่สุด" | taught |
| B121 Worst day like the average | p.270 | 28-4 · h2 "ช้าที่สุดในวันที่ต้องเร็วที่สุด" | taught |
| B120 Constant work | p.270 | 28-4 · h2 "ช้าที่สุดในวันที่ต้องเร็วที่สุด" | taught |
| B138 Antifragile | p.270 | 28-4 · h2 "ให้มีแบบการทำงานกี่แบบ" | taught |
| B126 Quotas to every data plane | p.270 | 28-4 · h2 "แผ่นว่าง" | taught |
| B125 Work grows with changes | p.270 | 28-4 · h2 "แล้วส่งแค่ที่เปลี่ยนไม่ดีกว่าเหรอ" | taught |
| B124 One decision, a flood | p.270 | 28-4 · h2 "แล้วส่งแค่ที่เปลี่ยนไม่ดีกว่าเหรอ" | taught |
| B128 Write everything | p.270 | 28-4 · h2 "แผ่นว่าง" | taught |
| B127 Fetch the whole | p.270-271 | 28-4 · h2 "แผ่นว่าง" | taught |
| B130 Reserve empty places | p.271 | 28-4 · h2 "เลขบนผนัง" | taught |
| B129 Try it full beforehand | p.271 | 28-4 · h2 "เลขบนผนัง" | taught |
| B132 An upper bound | p.271 | 28-4 · h2 "เลขบนผนัง" | taught |
| B131 Fits cells | p.271 | 28-4 · h2 "เลขบนผนัง" | taught |
| B137 Predictable and simple | p.271 | 28-4 · h2 "แล้วส่งแค่ที่เปลี่ยนไม่ดีกว่าเหรอ" | taught |
| B135 The next file mends | p.271 | 28-4 · h2 "แผ่นว่าง" | taught |
| B134 Take back by the right file | p.271 | 28-4 · h2 "แผ่นว่าง" | taught |
| B133 Clever code for single changes | p.271 | 28-4 · h2 "แล้วส่งแค่ที่เปลี่ยนไม่ดีกว่าเหรอ" | taught |
| B136 Costs more, often pays | p.271 | 28-4 · h2 "แล้วส่งแค่ที่เปลี่ยนไม่ดีกว่าเหรอ" | taught |
| **Summary of Part IV (p.273)** |  |  |  |
| B140 More parts, more failures | p.273 | 28-4 · h2 "ภาคสี่ในตารางเดียว" | taught |
| B139 Cruel math | p.273 | 28-4 · h2 "ภาคสี่ในตารางเดียว" | taught |
| B142 Failures feared more | p.273 | 28-4 · h2 "ภาคสี่ในตารางเดียว" | taught |
| B141 Growth is quiet for a while | p.273 | 28-4 · h2 "ภาคสี่ในตารางเดียว" | taught |
| B144 No system without failure | p.273 | 28-4 · h2 "ภาคสี่ในตารางเดียว" | taught |
| B143 Make the area small | p.273 | 28-4 · h2 "ภาคสี่ในตารางเดียว" | taught |
