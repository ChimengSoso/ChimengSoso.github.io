# Coverage map · Fight Fraud with Machine Learning · our chapter 11 = the book's Appendix B "Rundown of various classical ML models for phishing detection" (p.387-412, 419-425; p.412-418 is in our chapter 10)

Written 2026-12-25. Three episodes, 9 to 27 November of our สมมุติ payout desk. Nothing of the book was run. Titles and page ranges only, no book text. Idea ids: `<digest episode>#<bullet>`. h2 names are shortened.

| Idea | Pages | Where taught | Status |
|---|---|---|---|
| B.1#1 learning replaces joining by hand, same signals | p.389 | 11-1 · "เอาคะแนนของเล่มมาวางใหม่", p3-p4 | taught, with its limit (link 11-3) |
| B.1#2 judged on unseen rows | p.394-395 | 11-1 · "ใครได้ข้อสอบง่ายกว่า" | reminded, link 3-2 |
| B.1#3 id column out | p.391 | 11-1 · "ทุกเช้าต้องมีครบ 48 ช่อง" | taught, own example |
| B.1#4 like scale for models that add or measure | p.392 | 11-1 · "เครื่องถือ 48 ช่อง" | taught, link 3-4 |
| B.1#5 smallest and largest from the training part | p.397 | 11-1 · same h2, quiz 3 | taught |
| B.1#6 accuracy allowed, halves | p.397 | 11-1 · "ใครได้ข้อสอบง่ายกว่า" | taught |
| B.1#7 first simple model beats the best rule | p.397 | 11-1 · opening, "เอาคะแนนของเล่มมาวางใหม่" | taught, corrected (3 columns against 48, no fair test in the book) |
| B.1#8 cleaning depends on the data | p.390 | 11-1 · "ทุกเช้าต้องมีครบ 48 ช่อง", last paragraph | taught |
| B.1#9 fixed seed | p.397 | 11-1 · "ใครได้ข้อสอบง่ายกว่า", term | taught |
| B.1#10 quality and running cost | p.389 | 11-1 · "ช้ากว่าสิบสองเท่า" | taught |
| B.2#1 grid, random | p.398 | 11-2 · "ห้าสิบมาจากไหน", term | taught, link 3-7 |
| B.2#2 trying stays inside the training part | p.401 | 11-2 · "รอบเดียวชี้ผิดตัวได้", last two paragraphs (our envelope, the 2,000 pages), quiz 3 | taught, link 3-2 |
| B.2#3 k-fold, mean | p.401 | 11-2 · same h2, figure, term | taught by hand |
| B.2#4 10 x 5 = 50 | p.401 | 11-2 · "ห้าสิบมาจากไหน" | taught |
| B.2#5 93.85 to 94.15, time | p.401-402 | 11-2 · opening, "หกหน้านี้โชคหรือฝีมือ", "มีเวลาสองวัน" | taught, with chance |
| B.2#6 every step is a trade | p.402 | 11-2 · "มีเวลาสองวัน" p1 | taught, three things to spend two days on |
| B.2#7 more tries may bring more | p.402 | 11-2 · "ค่าที่ชนะอยู่ริมสุดของช่วงหรือเปล่า", quiz 2 | taught |
| B.3#1 no kind wins everywhere | p.393 | 11-3 · "ย้ายสนามแล้วใครชนะ", quiz 3 | taught, link 3-8 |
| B.3#2 changing the model is a few words | p.403 | 11-3 · same h2 | brief |
| B.3#3 nearest neighbours, near ones louder | p.404 | 11-3 · "ห้าชื่อ คิดอยู่สามแบบ" (0.55 against 1) | taught, link 10-2 |
| B.3#4 one tree, no scaling, mixed kinds of column | p.405-407 | 11-3 · same h2, figure, paragraph on 20,000 baht | taught |
| B.3#5 forest | p.409-410 | 11-3 · same h2, "อันดับหนึ่งชนะอันดับสอง" | taught (20 pages fewer for 84 trees), link 3-7 |
| B.3#6 boosting best, search slowest | p.412 | 11-3 · same two h2s | taught |
| B.3#7 step size damps each tree | p.412 | 11-3 · "ห้าชื่อ คิดอยู่สามแบบ" | brief, link 3-8 |
| B.5#1 same input for rule and model | p.419 | 11-1 · "ให้ดูข้อเดียวเท่ากัน", figure, quiz 1 | taught by hand |
| B.5#2 one column, 68.75% | p.420 | 11-1 · "เอาคะแนนของเล่มมาวางใหม่" | taught |
| B.5#3 file loaded once, several asked together | p.421-422 | 11-1 · "ช้ากว่าสิบสองเท่า", last paragraph | taught, link 3-10 |
| B.5#4 same columns, same scale | p.424 | 11-1 · "ทุกเช้าต้องมีครบ 48 ช่อง" | taught |
| B.5#5 the rule answers faster | p.423 | 11-1 · "ช้ากว่าสิบสองเท่า", quiz 2 | taught, corrected |
| repeated rows | p.392 | 11-3 · "เลข 98.95 บอกว่าสอบกี่หน้า", "แฝดช่วยคะแนนได้มากแค่ไหน", term | taught, our calculation |

Skipped: all listings; the opening about language models and the 2015 paper (p.387-388); the board of settings (p.399); the toy tree with age and country (p.406); the bar charts B.8 to B.13.
Results, each with its page and "เราไม่ได้รันเอง": 11-1 67.76, 68.75, 80.92, 93.85, 98.95, 1.43 and 0.116 ms, 0.19 s; 11-2 94.15, 8.57 s; 11-3 94.15, 95.35, 97.3, 98.3, 98.95, 73.5 and 8.45 s. 93.85 and 93.55 (p.418) stand in 11-3 again, only to count the pages of the exam. The best score stands in 11-1 (against one column) and in 11-3 (against the other models).
Ours, marked in the text: twenty cards, two by two table, ten cards in five rounds, the coin table, the edge of the range, ข้าวฟ่าง's exam, pages counted out of 2,000, repeated rows between the two parts, three ways of answering, four logins that adding cannot separate.
