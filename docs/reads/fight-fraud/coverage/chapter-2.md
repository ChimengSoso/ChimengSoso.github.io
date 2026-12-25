# Coverage map · Fight Fraud with Machine Learning · Chapter 2 "Rule-based fraud detection: a phishing example" (p.34-67, MEAP v16)

Written 2026-12-25. Five episodes, 2 to 27 February of our สมมุติ payout desk. Nothing of the book was run. Titles and page ranges only, no book text. Idea ids: `2.<digest episode>#<bullet>`. h2 names are shortened.

| Idea | Pages | Where taught | Status |
|---|---|---|---|
| 2.1#1 few good yes/no questions | p.34 | 2-1 · "คำถามที่ทำให้กองเล็กลง" | taught |
| 2.1#2 one case is not enough | p.35 | 2-1 · "แฟ้มเดียว" | taught |
| 2.1#3 rows, columns, answer | p.37-38 | 2-1 · "หัวคอลัมน์" and figure | taught |
| 2.1#4 somebody measured the columns | p.38 | 2-1 · "ของเล่มคือหน้าเว็บ" | taught |
| 2.1#5 order of work | p.35 | 2-1 "หัวคอลัมน์", "ช่องที่ดูเหมือน"; 2-2 "ลองทีละข้อ"; 2-3 "วาดแบบไหน" | taught, spread as questions |
| 2.1#6 types and ranges first | p.39-40 | 2-1 · "ช่องที่ดูเหมือน" (highest and lowest value, blank is not 0) | taught |
| 2.1#7 check values, not names or types | p.39 | 2-1 · "ช่องที่ดูเหมือน", quiz 2 | taught |
| 2.1#8 half and half | p.38 | 2-1 · "กองครึ่งต่อครึ่ง", quiz 3; 2-5 "ย้ายกฎ" | taught |
| 2.1#9 method carries over | p.34 | 2-1 · "คำถามที่ทำให้กองเล็กลง" | brief |
| 2.2#1 each signal alone | p.41 | 2-2 · "ลองทีละข้อ" | taught |
| 2.2#2 turn a wrong signal round | p.41 | 2-2 · "สัญญาณที่ชี้ผิดทาง", quiz 3 | taught |
| 2.2#3 why accuracy is allowed here | p.41 | 2-2 · "นับว่าถูกกี่ใบ" | taught |
| 2.2#4 open the four-box table | p.42-44 | 2-2 · "ถูกเกือบเท่ากัน", figure, quiz 2 | taught |
| 2.2#5 best: domain mismatch (book: certificate; other sources: most frequent domain in the page) | p.43-44, 57 | 2-1 · "หัวคอลัมน์ที่อ่านได้สองแบบ"; 2-2 · "ถูกเกือบเท่ากัน" | taught |
| 2.2#6 second: sends to mail, inverse | p.44-45 | 2-2 · "ทำไมร้านปกติ", quiz 1 | taught |
| 2.2#7 a constant column | p.45-46 | 2-2 · "ลองทีละข้อ" | taught |
| 2.2#8 combinations explode | p.46 | 2-2 · opening, "ลองทีละข้อ" | taught |
| 2.3#1 a count needs another ruler | p.47 | 2-1 "ช่องที่ดูเหมือน"; 2-3 "ห่างกันห้า" | taught |
| 2.3#2 distance against spread, F-test | p.47 | 2-3 · "ห่างกันห้า", figure, worked division, blind spot | taught |
| 2.3#3 p-value, line at 0.01 | p.48-49 | 2-3 · "บังเอิญหรือเปล่า", quiz 2 | taught |
| 2.3#4 available in time, how often missing | p.47 | 2-3 · "ตอนต้องตัดสิน", quiz 1 | taught |
| 2.3#5 picture by number of values | p.49-55 | 2-3 · "วาดแบบไหน" | taught |
| 2.3#6 strongest: three-valued link score | p.49-51, 59 | 2-3 · "ถ้าร้านถามว่ากักเพราะอะไร" | taught; meaning not given by the book, half of it from Baklizi et al. 2025 |
| 2.3#7 dashes | p.54, 60 | 2-3 · "เลขที่เด่น" | taught |
| 2.3#8 try every cut | p.60-61 | 2-3 · "เลขที่เด่น", figure, quiz 3 | taught, with the early stop |
| 2.3#9 weakest: digits | p.55 | 2-3 · "บังเอิญหรือเปล่า" (last paragraph) | taught |
| 2.3#10 endless cuts, door to learning | p.55 | 2-3 · "ถ้าร้านถาม" (last paragraph) | brief |
| 2.4#1 simple and compound rules | p.58, 62-63 | 2-4 · "วางการ์ดซ้อนกัน", "เพิ่มเงื่อนไขที่สาม" | taught |
| 2.4#2 OR more alarms, AND fewer | p.59 | 2-4 · "วางการ์ดซ้อนกัน", quiz 1 | taught |
| 2.4#3 baseline | p.57 | 2-4 · "วางการ์ดซ้อนกัน" | taught |
| 2.4#4 joining does not always help | p.58, 62 | 2-4 · "เปลี่ยนคู่แล้วดีขึ้นไหม", "คู่ไหนในเล่มต่อแล้วดีขึ้น" | taught |
| 2.4#5 rules that see different things | p.63-64 | 2-4 · "คู่ไหนในเล่มต่อแล้วดีขึ้น" | taught |
| 2.4#6 80.86 to 80.92 | p.63-64 | 2-4 · "เพิ่มเงื่อนไขที่สาม", quiz 3 | taught |
| 2.4#7 best of each kind, keep the winner | p.56 | 2-4 · "คู่ที่ไม่มีใครลอง" | taught |
| 2.4#8 joins grow fast | p.56, 59 | 2-4 · "คู่ที่ไม่มีใครลอง" | taught |
| 2.5#1 rule as a small program | p.65-66 | 2-5 · "โปรแกรมตอบอะไร" | taught |
| 2.5#2 shown with the dash rule only | p.64-65 | 2-5 · "โปรแกรมตอบอะไร" | taught |
| 2.5#3 same shell, larger rules | p.66 | 2-5 · "โปรแกรมตอบอะไร" | taught, with our objection |
| 2.5#4 minimum of a deliverable | p.67 | 2-5 · "โปรแกรมตอบอะไร", "เปิดคืนนี้" | taught |
| 2.5#5 limits of rules | p.46, 55, 59, 66-67 | 2-5 · "เดือนหน้าต้องปูการ์ดใหม่ไหม" | taught |
| 2.5#6 other measures apply to rules | p.67 | 2-5 · "ย้ายกฎ" (precision worked out) | taught |

Skipped: setting up the environment, notebook and command-line commands (nothing is run); the feature exercise of p.45 (needs the data set); the pandas and seaborn function names (tools, not ideas).
Ours, marked in the text: collection habits as the reason for odd signals, relabelling count for the p-value, OR + AND = sum of both rules, monthly numbers and the 1-in-100 calculation, the unknown answer for a blank field, the overlap of the two best rules (1,538 to 1,661 pages), where the six pages come from, the blind spot of the F-test, rules that go out of date and why the number of alarms hides it, our short and long rule on 80 cards (60 and 60), how to use a new set of cards.
