# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 21 "Decide What Matters"

No printed page numbers: refs are section numbers. Topics only, no book text. B numbers = ideas in the unit's digest.
Episodes: `chapter-21-1` (opening, 21.1 to 21.5). About 7 min.
Status: filled 2026-12-23 by the writer; updated 2026-12-23 after the book check, the second fix round and the depth check.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B1, B2, B4 One of the most important parts of design; build around it; many ideas come from it | บท 21 · เปิดบท | 21-1 · h2 "คำถามที่ค้างมาจากตู้เย็นวัคซีน", second and third paragraph | taught |
| B3 Bring out what counts, hide the rest | บท 21 · เปิดบท | 21-1 · h2 "คำถามที่ค้างมาจากตู้เย็นวัคซีน", first paragraph, link to 10-3 | reminder |
| B5, B6 Interfaces and names as samples | บท 21 · เปิดบท | interface: 21-1 · h2 "คำถามที่ค้างมาจากตู้เย็นวัคซีน", third paragraph, link to 4-1; names: h2 "เรื่องเดียวที่ตอบได้หลายคำถาม", last paragraph, link to 14-1 | reminder |
| B7 Speed as a sample | บท 21 · เปิดบท | 21-1 · h2 "คำถามที่ค้างมาจากตู้เย็นวัคซีน", second paragraph, link to 20-3 | reminder |
| B8, B9, B10 Demands from outside; mostly the designer decides; which part is concerned | Section 21.1 | 21-1 · h2 "โรงพยาบาลเขาเป็นคนกำหนดนะ" | taught |
| B11 Leverage, two shapes | Section 21.1 | 21-1 · h2 "เรื่องเดียวที่ตอบได้หลายคำถาม" + figure | taught |
| B12, B13 One general operation; the reason for the call does not count | Section 21.1 | same h2, paragraph on the record, link to 6-1 | reminder, taught on our case |
| B14 An invariant as leverage | Section 21.1 | same h2, paragraph on the rule for `give_medicine`, link to 13-2 | taught |
| B15, B17 Several candidates; design it twice | Section 21.1 | same h2, first paragraph, link to 11-1 | taught, reminder |
| B16 Exercise with a variable name | Section 21.1 | same h2, last paragraph, on the name `given_on` | brief |
| B18, B22 Hard with little experience; gets better bit by bit | Section 21.1 | 21-1 · h2 "ถ้าไม่รู้ว่าอะไรสำคัญ ก็เดาไว้ก่อน", fourth paragraph | taught |
| B19, B20, B21 Guess, build on it, look back whether right or wrong | Section 21.1 | same h2, quiz 3 | taught |
| B23, B24 As little as possible counts; fewer values asked for, or a default | Section 21.2 | 21-1 · h2 "เหลือสี่ช่อง กับยาที่อยู่ต้นหน้า" + quote; default: `copies=2`, second paragraph after the code | taught (real counts) |
| B25 What counts, in as few places as possible | Section 21.2 | same h2, paragraph on `given_on`; quiz 1 and 2 | taught |
| B26, B27, B28 Hidden inside, dealt with below, computed | Section 21.2 | below and computed: same h2, paragraph after the quote, links to 10-3, 8-1; inside: h3, last paragraph, link to 5-1 | reminder |
| B29, B34 Make it stand out; read backwards | Section 21.3 | 21-1 · h3 "ใบเก่าบอกว่าอะไรสำคัญ" | taught |
| B30, B31, B32 Place, coming back, middle | Section 21.3 | same h3, list; repetition against the red flag of 9-2 | taught |
| B33 Device drivers | Section 21.3 | same h3, first list item, link to 6-3 | brief |
| B35 The reverse for what does not count | Section 21.3 | same h3, last paragraph, on the line `printer.send` | taught, one point on our code |
| B36, B37, B38 Too much given weight, its cost and sign | Section 21.4 | 21-1 · h2 "หกช่องที่ไม่มีใครมีความเห็น", exercise | taught (counted) |
| B39 Java streams | Section 21.4 | 21-1 · h2 "หกช่องที่ไม่มีใครมีความเห็น", last paragraph, link to 4-3 | reminder |
| B40 Shallow classes from this mistake | Section 21.4 | same h2, second paragraph, link to 4-2 | taught |
| B41, B42, B43 Not noticed: hidden or missing; slower, unknown unknowns | Section 21.4 | 21-1 · h2 "ถามสองจอ ได้คนละคำตอบ", quiz 1 | taught |
| B44, B45 Technical writing | Section 21.5 | 21-1 · h2 "ใช้กับข้อความใน pull request" | taught on a pull request |
| B46, B47 The same in life | Section 21.5 | same h2, first paragraph | brief |
| B48, B49 Good taste | Section 21.5 | same h2, first paragraph | taught |
