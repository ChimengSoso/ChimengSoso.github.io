# Coverage map · The Programmer's Brain · Chapter 12 "Designing and improving larger systems"

Book pages p.191-204 (PDF page = book page + 26). Titles and page ranges only, no book text.
Episodes: `chapter-12-1` to `chapter-12-6`. The 13 dimensions are grouped by the question of the person using the code, not in the book's order.
All code and exercises are ours and were run (Python 3.13, Node 22, TypeScript 5.9). Written from the digest; Table 12.1 follows the digest's list A (read from the PDF pages).
Status: filled 2026-12-22 by the writer, updated by the fixer and the depth check the same day. 26 rows: 26 taught, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opening (organisation of a whole codebase, code others only call, technical view and cognitive view) | p.191-192 | 12-1 · h2 "library เดียวกัน เขียนแนะนำได้สองใบ" | taught |
| 12.1 Examining the properties of codebases | p.192 | 12-1 · same h2 (two cards, quote) | taught |
| Exercise 12.1 | p.192 | 12-1 · h2 "library ที่คุณใช้ แต่ไม่ได้เขียน" | taught |
| 12.1.1 introduction (CDN, notation, Green, Blackwell, Petre, CDCB, dimensions interact) | p.192-193 | 12-1 · h2 "สิบสามด้านสำหรับใบขวา" + map | taught |
| Error proneness | p.193 | 12-4 · h2 "พลาดได้ แล้วไม่มีใครทัก"; how to find it in your own code: last box of the episode | taught |
| Box: type systems, Hanenberg | p.193 | 12-4 · same h2, last three paragraphs (Haskell, Hanenberg) | taught |
| Consistency | p.194 | 12-2 · h2 "เดาฟังก์ชันถัดไปถูกไหม" (link to error proneness, box with two search commands); built-in and own calls look alike: 12-3 · h2 "ภารกิจที่ไม่มีใครเผื่อไว้" | taught |
| Diffuseness | p.194-195 | 12-3 · h2 "ยาวเพราะเรา หรือยาวเพราะภาษา" | taught |
| Hidden dependencies | p.195-196 | 12-3 · opening, h2 "แก้ตรงนี้ แล้วใครโดน" (repair, search test, direction rule) + SVG (วาดเอง) | taught |
| Provisionality | p.196 | 12-4 · h2 "เขียนความคิดไว้ครึ่งเดียว" (beginner, three runs, paper) | taught |
| Viscosity | p.196 | 12-4 · h2 "สัปดาห์เริ่มวันจันทร์" | taught |
| Progressive evaluation (live programming, defaults, Idris) | p.196-197 | 12-4 · h2 "คำสั่งเล็กสุดที่รันได้" (defaults, Smalltalk, Scratch), h2 "เขียนความคิดไว้ครึ่งเดียว" (Idris) | taught |
| Role expressiveness | p.197 | 12-2 · h2 "เปิดหน้าเว็บสองครั้ง ได้เหรียญเพิ่มสองครั้ง" | taught |
| Closeness of mapping | p.197-198 | 12-2 · h2 "ใช้คำที่คนทำงานนั้นใช้" | taught |
| Exercise 12.2 | p.198 | 12-2 · same h2, box "โทรถามฝ่ายการตลาด"; box "ห้าชื่อจากไฟล์ของคุณ" says what the book asks | taught |
| Hard mental operations | p.198-199 | 12-1 · h2 "บรรทัดเดียว พลาดได้สามแบบ" (two sources into a third format, why exploring suffers) + SVG (วาดเอง), h2 "หนักแล้วแย่เสมอไหม" (C++, watch-a-colleague box); Haskell: 12-4; vague names load long-term memory: 12-2 · h2 "ใช้คำที่คนทำงานนั้นใช้" | taught |
| Secondary notation | p.199 | 12-2 · h2 "2 คือสองอะไร True คือจริงเรื่องไหน" | taught |
| Abstraction | p.200 | 12-3 · h2 "ภารกิจที่ไม่มีใครเผื่อไว้" | taught |
| Visibility | p.200 | 12-3 · h2 "ระบบภารกิจมีส่วนอะไรบ้าง" | taught |
| 12.1.2 Using CDCB to improve a codebase, Exercise 12.3 | p.200-201 | 12-5 · h2 "ไม่แก้ก็มีราคา", h2 "ใบตรวจของ codebase คุณ" (all 13 rows, yearly check at its end) | taught |
| 12.1.3 Design maneuvers and their trade-offs (definition, dimensions pull each other), Exercise 12.4 | p.201 | 12-5 · h2 "แก้เพื่อด้านหนึ่ง อีกด้านขยับ", steps 4-5 of the last box | taught |
| Error proneness vs. viscosity | p.202 | 12-5 · h2 "คนเรียกจ่าย ทุกครั้งที่เรียก" (types) + SVG (วาดเอง) | taught |
| Provisionality and progressive evaluation vs. error proneness | p.202 | 12-5 · h2 "ยังไม่มีใครเห็นบิล" | taught |
| Role expressiveness vs. diffuseness | p.202 | 12-5 · h2 "คนเรียกจ่าย ทุกครั้งที่เรียก" (labels) | taught |
| 12.2, 12.2.1 Dimensions and activities (all five, Table 12.1) | p.202-204 | tables at the end of 12-2, 12-3, 12-4; 12-1 (hard mental operations); 12-6 · h2 "กองใหญ่สุดเป็นคนเลือกด้าน", h2 "ถ้ากองของคุณไม่เหมือนของนนท์" | taught |
| 12.2.2 Optimizing for the expected activity, Exercise 12.5 | p.204 | 12-6 · h2 "ปีหน้านับใหม่", h2 "รอบของคุณ" | taught |

## Summary points (p.204)

1. CDN predicts the effect of languages: 12-1, 12-6 end of "รอบของคุณ". 2. CDCB extends it to codebases, libraries, frameworks: 12-1, 12-6. 3. Trade-offs between dimensions: 12-5. 4. Improving through design maneuvers: 12-5, 12-6. 5. Activities make different demands: 12-6.

## Studies and named people

- Green, Blackwell, Petre: 12-1, 12-6 (a framework, no experiment). Hanenberg: 12-4 (no year, count or percentage in the book, none given, and the episode says so).

## Slips of the printed chapter, as handled

- Searching and diffuseness: prose p.202 says it harms, Table 12.1 p.203 prints it under helps. 12-3 teaches the prose and says so; 12-6 marks "ตามเนื้อความ".
- The form of Exercise 12.3 lists visibility twice and leaves out diffuseness; ours has all 13.

## Ours, not in the book

- 12-1: four groups, the column "อยากได้", the two questions about a value. 12-2 to 12-4: the "ถามโค้ดของคุณ" questions (except closeness, from Exercise 12.2), the "หาในโค้ดของคุณ" boxes (12-1, 12-2, 12-4), file names and README as a repair for visibility, the line-drawing test for long functions, the four-step search, the commit count. 12-5: sorting by who pays, four of the six maneuvers being called maneuvers, every price marked "ราคาของผม", types touching four dimensions in one picture, the evidence column; one labelled passage on AI. 12-6: the tally, the order of the round (from the strongest row back to the count; the questions on main activity, stability and dimensions are from Exercise 12.5), counting for a library you do not own, the before/after numbers (สมมุติ), money.py.
