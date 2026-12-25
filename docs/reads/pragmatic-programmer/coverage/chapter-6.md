# Coverage map · The Pragmatic Programmer (20th Anniversary Edition) · Chapter 6 (opening + Topics 33-36)

This ebook has no printed page numbers: refs are `Topic N` plus the English section title. Titles and our own key points only, no book text.
Written 2026-12-24. The writer never opened the book: every claim comes from `SCRATCH/pp7/digest.md`. All cases, code, numbers and figures are ours. "exp" = expander.

## 6-1 · Chapter opening + Topic 33 Breaking Temporal Coupling
| Idea | Where | Status |
|---|---|---|
| 1 time has two sides, teams plan only one | h2 "สลับกันแล้วอะไรเสีย", first paragraph (the green test) | brief |
| 2 programs come out as one line | same h2 (`git blame`: order of arrival) | taught |
| 3 temporal coupling | same h2, last paragraph, term box | taught |
| 4 signs of it | quiz 1 | quiz |
| 5 outside services called in a row | opening table | taught |
| 6 required order against habit | same h2, the two pairs | taught |
| 7 other levels than code | exp exercise (installing a cabinet) | taught |
| 8 activity diagram, how it is read | h2 "รอสี่อย่างในเวลาของอย่างเดียว" (what a line means, on our own button), exp exercise | taught |
| 9 many steps do not depend on each other | h2 "สลับกันแล้วอะไรเสีย" (three of five pairs) | taught |
| 10 could overlap is not should | h2 "ทำพร้อมกันได้ แล้วควรไหม" | taught |
| 11 concurrency and parallelism | h2 2 and h2 3 (two runs), term boxes | taught |
| 12 arrangement against hardware | h2 "งานที่ไม่ได้รอใคร" | taught |
| 13 waiting is the chance | h2 2 (run), and which of the six the rider needs | taught |
| 14 independent pieces | h2 "งานที่ไม่ได้รอใคร" (run), quiz 2 | taught |
| 15 a piece that waits for another | exp exercise (the column of jobs that must be finished first) | taught |
| 16 both in one system | h2 "งานที่ไม่ได้รอใคร", half a sentence before the listing | brief |
| 17 the world does not queue | h2 2, first paragraph | taught |
| 18 finding is the easy half | h2 4 (one morning, two days) | taught |
| 19 shared data becomes a risk | h2 4, last paragraph | brief |
| Challenge | exp exercise | our own task |

## 6-2 · Topic 34 Shared State Is Incorrect State, part 1 (to Make the Resource Transactional)
| Idea | Where | Status |
|---|---|---|
| 1 shared state is where correctness is lost (Tip 57) | h2 "โค้ดถูกทั้งสองฝั่ง" | taught |
| 2 wider than global variables | h2 "ตรงนี้มี lock อยู่แล้วนะ", last paragraph; quiz 1 | taught |
| 3 each works on a view that may be old | h2 "โค้ดถูกทั้งสองฝั่ง" (run) + figure | taught |
| 4 atomic | h2 "บอกแค่คอลัมน์ที่จะแก้" (run), quiz 3 | taught |
| 5 each part alone looks right | h2 "โค้ดถูกทั้งสองฝั่ง" | taught |
| 6 mutual exclusion and its names | term box "lock", exp "ถ้าเจอชื่อ P กับ V" | brief |
| 7 the second one waits and sees the new value | h2 "แล้วถ้าไม่มีฐานข้อมูล" (run, with and without the `with` line) | taught |
| 8 it is only an agreement | h2 "ตรงนี้มี lock อยู่แล้วนะ" (table of three writers) | taught |
| 9 the keeper of the data does it | h2 "บอกแค่คอลัมน์ที่จะแก้" (run) | taught |
| 10 one method is not enough | h2 "แล้วถ้าไม่มีฐานข้อมูล" (run, with and without the `with` line) | taught |
| 11 an error while holding the lock | h2 "ตรงนี้มี lock อยู่แล้วนะ" (run), quiz 2 | taught |
| 12 a form of the language that gives back | same h2 (run) | taught |

## 6-3 · Topic 34 Shared State Is Incorrect State, part 2 (Multiple Resource Transactions to the end)
| Idea | Where | Status |
|---|---|---|
| 1 not only memory: files, services, a cable | h2 "สายเส้นเดียว" (run) + figure, quiz 1 | taught |
| 2 the shared thing may be hard to see | h2 "กดครั้งแรกไม่เปิด" (the lock board's power) | taught |
| 3 "it is right a moment later" holds only alone | h2 "สายเส้นเดียว", first paragraph (the name fits only while one is waiting) | brief |
| 4 symptoms mislead, look for what they share | h2 "กลางวันถูกทุกครั้ง" (count right, name wrong), h2 "สายเส้นเดียว" (C1 to C4), quiz 2 | taught |
| 5 random failures (Tip 58) | same h2, exp exercise | taught |
| 6 old code shown up by running side by side | h2 "สายเส้นเดียว", first and last paragraph; the change of 30 July | taught |
| 7 two resources, one missing | h2 "ปิดตู้รอช่างที่ไม่มา" | taught |
| 8 give back on every failure | same h2 (run, a failure while giving back included), quiz 3 | taught |
| 9 belongs to neither side | same h2 ("นัดซ่อม" had no name in the code), credited sentence after the run | taught |
| 10 a list and one routine | same h2 (`take_all`, three parts), quiz 3 | taught |
| 11 libraries for exclusive access | h2 "สายเส้นเดียว" (`Lock` of Python) | brief |
| 12 Rust's ownership | exp "เปลี่ยนภาษาแล้วหายไหม" | brief |
| 13 functional languages | h2 "สายเส้นเดียว", last paragraph | brief |
| 14 better to avoid sharing | h2 "สายเส้นเดียว", last paragraph | taught |
| 15 by hand, each place must be thought of | last paragraph before the expanders | taught |

## 6-4 · Topic 35 Actors and Processes
| Idea | Where | Status |
|---|---|---|
| 1 no shared memory to guard (Tip 59) | h2 "เก้าแห่งที่ต้องจำ", quote in h2 "อ่านจดหมายทีละฉบับ" | taught |
| 2 own data, one mailbox, sleeps when empty | h2 "อ่านจดหมายทีละฉบับ" (run) + figure, term box | taught |
| 3 what a letter may change for the next one | h2 "รันสองรอบ ไม่เหมือนกัน", last paragraph | brief |
| 4 one letter at a time, to its end | h2 "อ่านจดหมายทีละฉบับ" + figure, quiz 1 | taught |
| 5 nobody looks in from outside | h2 "จดหมายที่สะกดผิด", last paragraph; quiz 3 | taught |
| 6 one way; an answer needs an address | h2 "รันสองรอบ ไม่เหมือนกัน", quiz 2 | taught |
| 7 nobody leads the whole | h2 "รันสองรอบ ไม่เหมือนกัน", last paragraph (looking for it in `cabinet`) | taught |
| 8 write only what to do with each letter | h2 "เก้าแห่งที่ต้องจำ" | taught |
| 9 knows others only by address | h2 "รันสองรอบ ไม่เหมือนกัน" | taught |
| 10 same code on one or several machines | h2 "จดหมายที่สะกดผิด", after the run | brief |
| 11 order of results varies | h2 "รันสองรอบ ไม่เหมือนกัน" (two runs) | taught |
| 12 started by others as needed | same h2 (names from the site's file); exp exercise (one worker started per appointment, ends with it) | taught |
| 13 meaning of "process" here | term box | brief |
| 14 Erlang | h2 "จดหมายที่สะกดผิด", last paragraph; exp "เปลี่ยนโปรแกรมโดยไม่ปิดตู้" | brief |
| 15 supervision; changing code while running | same h2 (run); exp "เปลี่ยนโปรแกรมโดยไม่ปิดตู้" | taught |
| 16 libraries exist in most languages | h2 "รันสองรอบ ไม่เหมือนกัน", first paragraph | brief |
| Challenges 1 and 2 | two exp exercises | our own tasks |
| "nine nines", millions of processes | not used, no source given | skipped |

## 6-5 · Topic 36 Blackboards, part 1 (to A Blackboard in Action)
| Idea | Where | Status |
|---|---|---|
| 1 one shared place for what each knows | h2 "เก็บข่าวไว้ก่อน", term box | taught |
| 2 the parties need not know each other | quiz 3; h2 "ฝ่ายใหม่ กับกฎใหม่", first paragraph | brief |
| 3 different skills, one goal | exp exercise (only a person at the cabinet sees the dripping water) | brief |
| 4 parties may come and go | h2 "ฝ่ายใหม่ กับกฎใหม่" (run), quiz 3 | taught |
| 5 anything may be posted | same h2 (run, "ของสด") | taught |
| 6 a conclusion worked out of several facts | h2 "เก็บข่าวไว้ก่อน", the figure read aloud | taught |
| 7 nobody gives turns | opening table (four senders); h2 "ถูกแค่ลำดับเดียว", last paragraph | brief |
| 8 facts from people, clocks, other systems, any order | h2 "ถูกแค่ลำดับเดียว" | taught |
| 9 listing every path costs much | same h2 (run; 120 orders with a fifth fact) | brief |
| 10 store plus rules engine | h2 "เก็บข่าวไว้ก่อน" (run) + figure | taught |
| 11 a result is posted too and wakes rules | same h2, the figure read aloud (three lines against two) | taught |
| 12 needs are written in the rule, not in a sequence | same h2, quiz 1 | taught |
| 13 a store that also tells who is waiting (Tip 60) | quote (Tip 60); the watching half is shown in 6-6 (choosing letters from the queue) | brief |
| 14 first made for speech and reasoning | root line of the term box "blackboard" | brief |
| 15 ask by a part of the fact | h2 "แค่ไปเที่ยว", first paragraph | brief |
| 16 never became common, the authors' guess | exp "ทำไมเดือนมกราคมยังไม่ต้องมีที่กลาง" | brief |
| Challenge | exp exercise | our own task |
| Linda, JavaSpaces, T Spaces | not named | skipped, history only |
| A rule added after its fact must look at the old facts once | h2 "ฝ่ายใหม่ กับกฎใหม่" (run), quiz 2 | ours |
| Deleting facts brings the order back | h2 "แค่ไปเที่ยว" (run, both versions counted the same way) | ours, marked |

## 6-6 · Topic 36 Blackboards, part 2 (Messaging Systems Can Be Like Blackboards, But It's Not That Simple, Exercise 24)
| Idea | Where | Status |
|---|---|---|
| 1 small services that talk by messages | h2 "43 กับ 42", term box | taught |
| 2 messages are kept, and can be picked by a pattern | h2 "รับแล้ว แต่ยังไม่ได้ทำ" (Tuesday, asking the queue); h2 "สิบเอ็ดนาทีในวันศุกร์" (kept until sent) | taught |
| 3 one such system serves several uses | h2 "รับแล้ว แต่ยังไม่ได้ทำ", third paragraph (one credited sentence) | brief |
| 4 a class of concurrency problems is gone | h2 "สิบเอ็ดนาทีในวันศุกร์", last paragraph | taught |
| 5 harder to reason about, nothing shows the whole | h2 "43 กับ 42" (one credited sentence) | taught |
| 6 one place for the message formats | h2 "ใครลืมส่งต่อ" | taught |
| 7 tools to follow messages | h2 "เลขเดียวตั้งแต่กดปุ่ม" (run) | taught |
| 8 trace id | same h2 (run) + figure, quiz 1 | taught |
| 9 more parts to run | h2 "สิบเอ็ดนาทีในวันศุกร์", third paragraph | taught |
| 10 parts can be swapped singly | same h2 | taught |
| 11 not every problem needs a board | exp exercise, cases (a) and (c) | taught |
| 12 signs for a board | exp exercise, case (b) | brief |
| 13 split by who is looking | h2 "รับแล้ว แต่ยังไม่ได้ทำ", last paragraph (ลุงชัย's page leaves out one kind of news) | brief |
| 14 readers ignore what they do not need | h2 "ใครลืมส่งต่อ" (lines changed per part, bill 0) | taught |
| 15 an unusual number is a fact somebody can post | quiz 2 | brief |
| No personal data in the number (W3C Trace Context) | h2 "เลขเดียวตั้งแต่กดปุ่ม", quiz 3 | ours, marked |
| Exercise 24 | exp exercise | our own three cases |
