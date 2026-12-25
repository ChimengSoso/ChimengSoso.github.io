# Coverage map · Fight Fraud with Machine Learning · Chapter 8 "Detect voice faking using transformers" (p.283-306, MEAP v16)

Written 2026-12-25 by the writer, corrected after the book check and the depth check. Five episodes, 14 to 28 August of our สมมุติ payout desk. Nothing of the book was run. Titles and page ranges only, no book text. Idea ids: `<digest episode>#<bullet>`. The digest had six episodes; its episode 2 is told inside 8-4.

| Idea | Pages | Where taught | Status |
|---|---|---|---|
| 8.1#1 machine voices are ordinary, sounding natural proves nothing | p.283-284 | 8-1 · "แล้วในสายอาจเป็นใครได้บ้าง" | taught |
| 8.1#2 what counts as faking, invented voices too | p.284 | 8-1 · same h2 | taught |
| 8.1#3 works well on the phone | p.284 | 8-1 · same h2 (reasons ours) | taught |
| 8.1#4 an experienced head was taken in | p.284 | 8-1 · "มีแต่มือใหม่ที่พลาดหรือ" | taught |
| 8.1#5 no large sum because of one call | p.284 | 8-1 · "อะไรที่ปลายสายแตะได้", figure, "สองคนที่ได้ยินสายเดียวกัน", quiz 1-3 | taught, the mailed invoice corrected; a code word in one line at the exception of the boss |
| 8.1#6 people forget rules in a hurry, hence detection | p.284 | 8-1 · "มีแต่มือใหม่ที่พลาดหรือ", "ครั้งหน้าอัดไว้ได้ไหม" | taught |
| 8.2#1 both kinds of examples are needed | p.285 | 8-4 · "ถ้าเราทำกองเสียงเอง" | taught |
| 8.2#2 real from readers, fake from text-to-speech | p.285 | 8-4 · same h2 | taught |
| 8.2#3 what was levelled, and why | p.286 | 8-4 · same h2 (table) | taught |
| 8.2#4 three parts | p.286 | 8-4 · "แก้ที่ไหนก่อน" (sizes), "ร้อยคลิป ผิดกี่คลิป", "กองกลางอาจเป็นคนในครอบครัว" | taught |
| 8.3#1 sound = pressure measured many times | p.286 | 8-2 · "ต่ำกับสูง นับจากจำนวนลูกคลื่น" | taught |
| 8.3#2 16,000 a second, 32,000 for a clip | p.286 | 8-2 · same h2, "จะรู้ได้อย่างไรว่าตารางเพี้ยน" | taught |
| 8.3#3 single measurements say little | p.287 | 8-2 · "ต่ำกับสูง นับจากจำนวนลูกคลื่น" | taught |
| 8.3#4 short pieces, how much low and high | p.287 | 8-2 · opening, "อ่านจากกระดาษก็รู้ว่าเสียงไหน", figure | taught |
| 8.3#5 MFCC, spaced like the ear, packed tightly | p.287 | 8-2 · "พูดดังขึ้น ทำไมเลขเปลี่ยนทุกช่อง" (table), "ต่ำกับสูง นับจากจำนวนลูกคลื่น" (a mixed wave split by hand on eight points, ours; bands), quiz 2 | taught |
| 8.3#6 161 rows of 20 | p.288, 290 | 8-2 · "จะรู้ได้อย่างไรว่าตารางเพี้ยน", rule for the count in "เคาะโต๊ะตรงรอยตัด" | taught |
| 8.3#7 the eye sees nothing in the picture | p.291 | 8-2 · "จะรู้ได้อย่างไรว่าตารางเพี้ยน", quiz 3 | taught |
| 8.3#8 people choose what the model sees | ours | 8-2 · "ทิ้งไปเก้าในสิบ" | taught |
| 8.4#1 fetch, make the table, groups of 32 | p.288-290 | 8-3 · "เล็กมาก และฟังได้ไม่ยาว" | taught |
| 8.4#2 reading half only, two scores | p.293-295 | 8-3 · "พี่หลิวอยากได้คำตอบเดียว", "ช่วงที่ 90 อยากรู้เรื่องช่วงที่ 12" | taught |
| 8.4#3 order is unknown, position is added | p.295 | 8-3 · "เขียนเลขลำดับแล้ว ทำไมยังเท่ากัน" (table), "ช่วงที่ 90 อยากรู้เรื่องช่วงที่ 12" | taught |
| 8.4#4 moments relate, 20 to 64 to 20 | p.296 | 8-3 · same two h2 | taught |
| 8.4#5 average over all moments | p.296 | 8-3 · "161 แถว เหลือแถวเดียว", figure, quiz 1 | taught |
| 8.4#6 two scores, the larger wins | p.296-297 | 8-3 · "พี่หลิวอยากได้คำตอบเดียว", quiz 2 | taught |
| 8.4#7 one head, one layer, about 4,400 weights | p.295 | 8-3 · "เล็กมาก และฟังได้ไม่ยาว" | taught, the count is ours |
| 8.4#8 at most 1,000 moments | p.293, 295 | 8-3 · same h2; 8-5 · "ฝึกกับสองวินาที แล้วมาฟังสายยาว" | taught |
| 8.5#1 ten rounds, a look at the middle pile | p.296-298 | 8-4 · "ร้อยคลิป ผิดกี่คลิป", "กองกลางอาจเป็นคนในครอบครัว" | reminded (4-3, 6-4) |
| 8.5#2 error falls, middle accuracy rises | p.298 | 8-4 · "กองกลางอาจเป็นคนในครอบครัว", quiz 3 | taught |
| 8.5#3 69.49% on the test part | p.299 | 8-4 · "ร้อยคลิป ผิดกี่คลิป", figure | taught |
| 8.5#4 better than guessing, not the best | p.299 | 8-4 · same h2, "แก้ที่ไหนก่อน" | taught |
| 8.5#5 more data, larger model, other settings | p.299 | 8-4 · "แก้ที่ไหนก่อน", quiz 1 | taught |
| 8.6#1 does it hold for another origin | p.299 | 8-5 · "ของปลอมคนละชนิด" | taught |
| 8.6#2 made by voice conversion, background kept | p.300-301 | 8-5 · same h2 | taught, how it is made left out |
| 8.6#3 same preparation as in training | p.302 | 8-5 · "ฝึกกับสองวินาที แล้วมาฟังสายยาว" | taught |
| 8.6#4 long recordings are cut | p.302-303 | 8-5 · same h2, expander | taught |
| 8.6#5 several verdicts become one | p.304 | 8-5 · "สองท่อนในเจ็ดว่าแปลก" (table) | taught |
| 8.6#6 one real, one altered, all pieces right | p.304 | 8-5 · "สองช่องจากหกสิบสี่", figure, "เจ็ดท่อนไม่ใช่เจ็ดข้อสอบ", quiz 1-2 | taught |

Skipped: how fakes are made, tools and links; the names of well-known people and of systems that make speech; product names; all listings; file sizes; the slips on 9839 and on zeros in the position table, on labels 0 and 1 (p.299).
Results, each with its page and "เราไม่ได้รันเอง": 8-4 middle and test accuracy; 8-5 two recordings of 64.
Ours, marked in the text: the call and four rules, the consent papers for the two clips of the vendor, eight points and the swing, what comes with the caller against what we hold, the second person needs own evidence, the house rule for voices (never told as law), boxes and hills, the trace that may be thrown away, clips ก and ข, the shuffle test, the partition, three readings of 332 errors, ten in ten thousand, domain shift, the coin and 48%, seven pieces are one test, the empty table, a green light may release nothing. Outside sources: torchaudio (8-2), PyTorch (8-3, 8-4), page of the data set (8-4).
