# Coverage map · Software Engineering at Google · Chapter 11 "Testing Overview" (p.207-230)

Written 2026-12-23. Five episodes, October to mid November of our สมมุติ team. Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.207-208 | 11-1 · "จูนลองไปกี่แบบ", "สามสัปดาห์" | taught |
| Why Do We Write Tests? | p.208-209 | 11-1 · "สามบรรทัด", "เก้าเรื่อง"; trust in 11-4 | taught |
| The Story of Google Web Server | p.209-210 | 11-1 · "เก้าเรื่อง", expander; 11-5 · "สี่เทสต์" | taught, credited |
| Testing at the Speed of Modern Development | p.210-211 | 11-1 · "จูนลองไปกี่แบบ", "เก้าเรื่อง" | taught, Figure 11-1 not redrawn |
| Write, Run, React | p.212-213 | 11-1 · "สามบรรทัด", "เก้าเรื่อง"; reacting in 11-4 | taught, Example 11-1 not copied |
| Benefits of Testing Code | p.213-214 | 11-1 · "สามสัปดาห์" | taught |
| Designing a Test Suite | p.214-215 | 11-2 · "สี่คำถาม", "เรื่องไหนต้องยอมใช้ตัวใหญ่" | taught |
| Test Size; Small, Medium, Large tests | p.215-217 | 11-2 · "เรื่องไหนต้องยอมใช้ตัวใหญ่", "ห้ามรอ" | taught, Figure 11-2 not redrawn |
| Case Study: Flaky Tests Are Expensive | p.218 | 11-4 · "สิบครั้งนั้น", "ครั้งที่สิบเอ็ด" | taught |
| Properties common to all test sizes | p.218-219 | 11-2 · "ลิงก์เลข 3" | taught |
| Test sizes in practice | p.219 | 11-2 · "ให้เครื่องเฝ้า" | taught |
| Test Scope | p.219-221 | 11-3 · "วางแต่ละใบ", "แล้วของที่มีอยู่" | taught, Figures 11-3 and 11-4 not redrawn |
| The Beyoncé Rule | p.221-222 | 11-3 · "สิบสามใบ" (named in 1-4) | taught |
| Testing for Failure | p.222 | 11-3 · "ห้าใบ" | taught |
| A Note on Code Coverage | p.222-223 | 11-3 · "เปิดรายงาน" | taught |
| Testing at Google Scale | p.223-224 | 11-4 · expander in "ห้าบรรทัดบนผนัง" | brief |
| The Pitfalls of a Large Test Suite | p.224-225 | 11-4 · "แดงทุกครั้ง", "ห้าสิบนาที", "ห้าบรรทัด" | taught |
| History of Testing at Google | p.225-226 | 11-5 · "กฎอยู่ได้", "แล้วเมื่อไหร่" | taught |
| Orientation Classes | p.226-227 | 11-5 · "คนที่เพิ่งมาสองวัน" | taught |
| Test Certified | p.227 | 11-5 · "ไฟล์นี้", "แล้วเมื่อไหร่" | taught, levels not listed |
| Testing on the Toilet | p.227-228 | 11-5 · "สองข้อความของมะปราง" | brief, credited |
| Testing Culture Today | p.228-229 | 11-5 · "กฎอยู่ได้", "แล้วเมื่อไหร่" | taught |
| The Limits of Automated Testing | p.229-230 | 11-1 · "สี่สิบนาทีของปิ่น" | taught |
| Conclusion, TL;DRs | p.230 | 11-5 · "แล้วเมื่อไหร่"; spread | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 11-1.1, 11-1.6 | 11-1 · จูนลองไปกี่แบบ | taught |
| 11-1.2 to 11-1.4, 11-1.17 | 11-1 · สามบรรทัด (17 one sentence) | taught |
| 11-1.7, 11-1.8, 11-1.18, 11-1.23 | 11-1 · เก้าเรื่อง (23 one sentence) | taught |
| 11-1.5, 11-1.9 to 11-1.16 | 11-1 · สามสัปดาห์ (14, 16 brief; 16 in the expander) | taught |
| 11-1.19 to 11-1.22 | 11-1 · สี่สิบนาทีของปิ่น | taught |
| 11-2.1 to 11-2.3 | 11-2 · สี่คำถาม | taught |
| 11-2.5, 11-2.19 to 11-2.21 | 11-2 · ลิงก์เลข 3 | taught |
| 11-2.4, 11-2.6 to 11-2.9, 11-2.11, 11-2.18 | 11-2 · เรื่องไหนต้องยอมใช้ตัวใหญ่ | taught |
| 11-2.10, 11-2.12 to 11-2.14, 11-2.17 | 11-2 · ห้ามรอ | taught |
| 11-2.15, 11-2.16 | 11-2 · ให้เครื่องเฝ้า | taught |
| 11-2.22 | 11-3 · วางแต่ละใบ, เปิดรายงาน | taught |
| 11-3.1 to 11-3.3 | 11-3 · สิบสามใบ | taught |
| 11-3.4 to 11-3.6 | 11-3 · ห้าใบ | taught |
| 11-3.7 to 11-3.10 | 11-3 · วางแต่ละใบ (9 in one direction only: narrow scope, medium size) | taught |
| 11-3.11 to 11-3.16 | 11-3 · แล้วของที่มีอยู่ | taught |
| 11-3.17 to 11-3.22 | 11-3 · เปิดรายงาน | taught |
| 11-4.4, 11-4.6, 11-4.7 | 11-4 · สิบครั้งนั้น | taught |
| 11-4.1, 11-4.5 | 11-4 · ครั้งที่สิบเอ็ด | taught |
| 11-4.8 to 11-4.10 | 11-4 · แดงทุกครั้ง | taught |
| 11-4.11 to 11-4.14, 11-4.16 | 11-4 · ห้าสิบนาที (big data and emulators not named) | taught |
| 11-4.2, 11-4.3, 11-4.15, 11-4.17 to 11-4.19, 11-4.23 | 11-4 · ห้าบรรทัด | taught |
| 11-4.20 to 11-4.22 | 11-4 · expander | brief |
| 11-5.2 to 11-5.6 | 11-5 · กฎอยู่ได้, สี่เทสต์ ("simple tools" not said) | taught |
| 11-5.7 to 11-5.10 | 11-5 · ไฟล์นี้ | taught |
| 11-5.11 to 11-5.14 | 11-5 · สองข้อความของมะปราง | taught |
| 11-5.15, 11-5.16 | 11-5 · คนที่เพิ่งมาสองวัน | taught |
| 11-5.1, 11-5.17 to 11-5.21 | 11-5 · แล้วเมื่อไหร่ | taught |
