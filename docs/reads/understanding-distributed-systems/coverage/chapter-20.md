# Coverage map · Understanding Distributed Systems · Chapter 20 "Caching" (p.191-196)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds19/digest.md). Status: filled 2026-12-25 by the writer, corrected by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening** |  |  |  |
| B96 DNS and CDN are caches | p.191 | 20-1 · h2 "ใครเป็นคนวิ่งไปหยิบ" | taught |
| B97 What a cache is | p.191 | 20-1 · h2 "จำไว้ในโปรแกรม" | taught |
| B98 When it pays | p.191 | 20-1 · h2 "จำไว้ในโปรแกรม" | taught |
| B99 Room | p.191 | 20-1 · h2 "ชั้นวางข้างเตา" | taught |
| B100 Repetition | p.191 | 20-1 · h2 "ชั้นวางข้างเตา" | taught |
| B101 Variety | p.191 | 20-1 · h2 "ชั้นวางข้างเตา" | taught |
| B102 A cache has a price | p.191 | 20-1 · h2 "ชั้นวางข้างเตา" | taught |
| B103 It may be lost at any time | p.191 | 20-1 · h2 "เล่นเป็น LRU" | taught |
| B104 Why the book began at the client | p.191 | 20-1 · h2 "ใครเป็นคนวิ่งไปหยิบ" | taught |
| B105 Nearer to the asker saves more | p.191 | 20-1 · h2 "ใครเป็นคนวิ่งไปหยิบ" | taught |
| **20.1 Policies** |  |  |  |
| B106 Inline cache | p.192 | 20-1 · h2 "ใครเป็นคนวิ่งไปหยิบ" | taught |
| B107 Side cache | p.192 | 20-1 · h2 "จำไว้ในโปรแกรม" | taught |
| B108 HTTP caches are inline | p.192 | 20-1 · h2 "ใครเป็นคนวิ่งไปหยิบ" | taught |
| B109 Looks like a key-value store | p.192 | 20-1 · h2 "จำไว้ในโปรแกรม" | taught |
| B110 LRU | p.192 | 20-1 · h2 "ชั้นวางข้างเตา" | taught |
| B111 Eviction policy and access | p.192 | 20-1 · h2 "ชั้นวางข้างเตา" | taught |
| B112 Full: something must go | p.192 | 20-1 · h2 "ชั้นวางข้างเตา" | taught |
| B113 Longer: more found, more wrong | p.192 | 20-1 · h2 "เลขเดียว เก่าได้ไม่เท่ากัน" | taught |
| B114 TTL | p.192 | 20-1 · h2 "ทำไมไม่ลบตอนที่มันเปลี่ยน" | taught |
| B115 One answer, many rows | p.193 | 20-1 · h2 "ทำไมไม่ลบตอนที่มันเปลี่ยน" | taught |
| B116 Invalidation is hard | p.193 | 20-1 · h2 "ทำไมไม่ลบตอนที่มันเปลี่ยน" | taught |
| B117 Old rather than error | p.192 | 20-1 · h2 "เลขเดียว เก่าได้ไม่เท่ากัน" | taught |
| B118 Expire lazily | p.192 | 20-1 · h2 "เลขเดียว เก่าได้ไม่เท่ากัน" | taught |
| **20.2 Local cache** |  |  |  |
| B119 Dictionary or RocksDB | p.193 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B120 Simplest: inside the program | p.193 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B121 Two programs, two values | p.194 | 20-2 · opening | taught |
| B122 Room does not add up | p.193 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B123 More programs, more fetches | p.194 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B124 The same things many times | p.193 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B125 Thundering herd | p.194 | 20-2 · h2 "ให้คนเดียวไปถาม" | taught |
| B126 After a restart | p.194 | 20-2 · h2 "ให้คนเดียวไปถาม" | taught |
| B127 Request coalescing | p.194 | 20-2 · h2 "ให้คนเดียวไปถาม" | taught |
| B128 Suddenly popular | p.194 | 20-2 · h2 "ให้คนเดียวไปถาม" | taught |
| **20.3 External cache** |  |  |  |
| B129 A service that costs work and money | p.194 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B130 External cache | p.194 | 20-2 · h2 "ความจำเดียวสำหรับทุกตัว" | taught |
| B131 Same value for all | p.194 | 20-2 · h2 "ความจำเดียวสำหรับทุกตัว" | taught |
| B132 Redis, Memcached | p.194 | 20-2 · h2 "ความจำเดียวสำหรับทุกตัว" | taught |
| B133 Fetches do not grow with programs | p.194 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B134 Redis: pieces and copies | p.194 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B135 It can grow | p.194 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B136 It must grow one day | p.195 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B137 The load moves there | p.195 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B138 Consistent hashing | p.195 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B139 Moved things are missing | p.195 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B140 Slower than memory | p.195 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B141 One more service to run | p.195 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
| B142 One failure pulls the next | p.195-196 | 20-2 · h2 "10:24 ความจำหายไปสองนาที" | taught |
| B143 Straight to the store | p.195 | 20-2 · h2 "10:24 ความจำหายไปสองนาที" | taught |
| **Closing remarks of the opening and of 20.3** |  |  |  |
| B144 The same without a failure | p.192 | 20-2 · h2 "10:24 ความจำหายไปสองนาที" | taught |
| B145 Slower is fine, down is not | p.192, 196 | 20-2 · h2 "10:24 ความจำหายไปสองนาที" | taught |
| B146 Could the store bear it alone | p.191-192, 196 | 20-2 · h2 "10:24 ความจำหายไปสองนาที" | taught |
| B147 Defence of the store | p.196 | 20-2 · h2 "ให้คนเดียวไปถาม" | taught |
| B148 Small cache in front of the shared one | p.196 | 20-2 · h2 "ถ้าของคุณต้องมีจริง" | taught |
