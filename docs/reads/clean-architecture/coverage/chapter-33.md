# Coverage map · Clean Architecture · Chapter 33 "Case Study: Video Sales" (p.297-302)

Topics only, no book text. B numbers = ideas in the unit's digest. Episode: `chapter-33-1`.
Status: filled 2026-12-23 by the writer, corrected by the fixer (round 2) and the depth check. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1-B6 The product, its customers, the search for actors | p.298 | | skipped: his example; ours is the shop with three computers |
| B7, B9 Keep one actor's change away from the others | p.299 | 33-1 "ผ้านวมผืนละ 160 ไปถึงทุกเครื่อง" | taught, his aim said before our limit; actor as source of change points to 7-1 |
| B8 Every feature belongs to one actor | p.299 | same h2 | credited at his strength, limit added (ours, run) |
| B10 List left short on purpose | p.299 | | skipped: remark on his list |
| B11, B13 Abstract use case, seen early, not needed | p.300 | 33-1 "สองคนถามหาถุงที่ซักเสร็จ", gloss | taught by our case; tension with 16-1 named |
| B12 His sign for "abstract", UML | p.300 | | skipped: notation |
| B14, B15 Plan of parts cut by level and by actor at once | p.300 | 33-1 "ห่อเลือกทีหลังได้ ถ้าไฟล์แยกไว้ก่อน" | taught by `van_sheet.py`, a screen that belongs to one asker |
| B17 Shared piece as abstract classes | p.300 | | skipped: detail of his drawing |
| B16 Every part may become a file to deliver | p.300 | 33-1 "ห่อแบบไหน ถึงลงใหม่แค่เครื่องของโอม" | taught by a run |
| B18, B19, B22 Cut finely, keep the right to join | p.301-302 | 33-1 "ห่อเลือกทีหลังได้ ถ้าไฟล์แยกไว้ก่อน" | taught, main claim; yes and no explained (build / send) |
| B20 Let what changes alone go out alone | p.301 | 33-1 "ห่อแบบไหน ถึงลงใหม่แค่เครื่องของโอม", "ห่อเลือกทีหลังได้ ถ้าไฟล์แยกไว้ก่อน" | by the run and by the weeks when the van's sheet changes often |
| B21 His groupings | p.301 | 33-1 "ห่อเลือกทีหลังได้ ถ้าไฟล์แยกไว้ก่อน" | one sentence: all cut by level; the list is left out |
| B23 Calls from input to display | p.302 | | reminder only, taught in 22-1 |
| B24, B25 Calls one way, arrows the other; OCP | p.302 | 33-1 "ห่อเลือกทีหลังได้ ถ้าไฟล์แยกไว้ก่อน" | by `stamp_card.py` and `card.py`; OCP named, link to 8-1 |
| B26, B27 Two directions: by actor and by level | p.302 | 33-1 "ผ้านวมผืนละ 160 ไปถึงทุกเครื่อง" | taught, quoted |
| B28 Then delivery can be put together freely | p.302 | 33-1 "ห่อเลือกทีหลังได้ ถ้าไฟล์แยกไว้ก่อน" | taught; limit added: two parcels that need each other |

Ours: three computers, the wish for a name, the quilt price, the question who receives a parcel.
