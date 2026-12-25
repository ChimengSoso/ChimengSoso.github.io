# Coverage map · Fight Fraud with Machine Learning · Chapter 6 "Document forgery detection using computer vision" (p.193-240, MEAP v16)

Written 2026-12-25. Seven episodes, 15 June to 3 July of our สมมุติ payout desk. Nothing of the book was run. Titles and page ranges only, no book text. Idea ids: `<digest episode>#<bullet>`. h2 names are shortened.

| Idea | Pages | Where taught | Status |
|---|---|---|---|
| 6.1#1 what counts as document fraud | p.194 | 6-1 · "ในใบนี้มีอะไรเป็นของแท้บ้าง" | taught |
| 6.1#2 three kinds by what is genuine | p.194 | 6-1 · same h2 (table), quiz 3 | taught |
| 6.1#3 traces in the picture and in the content | p.199 | 6-1 · "เก้าใบที่รู้คำตอบแล้ว", figure | taught |
| 6.1#4 the two do not go together | p.199 | 6-1 · "เก้าใบที่รู้คำตอบแล้ว" | taught |
| 6.1#5 read by machine, then compare sums | p.199, 237 | 6-1 · "ให้โปรแกรมบวกเลขแทนธาร", quiz 2 | taught |
| 6.1#6 only the picture check is built | p.199, 237 | 6-1 · "ให้โปรแกรมบวกเลขแทนธาร"; 6-7 · "ยังข้องใจเรื่องไหน ก็ลองเรื่องนั้น" | taught |
| 6.2#1 one answer per image or per pixel | p.201-202 | 6-2 · "เปลี่ยนจากหนึ่งคำตอบเป็นเจ็ดสิบสอง" | taught |
| 6.2#2 side features (shortcut) | p.202 | 6-2 · "ชนะโดยไม่ได้ดูตัวเลข", quiz 1 | taught |
| 6.2#3 an area shows a person what to check | p.202 | 6-2 · "ปิดทีละส่วน แล้วถามใหม่", "เปลี่ยนจากหนึ่งคำตอบเป็นเจ็ดสิบสอง" | taught |
| 6.2#4 two classes per pixel | p.202 | 6-2 · "เปลี่ยนจากหนึ่งคำตอบเป็นเจ็ดสิบสอง" | taught |
| 6.2#5 the price: labels mark places | p.200 | 6-2 · "ใครลากกรอบ แล้วรูปมาจากไหน" (box drawn from the original slip) | taught |
| 6.2#6 box to mask | p.206 | 6-2 · "แผ่นเฉลยมาจากเลขสี่ตัว", figure, quiz 2 | taught |
| 6.3#1 an ordinary window sees direct neighbours | p.203 | 6-3 · "เลขสามตัวเดิม แค่ยืนห่างกัน", figure | taught |
| 6.3#2 gaps, same number of weights (atrous) | p.204 | 6-3 · same h2, quiz 1 | taught |
| 6.3#3 dilation rate | p.204 | 6-3 · same h2 | taught |
| 6.3#4 several distances side by side (ASPP) | p.202 | 6-3 · "มองไกลอย่างเดียวก็พลาด"; "ไล่จากคำตอบกลับไปหารูป" (table) | taught |
| 6.3#5 keeps the position that shrinking loses | p.202 | 6-3 · "ย่อรูปก็มองไกลได้ แต่ลืมว่าอยู่ตรงไหน", quiz 2 | taught |
| 6.3#6 the 1x1 window mixes channels | p.204 | 6-3 · "สองแผ่นเหลือหนึ่ง" (table), "ไล่จากคำตอบกลับไปหารูป" (weights saved), quiz 3 | taught |
| 6.3#7 a digit looks foreign only beside others | ours | 6-3 · opening, "เลขสามตัวเดิม แค่ยืนห่างกัน" | taught |
| 6.4#1 pairs, fetched and handed out in batches | p.204, 206-208 | 6-4 · "สลิปใบที่ 37 ได้สอนกี่ครั้ง" | taught |
| 6.4#2 one size, 256x256 | p.207-208 | 6-4 · "เลข 8 เหลือห้าจุด", figure, quiz 2 | taught |
| 6.4#3 always "genuine" makes few mistakes | p.209 | 6-4 · opening, "คนขี้เกียจเสียค่าปรับน้อยที่สุด" | taught |
| 6.4#4 mistakes on the rare class cost more | p.209-210 | 6-4 · "ขึ้นราคาช่องที่ถูกแก้"; 6-6 · "ของจริงเยอะขนาดนี้ คนขี้เกียจไม่ยิ่งสบายหรือ" (mix of a batch, table) | taught |
| 6.4#5 too little, too much | p.209 | 6-4 · "ขึ้นราคาช่องที่ถูกแก้" (table), quiz 1 | taught |
| 6.4#6 epoch, validation after each | p.211 | 6-4 · "สลิปใบที่ 37 ได้สอนกี่ครั้ง", quiz 3 | taught |
| 6.4#7 the test part stays unseen | p.205, 212 | 6-4 · "สลิปใบที่ 37 ได้สอนกี่ครั้ง" | taught |
| 6.4#8 falling loss is a sign, not a result | p.212 | 6-4 · "ลอสลงสวย แล้วดีใจได้หรือยัง" | taught |
| 6.5#1 test loss close to the others | p.212 | 6-5 · "ลอส 0.011 กับ IoU 0.003" | taught |
| 6.5#2 overlap by union, IoU | p.213-214 | 6-5 · "นับช่องที่ทับกัน", figure, quiz 1 | taught |
| 6.5#3 a threshold makes an area | p.214-215 | 6-5 · "ระบายเมื่อเกินเท่าไร" (table) | taught |
| 6.5#4 best 0.003 although the loss looked fine | p.216 | 6-5 · "ลอส 0.011 กับ IoU 0.003", "ระบายเมื่อเกินเท่าไร", quiz 2 | taught |
| 6.5#5 probabilities as colours on the receipt | p.216-218 | 6-5 · "แดงเข้มนั้นสูงแค่ไหน" (table), quiz 3 | taught |
| 6.5#6 good on training, bad on test: overfitting | p.219 | 6-5 · "ใบเก่าชี้ถูก ใบใหม่ชี้ที่เดิม", second figure | taught |
| 6.5#7 always the same zones | p.219 | 6-5 · "ใบเก่าชี้ถูก ใบใหม่ชี้ที่เดิม"; 6-2 · "เห็นว่าชี้ตรงไหน ยังไม่ได้แปลว่าคิดถูก" | taught |
| 6.5#8 more labelled data, and none left | p.219 | 6-5 · "ใบเก่าชี้ถูก ใบใหม่ชี้ที่เดิม" | taught |
| 6.6#1 two jobs inside one | p.220 | 6-6 · "1,391 ใบที่เคยสอนได้แค่คำว่า" | taught |
| 6.6#2 main and auxiliary task share what they learn | p.196, 219-221 | 6-6 · "รู้จักตัวหนังสือแล้วช่วยหาเลขแปลกตรงไหน" (table), quiz 1 | taught |
| 6.6#3 labels from an expert model | p.222 | 6-6 · "ใครจะวง 1,400 ใบ" | taught |
| 6.6#4 people better, machine cheaper | p.222 | 6-6 · "ใครจะวง 1,400 ใบ", "สระบนหายไป 24 กรอบ" | taught |
| 6.6#5 a strong language model judging a weaker one | p.222 | 6-6 · "ใครจะวง 1,400 ใบ" | brief |
| 6.6#6 from points to boxes | p.222-225 | 6-6 · "กรอบหนึ่งกรอบมาจากไหน", figure | taught |
| 6.6#7 look at the labels, widen the boxes | p.226-227 | 6-6 · "สระบนหายไป 24 กรอบ", quiz 3 | taught |
| 6.6#8 0, 1, 2 with altered drawn last | p.228-230 | 6-6 · "เพิ่มเลข 2 ลงในแผ่นเฉลย" (sketch), quiz 2 | taught |
| 6.7#1 same network, three outputs and weights | p.230 | 6-6 · "เพิ่มเลข 2 ลงในแผ่นเฉลย"; 6-7 · "เล่มก็เปลี่ยนสามอย่างพร้อมกัน" (table) | taught |
| 6.7#2 losses of the two cannot be compared | p.231 | 6-7 · "ลอสแพงขึ้น แต่ชี้แม่นกว่า", quiz 2 | taught |
| 6.7#3 IoU over 0.25 against 0.003 | p.234 | 6-7 · "เล่มก็เปลี่ยนสามอย่างพร้อมกัน", "0.25 หน้าตาเป็นอย่างไร", figure | taught |
| 6.7#4 heat maps hit better, text found too | p.235-237 | 6-7 · "0.25 หน้าตาเป็นอย่างไร" | brief |
| 6.7#5 the book's reason | p.235 | 6-7 · "เล่มก็เปลี่ยนสามอย่างพร้อมกัน"; 6-6 · "รู้จักตัวหนังสือแล้วช่วยหาเลขแปลกตรงไหน" | taught |
| 6.7#6 ways on | p.237 | 6-7 · "ยังข้องใจเรื่องไหน ก็ลองเรื่องนั้น" (table) | taught |

Skipped: imports, data set and loader classes, the detector's nested functions, address of its model file (tools, not ideas); how forgers work (named in a figure of the book, never told); the remark on AlexNet (doubtful, 6-n).
Results, each told once with data set, page and "เราไม่ได้รันเอง": 6-4 losses of the first model; 6-5 test loss 0.011 and IoU 0.003; 6-7 IoU over 0.25 and test loss 0.308. 6-7 repeats 0.003 for comparison.
Ours, marked in the text: money in our own account first, one line closes one bill, shortcut, covering a part, loose boxes, how many cells make a case, sizes of DeepLabV3 (torchvision source, opened 25 Dec 2026), lazy answer and tipping point, digits after shrinking, blended masks, scale beside a heat map, genuine slips in the average, why the helper task can help (table), sample check of machine labels, third class against two heads, ablation, what the report leaves out.
