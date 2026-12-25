# Coverage map · The Pragmatic Programmer (20th Anniversary Edition) · Chapter 2, first half (opening + Topics 8-11)

This ebook has no printed page numbers: refs are `Topic N` plus the English section title. Titles and our own key points only, no book text.
Written 2026-12-23. The writer never opened the book: every claim comes from `SCRATCH/pp2/digest.md`. All cases, code, numbers and figures are ours. "exp" = expander. Topics 12-15 belong to the next unit and are added below by its writer.

## 2-1 · Chapter opening, Topic 8
| Idea | Where | Status |
|---|---|---|
| 1 good design = easier to change (ETC, Tip 14) | h2 "เลิกเถียง แล้วนับ" + figure + quiz 1 | taught |
| 2 a value, not a pass/fail rule | h2 "คำขอไหนจะมาจริง" | taught |
| 3 known principles are cases of ETC, with the hedge | h2 "ความเห็นที่ตอบไม่ได้ว่าช่วยอะไร" (single responsibility); naming and decoupling in exp | taught |
| 4 name the change a principle makes cheaper | same h2 + exp | taught |
| 5 hidden assumption: you can guess the change | h2 "คำขอไหนจะมาจริง", h2 "แล้วถ้าเดาไม่ออก" | taught |
| 6 fallback: replaceable code | h2 "แล้วถ้าเดาไม่ออก" + quiz 2 | taught |
| 7 fallback: note the guess, marker in the source, compare later | same h2 (code marker + three-line work log) + exp (three-column note, filled example) | taught |
| 8 about a week of asking; whole system; editor reminder | h2 "พรุ่งนี้ลองทำ" (PR form, asked as a number of files) + quiz 3; the editor reminder is left out | taught |
| 9 languages and paradigms help and hurt; offset it | h2 "คำขอไหนจะมาจริง", last paragraph | brief |
| 10 chapter frame: DRY, orthogonality, reversibility | paragraph before the quiz | brief |
| Challenges: principles, paradigms | exp; idea 9 | taught |

## 2-2 · Topic 9 DRY, first half
| Section / idea | Where | Status |
|---|---|---|
| 1-2 we handle knowledge, and it keeps moving | opening (the January numbers change the rule); h2 "งานวันที่ 10 กุมภาพันธ์เรียกว่าอะไร" | brief |
| 3 maintenance is part of all development | same h2 | taught |
| 4 a change means finding every representation | h2 "เลข 300 อยู่ที่ไหนอีก" + quiz 1 | taught |
| 5 DRY defined (Tip 15) | h2 "ระบบเดียวตอบสามอย่าง" + figure | taught |
| 6 copies depend on memory and end in contradiction | same h2 (run) + quiz 3 | taught |
| 7 DRY Is More Than Code | h2 1 | taught (the authors' self-criticism of the first edition is in the DRY term box) |
| 8 the test: one change, several places and formats | h2 1, bold phrase (count from the thing that changed) | taught |
| 9 Duplication in Code: forms, one removal shows the next, existing function | 2-3 h2 "สามคนเขียนวันสิ้นเดือน" (month_end reused, the month names found next) | brief |
| 10 related values can be separate intents | h2 "เลข 7 สองตัวที่ไม่ควรรวมกัน" (350 and 400) | taught |
| 11 Not All Code Duplication Is Knowledge Duplication | same h2 + quiz 2 + exp | taught |
| 12 Duplication in Documentation, with its limit | h2 "คอมเมนต์ก็เป็นสำเนา" + exp item 5 | taught |
| 13 DRY away from coding | h2 "พรุ่งนี้ลองทำ" (screens, mail, documents) + quiz 3 | brief |

## 2-3 · Topic 9 DRY, second half
| Section / idea | Where | Status |
|---|---|---|
| 1 boundaries always duplicate; reduce, not remove | h2 "ขนส่งรายใหม่พูดคนละภาษา" | taught |
| 2 internal APIs: neutral format, generated docs, mocks; central place | h2 "ตู้กับเซิร์ฟเวอร์ก็เป็นคนละฝั่ง"; clients and tests in exp answer 2 | taught |
| 3 external APIs: OpenAPI, write one if missing | h2 "ขนส่งรายใหม่..." (JSON Schema for the file; OpenAPI when the other side is an API) | taught |
| 4 data sources: generate from the schema | exp "ให้ฐานข้อมูลบอกเองว่ามีช่องอะไร" (run) | expander |
| 5 key/value data plus table-driven checks | h2 "ขนส่งรายใหม่..." (run) + quiz 3 | taught |
| 6 DRY Violations in Data: compute | h2 "หกแถวที่ไม่ได้ถูกนับ" + quiz 1 | taught |
| 7 cache on purpose, keep it local, later | h2 "ถ้าวันหนึ่งต้องเก็บจริง ๆ" | taught |
| 8 accessors, Meyer's Uniform Access | same h2; direct table write in h2 1 | taught |
| 9 Interdeveloper Duplication; Y2K audit | h2 "สามคนเขียนวันสิ้นเดือน" | taught |
| 10 remedies: talk, shared place, librarian, reading each other's code | same h2; "พรุ่งนี้ลองทำ"; quiz 2 | taught |
| 11 reuse must be easier than rewriting (Tip 16) | same h2 | taught |

## 2-4 · Topic 10 Orthogonality, first half
| Section / idea | Where | Status |
|---|---|---|
| 1 A Nonorthogonal System: no local fix | h2 "ซ่อมตรงนี้ ไปโผล่ตรงโน้น" + quiz 1 | taught (the helicopter example is not named) |
| 2 What Is Orthogonality, geometry (the UI and database pair is not named) | h2 "ขยับทีละปุ่ม ดูว่าอะไรขยับตาม" + term box | taught |
| 3 seldom taught directly | same h2 | brief |
| 4 self-contained parts, cohesion | h2 "ลองถามด้วยเรื่องใหญ่" | taught |
| 5 one requirement, how many modules; new UI | same h2 + quiz 2; a second kind of client in 2-6 h2 "ควรแยกเครื่องไหม คำตอบคือยัง" | taught |
| 6 do not rely on what you do not control | h2 "ปุ่มที่เราไม่ได้เป็นคนกด" + quiz 3 | taught |
| 7 Testing: a unit test that drags the system in | h2 "ให้มีอะไรเตือนก่อนจะพันกันอีก" | taught |
| 8 files per bug fix, monthly trend | same h2 + exp | taught |
| 9 Gain Productivity: local change; combinations M x N; reuse | h2 "ฟังก์ชันเดียว..." (speed named as the authors' belief); 2-5 h2 "เขียนห้า ได้หก" | taught |
| 10 Reduce Risk: replace a bad part; easier tests; vendor in a small area | h2 "ลองถามด้วยเรื่องใหญ่"; 2-5 h2 "ยกกฎออกมาไว้คนเดียว"; 2-6 figure | brief |
| 11 module tests in the build | h2 "ให้มีอะไรเตือน..." | brief |
| 12 DRY and orthogonality together | h2 "ฟังก์ชันเดียวที่มีคนอ่านสองพวก" + figure | taught |
| 13 refactoring as the answer | h2 "ให้มีอะไรเตือน..." (the rising trend as a signal is marked ours) | brief |

## 2-5 · Topic 10 Orthogonality, second half
| Section / idea | Where | Status |
|---|---|---|
| 1 independence is lost bit by bit; watch the wider application | h2 "พรุ่งนี้ลองทำ" | brief |
| 2 shy code; ask the object | h2 "ขอให้ทำ อย่าเอื้อมไปทำเอง" + quiz 2 | taught |
| 3 global data, context passed in, singletons, one fixed global value | h2 "ของที่ทุกคนเอื้อมถึง" | taught |
| 4 similar functions, Strategy | h2 "เขียนห้า ได้หก" (run) + quiz 3 | taught |
| 5 keep criticising your own code | h2 "พรุ่งนี้ลองทำ" (one clause); refactoring in 2-4 | brief |
| 6 modules and layers | figure and the paragraph under it | taught |
| 7 Toolkits and Libraries | h2 "เติม log โดยไม่เปิดฟังก์ชัน", last paragraph | taught |
| 8 declared behaviour, Decorator, the Java example | same h2 (run) | taught |
| 9 Documentation: content and look | h2 "เขียนห้า ได้หก", last paragraph | taught |
| 10 Challenge 1 buttons and commands | exp "คำถามชวนคิดสองข้อท้ายหัวข้อ" | expander |
| 11 Challenge 2 inheritance and helpers | same exp (run) | expander |
| 12 good code possible in almost any language | exp "สายที่มองไม่เห็นอยู่ตรงไหน" | expander |
| Exercise 1 | h2 "ยกกฎออกมาไว้คนเดียว" (skill named, our task and our answer) + quiz 1 | taught |
| Exercise 2 | exp "สายที่มองไม่เห็นอยู่ตรงไหน" (both runs) | expander |

## 2-6 · Topic 11 Reversibility
| Section / idea | Where | Status |
|---|---|---|
| 1 decisions narrow the options | h2 "เตรียมทุกเรื่องไม่ไหว", under the figure | brief |
| 2 the cost of undoing is the problem | h2 "เดือนแรก 12,000 แถว วันนี้ 96,000" | taught |
| 3 causes of a change of mind | opening (a safety hole of our own); a price rise in h2 "เตรียมทุกเรื่องไม่ไหว" | brief (buyout, hiring and a standard from above are not mentioned) |
| 4 there is more than one way | h2 "เดือนแรก 12,000 แถว วันนี้ 96,000" (nobody mentioned keeping only the photo name) | brief (the comfort of one answer is left out) |
| 5 two halves of the mistake (Tip 18) | h2 "เดือนแรก 12,000 แถว..." (what the first pull request lacks) | taught |
| 6 fewer irreversible decisions; configuration (DRY and decoupling only through the case) | h2 "ปิดลิงก์เก่าก่อน แล้วทำทางกลับ" + quiz 2 | taught |
| 7 hide vendor calls behind your own layer | h2 "โค้ดห่อไว้แล้ว แต่ลิงก์ไม่ผ่านโค้ด" (run) | taught |
| 8 another kind of client, server mostly alone | h2 "ควรแยกเครื่องไหม คำตอบคือยัง" | brief |
| 9 Flexible Architecture: code alone is not enough | same h2 | taught |
| 10 recommended architectures keep changing | h2 "เตรียมทุกเรื่องไม่ไหว", last paragraph (cannot be guessed; the history is left out) | brief |
| 11 components even on one server | same h2 | taught |
| 12 do not follow fashion (Tip 19, in Thai only) | same h2, last paragraph | brief |
| 13 use good turns, survive bad ones | h2 "ปิดลิงก์เก่าก่อน แล้วทำทางกลับ", last paragraph | brief |
| 14 Challenge: how many futures | h2 "เตรียมทุกเรื่องไม่ไหว" (its two questions credited, the four-box figure ours) + exp + quiz 3 | taught |

# Chapter 2, second half (Topics 12-15)

Written 2026-12-23 from `SCRATCH/pp3/digest.md`; the writer never opened the book. Cases, code, numbers and figures are ours.

## 2-7 · Topic 12 Tracer Bullets (without the prototype comparison)
| Section / idea | Where | Status |
|---|---|---|
| 1, 9 one thin feature through every layer, each layer only what it needs (Tip 20) | h2 "เส้นเดียว ผ่านครบทุกส่วน" | taught |
| 2 feedback in real conditions | h2 "SMS ออกไปก่อนตู้จะรู้" (cabinet offline, run, figure of the event order) | taught |
| 3 three kinds of unknown | h2 "ทำไมไม่เริ่มที่หน้าตั้งสิทธิ์" (new technique; the cabinet program changes in the same month); h2 "วันศุกร์ คนอื่นได้กด" (a user cannot describe it before pressing) | brief |
| 4 specify everything first | h2 "ทำไมไม่เริ่ม...", last paragraph | brief |
| 5 finish parts alone, join late | same h2, table | taught |
| 6 choose by importance and risk | same h2 + exp + quiz 3 | taught |
| 7 quick, visible, repeatable | h2 "SMS ออกไปก่อนตู้จะรู้" (same try run twice, output shown); not named as qualities | brief |
| 8 an empty project that runs | h2 "พรุ่งนี้ลองทำ" | brief |
| 10 real code, kept, lacks features only | h2 "เส้นเดียว ผ่านครบทุกส่วน" (second press of the code refused) + quiz 2 | taught |
| 11, 12 every layer grows a little; small additions | h2 "วันศุกร์ คนอื่นได้กด" (cancelling; growth of every layer is not said); "a system is never finished" is not said | brief |
| 13 users: early sight, told it is early, commitment | h2 "วันศุกร์ คนอื่นได้กด" | taught |
| 14 developers: joints already exist | h2 "วันศุกร์ คนอื่นได้กด", last paragraph | taught |
| 15 joining daily, faults found faster | h2 "SMS ออกไปก่อนตู้จะรู้", last paragraph (look first at what was just changed) + quiz 1 | brief |
| 16, 17 something to show; count finished cases | h2 "วันศุกร์..." | taught |
| 18, 19, 20 misses are normal and cheap; evidence | h2 "SMS ออกไปก่อนตู้จะรู้" | taught |

## 2-8 · Topic 12 Tracer Code versus Prototyping, Topic 13 Prototypes and Post-it Notes
| Section / idea | Where | Status |
|---|---|---|
| 1 the product is the learning (Tip 21) | h2 "คำตอบอยู่ที่เครื่องที่แปด"; the term itself in h2 1 | taught |
| 2, 3 tracer or prototype, different doubts | h2 "สามอย่างในสองสัปดาห์..." (table) | taught |
| 4 prototypes first, tracer after; simple stand-in inside a tracer | same h2; stub in 2-7 | taught |
| 5, 22 find risk while correcting is cheap | h2 "ตู้ที่ทำจากกระดาษ" (what the second finding would cost after release); the general saving is not claimed | taught |
| 6, 7 what deserves one | h2 "สามอย่างในสองสัปดาห์...", last paragraph (outside parts); architecture in "ตู้ที่ทำจากกระดาษ"; screens in exp; speed in quiz 3 | brief |
| 8 need not be code | h2 "ตู้ที่ทำจากกระดาษ" + figure + exp | taught |
| 9, 10 what may be left out | h2 1, table column, exp, quiz 3 (style and comments not named) | brief |
| 11 left-out details are a loan | h2 "สามอย่าง..." + quiz 1 | taught |
| 12 when a detail cannot be given up it is a tracer | h2 "สามอย่างในสองสัปดาห์..." (what the SMS script would need in order to stay) | taught |
| 13 another language than the project | h2 "คำตอบอยู่ที่เครื่องที่แปด" (the script is bash, the server Python; reason: quicker, and nobody will read it again) | brief |
| 14 screen tools | exp (still picture on the real screen) | expander |
| 15 joining existing pieces | h2 "คำตอบอยู่ที่เครื่องที่แปด" | brief |
| 16, 17 architecture without modules; duties, cooperation, coupling | h2 "ตู้ที่ทำจากกระดาษ" (duplication and interfaces not named) | taught |
| 18 data access | same h2 + quiz 2 | taught |
| 19, 20 mistaken for a product; tell everyone first | h2 "ประโยคที่ควรมาก่อนโค้ดบรรทัดแรก" | taught |
| 21 culture will misread it: tracer | h2 "พรุ่งนี้ลองทำ" | taught |
| Exercise 3 | exp (our task: why a paper trial in the sun could not fail) | expander |

## 2-9 · Topic 14 Domain Languages, internal side
| Section / idea | Where | Status |
|---|---|---|
| 1 languages shape thinking | h2 "เดือนหน้าใครเป็นคนแก้", last paragraph (C++ and Haskell not named) | brief |
| 2 the problem's language suggests the solution | h2 "สามท่อนในประโยคของพี่อ้อ" + figure; Tip 22 at the end of h2 1 | taught |
| 3 domain words in code, always | h2 "คนที่รู้กฎ อ่านกฎไม่ออก" + quiz 3 (glossary: later topic) | taught |
| 4 vocabulary and grammar of the domain | h2 "สามท่อน..." | taught |
| 5, 6 internal and external; examples | h2 "สามท่อนในประโยคของพี่อ้อ" (internal), h2 "เดือนหน้าใครเป็นคนแก้" (external, Ansible), h2 "จอบอกเหตุผลทีละข้อ" (Cucumber); RSpec and Phoenix are not named | taught |
| 7 host language's power | h2 "สามท่อนในประโยคของพี่อ้อ" (run: Python stops a misspelled rule name and suggests the right one); rules made by a loop are not shown | taught |
| 8 host syntax shows | same h2 | taught |
| 9, 10 ready format, order of choice | h2 "เดือนหน้าใครเป็นคนแก้"; order in "พรุ่งนี้ลองทำ" + quiz 2; own language in 2-10 | taught |
| 11 save more than it costs | 2-10 h2 "ต้องมีภาษาใหม่จริงหรือ" (quote) | taught |
| 12, 13 plain functions; metaprogramming | h2 "สามท่อน..." (its upkeep cost is not discussed) | taught |
| 14, 15 Cucumber; running code brings out needs | h2 "จอบอกเหตุผลทีละข้อ" (run); the authors' reason why customers do not read is left out | taught |
| 16 Challenge 1 | h2 "พรุ่งนี้ลองทำ" (words missing from the code); last line of exp (what does not suit); generating the rest of the code is not discussed | brief |
| Exercise 5 | exp "เสาร์อาทิตย์ให้ 72 ชั่วโมง" (one more rule function, run) | expander |

## 2-10 · Topic 14 Domain Languages, external side
| Section / idea | Where | Status |
|---|---|---|
| 1 own language when users write it | h2 "ต้องมีภาษาใหม่จริงหรือ" + quiz 3 | taught |
| 2 parsers cost; bison, ANTLR, PEG | same h2; h2 "ยอมเขียนยาวขึ้น...", last paragraph | taught |
| 3 effort below saving; ready format first | h2 "ต้องมีภาษาใหม่จริงหรือ" | taught |
| 4, 5 Exercise 4: easy to add a command; wrong input | exp "ให้ลุงชัยปิดทั้งแถวด้วย A*" (run); a table from name to function: WORDS in 2-9 h2 "เดือนหน้าใครเป็นคนแก้" | expander |
| 6 Exercise 6: grammar first, BNF | h2 "เขียนกติกาก่อนเขียนโค้ด" | taught |
| 7 grammar gives the shape, stricter checks the values | h2 "ยอมเขียนยาวขึ้น..." (A4-1) + quiz 1 | taught |
| 8 Exercise 7: from grammar to parser | same h2 (hand-written; no PEG generator in Python's standard library) | taught |
| 9 Exercise 8: regular expression | h2 "แบบสองบรรทัด..." + quiz 2 | taught (named groups not shown) |
| 10 Challenge 2 | exp "ครั้งหน้าใช้ชิ้นไหนซ้ำได้" | expander |

## 2-11 · Topic 15 Estimating, first half
| Section / idea | Where | Status |
|---|---|---|
| 1, 2 useful answers with missing information; feel for size (Tip 23) | opening; h2 "เช้าวันรุ่งขึ้น...", last paragraph; which part is worth speeding up: one line in "พรุ่งนี้ลองทำ" | taught |
| 3 What to Say: come back later | opening | taught |
| 4, 5 how exact; the unit tells | opening (what the answer is for); h2 "เช้าวันรุ่งขึ้น..." ("ราว 14"); time units in 2-12 | taught |
| 6 ask someone who has done it | h2 "หนึ่งในสิบ หรือหนึ่งในห้า" | taught |
| 7 scope in the answer | h2 "เช้าวันรุ่งขึ้น..." | taught |
| 8, 10 rough model, accepted error | h2 "เลขไหนมีผลจริง" | taught |
| 9 a better question | h2 "เช้าวันรุ่งขึ้น..." | taught |
| 11, 12 parts that add or multiply; care where it counts | h2 "เลขไหนมีผลจริง" + figure + quiz 1; arrivals over time in h2 "เฉลี่ยบอกว่าพอ..." | taught |
| 13, 14 reasons for values; smaller estimates | opening (1.1 days from last month's history), h2 "หนึ่งในสิบ หรือหนึ่งในห้า"; estimates multiplied: quiz 3 | taught |
| 15 calculate with several values | listing and figure in h2 "เลขไหนมีผลจริง", h2 "หนึ่งในสิบ..." | taught |
| 16 a strange result is information | h2 "เฉลี่ยบอกว่าพอ..." (run, listing in exp) + quiz 2 | taught |
| Exercises 9, 10 | exp "ไฟทางเดิน 60 ดวง" | expander |

## 2-12 · Topic 15 Estimating, second half
| Section / idea | Where | Status |
|---|---|---|
| 1 time units as a promise | h2 "พรุ่งนี้ลองทำ" (one distance only: said in months) + quiz 1; the other rows of the authors' guide are not given | brief |
| 2 scenarios instead of one number | h2 "\"สองเดือน\" ของแบงค์..." | taught |
| 3, 4, 5 PERT, padding, doubt | same h2 | taught |
| 6 experience on the same project (Tip 24) | h2 "เลขที่ดูมั่นใจที่สุด..." + figure | taught |
| 7 steps: needs, risk first, build and join, confirm | h2 "เลขที่ดูมั่นใจ...", h2 "คอนโดต้องการวันที่ไปทำไม" | taught |
| 8 vague start; exceptions | h2 "เลขที่ดูมั่นใจ..." (run); exceptions near the end, before the quiz | taught |
| 9 correct after each round | same two h2 + exp + quiz 2 | taught |
| 10 managers want one number | h2 "คอนโดต้องการวันที่ไปทำไม" | taught |
| 11, 12 record and find out why | h2 "สมุดที่บอกว่าเราพลาดแบบไหน" + quiz 3 (that estimates improve is not claimed) | taught |
| 13 Challenge: log, 50% | same h2 | taught |
