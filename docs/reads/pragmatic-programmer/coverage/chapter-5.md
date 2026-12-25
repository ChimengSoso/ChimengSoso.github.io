# Coverage map · The Pragmatic Programmer (20th Anniversary Edition) · Chapter 5 (opening + Topics 28-32)

This ebook has no printed page numbers: refs are `Topic N` plus the English section title. Titles and our own key points only, no book text.
Written 2026-12-23, changed after the panel on 2026-12-24. The writer never opened the book: every claim comes from `SCRATCH/pp6/digest.md`. All cases, code, numbers and figures are ours. "exp" = expander.

## 5-1 · Chapter opening + Topic 28 Decoupling, part 1
| Idea | Where | Status |
|---|---|---|
| 14 chapter frame, link to reversible decisions | opening (code that assumed one kind of cabinet; "แก้ง่าย" of chapter 2) | brief |
| 1 what coupling is | h2 "เปิดนับเอง" + figure (run) | taught |
| 2 it passes along | h2 "วันพฤหัส พื้นช่องกลายเป็นกรัม" (run; the file that breaks never names the board's maker), quiz 3 | taught |
| 3, 13 few ties, know only what is near | last paragraph (one class touched, two pages not opened) | brief |
| 4 symptoms seen without reading code | quiz 1 | quiz |
| 5 long access path | h2 "สองจุดเหมือนกัน", last paragraph; exp exercise | taught |
| 6 middle variables do not shorten it | h2 "วันพฤหัส..." last paragraph | taught |
| 7 Tell, Don't Ask (Tip 45) | h2 "ถามช่อง" (run), quiz 2 | taught |
| 8 where to stop | h2 "สองจุดเหมือนกัน" (nine methods written and removed) | taught |
| 9 Law of Demeter, and what the authors now reject | exp "แบงค์ไปเอาเลขหนึ่งจุดมาจากไหน" (the name only; its origin, its rules and what the authors reject are skipped) | brief |
| 10 one dot | h2 "สองจุดเหมือนกัน", same exp | taught |
| 11 exception for the standard library; outside parts are unstable | h2 "สองจุดเหมือนกัน", first two paragraphs | taught |
| 12 a row of functions is another matter | 5-5 h2 "ใบใหม่เขียนอีกแบบ" | taught there |

## 5-2 · Topic 28 Decoupling, part 2 (The Evils of Globalization)
| Idea | Where | Status |
|---|---|---|
| 1 global data as an unseen parameter | h2 "วงเล็บว่าง" + figure (run) | taught |
| 2 being sure that all users were found | h2 "27 บรรทัด" | taught |
| 3 felt first in the tests | opening (run), quiz 1, exp exercise; h2 "พรุ่งนี้ลองทำ" (how to choose the order with `unittest`, ours) | taught |
| 4 felt when a piece is carried away | h2 "ป้ายที่ลานจอดรถ" | taught |
| 5 reuse is not the goal, asking about it helps | same h2, one credited sentence after the failed start | brief |
| 6 singleton changes the name only | h2 "ห่อเป็น class แล้วยังได้ผลเดิม" (run), quiz 2 | taught |
| 7 methods are better, still one set of values | h2 "ของที่มีได้อันเดียวจริง ๆ" (clock answers 23:59 for everybody) | taught |
| 8 outside resources count too | same h2, quiz 3 | taught |
| 9 reach them through our own door (Tip 48) | same h2 (clock.py, midnight.py, run) | taught |
| 10 inheritance as another tie | h2 "พรุ่งนี้ลองทำ", last lines, points to the end of the chapter | brief |

## 5-3 · Topic 29 Juggling the Real World, part 1 (events, Finite State Machines)
| Idea | Where | Status |
|---|---|---|
| 1, 3 programs react to what happens; without a plan it tangles | h2 "เขียนได้สิบหก เกิดจริงห้า", the two lines that do not look at each other | brief |
| 2 event | same h2, last sentence, term box; a row read in turn is events too: 5-4 h2 "ปิดสี่ครั้งใน 0.61 วินาที" | taught |
| 4 state machine | h2 "แปดแถว" (one row read aloud, run) | taught |
| 5 one event, two meanings | h2 "เขียนได้สิบหก...", quiz 1 | taught |
| 6 the rules as data | h2 "แปดแถว"; two rows added in h2 "บรรทัดที่ไม่มีในตาราง" (run) | taught |
| 7 the event that is not in the table | h2 "บรรทัดที่ไม่มีในตาราง", quiz 2 | taught |
| 8 action on a move | h2 "แปดแถว" | taught |
| 9 other ways to build it | exp "ใส่ฟังก์ชันลงในตารางได้ไหม" (functions in place of words) | expander |
| 10 state kept in storage | h2 "บรรทัดที่ไม่มีในตาราง", quiz 3 | taught |
| 11 underused, thought too heavy | h2 "หนักไปไหม" (quote) | taught |
| 12 not the whole answer | last lines, picked up by 5-4 | brief |
| Exercise 19 | exp "ร้านซักผ้า" with our own task (run) | expander |
| Fact: Dave Thomas's weekly habit | left out on purpose, a personal remark | skipped |

## 5-4 · Topic 29, part 2 (Observer, Publish/Subscribe, Reactive Programming, Streams)
| Idea | Where | Status |
|---|---|---|
| 1 observer, little code | h2 "ไฟกับจอรอไม่ได้" (run) | taught |
| 2 its costs: must know the source, calls run in line | h2 "ไฟกับจอรอไม่ได้" (0.3 s, run), quiz 1 | taught |
| 3, 4 a named channel; readers added without touching the source | h2 "ป้ายถูกถอดปลั๊ก..." (run); เนย's second reader on Friday, last paragraph of the same h2 | taught |
| 5 use what the platform already offers | same h2 | brief |
| 6 nobody sees who listens | same h2 (renamed channel, run), quiz 3 | taught |
| 7, 13 the tools combine; which one when | exp "สี่เรื่อง ใช้อะไรดี" | taught |
| 8 reactive | exp "สี่เรื่อง ใช้อะไรดี", item 4, term box | expander |
| 9 stream as a collection | h2 "ปิดสี่ครั้งใน 0.61 วินาที" (run, two boxes; quote), quiz 2 | taught |
| 10 several sources, order of arrival | exp "ไลบรารีสำหรับ stream" | expander |
| 11 same code for stored and live events, time as a signal | h2 "ปิดสี่ครั้ง..." (tick); exp "ประตูจริงที่แถวยังไม่จบ" (live run) | taught |
| 12 events are everywhere | h2 "พรุ่งนี้ลองทำ" | brief |
| Exercise 20 | exp "สี่เรื่อง ใช้อะไรดี" with our own tasks | expander |
| Fact: React, Vue.js | left out, the authors say it ages fast | skipped |

## 5-5 · Topic 30 Transforming Programming, part 1
| Idea | Where | Status |
|---|---|---|
| 1 a program turns input into output | h2 "55 หรือ 67"; term transformation | taught |
| 2 commands joined by pipes | exp "เขียน report ให้เหลือบรรทัดเดียว" (one sentence, back to the April search) | expander |
| 3 start from the two ends | h2 "55 หรือ 67" (one credited sentence), quiz 2 | taught |
| 4 the shapes in between; a step may split again | same h2 (parcel 474135); h2 "พรุ่งนี้ลองทำ", last paragraph (a step added for the 67%) | taught |
| 5, 6 pipe operator; the language does not matter | exp "เขียน report ให้เหลือบรรทัดเดียว" | expander |
| 7 the code reads like the steps | h2 "ใบใหม่เขียนอีกแบบ" (พี่อ้อ reads report and points to the line) | brief |
| 8 against methods on one object | same h2 (the class Events had to be opened again), quiz 3 | taught |
| 9 pass values, do not hoard (Tip 50) | h2 "กดครั้งที่สอง" (run), quiz 1 | taught |
| 10 shapes still have to match | h2 "ใบใหม่เขียนอีกแบบ" (0%, run; types on pair, type checker) | taught |
| 11 any function with the right shape fits | same h2 (run, figure), quiz 3 | taught |
| 17 feels strange at first | h2 "พรุ่งนี้ลองทำ", last paragraph | brief |
| Exercise 21 | exp "ใครต้องจ่ายคืนใคร" with our own task (run) | expander |
| Exercise 23 | h2 "ใบใหม่เขียนอีกแบบ", dots against functions | taught |

## 5-6 · Topic 30, part 2 (what about error handling)
| Idea | Where | Status |
|---|---|---|
| 1 wrap the value | h2 "ใครรู้บ้าง" (quote) | taught |
| 2 other languages, one form for the whole row | exp "ภาษาอื่นเรียกห่อนี้ว่าอะไร" (Rust, source opened; one form for the whole row) | expander |
| 3 the reason reaches the end | h2 "ใครรู้บ้าง" (run of the old row), figure, quiz 1 | taught |
| 4 checks inside each step | exp "แบงค์ให้ทุกขั้นเช็กเอง" (inside.py, run: 4 each time) | expander |
| 5 a helper between the steps | h2 "คนส่งต่อ" (run) | taught |
| 6 hand over the function | h2 "วงเล็บที่เปิดประตู" (run), quiz 2 | taught |
| 7 the name bind | h2 "คนส่งต่อ", term box | taught |
| 8 price at the joins, simpler steps | h2 "วงเล็บที่เปิดประตู", last paragraph; exp "แบงค์ให้ทุกขั้นเช็กเอง" | taught |
| 9 empty is a decision of its own step | h2 "ไม่มี ไม่ได้แปลว่าพัง" (run), quiz 3 | taught |
| 10 a check is one more step | same h2, `this_site` (run) | taught |
| Exceptions | exp, marked as ours | expander |
| Exercise 22 | exp "เวลาเปิดร้าน" with our own task (run) | expander |

## 5-7 · Topic 31 Inheritance Tax, part 1
| Idea | Where | Status |
|---|---|---|
| 1 stop using it; the milder end | h2 "ของที่ติดมาด้วย", last paragraph (both ends in one credited sentence); Tip 51 as quote | brief |
| 2 two origins | the two languages are left out on purpose | skipped |
| 3 two reasons to inherit | h2 "ของที่ติดมาด้วย" (80 lines saved), h2 "ตู้แช่..." (kinds); exp | taught |
| 4 the child is tied to the parent | h2 "ไม่มีใครแตะไฟล์นี้"; h2 "พรุ่งนี้ลองทำ" (a test that compares names, ours) | taught |
| 5 a change of the parent reaches those who only use the child | same h2 (run, figure) | taught |
| 6 a private field can clash too | quiz 1 | taught |
| 7 a layer for each small difference | h2 "ตู้แช่ที่ตั้งกลางแจ้ง", quiz 3, exp exercise | taught |
| 8 one thing in several categories | same h2 (cold and outdoors) | taught |
| 9 several parents | 5-8 h2 "จดบันทึกเหมือนกันสองที่" | taught there |
| 10 all methods come along | h2 "ของที่ติดมาด้วย" (run), quiz 2 | taught |
| Facts: Alan Kay's note, years of Simula, the banana line | left out: not opened, or the authors' own picture | skipped |

## 5-8 · Topic 31, part 2 (The Alternatives Are Better)
| Idea | Where | Status |
|---|---|---|
| 1 ask what you wanted from the parent | h2 "ต่างกันแค่กลอน" (help me), h2 "กลอนที่ไม่มีสาย" (accept me); h2 "พรุ่งนี้ลองทำ" (who calls each name) | taught |
| 2 a promise without code | h2 "กลอนที่ไม่มีสาย" | taught |
| 3 many classes keep it, one class may keep several | h2 "กลอนที่ไม่มีสาย" (run with the fake lock; the technician's page uses the other method), figure, quiz 1 | taught |
| 4 delegation (Tip 53) | h2 "ต่างกันแค่กลอน" (run; three options as three parts, answers the eight kinds of 5-7), quiz 2 | taught |
| 5 outsiders see only what was chosen | same h2, printed names (run) | taught |
| 6 should the class know the service at all | same h2: only the technician's page asks for `restart` | brief |
| 7 mixins; classes without source | h2 "จดบันทึกเหมือนกันสองที่" (run; the maker's package that cannot be edited) | taught |
| 5-7 idea 9, several parents | same h2 (run of the clash) | taught |
| 8 a set of checks for each situation | h2 "จดบันทึกเหมือนกันสองที่" (last paragraph: a check of its own for the cabinet and for the desk), quiz 3 | brief |
| 9 frameworks that want a parent | h2 "พรุ่งนี้ลองทำ" (the complaint credited, the way round it ours) | brief |
| Choose by what you mean | h2 "จดบันทึกเหมือนกันสองที่", last sentence | brief |
| 10 Challenge | h2 "พรุ่งนี้ลองทำ", our own form; exp "จดหมายข่าว" with our own task (run) | taught |

## 5-9 · Topic 32 Configuration (closes the chapter)
| Idea | Where | Status |
|---|---|---|
| 1 keep values that change outside (Tip 55) | h2 "เลขเดียว สองร้อยไซต์" (run, figure) | taught |
| 2 how to recognise one | same h2, quiz 2 | taught |
| 3 the usual candidates | spread: h2 1, h2 "ประตู 45 หน้าเว็บ 20", exp exercise | taught |
| 4 file or table | h2 "เลขเดียว สองร้อยไซต์" (file), exp exercise (database against file) | taught |
| 5 one structure behind one function | h2 "ค่าตั้งก็พิมพ์ผิดได้" (run) | taught |
| 6 a service behind an API | h2 "ประตู 45 หน้าเว็บ 20" | taught |
| 7 several programs share; access; own screen | same h2 (the นิติ page said 20 while the door said 45), quiz 3; access: exp exercise | taught |
| 8 change while running | h2 "ค่าตั้งก็พิมพ์ผิดได้" + running.py | taught |
| 9 no rebuild | same h2, first paragraph (the number reaches the cabinet without the five steps) | brief |
| 10 each setting costs work | h2 "อีกสิบสี่ข้อ" | taught |
| 11 no setting to avoid a decision | same h2, quiz 1 | taught |
| 12 where the warning comes from | same h2, one sentence without the number | brief |
| 13 a program that adapts | h2 1, three layers (one program, 20 / 30 / 45) | brief |
| Ours: last known value, secrets (OWASP) | h2 "ประตู 45 หน้าเว็บ 20" (run: no net, bad value); exp | marked as ours |
