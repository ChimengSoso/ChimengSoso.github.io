# Coverage map · Understanding Distributed Systems · Chapter 22 "Control planes and data planes" (p.209-215)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds21/digest.md). Status: filled 2026-12-25 by the writer, corrected by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening** |  |  |  |
| B93 The door grows with everything | p.209 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B94 Single point of failure | p.209 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B95 Old answer or no answer | p.209 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B96 The quiet side of the door | p.209 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B97 Data plane | p.210 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B98 Two services out of one | p.209 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B99 Control plane need not grow | p.210 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B100 Data plane fast and there | p.210 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B101 Right before always there | p.210 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B102 Work of the control plane | p.210 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B103 Several pairs | p.210 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B104 Seen before | p.210 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B105 Stops together | p.210 | 22-1 · h2 "แปดนาทีที่ไม่มีใครรับออเดอร์" | taught |
| B106 Built to live without | p.210 | 22-1 · h2 "หน้าร้านกับหลังร้าน" | taught |
| B107 Never better than the worst | p.211 | 22-1 · h2 "ยิ่งพึ่งของอื่น เวลาที่ใช้ได้ยิ่งน้อย" | taught |
| B108 Example sum (own numbers) | p.210-211 | 22-1 · h2 "ยิ่งพึ่งของอื่น เวลาที่ใช้ได้ยิ่งน้อย" | taught |
| B109 Shares multiply | p.210 | 22-1 · h2 "ยิ่งพึ่งของอื่น เวลาที่ใช้ได้ยิ่งน้อย" | taught |
| B110 Last settings | p.211 | 22-1 · h2 "ใช้รายการล่าสุดที่เคยได้" | taught |
| B111 Doing without it matters more | p.211 | 22-1 · h2 "ยิ่งพึ่งของอื่น เวลาที่ใช้ได้ยิ่งน้อย" | taught |
| B112 Static stability | p.211 | 22-1 · h2 "ใช้รายการล่าสุดที่เคยได้" | taught |
| **22.1 Scale imbalance** |  |  |  |
| B113 Very different size | p.211 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B114 All ask at once | p.211 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B115 Asking at regular times | p.211 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B116 Cannot start without the list | p.211 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B117 The many fall with it | p.211 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B118 Defences help for a while | p.211 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B119 Clumsy but holds | p.212 | 22-2 · h2 "เขียนทั้งแผ่นทุกสิบวินาที" | taught |
| B120 Whole list to a file store | p.212 | 22-2 · h2 "เขียนทั้งแผ่นทุกสิบวินาที" | taught |
| B121 Go on while the keeper is away | p.212 | 22-2 · h2 "เขียนทั้งแผ่นทุกสิบวินาที" | taught |
| B122 They no longer touch | p.212 | 22-2 · h2 "เขียนทั้งแผ่นทุกสิบวินาที" | taught |
| B123 News arrives later | p.212 | 22-2 · h2 "เขียนทั้งแผ่นทุกสิบวินาที" | taught |
| B124 CQRS in one clause | p.212 | 22-2 · h2 "เขียนทั้งแผ่นทุกสิบวินาที" | taught |
| B125 The sender sets the pace | p.212-213 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B126 Open line | p.212 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B127 Only the differences | p.213 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B128 Numbered changes | p.213 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B129 Too many open lines | p.213 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B130 File first, then changes | p.213 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B131 Start of all at once | p.213 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| **22.2 Control theory** |  |  |  |
| B132 Control theory | p.214 | 22-2 · h2 "หม้อหุงข้าวก็ดูผลของตัวเอง" | taught |
| B133 Second way of looking | p.214 | 22-2 · h2 "หม้อหุงข้าวก็ดูผลของตัวเอง" | taught |
| B134 Look, compare, act | p.214 | 22-2 · h2 "หม้อหุงข้าวก็ดูผลของตัวเอง" | taught |
| B135 Who is steered | p.214 | 22-2 · h2 "หม้อหุงข้าวก็ดูผลของตัวเอง" | taught |
| B136 The looking is forgotten | p.214 | 22-2 · h2 "หม้อหุงข้าวก็ดูผลของตัวเอง" | taught |
| B137 No guarantee | p.214 | 22-2 · h2 "เห็นแล้วทำอะไรต่อ" | taught |
| B138 Act, be it crudely | p.214 | 22-2 · h2 "เห็นแล้วทำอะไรต่อ" | taught |
| B139 The keeper of the chain | p.214 | 22-2 · h2 "เห็นแล้วทำอะไรต่อ" | taught |
| B140 Releases little by little | p.214-215 | 22-2 · h2 "เห็นแล้วทำอะไรต่อ" | taught |
| B141 Releases without looking | p.214 | 22-2 · h2 "เห็นแล้วทำอะไรต่อ" | taught |
| B142 Further book | p.215 | 22-2 · h2 "ถ้ามีคนอ่านเป็นพัน" | taught |
| B143 What is missing | p.215 | 22-2 · h2 "เห็นแล้วทำอะไรต่อ" | taught |
