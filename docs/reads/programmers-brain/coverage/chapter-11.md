# Coverage map · The Programmer's Brain · Chapter 11 "The act of writing code"

Book pages p.177 (Part 4 opener) and p.179-190 (PDF page = book page + 26). Titles and page ranges only, no book text.
Episodes: `chapter-11-1` (Part 4 opener, opening, 11.1, 11.1.1-11.1.3), `chapter-11-2` (11.1.4-11.1.6, Exercise 11.1), `chapter-11-3` (11.2, 11.2.1, 11.2.2), `chapter-11-4` (11.2.3), `chapter-11-5` (11.2.4, 11.2.5, Summary).
All code, times and exercises are ours; the code was run (Python 3.13, git grep), except shapes with a line left open on purpose. The order inside each episode follows our own case, Tuesday and Wednesday of the coupon feature.
Status: filled 2026-12-22 by the writer. 20 rows: 20 taught, 0 skipped. Checked again by the fixer the same day (p.188: dual task shown to be a good measure, and used to study interruptions, now both in 11-5).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Part 4 opener | p.177 | 11-1 · h2 "ภาคสุดท้ายของเล่ม" | taught |
| Chapter opening | p.179-180 | 11-1 · h2 "ภาคสุดท้ายของเล่ม" | taught |
| 11.1 Different activities while programming (Green, Blackwell, Petre, CDN) | p.180 | 11-1 · h2 "สามช่วง ล้าคนละที่" + SVG (วาดเอง) | taught |
| Fig 11.1 (activity, tasks, memory) | p.180 | 11-2 · h2 "ห้าแบบในตารางเดียว" (all five rows; dashed ticks read as "sometimes") | taught |
| 11.1.1 Searching | p.180-181 | 11-1 · h2 "37 นาทีแรก ไม่รู้ว่าใครเป็นคนตอบ" | taught |
| 11.1.2 Comprehension | p.181 | 11-1 · h2 "45 นาทีก่อนหน้านั้น..." + SVG (วาดเอง) | taught |
| 11.1.3 Transcription | p.181 | 11-1 · h2 "8 นาทีสุดท้าย รู้หมดแล้ว เหลือแค่เขียน" | taught |
| 11.1.4 Incrementation | p.181-182 | 11-2 · h2 "การ์ดเดียวกัน คนละความเหนื่อย", "หา แล้วเข้าใจ แล้วเขียน" + SVG (วาดเอง) | taught |
| 11.1.5 Exploration | p.182 | 11-2 · h2 "เดินชนทางตันเดิมสองครั้ง" | taught |
| 11.1.6 What about debugging? | p.182 | 11-2 · opening, h2 "แก้บั๊กไม่ได้เป็นงานแบบที่หก" | taught |
| Exercise 11.1 | p.183 | 11-2 · h2 "แล้ววันของคุณหน้าตาเป็นยังไง" | taught |
| 11.2 Programmer interrupted | p.183 | 11-3 · h2 "เป็นแค่เราหรือเปล่า" | taught |
| 11.2.1 Programming tasks have a warm-up | p.183-184 | 11-3 · h2 "ทักตอนไหนแพงที่สุด" + SVG (วาดเอง) | taught |
| 11.2.2 What happens after an interruption? | p.184 | 11-3 · h2 "ไฟล์ยังอยู่ครบ...", "สิบหกนาทีนั้นทำอะไรอยู่", "กว่าจะได้แก้โค้ดอีกครั้ง" | taught |
| 11.2.3 Store your mental model | p.185 | 11-4 · h2 "NOW กับ NEXT สิ่งที่โค้ดบอกแทนเราไม่ได้", "มีเวลาแค่ไหน ทำแค่นั้น" | taught |
| 11.2.3 Help your prospective memory | p.186-187 | 11-4 · h2 "TODO ที่ไม่ค้างเป็นปี" | taught |
| 11.2.3 Label subgoals | p.187 | 11-4 · h2 "เลขขั้น ที่ดูเหมือนไม่ต้องเขียนก็ได้" | taught |
| 11.2.4 When to interrupt a programmer | p.187-189 | 11-5 · h2 "จุดที่คุณนับสะดุด คือเครื่องวัด", "นนท์อยากถาม..." + SVG (วาดเอง), "ไฟที่บอกแทนว่า..." + SVG (วาดเอง) | taught |
| 11.2.5 Some thoughts on multitasking (automatizing, research) | p.189-190 | 11-5 · opening, h2 "ทำไมเท้าไม่กวน แต่เลขกวน", "แต่เรารู้สึกว่าไหวนี่" | taught |
| Summary | p.190 | 11-5 · h2 "ถ้ามีคนถามนนท์อีกครั้ง" | taught |

## The five activities (fixed Thai names, chapter 12 builds on them)

ค้นหา · ทำความเข้าใจ · แปลงแผนเป็นโค้ด · เพิ่มของใหม่เข้าโค้ดเดิม · สำรวจ

## Studies and where they are

- 11-1: 58% (repeated in the book, no source given here); Green, Blackwell, Petre.
- 11-3: Parnin and Rugaber (10,000 sessions, 86 programmers, about 15 minutes, 10%, one two-hour stretch a day); LaToza at Microsoft (62%); van Solingen, mid-90s (15-20 minutes, 20%, two organisations); Nakagawa 2014 (9 of 10, middle).
- 11-4: Storey (to-do comments), the author's own GitHub search (136 million), Margulieux (subgoals, tested on learning material: said in the text), Ousterhout 2018, Brooks.
- 11-5: Bailey 2001 (50 people, two groups) and 2006 (twice as many mistakes), Züger's FlowLight (over 400 people, 12 countries, 46%), Fox 2009 (about 50% more time), Kirschner and Karpinski 2010 (about 200 students, a survey: a link, not a cause), Xu 2008.
- Conflict inside the book: ch.3 says 85 programmers, ch.11 says 86. Said in 11-3.

## Ours, not in the book

- 11-1: flashcards for transcription, the one-question test for searching against comprehension, the TRAIL tag. 11-2: end conditions of the subtasks, log at every switch. 11-3: the interrupted tracing exercise, the shape of the load curve, 96 minutes, measuring your own return. 11-4: the pairing of what is lost with where it is kept, NOW / NEXT, the by-time table, dated to-dos by `git grep`. 11-5: the three-round exercise, the three-line message, the foot that falters at a hard line. 11-2: how to log meetings, chat and reviews. 11-3: that the middle is the costliest moment (the book only suggests a warm-up). One labelled passage on AI tools, in 11-1.
