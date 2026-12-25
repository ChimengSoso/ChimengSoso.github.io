# Coverage map · A Philosophy of Software Design (2nd ed.) · Chapter 2 "The Nature of Complexity"

No printed page numbers: refs are section numbers. Topics only, no book text.
Episodes: `chapter-2-1` (2.2, ~4 min), `chapter-2-2` (opening + 2.1, ~4 min), `chapter-2-3` (2.3-2.5, ~5 min).
Symptoms come before the definition on purpose: the reader meets three cases first.
Status: filled 2026-12-22 by the writer, updated the same day after the review panel. Not built yet.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| Why recognise complexity first; judging is easier than designing; compare | บท 2 · เปิดบท | 2-2 · h2 "ฝึกดูก่อน แล้วค่อยฝึกทำ" | taught |
| Practice shows which techniques work | บท 2 · เปิดบท | same h2, second paragraph | brief |
| Chapter stays high level, later ones build on it | บท 2 · เปิดบท | skipped: a remark about the book's layout, nothing to learn | skipped |
| 2.1 Working definition | Section 2.1 | 2-2 · h2 "ความซับซ้อนในความหมายของเล่ม" | taught |
| 2.1 How it feels (four signs) | Section 2.1 | same h2, last paragraph, each sign tied to one of our cases | taught |
| 2.1 Cost and benefit; one developer, one moment; not size | Section 2.1 | same h2, fourth-vet case | taught |
| 2.1 Weighted by time spent (formula in words, สมมุติ numbers) | Section 2.1 | 2-2 · h2 "ส่วนที่แย่ที่สุด อาจไม่ใช่ส่วนที่ควรแก้ก่อน" + figure | taught |
| 2.1 Isolating is almost as good as removing | Section 2.1 | same h2, last paragraph | taught |
| 2.1 Readers judge; ask why; author-only comfort is not enough | Section 2.1 | 2-2 · h2 "คนอ่านเป็นคนตัดสิน" + quote | taught |
| 2.2 Change amplification, aim, usual cure | Section 2.2 | 2-1 · h2 "เพิ่มสถานะเดียว แก้สี่ที่" | taught |
| 2.2 Cognitive load: costs, moving the duty into the module, sources | Section 2.2 | 2-1 · h2 "ฟังก์ชันบรรทัดเดียวที่ทำให้จองซ้อนกัน" (case: format rules the caller must know; globals and wide APIs named; inconsistency and dependencies are taught in 2-3) | taught |
| 2.2 Lines of code argument, both sides | Section 2.2 | 2-1 · h3 "โค้ดสั้นกว่า แปลว่าง่ายกว่าไหม" | taught |
| 2.2 Unknown unknowns, two layers | Section 2.2 | 2-1 · intro + h2 "แก้ครบแล้ว หรือแค่คิดว่าครบ" | taught |
| 2.2 Ranking; reading everything is no defence | Section 2.2 | 2-1 · h2 "แบบไหนแย่ที่สุด" + figure | taught |
| 2.2 Obvious system as the goal (Chapter 18) | Section 2.2 | same h2, last paragraph | taught |
| 2.2 Figure 2.1 | Section 2.2 | not redrawn: its idea (one place, many places, a hidden second place) is carried by our three code cases | taught |
| 2.3 Two causes | Section 2.3 | 2-3 · h2 "สาเหตุไหนทำให้เกิดอาการไหน" + quote | taught |
| 2.3 Dependency: meaning, three kinds, cannot remove all, aims | Section 2.3 | 2-3 · h2 "ของที่แก้ตามลำพังไม่ได้" | taught |
| 2.3 Centralising makes the link visible; rename | Section 2.3 | 2-3 · h2 "ย้ายการพึ่งพามาไว้ที่ที่มองเห็น" (Python limit marked ours) | taught |
| 2.3 Obscurity: four forms | Section 2.3 | 2-3 · h2 "ของสำคัญที่มองไม่เห็น" | taught |
| 2.3 Obscurity and documentation; simplify the design; red flag | Section 2.3 | 2-3 · h3 "เขียนเอกสารเพิ่ม หรือแก้การออกแบบ" | taught |
| 2.3 Cause to symptom map | Section 2.3 | 2-3 · h2 "สาเหตุไหนทำให้เกิดอาการไหน", figure + our three cases on its arrows | taught |
| 2.4 Incremental: small pieces, hard to clear, zero tolerance (Chapter 3) | Section 2.4 | 2-3 · h2 "ของฉันนิดเดียวเอง" | taught |
| 2.5 Conclusion: what it costs | Section 2.5 | same h2 | taught |
