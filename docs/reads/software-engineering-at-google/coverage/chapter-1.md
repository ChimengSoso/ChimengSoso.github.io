# Coverage map · Software Engineering at Google · Chapter 1 "What Is Software Engineering?" (p.3-24)

Written 2026-12-23. Six episodes (the old 1-5 was split after the panel), each built on our own สมมุติ case. Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opening | p.3-5 | 1-1 · all h2 | taught |
| Time and Change | p.6-8 | 1-1 (life spans), 1-2 (works today / can be kept), 1-3 (the crossing) | taught |
| Hyrum's Law | p.8 | 1-2 · "ออกไปดูว่าเขาใช้อะไร", "แล้วจะแก้ตัวสะกดยังไง" | taught |
| Example: Hash Ordering | p.9-10 | 1-2 · "ลำดับที่ไม่มีใครสัญญา", "บรรทัดเดียวกัน รีวิวไม่เหมือนกัน" | taught |
| Why Not Just Aim for "Nothing Changes"? | p.10-11 | 1-3 · "เรายืนอยู่บนอะไร", "ไม่มีช่องโหว่ แล้วจะขยับทำไม" | taught |
| Scale and Efficiency | p.11-12 | 1-4 · "ลองคูณสิบ", "ของที่ช้าลง" | taught |
| Policies That Don't Scale | p.12-13 | 1-4 · "ลองคูณสิบ", "โตแล้วใครจ่าย" | taught |
| Policies That Scale Well | p.14 | 1-4 · "เอา 12 ครั้ง", "โตแล้วใครจ่าย" | taught |
| Example: Compiler Upgrade | p.14-16 | 1-3 · "คู่มือประโยคเดิม", "Google เองก็เคยเจ็บ" | taught |
| Shifting Left | p.17 | 1-4 · "เอา 12 ครั้ง" | taught |
| Trade-offs and Costs | p.18-19 | 1-5 · "เหตุผลที่ใช้ได้", "รอ CI"; 1-6 · "วันอังคาร", "สามอย่างที่โค้ดคำนวณลืมนับ", "แถวที่คิดเป็นบาทไม่ได้" | taught |
| Example: Markers | p.19 | 1-6 · "ถ้าทีมเราไม่ใช่ Google" one credited line, "แถวที่คิดเป็นบาทไม่ได้" (data-driven); 1-5 · two valid reasons in "เหตุผลที่ใช้ได้" | brief |
| Inputs to Decision Making | p.20 | 1-5 · "รอ CI", "สองราคาที่โต้งหยิบไปใช้เอง"; 1-6 · "แถวที่คิดเป็นบาทไม่ได้" | taught |
| Example: Distributed Builds | p.20-21 | 1-5 · "รอ CI" (cost of waiting, idle desktops); 1-6 · "สัญญาณไหนกำลังจะหายไป", "ถ้าทีมเราไม่ใช่ Google" | taught |
| Example: Deciding Between Time and Scale | p.22 | 1-4 · "โค้ดไม่กี่บรรทัด สี่สำเนา" | taught |
| Revisiting Decisions, Making Mistakes | p.22-23 | 1-5 · "เปลี่ยนสองตัวเลข" | taught |
| Software Engineering Versus Programming | p.23 | 1-1 · "อีก 31 ไฟล์" | taught |
| Conclusion, TL;DRs | p.24 | spread over the six episodes | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 1-1.1 how long must it work; life, not run time | 1-1 · วันไหนที่มันเลิก | taught |
| 1-1.2 minutes to decades, no single practice set | 1-1 · อีก 31 ไฟล์ | taught |
| 1-1.3, 1-1.4 short code meets no change; long code does | 1-1 · อีก 31 ไฟล์ (short), แก้ยี่สิบนาที (ten years) | taught |
| 1-1.5, 1-1.6 definition; three differences | 1-1 · หนังสือเล่มนี้ | taught |
| 1-1.7 able, not obliged; the bet | 1-1 · แก้ยี่สิบนาที; the bet in quiz 2 | taught |
| 1-1.8, 1-1.10 technical debt; postponing said openly | 1-1 · แก้ยี่สิบนาที, หนังสือเล่มนี้ | taught |
| 1-1.9 people and machines as we grow | 1-1 · หนังสือเล่มนี้ | taught |
| 1-1.11, 1-1.12 years of experience; neither side better | 1-1 · อีก 31 ไฟล์; startups in ถ้าทีมเราไม่ใช่ Google | taught |
| 1-1.13 we often do not know at the start | 1-1 · วันไหนที่มันเลิก | taught |
| 1-1.14 their numbers are not yours | 1-1 · ถ้าทีมเราไม่ใช่ Google | taught |
| 1-1 facts: 1969 definition, Brooks | 1-1 · expander | expander |
| 1-1 fact: projects with no foreseeable end; the 2012 mobile app source | | skipped: names only, the idea is taught without them |
| 1-2.1 works today / can be looked after | 1-2 · บรรทัดเดียวกัน | taught |
| 1-2.2, 1-2.3 the law; reduce, never remove | 1-2 · ออกไปดู | taught |
| 1-2.4, 1-2.5 contract helps; count the breakage | 1-2 · แล้วจะแก้ตัวสะกด | taught |
| 1-2.6, 1-2.7 few know what is promised; why makers change order | 1-2 · ลำดับที่ไม่มีใครสัญญา | taught |
| 1-2.8, 1-2.11 may I rely on it; clever and clean | 1-2 · บรรทัดเดียวกัน | taught |
| 1-2.9, 1-2.10 passing the dependency on; shuffling is relied on too | 1-2 · ลำดับที่ไม่มีใครสัญญา, ถ้าทีมเราไม่ใช่ Google | brief |
| 1-3.1 change is not good in itself | 1-3 · ไม่มีช่องโหว่ (quote) | taught |
| 1-3.2, 1-3.3 the few still projects; security, deep in the chain | 1-3 · เรายืนอยู่บนอะไร | taught |
| 1-3.4, 1-3.5 efficiency; 5 to 10 years (authors' guess) | 1-3 · ไม่มีช่องโหว่ | taught |
| 1-3.6 to 1-3.9, 1-3.14 first is dearest; wrong lesson; invest; routine; practice | 1-3 · สามรอบ | taught |
| 1-3.10, 1-3.11 small changes in compatible versions; next one easier | 1-3 · คู่มือประโยคเดิม | taught |
| 1-3.12, 1-3.13 what makes it easy; constant head count | 1-3 · Google เองก็เคยเจ็บ, คู่มือประโยคเดิม | taught |
| 1-3 facts: volunteers, namespace std, string optimization | | skipped: detail of the 2006 story, which gets two lines only |
| 1-3 word: toil | | skipped: one pointer to another book |
| 1-4.1, 1-4.2 x10; repeated work | 1-4 · ลองคูณสิบ | taught |
| 1-4.3 to 1-4.5 three things that scale; slow creep; sustainable codebase | 1-4 · ของที่ช้าลง | taught (the three things only through our 70 minutes, not listed) |
| 1-4.6 to 1-4.8, 1-4.10 removal by date; Churn Rule; branches; shared questions | 1-4 · โตแล้วใครจ่าย | taught |
| 1-4.9 Beyoncé Rule | 1-4 · เอา 12 ครั้ง | taught |
| 1-4.11, 1-4.12 shifting left; layers | 1-4 · เอา 12 ครั้ง | taught |
| 1-4.13 to 1-4.18 share, copy or fork | 1-4 · โค้ดไม่กี่บรรทัด; similar edits (13) in โตแล้วใครจ่าย | taught |
| 1-4 facts: the SRE book, canary | | skipped: scope note and one stage name |
| 1-5.1, 1-5.2 a reason that can be said; two kinds | 1-5 · เหตุผลที่ใช้ได้ | taught |
| 1-5.3 no vote, consensus, a way to object | 1-5 · รอ CI | taught |
| 1-5.4 to 1-5.8 all kinds of cost; people; supplies; society; bias | 1-6 · วันอังคาร, สามอย่าง, แถวที่คิดเป็นบาทไม่ได้, ถ้าทีมเราไม่ใช่ Google | taught |
| 1-5.9, 1-5.12 conversion table; waiting for builds | 1-5 · รอ CI, สองราคา | taught |
| 1-5.10, 1-5.11, 1-5.20 what cannot be measured; mixed evidence | 1-6 · แถวที่คิดเป็นบาทไม่ได้ | taught |
| 1-5.13 to 1-5.17 shared builds, side effect, Jevons, still right | 1-5 · รอ CI (13); 1-6 · สัญญาณไหนกำลังจะหายไป, ถ้าทีมเราไม่ใช่ Google (17) | taught |
| 1-5.18, 1-5.19 reopen; admit | 1-5 · เปลี่ยนสองตัวเลข | taught |
| 1-5 facts: Twitter poll, 10-20%, distcc | | skipped: unscientific by the book's own words / not a measurement / a tool name |
