# Coverage map · The Pragmatic Programmer (20th Anniversary Edition) · Chapter 3 (opening + Topics 16-22)

This ebook has no printed page numbers: refs are `Topic N` plus the English section title. Titles and our own key points only, no book text.
Written 2026-12-23. The writer never opened the book: every claim comes from `SCRATCH/pp4/digest.md`. All cases, code, numbers and figures are ours. "exp" = expander.

## Chapter opening
| Idea | Where | Status |
|---|---|---|
| one powerful tool is not enough | 3-2 h2 "พรุ่งนี้ลองทำ", last paragraph | brief |
| practice until the hands know it | 3-3 h2 "ทำไมสองวันแรกถึงแย่ลง" | brief |
| add by need; a tool is worth what you know of it | 3-10 h2 "เครื่องมือที่ขาดไปคืนนั้น" (`bisect` was there all the time) | brief |

## 3-1 · Topic 16 The Power of Plain Text
| Idea | Where | Status |
|---|---|---|
| 1 we work with knowledge (Tip 25) | h2 "ชื่อมีค่าในวันที่ของพัง" | taught |
| 2, 3 printable is not enough; readable against understood | same h2 (run) + quiz 2 | taught |
| 4 binary keeps the meaning in the program | h2 "หนึ่ง byte พาไปกี่ข้อความ" (run) + figure | taught |
| 5 plain has structure; protocols | h2 "สี่โปรแกรม ไฟล์เดียว" (JSON; the protocols are not named) | brief |
| 6 lifetime; part of a format is enough | h2 "ชื่อมีค่าในวันที่ของพัง" (old settings file whose program is lost) + quiz 1; part of a format is enough: h2 "บานพับช่อง 7..." (พี่อ้อ has never seen the file) | taught |
| 7 existing tools, history, diff, checksum | h2 "สี่โปรแกรม ไฟล์เดียว"; checksum of a settings file in h2 "หนึ่ง byte..." | taught |
| 8 test data by hand | h2 "หนึ่ง byte...", last paragraph | taught |
| 9 Unix tools share lines; binary copy for speed | 3-2 h2 "ต่อทีละท่อน ดูทีละท่อน"; the copy in "พรุ่งนี้ลองทำ" | brief |
| 10 needs no special screen, easy to search | h2 "บานพับช่อง 7 ใช้ไปกี่ครั้งแล้ว" (run) | taught |
| 11 common standard for mixed systems; drawbacks | h2 "สี่โปรแกรม ไฟล์เดียว" (24 against 205 bytes), "พรุ่งนี้ลองทำ" + quiz 3 | taught |
| 12 Challenge: formats under change | exp "อยากได้ทศนิยม" | expander |

## 3-2 · Topic 17 Shell Games
| Idea | Where | Status |
|---|---|---|
| 1, 2 the shell joins tools in unplanned ways | h2 "ต่อทีละท่อน ดูทีละท่อน" (run; tools share lines of text) + figure + quiz 2 | taught |
| 3 programmable: own commands | h2 "สองนาทีในวันถัดมา" | taught |
| 4 graphical tools are fine for simple work | "พรุ่งนี้ลองทำ" + quiz 3 | taught |
| 5, 6 limits of what the designer or IDE foresaw | h2 "ช่องค้นหา..." + quiz 1; IDE without a place for our command in h2 "ย้ายเครื่อง..." | taught |
| 8 hard at first, pays back | h2 "สองนาทีในวันถัดมา" (25 minutes, then 2) | taught |
| 9 customise: prompt, colour, alias, completion | same h2 (prompt, red for the live machine), h2 "ย้ายเครื่อง..." (completion), exp (short name, safer command); colour themes skipped: taste | taught |
| 10 Challenges: automate clicks, which shells, other shells | "พรุ่งนี้ลองทำ"; h2 "ย้ายเครื่องแล้วคำสั่งเดิมใช้ไม่ได้"; another shell: exp, last line | taught |

## 3-3 · Topic 18 Power Editing
| Idea | Where | Status |
|---|---|---|
| 1 text is the basic material | h2 "แก้รอบเดียว ได้ 12 บรรทัด" | brief |
| 2 one editor for all: loosened | h2 "สองบรรทัดของแบงค์" | taught |
| 3 4% of 20 hours | h2 "ไม่ถึงสามนาที แต่ลืมไปหกครั้ง" | taught |
| 4 attention | same h2 + figure + quiz 2 | taught |
| 5 list of 12 abilities, no mouse, change the editor if needed | go to a symbol: h2 "ทำไมสองวันแรก..."; many cursors, run tests: h2 "12 บรรทัด..."; no mouse: exp; change the editor: h2 "สองบรรทัดของแบงค์" (nano cannot run tests). The full list is not given | taught |
| 6, 7 not all commands; notice, look up, repeat (Tip 27) | the tally (opening), h2 "ทำไมสองวันแรกถึงแย่ลง"; not all commands: quiz 1 | taught |
| 8, 9 extensions, own snippets, share | h2 "สองบรรทัดของแบงค์" (search first, own two lines, what can be shared between different editors) + quiz 3 | taught |
| 10 without conscious thought | Tip 27 gloss, h2 "ทำไมสองวันแรก..." | brief |
| 11 Challenges: autorepeat off, a week without mouse, wish list | exp, last line (a week without mouse); the other two skipped: the list of tasks is the authors' | expander |

## 3-4 · Topic 19 Version Control, first half
| Idea | Where | Status |
|---|---|---|
| 1, 3 undo across months, every version kept | h2 "\"ถ้าอยากได้ของเดิมคืนล่ะ\"" (run) | taught |
| 2 more than storage | h2 "ถามไฟล์ดีกว่าถามคน"; last lines before "พรุ่งนี้ลองทำ" | brief |
| 4 questions about a line and about the project | h2 "ถามไฟล์ดีกว่าถามคน" (run) + quiz 1 | taught |
| 5 releases can be rebuilt | h2 "\"ถ้าอยากได้...\"" (tag, run) | taught |
| 6, 7 one place; several people on one file | h2 "สี่ไฟล์ที่ไม่มีใครกล้าลบ" (run) | taught |
| 8 always, for everything (Tip 28) | h2 "มีอยู่กี่เครื่อง" + quiz 3 | taught |
| 9, 10 shared folder; repository in a synced folder | h2 "สี่ไฟล์..."; quiz 2 (saving the good clone) | taught |
| 11 a new machine is quick to restore | h2 "มีอยู่กี่เครื่อง", "พรุ่งนี้ลองทำ" (Homebrew, Ansible not named) | brief |
| 12 Challenges: practise rollback; try it on an old machine | exp; "พรุ่งนี้ลองทำ" | taught |

## 3-5 · Topic 19 Version Control, second half
| Idea | Where | Status |
|---|---|---|
| 1, 2 branches isolate work | h2 "งานด่วนไม่ต้องรองานใหญ่" + quiz 1 | taught |
| 3, 4 they shape how a team works; advice is personal | h2 "\"อันไหนไปถึงตู้\"" (start from trouble: shown by the story, not said) | taught |
| 5 distributed, central place still useful | h2 "งานด่วน...", last paragraph; h2 "ที่เก็บกลางรันเทสต์ให้" | taught |
| 6, 7 hosting by others; what to look for (8) | h2 "ที่เก็บกลางรันเทสต์ให้" (tests on pull requests, who may read and write); command line in h2 "กดถอยแล้ว อะไรถอยตาม"; commit noted in the ticket: exercise; the rest of the list is not given | brief |
| 8 push that deploys, roll back | h2 "กดถอยแล้ว อะไรถอยตาม" + figure + quiz 3 | taught |
| 9 Challenge: unused features | "พรุ่งนี้ลองทำ"; long-lived branches in exp | taught |

## 3-6 · Topic 20 Debugging, first part
| Idea | Where | Status |
|---|---|---|
| 1 the computer does what it is told | 3-8 h2 "ให้เครื่องตอบแทนเรา" (the line for year 2000) | brief |
| 2, 3 feelings and blame (Tip 29, not named) | h2 "สี่คำในแชตขาดอะไรไป" | brief |
| 4 calm first (Tip 30, not named) | h2 "ให้คนได้ของก่อน" | taught |
| 5 "impossible" | opening (both records stand; the remark itself is not retold) | brief |
| 6 symptom and root cause | h2 "ข้อสรุปตอน 19:48" + quiz 1 | taught |
| 7 clean build, warnings high | 3-7 h2 "ก่อนถึงครั้งที่หนึ่ง" (run) | taught |
| 8 gather data, coincidences mislead | h2 "สี่คำในแชต..." + figure | taught |
| 9 talk to the person who saw it | same h2 (the caller has already sorted what counts); a report passed on: quiz 3 + exp | taught |
| 10 tidy tests cover too little | h2 "ข้อสรุปตอน 19:48" + quiz 2 | taught |
| 11, 12 one command, failing test first (Tip 31) | h2 "เอาทั้งเย็นมาเล่นซ้ำ" (run) | taught |
| origin of the word bug, the relay story | nowhere | skipped: history outside the idea, the digest marks its facts as doubtful |

## 3-7 · Topic 20 Debugging, second part
| Idea | Where | Status |
|---|---|---|
| 1, 2 crash or wrong result; read the message (Tip 32, not named) | h2 "ก่อนถึงครั้งที่หนึ่ง" (run) | taught |
| 3 see the wrong value first | same h2 | taught |
| 4, 5 call stack; notes before a side path | h2 "ใครเป็นคนพูดคำว่าหมดอายุ" (the note is shown, not commented) | taught |
| 6, 8, 9 halving the input, cost (our count: 512 needs 9) | h2 "ถามเก้าครั้ง" (run) + quiz 1, 2 + exp | taught |
| 7 regressions, versions | h2 "ภาพนิ่งกับร่องรอย" (how `git bisect` is used) | taught |
| 10, 11, 12 state over time, tracing, regular format | same h2 (run) + figure + quiz 3 | taught |

## 3-8 · Topic 20 Debugging, third part
| Idea | Where | Status |
|---|---|---|
| 1 rubber ducking | h2 "ประโยคที่ขิมพูดไม่จบ" (the scene and the term box); paper as listener in 3-10 | taught |
| 2, 3 own code first (Tip 33, not named) | h2 "แถวที่ไม่มีหลักฐาน" (table of parts and last proof) | taught |
| 4 the thing that changed | 3-7 h2 "บรรทัด 342 คือกี่โมง"; h2 "ให้เครื่องตอบแทนเรา" (power and internet); quiz 3 | taught |
| 5 upgrades | exp "ยอดเดือนก่อนเปลี่ยนไปหลังอัปเดต" | expander |
| 6, 7 surprise, prove it (Tip 34) | h2 "ให้เครื่องตอบแทนเรา" (run) + figure + quiz 2 | taught |
| 8 after the fix (6) | h2 "ยังเชื่อนาฬิกานี้อยู่ที่ไหนอีก" (elsewhere, tests); quiz 1 (earlier check); 3-9 h2 "ช่องว่างหลังคำว่า E11" (faster next time); 3-10 h2 "กระดาษของเรา..." (tell the team, know if it returns) | taught |
| 9 checklist | h2 "ยังเชื่อนาฬิกานี้อยู่ที่ไหนอีก", "พรุ่งนี้ลองทำ" (two of the questions) | brief |
| 10 Challenge (a joke) | nowhere | skipped: a joke, no task |

## 3-9 · Topic 21 Text Manipulation
| Idea | Where | Status |
|---|---|---|
| 1, 7 a language for text jobs; text in, text out | h2 "โปรแกรมสิบบรรทัด" (run) | taught |
| 2 powerful and rough | h2 "สั้นแค่ไหนก็พังได้ทั้งโฟลเดอร์" (run) + figure + quiz 1 | taught |
| 3 which language | h2 "คำถามที่ไม่มีใครถาม" | taught |
| 4 five to ten times; decides if you try; Kernighan and Pike | same h2 + quiz 3 (Tip 35) | taught |
| 5, 6 the authors' own scripts; one source | h2 "ช่องว่างหลังคำว่า E11" (run) + quiz 2 | taught |
| Exercises 11, 12, 13 | three exps with our own tasks (run) | expander |

## 3-10 · Topic 22 Engineering Daybooks
| Idea | Where | Status |
|---|---|---|
| 1, 2 what it holds; better than memory | h2 "ขิมจำผิด และมั่นใจมาก" + figure + quiz 2 | taught |
| 3 park an idea | 3-8 h2 "ซ่อมสองแบบ เทสต์สองตัว"; 3-10 "พรุ่งนี้ลองทำ" (ไว้ก่อน) + quiz 1 (parked lines that nobody reads) | taught |
| 4 writing shows the gap | h2 "เช้าวันรุ่งขึ้น เขียนว่าทำไมถึงคิดผิด" | taught |
| 5 pleasant later | h2 "กระดาษของเรา บันทึกของทีม", last paragraph | brief |
| 6 paper, one month | same h2 (paper); "พรุ่งนี้ลองทำ" (one month); the footnote on doodling is left out | brief |
