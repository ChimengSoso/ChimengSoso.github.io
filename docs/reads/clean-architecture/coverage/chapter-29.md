# Coverage map · Clean Architecture · Chapter 29 "Clean Embedded Architecture" by James Grenning (p.255-273)

Topics only, no book text. B numbers = ideas in the unit's digest. Episodes: `chapter-29-1`, `chapter-29-2`.
Status: filled 2026-12-23 by the writer, revised the same day by the fixer after the book check, then by round 2 (cold reader, editor, depth). Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1 Schmidt's sentence | p.256 | | skipped: old address is a 404, and its thought (what lies below changes) comes with B7 in the case of the new printer |
| B2, B7, B8 Firmware by what it leans on and how hard it is to change | p.256-257 | 29-1 "เฟิร์มแวร์ที่เขียนด้วย Python" | taught, main claim, both halves |
| B3 Wishes and hardware both move on | p.256 | 29-1 "เครื่องพิมพ์ไม่เคยเปลี่ยนสักครั้ง" | brief, by the case |
| B4, B5 Ruined from within by dependencies | p.256 | 29-1 "เครื่องพิมพ์ไม่เคยเปลี่ยนสักครั้ง" | brief |
| B6 Usual definitions, called wrong or obsolete | p.256-257 | 29-1 "เฟิร์มแวร์ที่เขียนด้วย Python", gloss | brief, at Grenning's strength |
| B9 Less firmware, more software; disappointed that so much is written | p.257 | 29-1 same h2 | taught, quoted |
| B10 People outside embedded write it too | p.257 | 29-1 same h2 | taught by a run (a rule with SQL inside), Android in one clause |
| B12 Rules mixed with technology: only the old code can tell them | p.257 | 29-1 "ถ้าร้านเขียนป้ายด้วยมือ" | brief, credited, story left out |
| B11, B13 A blurred line; a reader of messages shut in with the wire code | p.257-258 | 29-1 "ที่บ้านรันไม่ถึงใบแรก", "ถ้าร้านเขียนป้ายด้วยมือ" | by our case: the bag rule shut in `stick_all`; the two stories themselves are left out |
| B14 The structure must do it | p.258 | 29-1 "ถ้าร้านเขียนป้ายด้วยมือ" | taught by the case |
| B15, B17, B19, B20 It runs, and there it stops; a disservice to product and employer | p.258-259 | 29-1 "ยืนข้างเครื่องแล้วดูเสร็จ" | taught |
| B16 Beck's three steps | p.258 | 29-1 same h2 | brief, credited |
| B18 Brooks, throw one away | p.259 | | skipped: Brooks took it back later |
| B21, B23 One file holding several concerns | p.259-261 | 29-1 exercise (which `if` still means something without the device) | brief, in our way; the listing itself skipped |
| B22 The sign, and the exception | p.261 | 29-1 "เครื่องพิมพ์ไม่เคยเปลี่ยนสักครั้ง" | brief |
| B24, B25, B26 Special troubles, yet the principles hold | p.261 | 29-1 "ที่บ้านรันไม่ถึงใบแรก" | brief, credited; one trouble named |
| B27 Target-hardware bottleneck | p.261 | 29-1 "ที่บ้านรันไม่ถึงใบแรก" | taught by a run |
| B28, B41 Testable without the device | p.262, 265 | 29-1 "ถ้าร้านเขียนป้ายด้วยมือ" | taught by a run |
| B29, B30 The lowest layer will change | p.262 | 29-1 "เฟิร์มแวร์ที่เขียนด้วย Python" | brief |
| B31 Decide who may know the device | p.262 | 29-1 "ถ้าร้านเขียนป้ายด้วยมือ" | taught |
| B32, B33 Mixed code resists small changes, also without new hardware | p.262-263 | 29-1 "เครื่องพิมพ์ไม่เคยเปลี่ยนสักครั้ง" | taught by the case, credited |
| B34, B35 The line between software and firmware, and its name, HAL | p.263-264 | 29-2 "ร้านไม่ได้อยากรู้ว่าตอนนี้เลขอะไร", gloss | taught; the sides of the shop's files marked as ours |
| B36, B37, B38 Worded for whoever stands above | p.264 | 29-2 same h2 | taught, main claim, quoted |
| B39 No fixed number of layers | p.264 | 29-2 "ต้องมีกี่ชั้น" | brief |
| B40 Wiring stays below | p.264 | 29-2 "ตาชั่งตัวที่สามกับคำว่า else" | brief, by the cable |
| B42, B49 Words of one compiler; no trying away from the device | p.265, 269 | 29-2 "แค่บอกชนิดก็ผูกแล้ว" | brief |
| B47 The small greeting function | p.267-268 | | skipped: listing in C, its point is B42 |
| B43, B44, B45 The maker's package, its type names, standard names first | p.265-267 | 29-2 "แค่บอกชนิดก็ผูกแล้ว" | taught by a run |
| B46, B48, B50 Registers and PAL, and what can be tried above it | p.267, 269 | 29-2 "ต้องมีกี่ชั้น"; B48 also "แค่บอกชนิดก็ผูกแล้ว" | taught by a run |
| B51 On a bare chip a HAL may do | p.269 | 29-2 "ต้องมีกี่ชั้น" | brief |
| B53 Why one may have to leave a system | p.269 | 29-2 "รอห้าวินาทีทุกครั้งที่รันเทสต์" | brief, credited |
| B58 A shared shape for programs | p.271 | 29-2 "ต้องมีกี่ชั้น" | one clause, by `save_whole` |
| B52, B54, B55, B59 The system as a detail, OSAL | p.269-271 | 29-2 "รอห้าวินาทีทุกครั้งที่รันเทสต์" | taught by two runs; tension with chapter 11 named |
| B56 One new layer or many changes | p.271 | 29-2 "ต้องมีกี่ชั้น" | taught in one sentence, by `save_whole` |
| B57 Fear of bloat | p.271 | 29-2 "ต้องมีกี่ชั้น" | brief |
| B60, B61, B64 Interfaces, stand-ins and tests inside a layer | p.271-272 | 29-2 "ต้องมีกี่ชั้น" | taught: why a stand-in fits, by `send` on a false wire |
| B62, B63 What may stand in the agreement | p.272 | 29-2 "แค่บอกชนิดก็ผูกแล้ว" | taught |
| B65, B66, B67 Conditions on the kind of device, DRY, choice at start | p.272 | 29-2 "ตาชั่งตัวที่สามกับคำว่า else" | taught by a run, way out credited |
| B68, B69 Closing | p.273 | 29-1 "ที่บ้านรันไม่ถึงใบแรก" | brief: what it gives a web developer |
| Opening of Part VI | p.275 | | belongs to chapter 30 |

Ours: the roll that ends, the late-answering wire, the swinging bag, three scales, the type hint, the test that waits, rename against replace, when to stop, the passage on AI-written code. Opened by the digest agent: Python docs for `os.rename`, `os.replace`, `TYPE_CHECKING`.
