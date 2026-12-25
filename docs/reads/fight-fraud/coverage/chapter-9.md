# Coverage map · Fight Fraud with Machine Learning · Chapter 9 "Anti-money laundering for Bitcoin transactions using graph attention network" (p.307-349, MEAP v16)

Written 2026-12-25 by the writer. Seven episodes, 14 September to 9 October of our สมมุติ payout desk. Nothing of the book was run. Titles and page ranges only, no book text. Idea ids: `<digest episode>#<bullet>`.

| Idea | Pages | Where taught | Status |
|---|---|---|---|
| 9.1#1 laundering = crime money that looks like honest income | p.307 | 9-1 · "ร้าน ส คือปลายทางหรือเปล่า", term in "รายการเดิม พอวาดแล้วเห็นอะไร" | taught |
| 9.1#2 three stages | p.307-308 | 9-1 · same h2, middle, then end, then beginning | taught |
| 9.1#3 the sign is between payments, not in one | p.309 | 9-1 · "รายการเดิม พอวาดแล้วเห็นอะไร", figure, quiz 2 | taught |
| 9.1#4 AML, two legs | p.308 | 9-1 · "อย่าเพิ่งโทรหาร้าน", term | taught |
| 9.1#5 crypto: fast over borders, addresses instead of names | p.308 | 9-1 · "ทำไมเล่มไปดูบิตคอยน์", term, quiz 3 | taught |
| 9.1#6 tables judge line by line | p.309 | 9-1 · "โมเดลที่ผ่านมาดูทีละแถว" | taught |
| 9.2#1 a dot is a payment | p.312-313 | 9-2 · "วาดใหม่ ให้จุดเป็นรายการ", figure, quiz 1 | taught |
| 9.2#2 lines have a direction | p.313 | 9-2 · same h2, term | taught |
| 9.2#3 165 numbers on a dot, none on a line | p.312-313 | 9-2 · "เส้นไม่บอกว่าเงินก้อนใหญ่แค่ไหน" | taught |
| 9.2#4 most dots have no verdict | p.314 | 9-2 · "ร้อยรายการ ไม่มีใครรู้คำตอบเจ็ดสิบเจ็ด", table, quiz 3 | taught, the book's sentence on 29,894 corrected |
| 9.2#5 clean and dirty hang together | p.318 | 9-2 · "ค่าน้ำแข็งก็โดนป้ายไปด้วย", quiz 2 | taught |
| 9.2#6 only a part can be drawn | p.318 | 9-2 · "ภาพถ่ายทุกสองสัปดาห์" | taught |
| 9.3#1 plain model first (MLP) as yardstick | p.318-320 | 9-3 · "เส้นไม่มี แต่มีคนกระซิบ", "กันท่องจำด้วยการจับสลาก", term | taught, "without the web" corrected |
| 9.3#2 two outputs leave room for a third class | p.320 | 9-3 · "กันท่องจำด้วยการจับสลาก" | taught |
| 9.3#3 dropout | p.320 | 9-3 · same h2, term | taught |
| 9.3#4 validation and test | p.314-316 | 9-3 · "ซ้อมกับข้อสอบของวันเดียวกัน", quiz 3 | taught |
| 9.3#5 97.84 and 93.28 | p.325-326 | 9-3 · same h2, "โมเดลของเล่มผิด 1,120 ครั้ง" | taught |
| 9.3#6 accuracy hides unequal classes, F-score | p.324 | 9-3 · "เลขไหนทำให้มันโป๊ะแตก", figure, quiz 1-2 | taught |
| 9.4#1 each case for itself; in a web no order | p.328-330 | 9-4 · opening, "ถามรายการที่ส่งเงินมา" | taught |
| 9.4#2 embedding of a dot with its surroundings | p.330 | 9-4 · "แล้วส่วนไหนที่เรียน" | taught |
| 9.4#3 one layer = collect, then an ordinary layer | p.332 | 9-4 · "ถามรายการที่ส่งเงินมา", "แล้วส่วนไหนที่เรียน" | taught |
| 9.4#4 why average | p.332 | 9-4 · order in "ถามรายการที่ส่งเงินมา", quiz 1; fixed length in "แล้วส่วนไหนที่เรียน"; weighting in "เงินเข้าหลายทาง เสียงเบาลง", quiz 2 | taught, "averaging" made exact |
| 9.4#5 two layers = two steps | p.331-332 | 9-4 · "ถามต่ออีกรอบ ได้ยินไกลขึ้นอีกก้าว", figure | taught |
| 9.4#6 how far is a choice | p.332 | 9-4 · "ถามสามสิบรอบเลยดีไหม", quiz 3 | taught |
| 9.4#7 only the collecting is new | p.332 | 9-4 · "แล้วส่วนไหนที่เรียน" | taught |
| 9.4#8 list of lines as pairs | p.333 | 9-4 · "เครื่องต้องได้อะไรไปบ้าง" | taught |
| 9.5#1 a fixed average treats all alike | p.339 | 9-5 · "ใบที่น่าถามที่สุด ได้เสียงเบาที่สุด" | taught |
| 9.5#2 a learned weight per neighbour | p.340 | 9-5 · same h2, term | taught |
| 9.5#3 pair, score, shares | p.340-341 | 9-5 · backwards: "0.1 0.1 0.8", "ใครอยู่ในวงด้วย ส่วนแบ่งก็เปลี่ยน" (figure), "คะแนน 2.08 มาจากไหน", quiz 1-2 | taught |
| 9.5#4 one yardstick for all pairs | p.340 | 9-5 · "ไม้บรรทัดอันเดียว ใช้กับทุกเส้น", quiz 3 | taught |
| 9.5#5 several heads | p.341-342 | 9-5 · "อยากฟังเรื่องนาทีด้วย ต้องมีแถบที่สอง" | taught |
| 9.5#6 4 x 8 = 32, then 2 | p.343 | 9-5 · same h2 | taught |
| 9.6#1 same test for all three | p.335-337, 344-346 | 9-6 · "เลขที่เล่มพิมพ์ไว้" | taught |
| 9.6#2 the book's reading: each step helps | p.337, 346 | 9-6 · same h2, answered in "พันรายการผิด หลุดไปกี่รายการ", figure | taught |
| 9.6#3 the scores | p.326, 337, 346 | 9-6 · same h2 (table) | taught |
| 9.7#1 t-SNE | p.321-322 | 9-7 · "ผังที่นั่งงานแต่ง" (table), term, quiz 1 | taught |
| 9.7#2 pictures before and after, for three models | p.322-347 | 9-7 · "กดเลขสองตัวให้เหลือสองตัว" | taught |
| 9.7#3 pictures help to talk and to find | p.348 | 9-7 · same h2, last paragraph | taught |
| 9.7#4 big webs, GraphSAGE | p.347, 349 | 9-7 · "เพื่อนบ้านเยอะเกินไป ก็สุ่มถาม", term | taught |
| 9.7#5 other webs in fraud work | p.349 | 9-7 · "สัญญาณข้อที่สาม" | taught |

Skipped: the origin story of the word, kinds of business, the company case, the year of a law, all listings, logs line by line, weight decay, the missing base-class call (p.332, 341), wrong figure numbers except p.347.
Results, each with its page and "เราไม่ได้รันเอง": 9-3 MLP; 9-6 all three, and the other set of p.349.
Ours, marked in the text: the fourteen shops, ice shop, four lines of a log, 1,000 payments, P7 and P8, five dots in a row, shares and scores, caught / missed / accused worked back under the assumption of about 1,083 illicit in the test part, three seeds, 60 dots, the third plain sign, the sheet for compliance. Outside sources: arXiv 1908.02591, 2604.19514, 1801.07606, 1706.02216; PyTorch Geometric (GCNConv, GATConv); distill.pub on t-SNE; developer.bitcoin.org; Kaggle page of the data owner.
