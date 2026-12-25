# Coverage map · Software Engineering at Google · Chapter 16 "Version Control and Branch Management" (p.327-350)

Written 2026-12-24, corrected after the book check and the depth check 2026-12-25. Five episodes, 1 to 26 February 2027 of our สมมุติ team (all repositories and code ours, run on one machine). Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.327 | 16-1 · "ค่าใช้จ่าย กับคนที่ยังไม่ใช้" (favourite way named); 16-3 · "มีหลักฐานแค่ไหน" (DORA belongs to Google) | taught |
| What Is Version Control? | p.327-329 | 16-1 · "สามไฟล์ที่เปลี่ยนพร้อมกัน", "เช้านี้มีสองคนแก้อยู่", "ตารางอัตราของพี่ตุ๊ก" | taught |
| Why Is Version Control Important? | p.329-331 | 16-1 · "โปรแกรมของวันที่ 6", "สามไฟล์" (audit), "ถ้าทีมเราไม่ใช่ Google" (origin, managers), "ตารางอัตรา" (moment of committing), "ค่าใช้จ่าย" | taught |
| Centralized VCS Versus Distributed VCS | p.331 | 16-2 · "ต้นกล้าคอมมิตบนรถไฟฟ้า" | taught |
| Centralized VCS | p.332 | 16-2 · same h2, table | taught |
| Distributed VCS | p.332-334 | 16-2 · "ต้นกล้าคอมมิตบนรถไฟฟ้า", expander (Google) | taught |
| Source of Truth | p.334 | 16-2 · "ไม่มีใครโกหก", "ต้นกล้าคอมมิตบนรถไฟฟ้า" (hosting services) | taught |
| Scenario: no clear source of truth | p.335-336 | 16-2 · "คนที่เริ่มงานพรุ่งนี้" (also Linux, other branch), "กระดาษบนโต๊ะพี่โจ" | taught |
| Version Control Versus Dependency Management | p.336 | 16-2 · "คนที่เริ่มงานพรุ่งนี้" (two sentences, ch21) | brief |
| Branch Management | p.336 | 16-3 · whole episode | taught |
| Work in Progress Is Akin to a Branch | p.336-337 | 16-3 · "งานที่ยังไม่คอมมิตก็นับ", "บ่ายวันศุกร์" (a careful search that misses a branch) | taught |
| Dev Branches | p.337-338 | 16-3 · "บ่ายวันศุกร์", "หมิวมีเหตุผลที่ดี", "ลองวัด" | taught |
| How did we become addicted to dev branches? | p.338-339 | 16-3 · "หมิวมีเหตุผลที่ดี", "ลองวัด", "มีหลักฐานแค่ไหน" (poll) | taught |
| Release Branches | p.339 | 16-3 · "สายที่ไม่ได้กลับมารวม", "ถ้าทีมเราไม่ใช่ Google" (when it pays) | taught |
| Version Control at Google | p.340 | 16-5 · "ใหญ่แค่ไหน" and its expander | taught |
| One Version | p.340-341 | 16-4 · "กติกาที่ไม่มีอะไรให้เลือก" | taught |
| Scenario: Multiple Available Versions | p.341-342 | 16-4 · "เงิน 101.50 บาทสองก้อน", "โชคดีที่มันล้ม", "แปลงให้เข้ากันได้ไหม", "เดือนมิถุนายน" | taught |
| The "One-Version" Rule | p.342 | 16-4 · "กติกาที่ไม่มีอะไรให้เลือก" | taught |
| (Nearly) No Long-Lived Branches | p.343-344 | 16-3 · "ของเก่าที่ยังต้องดูแล", "มีหลักฐานแค่ไหน"; new part under construction: 16-4 · "ของที่ยังไม่เสร็จ"; older advice: 16-3 · "งานที่ยังไม่คอมมิต" | taught |
| What About Release Branches? | p.344-345 | 16-3 · "สายที่ไม่ได้กลับมารวม" | taught |
| Monorepos | p.345-346 | 16-5 · "งานเดียวกัน", "หกชื่อในสัญญา", "แปดอันที่ยังแยกอยู่", expander | taught |
| Future of Version Control | p.346-348 | 16-5 · "แปดอัน" (open source, selected sets), "หกชื่อ" (rights), "ใหญ่แค่ไหน", expander, "เลขรุ่นคือวันที่" (forecast) | taught |
| Conclusion | p.348-349 | 16-5 · "เลขรุ่นคือวันที่"; 16-4 (choice costs); 16-2 · table (tools follow the way people work) | taught |
| TL;DRs | p.349 | 16-1 (toys), 16-3 (trunk-based), 16-4 (choice, one version, tricks), 16-5 (one or many, newest version) | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 16-1.1 to 16-1.4 | 16-1 · โปรแกรมของวันที่ 6 พฤศจิกายน | taught |
| 16-1.5, 16-1.8, 16-1.9, 16-1.19 | 16-1 · สามไฟล์ที่เปลี่ยนพร้อมกัน (origin of code: ถ้าทีมเราไม่ใช่ Google) | taught |
| 16-1.6, 16-1.7, 16-1.10, 16-1.11 | 16-1 · เช้านี้มีสองคนแก้อยู่ | taught |
| 16-1.12 | 16-1 · same h2 (git fetch); 16-2 · popover and table | brief |
| 16-1.13, 16-1.15, 16-1.16, 16-1.20 | 16-1 · ตารางอัตราของพี่ตุ๊ก | taught |
| 16-1.14 | 16-1 · same h2 (works while nobody edits at the same time) | brief |
| 16-1.17, 16-1.21, 16-1.22 | 16-1 · ค่าใช้จ่าย กับคนที่ยังไม่ใช้ | taught |
| 16-1.18 | 16-1 · ถ้าทีมเราไม่ใช่ Google | brief |
| 16-2.1 to 16-2.4 | 16-2 · ไม่มีใครโกหก | taught |
| 16-2.11, 16-2.24 to 16-2.26 | 16-2 · คนที่เริ่มงานพรุ่งนี้ | taught |
| 16-2.7 to 16-2.10 | 16-2 · กระดาษบนโต๊ะพี่โจ | taught |
| 16-2.5, 16-2.6, 16-2.12 to 16-2.21 | 16-2 · ต้นกล้าคอมมิตบนรถไฟฟ้า (odd needs of 16-2.19: ถ้าทีมเราไม่ใช่ Google) | taught |
| 16-2.22, 16-2.23 | 16-2 · expander; shared build machines: 16-5 · expander | taught |
| 16-3.1 to 16-3.3, 16-3.19 | 16-3 · งานที่ยังไม่คอมมิตก็นับ | taught |
| 16-3.4, 16-3.6, 16-3.7, 16-3.30 | 16-3 · บ่ายวันศุกร์หายไปไหน | taught |
| 16-3.9 to 16-3.11, 16-3.14 to 16-3.17 | 16-3 · หมิวมีเหตุผลที่ดี (one version of each library, in 16-3.17: 16-4) | taught |
| 16-3.5, 16-3.8, 16-3.13 | 16-3 · ลองวัด | taught |
| 16-3.12 | 16-3 · มีหลักฐานแค่ไหน (planning meetings), ลองวัด (somebody queues the joins) | brief |
| 16-3.20 to 16-3.22, 16-3.25 | 16-3 · สายที่ไม่ได้กลับมารวม | taught |
| 16-3.23, 16-3.24 | 16-3 · ถ้าทีมเราไม่ใช่ Google | brief |
| 16-3.26 to 16-3.29 | 16-3 · ของเก่าที่ยังต้องดูแล | taught |
| 16-3.18, 16-3.31 | 16-3 · มีหลักฐานแค่ไหน | taught |
| 16-4.1, 16-4.2, 16-4.16 to 16-4.21 | 16-4 · กติกาที่ไม่มีอะไรให้เลือก | taught |
| 16-4.3 to 16-4.5, 16-4.13, 16-4.14 | 16-4 · เดือนมิถุนายน | taught |
| 16-4.6 to 16-4.8 | 16-4 · โชคดีที่มันล้ม (all tests: กติกา) | taught |
| 16-4.9, 16-4.11, 16-4.12 | 16-4 · แปลงให้เข้ากันได้ไหม | taught |
| 16-4.10 | 16-4 · เงิน 101.50 บาทสองก้อน | taught |
| 16-4.15, 16-4.22 | 16-4 · ของที่ยังไม่เสร็จ อยู่ในไฟล์กลางได้ | taught |
| 16-5.3 | 16-5 · งานเดียวกัน | taught |
| 16-5.1, 16-5.5, 16-5.11 to 16-5.13 | 16-5 · หกชื่อในสัญญา | taught |
| 16-5.2, 16-5.8 to 16-5.10, 16-5.14 to 16-5.17 | 16-5 · แปดอันที่ยังแยกอยู่ (none smooth yet: ถ้าทีมเราไม่ใช่ Google) | taught |
| 16-5.6, 16-5.7, 16-5.20 | 16-5 · ใหญ่แค่ไหน | taught |
| 16-5.4, 16-5.21 to 16-5.24 | 16-5 · expander | expander |
| 16-5.18, 16-5.19, 16-5.27 | 16-5 · เลขรุ่นคือวันที่ | taught |
| 16-5.26 | 16-2 · ต้นกล้าคอมมิต (tools follow people, cloud); 16-5 · เลขรุ่นคือวันที่ (a true copy stays) | taught |
| 16-5.25 | 16-5 · เลขรุ่นคือวันที่ (tools), แปดอัน (selected sets) | taught |

Left out on purpose: the old definition of software engineering (p.329, told in ch1), RCS dates, Figure 16-1 (p.337), the Stack Overflow survey (p.333), the names Abseil and Guava (p.341), DORA's own text on one repository (p.346). The only listing of the chapter, one line (p.330), is quoted with its page.
