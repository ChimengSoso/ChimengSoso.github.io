# Coverage map · Clean Architecture · Chapter 14 "Component Coupling" (p.111-132)

Topics only, no book text. B numbers = ideas in the unit's digest. Three episodes: `chapter-14-1`, `chapter-14-2`, `chapter-14-3`.
Status: filled 2026-12-23 by the writer, updated the same day by the fixer after the book check, by fixer 2 (round 2) and by the depth check. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1 Three principles about relations | p.111 | 14-1, 14-2, 14-3, one each | implied |
| B2 Pressures on the structure | p.111 | | skipped: general remark |
| B3 ADP | p.112 | 14-1 h2 "ลูกศรสองเส้นที่ไม่เคยเจอกัน", quote | taught |
| B4, B5 The morning after, many people on one code base | p.112 | 14-1 last h2, one credited sentence | brief |
| B6-B10 Two answers from telecoms, the weekly build | p.112-113 | 14-1 last h2, the price of joining once a week, beside daily joining (Fowler) | brief; the telecoms origin and the week told day by day left out |
| B11, B13, B15 Releases per team, own date, no circles | p.113-114 | 14-1 last h2, บีม chooses the day | brief |
| B12, B14 Numbered releases, joining in small portions | p.113 | | skipped: taught in 13-1 |
| B16 Nodes and edges | p.114 | 14-1 figure and gloss of DAG | implied |
| B17 DAG | p.114 | 14-1 h2 "โปรแกรมเปิดขึ้น ยังไม่แปลว่าไม่มีวง" | taught |
| B18, B20 Who is touched, what do I need | p.114-115 | 14-1 h2 "ใบเสร็จแก้บรรทัดเดียว ต้องรอใครบ้าง", quiz 2 | taught |
| B19, B21 The top one is free, order from the bottom | p.115 | 14-1, output of arrows.py | taught |
| B22, B23, B24 One wish closes the circle, outsiders pay, one big piece | p.115-116 | 14-1 h2 1 and 2 | taught |
| B25, B26 Small test drags much in | p.116 | 14-1 h2 2 | taught |
| B27 Trouble grows geometrically | p.116 | | skipped: no source for the growth |
| B28 No order; languages that read compiled files | p.117 | 14-1 h2 2 and 3 | order taught, Java left out; Python and Go added |
| B29, B30, B31 Always breakable, DIP, new component | p.117 | 14-1 h2 "ราคามาถึงป้ายได้ทางไหนอีก", quiz 3 | taught, with a third way of ours |
| B32, B33 The structure moves, keep watching | p.118 | 14-1 last h2; the check beside the tests | brief |
| B34, B36, B41 Not from above, a map for building | p.118-119 | 14-1 last h2 | taught |
| B35 Pieces mirror functions | p.118-119 | | skipped: folded into B36 |
| B37, B40 CCP, CRP and ADP arrive with growth | p.119 | 14-1 last h2, the shop had to wait for seven wishes and for บีม; CRP also on บีม's extra pieces | taught |
| B38, B39 Shield what is valuable | p.119 | 14-2 h2 "อะไรควรอยู่ข้างบน" | brief |
| B42, B46 SDP | p.120 | 14-2 h2 "ให้ของที่ขยับง่ายอยู่ข้างบน", quote | taught |
| B43, B63 Some parts should change | p.120, 123 | 14-2 h2 "อะไรควรอยู่ข้างบน" | taught |
| B44, B45, B65 Hard to change through others | p.120, 124 | 14-2 h2 "ประโยคเดียว มีคนอ่านสองกลุ่ม" | taught, own case |
| B47, B48, B49 Stable is not "seldom changed"; size and tangle | p.120-121 | 14-2 h2 "ขยับยาก ไม่ได้แปลว่าไม่ค่อยขยับ", with Champaign 2003 | taught |
| B50, B51, B52 Many lean on it, or nobody | p.121 | 14-2 h2 "ความสูงมาจากการนับไฟล์" | taught, both adjectives named |
| B53-B56, B60, B61 Fan-in, Fan-out, I, the two ends | p.122-123 | same h2, quiz 1 | taught, counted by files |
| B57 Worked example | p.122 | | skipped: the book's example; ours is laundry-money |
| B58, B59 Old names, where to count | p.122-123 | same h2 | brief |
| B62 I falls along every arrow | p.123 | 14-2 figure and the remark on circles | taught |
| B64 Drawn with the easy ones on top | p.123 | 14-2 figure | taught |
| B66, B67, B68 Agreement in a piece of its own | p.124-125 | 14-2 h2 "ความสูงมาจากการนับไฟล์", last two paragraphs; 14-3 h2 "หน้าเว็บรู้จักแต่ชั้นวาง" | taught |
| B69 None in Python | p.125-126 | 14-2 h2 "ความสูงมาจากการนับไฟล์", last paragraph; 14-3 h2 2 | taught with its limit (ABC) |
| B70, B74, B75 SAP | p.126-127 | 14-3 h2 "ขยับยากเท่ากัน แต่ต่อเติมได้ไม่เท่ากัน" | taught |
| B71, B72 Where the weighty decisions go | p.126 | B71: 14-2 h2 "อะไรควรอยู่ข้างบน", one credited sentence. B72: the closing paragraph of the same h2, solved in 14-3 h2 1 | brief |
| B73 OCP | p.126 | 14-3 h2 "หน้าเว็บรู้จักแต่ชั้นวาง" | taught, own run |
| B76 SDP and SAP as DIP for components | p.127 | 14-3 h2 "ขยับยากเท่ากัน แต่ต่อเติมได้ไม่เท่ากัน", shown on web.py | brief |
| B77, B78, B79 A as a share | p.127 | 14-3 h2 2 | taught, functions counted too |
| B80, B89, B90 Two good corners, main sequence | p.127-130 | 14-3 h2 "ยังขาดข้อตกลงอีกเท่าไหร่", own figure | taught |
| B81 Abstract and yet dependent | p.128 | 14-3 h2 "ยังขาดข้อตกลงอีกเท่าไหร่", one credited paragraph | brief |
| B82 Mark the bad places first | p.128 | | skipped: a step of the book's argument |
| B83, B87 The two bad corners | p.129 | same h2, last but one paragraph | brief |
| B84, B85 Database structure, String | p.129 | 14-3 h2 "ได้ 1.00 แล้วต้องรื้อไหม": the first named in one credited sentence; bag.py and price.py stand for the pair | brief |
| B86 Harmless if it does not change; third axis | p.129 | 14-3 h2 "ได้ 1.00 แล้วต้องรื้อไหม", quiz 3 | taught |
| B88 Forgotten agreements | p.129-130 | 14-3 h2 3; the 0 divided by 0 case in h2 5 | taught |
| B91 Best at the ends | p.130 | 14-3 h2 3, as his experience | brief |
| B92 D | p.130 | same h2, quiz 1 | taught |
| B93 Look again at what is far off | p.131 | 14-3 last paragraph but one | taught |
| B94, B95, B96 Mean, spread, D over releases | p.131-132 | 14-3 h2 5 | brief: eight pieces are too few |
| B97, B98 A pattern he chose, not a god | p.132 | 14-3 h2 "ทำให้เลขสวยโดยที่ร้านไม่ได้อะไร", quote | taught |

Ours, not in the book: arrows.py, count.py and the count of A by files and functions; the comparison of three ways out; Python and Go on circles; the number that stays silent (laundry-words); both ways of fooling D.
