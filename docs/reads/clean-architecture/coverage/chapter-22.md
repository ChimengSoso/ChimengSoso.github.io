# Coverage map · Clean Architecture · Chapter 22 "The Clean Architecture" (p.202-209)

Topics only, no book text. B numbers = ideas in the unit's digest. Episodes: `chapter-22-1`, `chapter-22-2`.
Status: filled 2026-12-23 by the writer, updated the same day by the fixer after the book check and again after round 2 and the depth check. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1 Several proposals over the decades | p.202 | 22-1 h2 "เครดิตของภาพนี้" | brief |
| B2, B3, B4, B10 Three ancestors, his attempt to combine them | p.202 | same h2, with a correction on "all by layers" | taught, last in the episode |
| B5, B7, B8, B9 What such a system does not depend on | p.202 | not given as a list: shown by the heading case and the four wishes in 22-1 | through the case |
| B6 Rules tested alone | p.202 | 22-1 h2 "ไฟล์เดียวจบก็ได้ ทำไมต้องเจ็ด" | brief |
| B11, B12, B13, B14, B15 Rings, the rule, names, formats (framework made ones too), purpose | p.203-204 | 22-1 h2 "เอาไฟล์ใหม่มาเรียงเป็นวง" | taught, quoted |
| B16, B18 Innermost ring | p.204 | 22-1 h2 "เอาไฟล์ใหม่มาเรียงเป็นวง" (what stands there) and "สี่คำขอ ไปตกที่ไฟล์ไหน" (no single job owns it) | taught |
| B17 Form is free | p.204 | taught in 20-1, linked from 22-1 | not repeated |
| B19, B22 What must not reach the inside | p.204 | 22-1, heading case and wishes; his examples left out | through the case |
| B20, B21, B23 Use cases | p.204 | same two h2 | taught |
| B24, B28, B29 Adapters; outermost ring | p.205 | same two h2; how a library counts: 22-1 h2 "เรื่องที่กฎนี้ไม่ได้ห้าม" (our reading, with a run) | taught, with the English name of the outer ring |
| B30, B31 Number free, direction fixed | p.205-206 | 22-1 h2 "ร้านเล็กแบบนี้ ต้องมีสี่วงไหม" and figure | taught; fewer than four is marked as ours; "more general toward the middle" is with B11 |
| B32, B33, B34, B35 Calls against arrows | p.206 | 22-2 h2 "สั่งให้จอขึ้น โดยไม่รู้จักจอ"; mistake "who calls whom" in 22-1 | taught |
| B36, B37, B38, B39 What crosses and in whose form | p.207 | 22-2 h2 "โทรครบทั้งสามคนได้ยังไง" and "ปุ่ม y หนึ่งครั้ง เปลี่ยนหน้าตาไปกี่รอบ" | taught, quoted |
| B25, B26, B27 MVC, SQL, foreign services | p.205 | 22-2 h2 "งานของคนแปล" (SQL; view and controller, model in the term card of presenter); foreign services: one sentence there, quiz 3, and 23-1 | taught |
| B40, B41, B42 Walk through a web program | p.207-208 | | skipped: his example; ours is one entry followed through the files. The agreement on the way in (input port) is named in 22-2 h2 "สั่งให้จอขึ้น โดยไม่รู้จักจอ", with our reason for leaving it out |
| B43, B44 Presenter and view | p.208 | 22-2 h2 "งานของคนแปล" | brief, more in 23-1 |
| B45 All arrows inward | p.208 | 22-2, paragraph under the figure | taught |
| B46 Not hard, spares trouble | p.209 | 22-1 h2 "ไฟล์เดียวจบก็ได้ ทำไมต้องเจ็ด" | taught as opinion |
| B47 Testable, parts exchanged | p.209 | testable: 22-1 h2 "ไฟล์เดียวจบก็ได้ ทำไมต้องเจ็ด"; exchange: 22-2 h2 "งานของคนแปล" | taught with limits |

Ours: what each ring may import from Python, whose line is wrapped between rings 1, 2 and 3, things found in pockets, the word check and its limits, the ring table, four wishes, raw rows with "N", returning the answer, the question whether storage may return an entity, the views of David Heinemeier Hansson (2014) and Martin Fowler (2004), Palermo's onion architecture (2008).
