# Coverage map · Software Engineering at Google · Chapter 8 "Style Guides and Rules" (p.141-163)

Written 2026-12-23. Five episodes on one สมมุติ story, five teams that merge their rule pages. Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening | p.141-142 | 8-1 · "สิบสี่บรรทัด" | taught |
| Why Have Rules? | p.142 | 8-1 · "สองบรรทัดที่เถียงกันเอง" | taught |
| Creating the Rules, Guiding Principles | p.143 | 8-1 · "สองบรรทัดที่เถียงกันเอง" | taught, list not shown |
| Rules must pull their weight | p.144 | 8-1 · "ปิดหน้าจอ", "ครั้งล่าสุด" | taught |
| Optimize for the reader | p.144-146 | 8-2 · "True ตัวไหนคืออีเมล" | taught |
| Be consistent, Advantages, At Scale, Setting the standard, Counting Spaces | p.146-149 | 8-3 · "ใครจ่าย", "คนที่อ่านวันที่ของเรา", "57 จุด" | taught |
| Avoid error-prone and surprising constructs | p.149-150 | 8-2 · "ส่วนลดของทุกร้าน", "คนที่เปิดไฟล์" | taught |
| Concede to practicalities | p.150-151 | 8-3 · "ธนาคารรับแค่ 15082569" | taught |
| The Style Guide, three categories | p.151 | 8-1 · "ครั้งล่าสุด" | taught |
| Avoiding danger | p.151-152 | 8-2 · "คนที่เปิดไฟล์" | taught |
| Enforcing best practices, unique_ptr | p.152-153 | 8-2 · "True ตัวไหน" (table), "คำขอสามใบ" | taught, C++ in brief |
| Building in consistency | p.153 | 8-3 · "สามคนนี้ไม่มีใครเลือกผิด" | taught |
| And for everything else | p.153-154 | 8-1 · "สิบสี่บรรทัด" | taught |
| Changing the Rules, CamelCase | p.154-155 | 8-4 · "พูลรีเควสต์ของปี 2022", "หนึ่งบรรทัด", "Python ของ Google" | taught |
| The Process, The Style Arbiters | p.155-156 | 8-4 · "กิ่งไม่ชอบ async" | taught |
| Exceptions | p.156-157 | 8-4 · "11 จุด", "คำขอสองใบ", quiz 2 | taught |
| Guidance | p.157-158 | 8-1 · "สิบสี่บรรทัด" and its expander | taught |
| Applying the Rules, Error Checkers | p.158-161 | 8-5 · "12 อัน", "18 อัน" | taught |
| Code Formatters | p.161 | 8-5 · "41 อัน" | taught |
| gofmt | p.161-163 | 8-5 · "เครื่องแก้ให้ได้" | taught in brief |
| Conclusion | p.163 | 8-1 · "สองบรรทัดที่เถียงกันเอง" (the goal) | brief |
| TL;DRs | p.163 | spread over the five | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 8-1.1 to 8-1.3 | 8-1 · ปิดหน้าจอ | taught |
| 8-1.4 | 8-1 · ครั้งล่าสุด, expander, quiz 3 | brief |
| 8-1.5 to 8-1.7 | 8-1 · สองบรรทัดที่เถียงกันเอง | taught |
| 8-1.8, 8-1.9, 8-1.15 | 8-1 · สิบสี่บรรทัด | taught |
| 8-1.10 | 8-1 · word box "style guide" | brief |
| 8-1.11 | 8-1 · ครั้งล่าสุด | taught |
| 8-1.12 | 8-1 · สิบสี่บรรทัด (end) | brief |
| 8-1.13, 8-1.14, 8-1.18, 8-1.20 | 8-1 · expander | brief |
| 8-1.16, 8-1.17, 8-1.19 | 8-1 · สิบสี่บรรทัด | brief |
| 8-2.1 to 8-2.4, 8-2.7 | 8-2 · True ตัวไหน | taught |
| 8-2.5, 8-2.8 | 8-2 · ส่วนลดของทุกร้าน, by the case | brief |
| 8-2.6, 8-2.20 | 8-2 · คำขอสามใบ and word box | brief |
| 8-2.10, 8-2.11 | 8-2 · ส่วนลดของทุกร้าน, คนที่เปิดไฟล์ | taught |
| 8-2.9, 8-2.12 to 8-2.14 | 8-2 · คนที่เปิดไฟล์, ถ้าทีมเราไม่ใช่ Google (on call), quiz 3 | taught |
| 8-2.15 | 8-2 · True ตัวไหน (table) | taught |
| 8-2.16, 8-2.17 | 8-1 · word box "style guide"; layout in 8-5 | brief |
| 8-2.18, 8-2.19 | 8-2 · คำขอสามใบ | taught |
| 8-3.1, 8-3.2 | 8-3 · สามคนนี้ | taught |
| 8-3.3 to 8-3.7, 8-3.19 | 8-3 · ใครจ่าย | taught (4 by the case) |
| 8-3.8, 8-3.9, 8-3.11 | 8-3 · คนที่อ่านวันที่ของเรา | taught |
| 8-3.12 | 8-3 · ถ้าทีมเราไม่ใช่ Google | brief |
| 8-3.10 | 8-3 · คนที่อ่านวันที่ของเรา, ถ้าทีมเราไม่ใช่ Google | taught |
| 8-3.13 | 8-3 · 57 จุด | taught |
| 8-3.14 | 8-3 · 57 จุด, one clause; the tools are ch22 | brief |
| 8-3.15 to 8-3.18 | 8-3 · ธนาคาร (16, 17 in the expander) | taught |
| 8-4.1 to 8-4.3 | 8-4 · พูลรีเควสต์ของปี 2022, หนึ่งบรรทัด | taught |
| 8-4.4 | 8-4 · หนึ่งบรรทัด, quiz 3 | taught |
| 8-4.5 | 8-4 · หนึ่งบรรทัด (end) | brief |
| 8-4.6 to 8-4.10 | 8-4 · กิ่งไม่ชอบ async | taught |
| 8-4.11 to 8-4.13 | 8-4 · Python ของ Google | brief |
| 8-4.14, 8-4.15 | 8-4 · คำขอสองใบ | taught |
| 8-4.17 | 8-4 · 11 จุด, quiz 2 | taught |
| 8-4.16 | 8-4 · quiz 2, one sentence | brief |
| 8-5.1 to 8-5.4, 8-5.8, 8-5.9 | 8-5 · 12 อัน | taught |
| 8-5.10 | 8-1 · สิบสี่บรรทัด | brief |
| 8-5.5 | 8-5 · สองสัปดาห์ถัดมา | brief |
| 8-5.21 | 8-1 · สองบรรทัดที่เถียงกันเอง | brief |
| 8-5.6, 8-5.7 | 8-5 · 18 อัน | taught |
| 8-5.11 to 8-5.14 | 8-5 · 41 อัน | taught |
| 8-5.15 to 8-5.20 | 8-5 · เครื่องแก้ให้ได้ | brief |
