# Coverage map · Clean Architecture · Chapter 30 "The Database Is a Detail" (p.277-283)

Topics only, no book text. B numbers = ideas in the unit's digest. Episode: `chapter-30-1`.
Status: filled 2026-12-23 by the writer, updated by the fixer. Not built. Part VI opening (p.275) is a title only.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B4, B5, B39 Data model weighs, the database does not | p.278, 283 | 30-1 "ถ้าย้ายไปฐานข้อมูล จอจะตอบได้ไหม" | taught by a run, main claim, quoted |
| B1, B3 Not an element of the architecture; he knows it provokes | p.278 | same h2 | brief, at his strength, common misreading next to it |
| B8 A technology, hence a detail | p.278 | same h2 | brief, meaning of detail recalled from 15-2 |
| B9, B10, B11 Tables stay outside; rows passed inward are an error | p.278 | 30-1 "ย้ายได้ กับไม่มีให้ย้าย" | taught by `quilt_sql.py`, points to 22-1 |
| B6 Mechanisms must not soil the whole | p.278 | same h2 | by the case |
| B7 Relational technology is excellent | p.278 | 30-1 "แล้วทำไมใคร ๆ ก็ใช้ฐานข้อมูล" | one clause; Codd's paper opened by us |
| B12, B16, B21, B22, B23 Disk as the reason for indexes and tables; disks on their way out; all data in RAM | p.279-280 | same h2 | brief, credited, answered by us |
| B27, B28 Speed matters and can be shut in | p.281 | 30-1 "ผ้าสองแสนผืน" | taught by a run, limit added (ours, Fowler 2003) |
| B34, B35, B36, B38 He was wrong to allow none, right to keep it out of the core; an expected thing is a need; attach it at the side | p.282-283 | 30-1 "แล้วทำไมใคร ๆ ก็ใช้ฐานข้อมูล" | taught from `Room`, our narrow opening, credited |
| B2 The fitting on a house | p.278 | | skipped: his picture |
| B13-B15 Disks then and now, how they read | p.279 | | skipped: history, partly overtaken |
| B17-B19 Two families of storage: by name, by content | p.279-280 | 30-1 "ผ้าสองแสนผืน" | one sentence, from the slowest line of our run |
| B20 Each arranges the disk its own way, all ends in RAM | p.280 | | skipped: detail of engines |
| B24-B26 Data is reshaped in memory; a container for the long run | p.280-281 | 30-1 "ย้ายได้ กับไม่มีให้ย้าย" | taught from `sqlAll`: the raw row lives for one line; his chain of reasons taken out |
| B29-B33, B37 The start-up story, makers' advertising | p.281-283 | | skipped: story |
| ours: last free place, promise of the store, crash while saving, lock left behind | | 30-1 "ช่องสุดท้าย ใบรับสองใบ" | marked as ours, run |
