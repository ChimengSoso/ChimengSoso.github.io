# Coverage map · Fight Fraud with Machine Learning (MEAP v16) · Chapter 1 "What is fraud and fraud detection?" (p.1-33)

Written 2026-12-25. Seven episodes, 12 to 30 January at our สมมุติ payment company "แอปรับเงิน". Nothing was run. Printed pages. Titles and page ranges only, no book text; h2 names are shortened. Ids `1.E#k` = digest episode E, idea k.

## Sections
| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.1-2 | 1-1 · "เรื่องเก่าในที่ใหม่" | taught |
| 1.1 What fraud is | p.3-6 | 1-1 · "สามบรรทัดในบันทึก", "ใครเสีย ใครได้", "เรื่องเก่าในที่ใหม่" | taught |
| 1.2 Fraud detection (opening) | p.7 | 1-1 · "สามบรรทัดในบันทึก", "หกสิบข้อความ" | taught |
| 1.2.1 Rules | p.8-9 | 1-3 · "ไฟล์กฎอายุสองปี", "คำถามใช่หรือไม่ใช่", "แล้ววันจันทร์" | taught |
| 1.2.2 Limits of rules | p.9-10 | 1-3 · "ไฟล์กฎอายุสองปี", "แล้ววันจันทร์", "ถ้าไม่มีพี่หลิว" | taught |
| 1.3 Machine learning | p.10-13 | 1-4 · "ให้ดูแค่การ์ดกับคำตอบ", "คนยังต้องเลือก"; 1-3 · "ถ้าไม่มีพี่หลิว" | taught |
| 1.4 Deep learning | p.13-15 | 1-4 · "การ์ดใบที่ไม่มีช่อง", "แล้วทำไมไม่ใช้ดีปเลิร์นนิง" | taught |
| 1.5 Kinds of fraud, three lenses, 1.5.1 | p.16-20 | 1-5 · all h2 | taught |
| 1.5.2 Identity fraud | p.20-22 | 1-2 · "เอกสารจริงทุกใบ" | taught |
| 1.5.3 Transaction fraud | p.22 | 1-2 · "แต่ละใบรอได้", "2,400 บาท" | taught |
| 1.5.4 Document forgery | p.23 | 1-2 · "เลขหนึ่งตัวในรูปบิล" | taught |
| 1.6, 1.6.1 to 1.6.3 Measures | p.24-28 | 1-6 · all h2; weighted F in 1-7 · "ถ้ากลัวหลุด" | taught |
| 1.6.4 Threshold and curve | p.28-31 | 1-7 · all h2 | taught |
| Summary | p.32-33 | repeats the chapter | skipped: nothing new; two claims softened (errata 1-b, dated claim on deep learning) |

## Ideas
| Id | Idea in our words | Where |
|---|---|---|
| 1.1#1 | three parts of a fraud | 1-1 · "ใครเสีย ใครได้" |
| 1.1#2 | the victim trusts the real name | 1-1 · "ใครเสีย ใครได้" |
| 1.1#3 | offline: same parts, other defence | 1-1 · "เรื่องเก่าในที่ใหม่" |
| 1.1#4 | phishing; secret and money at two moments | 1-1 · "สามบรรทัดในบันทึก", figure |
| 1.1#5 | look at the address and where the typing goes | 1-1 · "หกสิบข้อความ" |
| 1.1#6 | one expert does not scale | 1-1 · "หกสิบข้อความ" |
| 1.1#7 | ignoring everything also costs | 1-1 · "หกสิบข้อความ", quiz 3 |
| 1.1#8 | online fraud grows and changes | 1-1 · "เรื่องเก่าในที่ใหม่" |
| 1.1#9 | what a fraud detection system is | 1-1 · "สามบรรทัดในบันทึก" |
| 1.1#10 | fixed rules fall behind; learned models with rules | 1-1 · "เรื่องเก่าในที่ใหม่" |
| 1.2#1 | theft and use of an identity are two events | 1-2 · "เอกสารจริงทุกใบ" |
| 1.2#2 | genuine but stolen papers: look at behaviour | 1-2 · "เอกสารจริงทุกใบ", quiz 1 |
| 1.2#3 | a face picture must be told from a live face | 1-2 · "เอกสารจริงทุกใบ" (no method) |
| 1.2#4 | identity fraud crosses industries | 1-2 · "เอกสารจริงทุกใบ" |
| 1.2#5 | all three kinds of data | 1-2 · "เอกสารจริงทุกใบ" |
| 1.2#6 | the amount is a signal, read against the card's past | 1-2 · "2,400 บาท", figure |
| 1.2#7 | payments follow a protocol, so a table | 1-2 · "2,400 บาท" |
| 1.2#8 | speed (latency, throughput) is a requirement | 1-2 · "แต่ละใบรอได้", quiz 2 |
| 1.2#9 | forged papers, to claim or to pass as someone | 1-2 · "เลขหนึ่งตัวในรูปบิล" |
| 1.2#10 | the trace is in the picture | 1-2 · "เลขหนึ่งตัวในรูปบิล" |
| 1.3#1 | a rule is a yes/no question | 1-3 · "คำถามใช่หรือไม่ใช่" |
| 1.3#2 | three sources of rules | 1-3 · table, "คำถามใช่หรือไม่ใช่" |
| 1.3#3 | a strong check fails when the other side holds the thing checked | 1-3 · "แล้ววันจันทร์", quiz 2 |
| 1.3#4 | AND / OR, one expression is the system | 1-3 · "คำถามใช่หรือไม่ใช่", quiz 1 |
| 1.3#5 | where the check sits | 1-3 · "แล้ววันจันทร์" |
| 1.3#6 | limit: no expert | 1-3 · "ถ้าไม่มีพี่หลิว" |
| 1.3#7 | limit: combinations multiply | 1-3 · "ไฟล์กฎอายุสองปี", quiz 3 |
| 1.3#8 | limit: rules do not move; replace or join | 1-3 · "แล้ววันจันทร์" |
| 1.3#9 | three jobs rules keep; most systems mix | 1-3 · "ถ้าไม่มีพี่หลิว" |
| 1.4#1 | learning from examples instead of writing | 1-4 · "ให้ดูแค่การ์ด" |
| 1.4#2 | labels, training, wrong labels | 1-4 · "ให้ดูแค่การ์ด", quiz 2 |
| 1.4#3 | feature, chosen by a person | 1-4 · "คนยังต้องเลือก", table |
| 1.4#4 | goes together is not cause | 1-4 · "คนยังต้องเลือก", quiz 1 |
| 1.4#5 | the model is a function | 1-4 · "คนยังต้องเลือก" |
| 1.4#6 | binary classification | 1-4 · "คนยังต้องเลือก" |
| 1.4#7 | combining is taken over, choosing is not | 1-4 · "คนยังต้องเลือก" |
| 1.4#8 | deep learning, layers, neural network | 1-4 · "การ์ดใบที่ไม่มีช่อง", figure |
| 1.4#9 | raw data in, own features | 1-4 · "การ์ดใบที่ไม่มีช่อง", quiz 3 |
| 1.4#10 | price: data and computing; levels off or goes on | 1-4 · "แล้วทำไมไม่ใช้ดีปเลิร์นนิง" |
| 1.4#11 | why now: recorded data, GPU | 1-4 · "แล้วทำไมไม่ใช้ดีปเลิร์นนิง" |
| 1.4#12 | rules stay | 1-4 · "แล้วทำไมไม่ใช้ดีปเลิร์นนิง" |
| 1.5#1 | no complete list of frauds | 1-5 · "ลองกับสายของพี่เจี๊ยบ" |
| 1.5#2 | think through where the system invites abuse | 1-5 · "เรื่องนี้อาศัยอะไร" |
| 1.5#3 | the business: place and speed | 1-5 · "ยืนตรวจตรงไหน" |
| 1.5#4 | the method: which signal, which device | 1-5 · "เรื่องนี้อาศัยอะไร", channel table |
| 1.5#5 | table, free form, both | 1-5 · "มีอะไรอยู่ในมือ" |
| 1.5#6 | form and amount narrow the tool | 1-5 · "จากการ์ดไปถึงเครื่องมือ", quiz 2 |
| 1.5#7 | the same card for other fields | 1-5 · "ลองกับสายของพี่เจี๊ยบ" |
| 1.5#8 | one fraud, many businesses | 1-5 · "ลองกับสายของพี่เจี๊ยบ" |
| 1.5#9 | phishing by channel | 1-5 · "ลองกับสายของพี่เจี๊ยบ", table |
| 1.5#10 | envelope only is a table | 1-5 · "ลองกับสายของพี่เจี๊ยบ", quiz 3 |
| 1.6#1 | true answers come from people | 1-6 · "แล้วรู้ได้อย่างไร" |
| 1.6#2 | one set of measures for every system | 1-6 · "เข้มขึ้นหรือผ่อนลง" |
| 1.6#3 | accuracy, good for equal groups | 1-6 · "ไม่ทำอะไรเลย" |
| 1.6#4 | never raising an alarm looks excellent | 1-6 · "ไม่ทำอะไรเลย", quiz 3 |
| 1.6#5 | four outcomes, positive = fraud | 1-6 · "แบ่งสองพัน" |
| 1.6#6 | two errors, two bills | 1-6 · "แบ่งสองพัน" |
| 1.6#7 | precision | 1-6 · "สองคำถาม", figure, quiz 2 |
| 1.6#8 | recall | 1-6 · "สองคำถาม", figure, quiz 1 |
| 1.6#9 | the trade is a business decision | 1-6 · "เข้มขึ้นหรือผ่อนลง", table |
| 1.6#10 | F-score, harmonic mean | 1-6 · "ขอเลขเดียวได้ไหม", table |
| 1.7#1 | score between 0 and 1, not yet a probability | 1-7 · opening, "แล้ว 0.5 ล่ะ" |
| 1.7#2 | threshold; 0.5 is a habit | 1-7 · "ลากเส้นห้าที่", "แล้ว 0.5 ล่ะ" |
| 1.7#3 | sweep, precision and recall at each stop, curve | 1-7 · "ลากเส้นห้าที่", "ห้าแถวกลายเป็นหนึ่งเส้น", figure |
| 1.7#4 | the curve is a menu | 1-7 · "ลากเส้นห้าที่" |
| 1.7#5 | area to compare two systems; told apart from the ROC area | 1-7 · "ให้คะแนนทั้งเส้น", "เทียบสองเจ้า", "กระดานเดียวกัน อีกคนบอกว่า 0.97", quiz 3 |
| 1.7#6 | weighted F-score, worked out for one line | 1-7 · "ถ้ากลัวหลุด", source note |
| 1.7#7 | tie the measure to the business | 1-7 · "ลากเส้นห้าที่", quiz 1 |
