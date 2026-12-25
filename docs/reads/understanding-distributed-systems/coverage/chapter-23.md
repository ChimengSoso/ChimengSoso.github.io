# Coverage map · Understanding Distributed Systems · Chapter 23 "Messaging" (p.217-228)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds23/digest.md). Status: filled 2026-12-25 by the writer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening p.217-219** |  |  |  |
| B1 Work of minutes, the asker does not wait | p.217 | 23-1 · h2 "รอผล หรือรอแค่คำว่ารับแล้ว" | taught |
| B2 Something between that takes and keeps | p.217 | 23-1 · h2 "ตัวกลางที่แจกสำเนา" | taught |
| B3 Fire and forget loses work | p.217 | 23-1 · h2 "รอผล หรือรอแค่คำว่ารับแล้ว" | taught |
| B4 Receiver may be off | p.217-218 | 23-1 · h2 "รอผล หรือรอแค่คำว่ารับแล้ว" | taught |
| B5 A place to put things down | p.217 | 23-1 · h2 "รอผล หรือรอแค่คำว่ารับแล้ว" | taught |
| B6 Producer, consumer, channel | p.217 | 23-1 · h2 "ตัวกลางที่แจกสำเนา" | taught |
| B7 202 accepted | p.218 | 23-1 · h2 "รอผล หรือรอแค่คำว่ารับแล้ว" | taught |
| B8 Body | p.218 | 23-1 · h2 "เขียนอะไรลงในใบ" | taught |
| B9 Header | p.218 | 23-1 · h2 "เขียนอะไรลงในใบ" | taught |
| B10 Big things go to a file store | p.217-218 | 23-1 · h2 "เขียนอะไรลงในใบ" | taught |
| B11 Event | p.218 | 23-1 · h2 "เล่าให้ฟัง หรือสั่งให้ทำ" | taught |
| B12 Command | p.218 | 23-1 · h2 "เล่าให้ฟัง หรือสั่งให้ทำ" | taught |
| B13 Publish-subscribe | p.219 | 23-1 · h2 "ตัวกลางที่แจกสำเนา" | taught |
| B14 Point-to-point | p.219 | 23-1 · h2 "เล่าให้ฟัง หรือสั่งให้ทำ" | taught |
| B15 Many in, many out | p.219 | 23-1 · h2 "เล่าให้ฟัง หรือสั่งให้ทำ" | taught |
| B23 Adapters, part of the API | p.218 | 23-1 · h2 "เขียนอะไรลงในใบ" | taught |
| B24 Own speed | p.219 | 23-1 · h2 "ได้มา แล้วจ่ายไป" | taught |
| B25 Share the work, add one | p.219 | 23-2 · h2 "หยิบไปแล้ว แต่ยังอยู่บนราว" | taught |
| B26 Sending goes on | p.219 | 23-1 · h2 "รายเดียวเงียบ อีกสามรายรอด้วย" | taught |
| B27 One more stop | p.219 | 23-1 · h2 "ได้มา แล้วจ่ายไป" | taught |
| B28 The broker is a service too | p.219 | 23-1 · h2 "ได้มา แล้วจ่ายไป" | taught |
| B29 A give and take | p.219 | 23-1 · h2 "ได้มา แล้วจ่ายไป" | taught |
| B30 Removed only after success | p.218-219 | 23-2 · h2 "หยิบไปแล้ว แต่ยังอยู่บนราว" | taught |
| B82 Late although the work is quick | p.219 | 23-4 · h2 "ครบทุกใบ ช้าทุกใบ" | taught |
| B86 Batch: each later, all faster | p.219 | 23-4 · h2 "ลดงานค้าง โดยเลือกว่าจะยอมทิ้งอะไร" | taught |
| B87 Up to N at one request | p.219 | 23-4 · h2 "ลดงานค้าง โดยเลือกว่าจะยอมทิ้งอะไร" | taught |
| B88 One unit | p.219 | 23-4 · h2 "ลดงานค้าง โดยเลือกว่าจะยอมทิ้งอะไร" | taught |
| **"One-way", "Request-response", "Broadcast messaging" (no numbers) p.219-221** |  |  |  |
| B16 Broadcast | p.220 | 23-1 · h2 "เล่าให้ฟัง หรือสั่งให้ทำ" | taught |
| B17 One-way | p.220 | 23-1 · h2 "เล่าให้ฟัง หรือสั่งให้ทำ" | taught |
| B18 Broadcast tells a group | p.220 | 23-1 · h2 "เล่าให้ฟัง หรือสั่งให้ทำ" | taught |
| B19 Answer carries the number | p.220 | 23-1 · h2 "รอผล หรือรอแค่คำว่ารับแล้ว" | taught |
| B20 Question carries number and return address | p.220 | 23-1 · h2 "รอผล หรือรอแค่คำว่ารับแล้ว" | taught |
| B21 One shared channel, own for answers | p.220 | 23-1 · h2 "รอผล หรือรอแค่คำว่ารับแล้ว" | taught |
| B22 Asking through channels | p.220 | 23-1 · h2 "รอผล หรือรอแค่คำว่ารับแล้ว" | taught |
| **23.1 Guarantees p.221-223** |  |  |  |
| B31 Time runs out, visible again | p.223 | 23-2 · h2 "หยิบไปแล้ว แต่ยังอยู่บนราว" | taught |
| B32 Visibility timeout | p.223 | 23-2 · h2 "หยิบไปแล้ว แต่ยังอยู่บนราว" | taught |
| B33 SQS and Azure Queue Storage | p.223 | 23-2 · h2 "หยิบไปแล้ว แต่ยังอยู่บนราว" | taught |
| B34 Done, delete | p.223 | 23-2 · h2 "หยิบไปแล้ว แต่ยังอยู่บนราว" | taught |
| B39 Order not promised firmly | p.221 | 23-2 · h2 "42 หรือ 40" | taught |
| B40 One reader for each part | p.222 | 23-2 · h2 "42 หรือ 40" | taught |
| B41 Within one part it is easy | p.222 | 23-2 · h2 "42 หรือ 40" | taught |
| B42 The name competing consumers | p.222 | 23-2 · h2 "42 หรือ 40" | taught |
| B43 Parts and key | p.222 | 23-2 · h2 "42 หรือ 40" | taught |
| B44 Order across machines needs agreement | p.222 | 23-2 · h2 "42 หรือ 40" | taught |
| B45 Broker on several machines | p.221-222 | 23-2 · h2 "42 หรือ 40" | taught |
| B46 Simpler without the promise | p.222 | 23-2 · h2 "42 หรือ 40" | taught |
| B47 Brokers differ | p.221 | 23-2 · h2 "ราว กับสมุด" | taught |
| B48 Broker as a service of its own | p.221 | 23-1 · h2 "ตัวกลางที่แจกสำเนา" | taught |
| B49 Durability | p.222 | 23-2 · h2 "ราว กับสมุด" | taught |
| B50 Lost or twice | p.222 | 23-2 · h2 "ราว กับสมุด" | taught |
| B51 Limits | p.222 | 23-2 · h2 "ราว กับสมุด" | taught |
| B52 Several consumers | p.222 | 23-2 · h2 "ราว กับสมุด" | taught |
| B53 Standards | p.222 | 23-2 · h2 "ราว กับสมุด" | taught |
| B54 Latency | p.222 | 23-2 · h2 "ราว กับสมุด" | taught |
| B55 Assumed: at least once | p.223 | 23-2 · h2 "ราว กับสมุด" | taught |
| B56 Assumed: one taker, many in and out | p.223 | 23-2 · h2 "ราว กับสมุด" | taught |
| B57 Hot part | p.222 | 23-2 · h2 "42 หรือ 40" | taught |
| B58 Adding parts | p.222 | 23-2 · h2 "42 หรือ 40" | taught |
| **23.2 Exactly-once processing p.223** |  |  |  |
| B35 Do, then delete | p.223 | 23-2 · h2 "ลบตอนไหน" | taught |
| B36 Delete, then do | p.223 | 23-2 · h2 "ลบตอนไหน" | taught |
| B37 Looks like once | p.223 | 23-2 · h2 "ลบตอนไหน" | taught |
| B38 Exactly once does not exist | p.223 | 23-2 · h2 "ลบตอนไหน" | taught |
| **23.3 Failures p.224** |  |  |  |
| B59 Fails every time | p.224 | 23-3 · h2 "ใบที่กลับมาทุกนาที" | taught |
| B60 Ordinary failure cures itself | p.224 | 23-3 · h2 "ใบที่กลับมาทุกนาที" | taught |
| B63 Greatest number of tries | p.224 | 23-3 · h2 "นับถอยจาก 11:30" | taught |
| B64 The consumer counts | p.224 | 23-3 · h2 "ใบที่กลับมาทุกนาที" | taught |
| B65 The broker counts | p.224 | 23-3 · h2 "ใบที่กลับมาทุกนาที" | taught |
| B66 Dead letter channel | p.224 | 23-3 · h2 "ราวแดงต้องมีเสียง" | taught |
| B67 Deleting loses data | p.224 | 23-3 · h2 "ราวแดงต้องมีเสียง" | taught |
| B68 Repaired and put back | p.224 | 23-3 · h2 "ราวแดงต้องมีเสียง" | taught |
| B69 A person looks in peace | p.224 | 23-3 · h2 "ราวแดงต้องมีเสียง" | taught |
| B70 Kept, out of the way | p.224 | 23-3 · h2 "ราวแดงต้องมีเสียง" | taught |
| **23.4 Backlogs p.224-225** |  |  |  |
| B62 A small share takes the time | p.225 | 23-3 · h2 "นับถอยจาก 11:30" | taught |
| B75 Backlog | p.225 | 23-4 · h2 "ครบทุกใบ ช้าทุกใบ" | taught |
| B76 All well while out keeps up with in | p.224-225 | 23-4 · h2 "อีกกี่นาทีถึงจะหมด" | taught |
| B77 Producer goes on writing | p.224 | 23-4 · h2 "ครบทุกใบ ช้าทุกใบ" | taught |
| B78 Longer means dearer | p.225 | 23-4 · h2 "อีกกี่นาทีถึงจะหมด" | taught |
| B79 Two modes | p.225 | 23-4 · h2 "ครบทุกใบ ช้าทุกใบ" | taught |
| B80 Work takes longer | p.225 | 23-4 · h2 "ลดงานค้าง โดยเลือกว่าจะยอมทิ้งอะไร" | taught |
| B81 More senders | p.225 | 23-4 · h2 "ลดงานค้าง โดยเลือกว่าจะยอมทิ้งอะไร" | taught |
| B83 Time stamp | p.225 | 23-4 · h2 "ดูอายุของใบเก่าสุด" | taught |
| B84 Average wait | p.225 | 23-4 · h2 "ดูอายุของใบเก่าสุด" | taught |
| B85 Two clocks | p.225 | 23-4 · h2 "ดูอายุของใบเก่าสุด" | taught |
| **23.5 Fault isolation p.225-226** |  |  |  |
| B61 One sender's poisonous messages | p.225 | 23-3 · h2 "แยกราวให้คนที่ส่งใบเสียมาบ่อย" | taught |
| B71 Source on each message | p.226 | 23-3 · h2 "แยกราวให้คนที่ส่งใบเสียมาบ่อย" | taught |
| B72 Act before the tries are used up | p.225 | 23-3 · h2 "แยกราวให้คนที่ส่งใบเสียมาบ่อย" | taught |
| B73 Side channel read less often | p.226 | 23-3 · h2 "แยกราวให้คนที่ส่งใบเสียมาบ่อย" | taught |
| B74 One user to a low channel | p.226 | 23-3 · h2 "แยกราวให้คนที่ส่งใบเสียมาบ่อย" | taught |
| **Summary (of Part III) p.227-228** |  |  |  |
| B89 Replication | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B90 Partitioning | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B91 Functional decomposition | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B92 Good and bad sides known | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B93 Independent of each other | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B94 Somebody else is woken | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B95 A handful goes far | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B96 File store, key-value store, messages | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B97 Compute and load balancing | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B98 Names differ | p.227 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B99 Caches and CDN later | p.228 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
| B100 A starting set, an opinion | p.227-228 | 23-4 · h2 "อะไรที่ให้คนอื่นตื่นแทน" | taught |
