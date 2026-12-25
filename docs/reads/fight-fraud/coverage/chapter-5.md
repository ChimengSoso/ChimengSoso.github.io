# Coverage map · Fight Fraud with Machine Learning · Chapter 5 "Detecting phishing with LLM" (p.154-192, MEAP v16)

Written 2026-12-25, places updated after the book check and the depth check. Six episodes, 18 May to 12 June of our สมมุติ payout desk. Nothing of the book was run. Titles and page ranges only, no book text. Idea ids: `<digest episode>#<bullet>`. h2 names are shortened.

| Idea | Pages | Where taught | Status |
|---|---|---|---|
| 5.1#1 columns first, or the text as it is | p.157-158 | 5-1 · "สามข้อความที่ได้แถวเดียวกัน" | taught |
| 5.1#2 no feature work, nothing squeezed away | p.157 | 5-1 · "สามข้อความที่ได้แถวเดียวกัน"; limits of the claim: "ที่วางลงไปไม่ใช่เมลทั้งฉบับ" | taught |
| 5.1#3 prompt, prompt engineering | p.168 | 5-1 · "สั่งให้ตอบสั้น ๆ" | taught |
| 5.1#4 say what form the answer must have | p.168 | 5-1 · "สั่งให้ตอบสั้น ๆ" (table); 5-5 sketch, quiz 3 | taught |
| 5.1#5 without the limit it writes reasons | p.169-170 | 5-1 · "สั่งให้ตอบสั้น ๆ" | taught |
| 5.1#6 reasons to see where it looked | p.169 | 5-1 · same h2, quiz 3 (doubted) | taught |
| 5.1#7 other text jobs | p.155 | 5-1 · "สามข้อความที่ได้แถวเดียวกัน", "แล้วเหลืออะไรให้คนอ่านข้อความ" | taught |
| 5.1#8 cannot be right every time | p.170 | 5-1 · "เล่มลองกี่ฉบับ"; cost of errors: "ถูก 98%" | taught |
| 5.2#1 a probability for every next piece | p.159-160 | 5-2 · "แป้นพิมพ์กระดาษของจ๋า", figure | taught |
| 5.2#2 learned from much text; "large" | p.154, 160 | 5-2 · "เหลือห้าใบ แล้วไปต่อไม่ได้" | taught |
| 5.2#3 one piece at a time, autoregressive | p.163 | 5-2 · "แป้นพิมพ์กระดาษของจ๋า" | taught |
| 5.2#4 greedy, sampling, temperature | p.161, 181, 186 | 5-2 · "ถ้าไม่เลือกอันดับหนึ่งทุกครั้ง" (table) | taught |
| 5.2#5 tokens and embedding | p.162 | 5-2 · "ข้อความบนสุดหล่นหายไป", "ค้นคำว่าโอน ไม่เจอคำว่าฝาก", "ใช้เลขประจำชิ้นไปเลยไม่ได้หรือ" | taught |
| 5.2#6 position is added | p.162 | 5-2 · "โอนแล้วโทร โทรแล้วโอน" | taught |
| 5.2#7 words, letters, parts (BPE) | p.164 | 5-2 · "ค่าโทร ค่าส่ง ค่าธรรมเนียม" | taught |
| 5.2#8 context window | p.165 | 5-2 · "ข้อความบนสุดหล่นหายไป" | taught |
| 5.2#9 knows phishing from its reading | p.161 | 5-2 · "ถามเบอร์โทรของเราดู" | taught |
| 5.3#1 two halves, 2017, translation | p.161-163 | 5-3 · "ใครมองเห็นอะไรตอนเขียน" | taught |
| 5.3#2 start sign, looks across, sees only the past | p.162-163 | 5-3 · same h2, figure | taught |
| 5.3#3 GPT keeps the writing half | p.163 | 5-3 · same h2 | taught |
| 5.3#4 FLAN-T5 has both | p.175 | 5-3 · same h2 | taught |
| 5.3#5 what grows with a version | p.165 | 5-3 · "ตัวใหญ่ขึ้นคืออะไรใหญ่ขึ้น" | taught |
| 5.3#6 a continuer answers with more questions | p.166, 177 | 5-3 · "ก่อนจะมีดาว ต้องตอบเป็นก่อน", quiz 2 | taught |
| 5.3#7 pre-training | p.166 | 5-3 · "ใครจ่ายส่วนที่แพง" | taught |
| 5.3#8 supervised fine-tuning | p.166 | 5-3 · "ก่อนจะมีดาว ต้องตอบเป็นก่อน", quiz 3 | taught |
| 5.3#9 human feedback, reward model, RLHF | p.166-167 | 5-3 · opening, "หกคู่ที่คนเลือกผิด", quiz 1 | taught |
| 5.3#10 a frame for models that never learned to chat | p.177, 182 | 5-3 · "โมเดลที่ยังไม่เคยเรียนคุย", quiz 2 | taught |
| 5.4#1 the missed mail: wording fine, domain missing | p.171 | 5-4 · "เรื่องที่ไม่ควรให้ใครเดา" | taught |
| 5.4#2 version 3.5 looked nothing up | p.171 | 5-4 · same h2 | taught |
| 5.4#3 newer ones can use tools | p.171 | 5-4 · same h2 | brief |
| 5.4#4 one-shot, few-shot, no training | p.172, 174 | 5-4 · "ตัวอย่างไปอยู่ที่ไหน", figure, "อีกสี่แถวยังว่าง", quiz 1, 2 | taught |
| 5.4#5 a confidence figure with a threshold | p.174 | 5-4 · "มันบอกว่ามั่นใจ 90" (table), quiz 3 | taught |
| 5.4#6 all of it through an API | p.174 | 5-4 · "พรอมต์ก็ต้องมีซอง" | taught |
| 5.5#1 three ways in | p.174-175, 180, 182 | 5-5 · "เมลวิ่งไปทางไหน", figure; "แต่ละทาง เราต้องดูแลอะไร" | taught |
| 5.5#2 fixed frame, changing mail | p.176-177 | 5-5 · "ข้อความที่เขียนโดยคนที่เราไม่รู้จัก", sketch | taught |
| 5.5#3 a chain, many mails in one call | p.178-179 | 5-5 · same h2 | brief |
| 5.5#4 ready parts for few-shot | p.179 | 5-5 · same h2 | brief |
| 5.5#5 the frame depends on the model | p.177, 182 | 5-3 · "โมเดลที่ยังไม่เคยเรียนคุย" | taught |
| 5.5#6 a compact file, GGUF | p.180 | 5-5 · "โมเดลเจ็ดพันล้านตัว ใส่โน้ตบุ๊กได้หรือ" | taught |
| 5.5#7 a demo page needs three things | p.183 | 5-5 · "ใครเปิดหน้านี้ได้บ้าง", quiz 2 | taught |
| 5.5#8 settings to play with | p.186 | 5-5 · "ถูกสองฉบับ บอกอะไรได้แค่ไหน" | taught |
| 5.5#9 local: the mail stays in the house | ours | 5-5 · "เมลวิ่งไปทางไหน", "ใครเปิดหน้านี้ได้บ้าง" | taught |
| 5.6#1 scam mail costs less effort | p.187 | 5-6 · "แผ่นสอนร้านของปีก่อน" | taught |
| 5.6#2 AI safety, alignment, refusing | p.187 | 5-6 · "โมเดลไม่ยอมช่วยคนหลอกไม่ใช่หรือ" | taught |
| 5.6#3 not every model refuses | p.187-188 | 5-6 · same h2, quiz 3 | taught |
| 5.6#4 detectors of machine text | p.189 | 5-6 · "แล้วหาว่าเครื่องเขียนหรือคนเขียนดีไหม" (table), quiz 2 | taught |
| 5.6#5 regulation and technology | p.191 | 5-6 · "อะไรอยู่ในมือเรา" | taught |

Skipped: installing, account and library listings (tools, not ideas); the sample mails, both requests to the chatbots and the text one of them produced (never printed or described); the chat about ending fraud; expected future versions.
Results, each told once with its page and "เราไม่ได้รันเอง": 5-1 a few mails by hand; 5-4 the second try with examples; 5-5 the hosted and the local model; 5-6 one refusal, one compliance, the detector on two texts.
Ours, marked in the text: personal data in a customer's mail, the log lookup, reasons are no proof, liked is not true, the five next mails, calibration, a sealed set for prompts, key handling, checksum, hidden instructions in data, the house rule from the opening of 5-1 on (no model reads real customer mail before พี่รัตน์ says yes) and its three-row table in 5-5, with company-paid tools, debugging and logs (house rule, not law), the five questions outside the wording. Outside source: OpenAI, GPT-4 Technical Report (arXiv 2303.08774), on where refusals come from, 5-6.
