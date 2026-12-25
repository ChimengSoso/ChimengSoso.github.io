# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 7 "Different Layer, Different Abstraction"

No printed page numbers: refs are section numbers. Topics only, no book text. B numbers = ideas in the unit's digest.
Episodes: `chapter-7-1` (opening, 7.1, 7.4), `chapter-7-2` (7.2, 7.3), `chapter-7-3` (7.5, 7.6). About 4 / 3 / 3 min.
Status: filled 2026-12-22 by the writer, updated the same day by the fixer after the panel. Not built yet.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1, B2 Layers; follow one operation down | บท 7 · เปิดบท | 7-1 · h2 "เดินตามคำสั่งลงไปทีละชั้น" + figure, quote (B1 in the term popover) | taught |
| B4 TCP as layers | บท 7 · เปิดบท | 7-1 · same h2, expander, what the upper layer no longer worries about | expander |
| B3 File system as layers | บท 7 · เปิดบท | none | skipped: second example of the same point as B4; retelling it followed the book (copyright) |
| B5 Red flag: adjacent layers alike | บท 7 · เปิดบท | 7-1 · same h2, after the figure | taught |
| B6, B7, B8 Pass-through method, red flag, one trivial line | Section 7.1 | 7-1 · h2 "ห้าในแปดเมธอดแค่ส่งต่อ" + quiz 1 | taught |
| B9, B10 Shallower class; two classes tied | Section 7.1 | 7-1 · same h2 (8 methods, 5 forward; `quiet` added twice) + intro | taught |
| B11, B12, B13 Who is responsible; overlap; interface with the implementer | Section 7.1 | 7-1 · h2 "เรื่องกรงมีเจ้าของสองคน" (two docstrings) | taught |
| B14-B18 Goal and three fixes, combined | Section 7.1 | 7-1 · same h2 (move, call directly, merge) + quiz 2 | taught |
| 7.1 Student project: 13 of 15 methods; three classes to two | Section 7.1 | 7-1 · one line in each of the two h2 | brief |
| 7.1 The editor listing and Figure 7.1 | Section 7.1 | none | skipped: replaced by our own case (copyright) |
| B19-B22 Interface against storage | Section 7.4 | 7-1 · h2 "ในตู้เป็นขวด ในใบสั่งเป็นมิลลิลิตร" (nine lines written once for three screens; second bottle size, run) + quiz 3 | taught |
| B23, B26 Same signature is fine when each adds something | Section 7.2 | 7-2 · h2 "ตัวที่เลือกว่าใครควรรับ" + quiz 1 | taught |
| B24, B25 Dispatcher; web server | Section 7.2 | 7-2 · same h2 + figure, quiz 3 | taught |
| B27, B28, B29 Several implementations, disk drivers, side by side | Section 7.2 | 7-2 · h2 "สองตัวที่ไม่เคยเรียกกัน" + figure | taught |
| B30-B34 Decorator, Java streams, motive, shallow, overuse | Section 7.3 | 7-2 · h2 "ห่อสามชั้นเพื่องานสี่บรรทัด" + figure, quote | taught |
| B35 Into the class itself, three alternative conditions, buffering | Section 7.3 | 7-2 · h2 "แกะออกทีละชั้น" (signature: "most users want it" is enough; general-purpose and belongs-to-the-class through the Sms question); buffering opinion in "ห่อสามชั้นเพื่องานสี่บรรทัด" | taught |
| B36, B38 Into the use case; stand alone | Section 7.3 | 7-2 · same h2 (night rule; monthly count) | taught |
| B37 Into an existing decorator | Section 7.3 | 7-2 · h2 "ตัวห่อที่ควรเก็บไว้" + quiz 2 | taught |
| B39, B40 Wrapper around a fixed external interface; rare | Section 7.3 | 7-2 · same h2 | taught |
| 7.3 Window and scrollbar example | Section 7.3 | none | skipped: replaced by our own case (copyright) |
| B41, B42, B43 Pass-through variable and its cost | Section 7.5 | 7-3 · h2 "สี่คนถือ คนเดียวใช้" + figure | taught |
| B44 Hard to remove, every option has a price | Section 7.5 | 7-3 · h2 "สองทางแรก: global กับของที่ถืออยู่แล้ว", first line | brief |
| B45, B46 Shared object and its catch | Section 7.5 | 7-3 · same h2, second half (`practice` kept in `visit`, run) | taught |
| B47, B48 Global; two copies in one process | Section 7.5 | 7-3 · same h2 (two desks, run) + quiz 1; the book's remark that tests need two copies is in the context h2 | taught |
| B49-B52 Context, one per system, reference kept, constructors only | Section 7.5 | 7-3 · h2 "ทางที่สาม: หนึ่งก้อนต่อระบบหนึ่งชุด" + quiz 2 | taught |
| B53, B54, B55 New value, one place, tests | Section 7.5 | 7-3 · same h2, last two paragraphs | taught |
| B56, B57 Drawbacks, immutable, no better answer known | Section 7.5 | 7-3 · h2 "context ก็มีราคา" + quote, quiz 3 (a bag that anyone writes to) | taught |
| 7.5 Certificate example and Figure 7.2 | Section 7.5 | none | skipped: replaced by our own case (copyright) |
| B58, B59 Every piece must pay for itself | Section 7.6 | 7-3 · h2 "ก่อนปิดบทที่ 7" | taught |
