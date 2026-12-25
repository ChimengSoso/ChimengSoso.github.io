# Coverage map · Software Engineering at Google · Chapter 17 "Code Search" (p.351-370)

Written 2026-12-25. Four episodes, 1 to 12 March 2027 of our สมมุติ team (repositories and programs ours, run on one machine). Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.351-352 | 17-1 · "สามข้อที่ไม่ได้พิมพ์ค้น" (one click, Kythe), expander (origin) | taught |
| The Code Search UI | p.352-353 | 17-1 · "สามข้อที่ไม่ได้พิมพ์ค้น", expander | taught |
| How Do Googlers Use Code Search? (all five kinds) | p.353-355 | 17-1 · whole episode | taught |
| Why a Separate Web Tool? · Scale | p.355-356 | 17-2 · "คำตอบที่ดูครบ", "เพิ่มหนึ่งบรรทัด" | taught |
| Zero Setup Global Code View | p.356 | 17-2 · "หน้าเว็บที่ไม่มีใครบอกน้ำตาล" | taught |
| Specialization | p.356 | 17-2 · "หน้าที่มีไว้อ่านอย่างเดียว" | taught |
| Integration with Other Developer Tools | p.356-358 | 17-2 · "ลิงก์ใน log", "หน้าที่มีไว้อ่านอย่างเดียว" | taught |
| API Exposure | p.359 | 17-2 · "หน้าที่มีไว้อ่านอย่างเดียว" | brief |
| Impact of Scale on Design | p.359 | 17-3 · "ต้องค้นกี่ครั้งถึงคืนทุน", "เมื่อไหร่บรรทัดเดียวถึงจะแพ้" | taught |
| Search Query Latency | p.359-360 | 17-3 · "เมื่อไหร่บรรทัดเดียว", "สิบสามนาทีต่อวัน", "ถ้าทีมเราไม่ใช่ Google" (ten seconds), expander (context) | taught |
| Index Latency | p.360-361 | 17-3 · "ไฟล์ที่เพิ่งเขียนเสร็จ" | taught |
| Google's Implementation · Search Index | p.361-362 | 17-3 · "เมื่อไหร่บรรทัดเดียว" and expander, "ไฟล์ที่เพิ่งเขียนเสร็จ" (unfinished work) | taught |
| Ranking (both kinds of signals) | p.363-365 | 17-4 · "คะแนนมาจากไหน", "ของเก่าที่มีแต้มสะสม" | taught |
| Retrieval | p.365 | 17-4 · "อันที่ใช่อยู่ลำดับที่ 27" | taught |
| Result Diversity | p.365 | 17-4 · "ของเก่าที่มีแต้มสะสม" (last paragraph) | brief |
| Selected Trade-Offs · Repository Head | p.366 | 17-4 · "ค้นแล้วว่าง" | taught |
| All Versus Most-Relevant Results | p.366-367 | 17-4 · opening, "อยากได้ทั้งหมด ต้องบอก" | taught |
| Head Versus Branches, History, Workspaces | p.367-368 | 17-4 · "ลบคืนนี้"; workspaces: 17-3 · "ไฟล์ที่เพิ่งเขียนเสร็จ" | taught |
| Expressiveness: Token, Substring, Regex | p.368-369 | 17-3 · "สิบสี่ไฟล์ที่ไม่มีของ", "ค้นด้วยหน้าตา" | taught |
| Conclusion, TL;DRs | p.369-370 | 17-2 · "ถ้าทีมเราไม่ใช่ Google", "หน้าเว็บที่ไม่มีใครบอก"; 17-4 · "ลบคืนนี้" (trust) | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 17-1.1, 17-1.2, 17-1.6 | 17-1 · opening, สี่ข้อขอดูของคนอื่น | taught |
| 17-1.3 | 17-1 · สี่ข้อขอดูของคนอื่น, figure | taught |
| 17-1.4, 17-1.5 | 17-1 · เลขบิลสามแบบ | taught |
| 17-1.7, 17-1.8, 17-1.16, 17-1.17, 17-1.18, 17-1.22 | 17-1 · สามข้อที่ไม่ได้พิมพ์ค้น | taught |
| 17-1.9, 17-1.12 | 17-1 · ชื่อเดียวกัน คนละเรื่อง | taught |
| 17-1.10, 17-1.11 | 17-1 · เพราะร้านอ่านทางโทรศัพท์ | taught |
| 17-1.13, 17-1.14, 17-1.20 | 17-1 · ส่งที่อยู่ไปให้เปา | taught |
| 17-1.15 | 17-1 · ชื่อเดียวกัน (narrow by folder), expander; sorting: 17-4 | brief |
| 17-1.19, 17-1.21 | 17-1 · expander | brief |
| 17-2.1 to 17-2.3 | 17-2 · opening, คำตอบที่ดูครบ, เพิ่มหนึ่งบรรทัด | taught |
| 17-2.4 to 17-2.11 | 17-2 · เพิ่มหนึ่งบรรทัด ลิงก์ขยับ 37 เส้น | taught |
| 17-2.12, 17-2.13, 17-2.25 | 17-2 · หน้าเว็บที่ไม่มีใครบอกน้ำตาล | taught |
| 17-2.14 to 17-2.16, 17-2.22 | 17-2 · หน้าที่มีไว้อ่านอย่างเดียว | taught |
| 17-2.17 to 17-2.21 | 17-2 · ลิงก์ใน log ที่ชี้ผิดบรรทัด | taught |
| 17-2.23, 17-2.24 | 17-2 · ถ้าทีมเราไม่ใช่ Google | brief |
| 17-2.25, unexpected use | 17-2 · หน้าที่มีไว้อ่านอย่างเดียว | brief |
| 17-3.1, 17-3.3 | 17-3 · ต้องค้นกี่ครั้งถึงคืนทุน | taught |
| 17-3.2, 17-3.15 | 17-3 · เมื่อไหร่บรรทัดเดียวถึงจะแพ้ | taught |
| 17-3.4 to 17-3.11, 17-3.18 | 17-3 · สิบสี่ไฟล์ที่ไม่มีของ | taught |
| 17-3.12 to 17-3.14 | 17-3 · ค้นด้วยหน้าตาแทนตัวสะกด | taught |
| 17-3.16, 17-3.17 | 17-3 · สิบสามนาทีต่อวัน | taught |
| 17-3.19, 17-3.23 to 17-3.25 | 17-3 · expander | brief |
| 17-3.27 | 17-4 · ลบคืนนี้ (2.5 times) | brief |
| 17-3.20 to 17-3.22, 17-3.26 | 17-3 · ไฟล์ที่เพิ่งเขียนเสร็จ | taught |
| 17-4.1, 17-4.2, 17-4.16 | 17-4 · opening, อยากได้ทั้งหมด | taught |
| 17-4.3, 17-4.4, 17-4.12 to 17-4.14 | 17-4 · อันที่ใช่อยู่ลำดับที่ 27 | taught |
| 17-4.5 to 17-4.8 | 17-4 · คะแนนมาจากไหน | taught |
| 17-4.9 to 17-4.11, 17-4.15 | 17-4 · ของเก่าที่มีแต้มสะสม | taught |
| 17-4.17 to 17-4.20 | 17-4 · อยากได้ทั้งหมด ต้องบอก | taught |
| 17-4.21 to 17-4.25 | 17-4 · ค้นแล้วว่าง | taught |
| 17-4.26 to 17-4.29 | 17-4 · ลบคืนนี้ พรุ่งนี้ยังค้นเจอ | taught |

## Left out, or only a part
- 17-2.7: the growth is told as people times code; the word quadratic is not used.
- 17-2.25: ctags is not named; grep lessons and shared IDE settings are.
- Facts not used: one third of searches have fewer than 20 results (p.367), full names in the index (p.364), recency is no signal (p.363), the 2015 study by name (p.353), Kythe's six hours for Chromium (p.356).
- Stories and samples of the authors that are not retold: the five sample questions, the hash map remark, the council example, the news and encyclopedia image, the figures of the page, the log viewer and the stack trace.
