# Coverage map · The Pragmatic Programmer (20th Anniversary Edition) · Chapter 4 (opening + Topics 23-27)

This ebook has no printed page numbers: refs are `Topic N` plus the English section title. Titles and our own key points only, no book text.
Written 2026-12-23. The writer never opened the book: every claim comes from `SCRATCH/pp5/digest.md`. All cases, code, numbers and figures are ours. "exp" = expander.

## Chapter opening
| Idea | Where | Status |
|---|---|---|
| 13 no software is perfect (Tip 36) | 4-1 h2 "สัญญาหลวมไปก็จับอะไรไม่ได้" | taught |
| 14 protect the code from ourselves too; preview of the chapter | same h2 (writer of the bug = writer of the check); no preview of the chapter | brief |

## 4-1 · Topic 23 Design by Contract, part 1
| Idea | Where | Status |
|---|---|---|
| 1 two sides, each believes the other checks | h2 "สองช่องที่ลองก่อน" + figure, quiz 1 | taught |
| 2, 3 precondition, postcondition, it must end | postcondition and "must end" (the loose cable): h2 "สามบรรทัดเหนือฟังก์ชัน"; precondition: h2 "ถ้าลุงชัยพิมพ์ A9" | taught |
| 4 one side failing releases the other | h2 "ถ้าลุงชัยพิมพ์ A9" (run: without the check A9 opens B1) | taught |
| 5 broken contract = bug, reaction agreed before | h2 "สัญญาหลวมไปก็จับอะไรไม่ได้" (run) | taught |
| 6 not for what people type | h2 "ถ้าลุงชัยพิมพ์ A9" | taught |
| 7 who runs the check | h2 "สัญญาหลวมไปก็จับอะไรไม่ได้" | taught |
| 8 Bertrand Meyer, Eiffel; a program does what it claims, no less | h2 "สามบรรทัดเหนือฟังก์ชัน", term box; the promise that says too little in h2 "สัญญาหลวมไปก็จับอะไรไม่ได้" + quiz 2 | brief |
| 9 lazy code | h2 "ถ้าลุงชัยพิมพ์ A9" | brief |
| 10 write first, above all what is not promised; coincidence | h2 "สามบรรทัดเหนือฟังก์ชัน", "สองช่องที่ลองก่อน", quiz 3 | taught |
| 11 comments and tests are enough to begin | h2 "พรุ่งนี้ลองทำ" | brief |
| 12 Clojure, Elixir guard clauses | exp "ภาษาที่ช่วยเรื่องนี้ให้" (Elixir; Clojure in the term box) | expander |
| Exercises 14, 15 | exp with our own tasks (two contacts; four weekly reports) | expander |

## 4-2 · Topic 23, part 2
| Idea | Where | Status |
|---|---|---|
| 1 invariant belongs to no single function | h2 "กฎที่ไม่มีฟังก์ชันไหนเฝ้า" (run) + figure | taught |
| 2 off for a moment inside | quiz 1; h2 "ของออกจากช่องได้กี่ทาง" (the order of two lines decides whether there is a gap, run) | taught |
| 3 nobody else writes to its parts (Tip 37) | same h2 | taught |
| 4 about state, not classes | h2 "กฎที่ไม่มีฟังก์ชันไหนเฝ้า", after the listing; term box | brief |
| 5, 6 semantic invariant against policy | h2 "ห้าประโยคของพี่อ้อ", quiz 3 | taught |
| 7 make it known; comes from the requirements, a promise to every user | same h2 (the error text of the check; what every resident believes we promised) | brief |
| 8 what assertions cannot do | h2 "ของออกจากช่องได้กี่ทาง" (calling by hand, inheritance); exp "กองกลางไปเที่ยว" (old values); quiz 2 (inheritance); 4-3 (libraries); 4-4 (switched off) | taught |
| 9 tests and contracts | h2 "เทสต์ 340 ตัว..."; one guard instead of many: h2 "ของออกจากช่องได้กี่ทาง" | taught |
| 10 agents that negotiate | exp "โปรแกรมที่ต่อรองกันเอง" | expander |
| 11 Challenge: why it is rare | h2 "พรุ่งนี้ลองทำ" (a line you cannot finish) | brief |

## 4-3 · Topic 24 Dead Programs Tell No Lies + "DBC and Crashing Early"
| Idea | Where | Status |
|---|---|---|
| 1, 2 the picture is wrong, stop; going on does more harm | h2 "บรรทัดเดียวที่พูดถึงเรื่องอื่น" (run) + figure | taught |
| 3 stopping there makes it cheap to find (Tip 38) | h2 "คำสั่งเพี้ยนสองอัน จบไม่เหมือนกัน", quiz 1; NaN in exp | taught |
| 4 a library notices first | same h2 | brief |
| 5 an error is information | h2 "บรรทัดเดียวที่พูดถึงเรื่องอื่น" | taught |
| 6 last branch of a `match` | h2 "คำสั่งที่ตู้ไม่รู้จัก" (run) | taught |
| 7 is it the code we think | same h2 | taught |
| 8 catching by name: noise, and a list that goes out of date | h2 "คำสั่งเพี้ยนสองอัน จบไม่เหมือนกัน" (run) | taught |
| 9 supervisors, Erlang, Elixir | h2 "ตู้ดับทั้งคืนไม่ได้" (run), quiz 2 | taught |
| 10 tidy up before leaving | same h2, quiz 3 | taught |

## 4-4 · Topic 25 Assertive Programming
| Idea | Where | Status |
|---|---|---|
| 1, 2 "of course" becomes a check (Tip 39) | opening table, h2 "สี่ประโยค สี่คำตอบ", quiz 1 | taught |
| 3 not for what will happen | same h2, "พรุ่งนี้ลองทำ" | taught |
| 4 a failed check may be caught; the handler must not use the broken data | h2 "คำเดียวว่า AssertionError" (run) | taught |
| 5 side effects, Heisenbug | h2 "โปรแกรมเดียวกัน สองคำตอบ" (run), quiz 2; the side remark on loops is skipped | taught |
| 6 leave them on | opening and row 3 of the table (real riders), h2 "-O ในบรรทัดเปิดเครื่อง" (the same 200 commands with and without `-O`; `PYTHONOPTIMIZE` does the same, ours) | taught |
| 7 two lines of defence | same h2 (run of 200 commands) + figure | taught |
| 8 switch off only the slow one | quiz 3 | taught |
| 9 report the data around it | h2 "คำเดียวว่า AssertionError" | taught |
| Exercise 16 | exp with five sentences of our own (a ferry) | expander |

## 4-5 · Topic 26 How to Balance Resources, part 1
| Idea | Where | Status |
|---|---|---|
| 1, 10 many kinds, one pattern | h2 "ใครเป็นคนเปิดคืน", last paragraph (the same table for our other borrowed things) | brief |
| 2 who takes gives back (Tip 40) | h2 "ใครเป็นคนเปิดคืน" + figure | taught |
| 3 two halves tied by something shared | same h2 | taught |
| 4 both ends in one place, pass it on | h2 "สามชั่วโมงกับยี่สิบนาที" | taught |
| 5 a block, and a short one (idea of Tip 41) | same h2, quiz 1 | taught |
| 6 errors in the middle | h2 "งานพังก็ยังต้องคืน" (run); C++ and Rust in exp | taught |
| 7 take before the `try` | same h2 (run), quiz 2 | taught |
| 8 constructor and destructor | exp "ภาษาอื่นคืนให้ยังไง" (garbage collector: one clause) | expander |
| 9 reverse on return; same order everywhere, deadlock | h2 "งานพังก็ยังต้องคืน", quiz 3; h2 "สิบสองนาทีที่ไม่มีใครขยับ" (run, a ring of three windows) | taught |

## 4-6 · Topic 26, part 2
| Idea | Where | Status |
|---|---|---|
| 1 begins in one place, ends in another | h2 "ช่องนี้เป็นของใคร" | taught |
| 2 decide who is responsible | same h2 (run) | taught |
| 3 three choices when the top goes | h2 "ตู้ 35 เลิกสัญญา" (run: refuse; leave without an owner on purpose); clearing below: last paragraph of h2 "พัสดุ 214 แถวที่ไม่มีใครลบ" (code and photo go with a test parcel); quiz 2 | taught |
| 4 one module per structure | h2 "พัสดุ 214 แถวที่ไม่มีใครลบ" (`cabinet_site.py`) | brief |
| 5 count taking and returning | h2 "ช่องนี้เป็นของใคร" (run) + figure | taught |
| 6 check when the number is known | h2 "นับตอนตีสาม", quiz 1 | taught |
| 7 leak tools | exp "สายชาร์จที่ร้านให้ยืม" (tracemalloc) | expander |
| 8 balance over time | h2 "พัสดุ 214 แถวที่ไม่มีใครลบ", quiz 3 | taught |
| 9 no guarantee; Challenge: contracts for ownership | h2 "พรุ่งนี้ลองทำ"; exp "เขียนข้อตกลงให้การคืน" | taught |
| Exercises 17, 18 | the authors' two questions are not retold; exp with our own task on the same subject, what is still out after giving back (a log of lent chargers) | expander |

## 4-7 · Topic 27 Don't Outrun Your Headlights
| Idea | Where | Status |
|---|---|---|
| 1 step size follows the answer (Tip 42) | h2 "จบวันเดียวกัน แต่รู้ไม่พร้อมกัน" + figure | taught |
| 2 feedback comes from outside | h2 "บ่ายวันอังคาร สองคำตอบ" (tests, the real cabinet, ลุงชัย; the REPL is used on Wednesday to read the old file), quiz 1 | taught |
| 3, 4, 5 fortune-telling, its signs, how far to design | h2 "เผื่อตู้ยี่ห้ออื่น" | taught |
| 6 easy to replace (idea of Tip 43) | same h2, quiz 2 | taught |
| 7 black swans; slow change goes unseen | h2 "รายการความเสี่ยงของเดือนมกราคม" (two traces, 29 March and 16 April; the rare events as Taleb's, the unseen slow change as the authors') | taught |
| 8 the third option nobody listed | exp "ชื่อของ Topic นี้" | expander |
| 9 tomorrow is mostly like today | h2 "รายการความเสี่ยงของเดือนมกราคม" (one of the five came and the plan worked) | brief |

Tips quoted: 36, 37, 38, 39, 40, 42. Tips 41 and 43 are taught as ideas, not quoted.
