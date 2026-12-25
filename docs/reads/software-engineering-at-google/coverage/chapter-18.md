# Coverage map · Software Engineering at Google · Chapter 18 "Build Systems and Build Philosophy" (p.371-398)

Written 2026-12-25, corrected after the book check and the depth check the same day. Six episodes, 15 March to 2 April 2027 of our สมมุติ team (small programs ours, run on one laptop; Bazel was not run). Titles and page ranges only, no book text. h2 names are shortened.

| Section | Pages | Where taught | Status |
|---|---|---|---|
| Opening (Blaze, Bazel) | p.371 | 18-3 · "บัตรพวกนี้มีชื่อจริง"; 18-6 · "เย็นวันศุกร์" (survey) | taught |
| Purpose of a Build System | p.371-372 | 18-2 · "ตัวเองยังไม่เหมือนตัวเอง", "ใครเป็นคนสั่ง build" | taught |
| What Happens Without a Build System? | p.372-373 | 18-1 · "หกร้อยบรรทัด"; 18-5 · "สองตัวพาของคนละรุ่นมา" (lib folder) | taught |
| Shell Scripts to the Rescue? | p.373-375 | 18-1 · "หกร้อยบรรทัด"; 18-2 · "ของที่เคนเคยบอก", "ใครเป็นคนสั่ง build", "ถ้าทีมเราไม่ใช่ Google" | taught |
| Modern Build Systems: It's All About Dependencies | p.375 | 18-1 · "สคริปต์ไม่รู้ว่าข้างในงานทำอะไร", "หกร้อยบรรทัด" | taught |
| Task-Based Build Systems | p.376-378 | 18-1 · "สคริปต์ไม่รู้ว่าข้างในงานทำอะไร" | taught, Ant listing left out |
| The dark side · parallelizing | p.378 | 18-2 · "เครื่องเดียว สองคำตอบ" | taught |
| The dark side · incremental builds | p.379 | 18-1 · "มีสามไฟล์", "ให้งานสารภาพเอง" | taught |
| The dark side · maintaining scripts | p.379-380 | 18-1 · "หกร้อยบรรทัด"; 18-2 · all; 18-4 · "แก้ถูกสี่แบบ" | taught |
| Artifact-Based Build Systems · functional perspective | p.380-381 | 18-3 · opening, "บัตรพวกนี้มีชื่อจริง" | taught |
| Getting concrete with Bazel | p.381-383 | 18-3 · "ตอบได้จากบัตร", "บัตรพวกนี้มีชื่อจริง", "ทำได้น้อยลง" | taught |
| Other tricks · tools as dependencies | p.383-384 | 18-6 · "ก๊อปโฟลเดอร์" | taught |
| Other tricks · platform independence | p.384 | 18-2 · "ของที่เคนเคยบอก" | brief |
| Other tricks · extending the build system | p.384 | 18-3 · "บัตรพวกนี้มีชื่อจริง" | brief |
| Other tricks · isolating the environment | p.384-385 | 18-3 · "ห้องที่มีแค่ของที่ขอ" | taught |
| Other tricks · deterministic external dependencies | p.385-386 | 18-5 · first three h2 | taught |
| Distributed Builds · remote caching | p.386-387 | 18-6 · "ก๊อปโฟลเดอร์", "นาฬิกาหลุดเข้าไป", "หยิบช้ากว่าสร้าง" | taught |
| Distributed Builds · remote execution | p.387-388 | 18-6 · "หยิบช้ากว่าสร้าง" | taught, not run |
| Distributed builds at Google | p.389-390 | 18-6 · expander | brief |
| Time, Scale, Trade-Offs | p.390 | 18-6 · "บ่ายวันพุธ", "แล้วต้องย้ายไป Bazel ไหม"; the smallest projects and Go: 18-2 · "ถ้าทีมเราไม่ใช่ Google" | taught |
| Modules · fine-grained and 1:1:1 | p.390-391 | 18-4 · "แล้วชิ้นหนึ่งควรใหญ่แค่ไหน" | taught |
| Minimizing module visibility | p.392 | 18-4 · "ให้ใครเรียกได้บ้าง" | taught |
| Managing dependencies · internal | p.392-393 | 18-4 · "ห้าไฟล์", "แก้ถูกสี่แบบ", "ให้ใครเรียกได้บ้าง" | taught |
| External · automatic or manual | p.393-394 | 18-5 · "ไม่มีใครเลือก" | taught |
| External · One-Version Rule | p.394 | 18-5 · "สองตัวพาของคนละรุ่นมา" (the why is in 16-4) | brief |
| External · transitive | p.395 | 18-5 · "สองตัวพาของคนละรุ่นมา" | taught |
| External · caching build results | p.395-396 | 18-5 · "กิ่งอยากทำ package" | taught |
| External · security and reliability | p.396 | 18-5 · "ถ้าพรุ่งนี้โหลดไม่ได้", "ยังเป็นไฟล์เดิม" | taught |
| Conclusion, TL;DRs | p.397-398 | 18-3 · "ทำได้น้อยลง"; 18-5 · "ไม่มีใครเลือก" (latest); 18-6 · "นาฬิกา" (trust), "แล้วต้องย้ายไป Bazel ไหม", "เย็นวันศุกร์" | taught |

## Ideas (numbers of the digest)
| Idea | Where | Status |
|---|---|---|
| 18-1: 1 | build is explained in earlier chapters; 18-1 uses it from the first line | assumed |
| 18-1: 2 | 18-2 · "เครื่องเดียว สองคำตอบ" (18 minutes against seconds) | brief |
| 18-1: 3, 4 | 18-2 · "ตัวเองยังไม่เหมือนตัวเอง"; not having to choose: 18-3 · "ทำได้น้อยลง" | taught |
| 18-1: 5, 6 | 18-2 · "ใครเป็นคนสั่ง build" (table) | taught |
| 18-1: 7, 8, 9 | 18-1 · "หกร้อยบรรทัด" (the 80 lines; tsc does not know Python); 18-2 · tonkla-lab | taught |
| 18-1: 10 | 18-1 · opening, "มีสามไฟล์" | taught |
| 18-1: 11 | 18-5 · "สองตัวพาของคนละรุ่นมา" | brief |
| 18-1: 12, 13, 14 | 18-1 · "มีสามไฟล์", "ให้งานสารภาพเอง", "หกร้อยบรรทัด" (table) | taught |
| 18-1: 15, 16, 17 | 18-2 · "ของที่เคนเคยบอก" | taught |
| 18-1: 18 | 18-2 · "ใครเป็นคนสั่ง build" (after the table) | brief |
| 18-1: 19, 20 | 18-1 · "หกร้อยบรรทัด" | taught |
| 18-1: 21 | 18-3 · "ห้องที่มีแค่ของที่ขอ" (one core of eight); 18-6 · other machines | brief |
| 18-1: 22 | 18-2 · quote, "ถ้าทีมเราไม่ใช่ Google" | taught |
| 18-2: 1, 2, 3 | 18-1 · "มีสามไฟล์" (last paragraph), "สคริปต์ไม่รู้ว่าข้างในงานทำอะไร"; 18-4 · last lines of "ให้ใครเรียกได้บ้าง" (ours or others') | taught |
| 18-2: 4, 7, 8 | 18-1 · "หกร้อยบรรทัด", "สคริปต์ไม่รู้ว่าข้างในงานทำอะไร" | brief |
| 18-2: 5, 6, 9 | 18-1 · "สคริปต์ไม่รู้ว่าข้างในงานทำอะไร" (figure, quote) | taught |
| 18-2: 10, 11, 12, 22 | 18-2 · "เครื่องเดียว สองคำตอบ"; idle cores: 18-3 · "ห้องที่มีแค่ของที่ขอ"; other machines: 18-6 · "ถ้าทีมเราไม่ใช่ Google" | taught |
| 18-2: 13, 14, 15, 16 | 18-1 · "มีสามไฟล์", "ให้งานสารภาพเอง" | taught |
| 18-2: 17, 18 | 18-1 · "หกร้อยบรรทัด" | taught |
| 18-2: 19 | 18-4 · "แก้ถูกสี่แบบ" | brief |
| 18-2: 20, 21 | 18-2 · first two h2 | taught |
| 18-2: 23, 24, 25 | 18-1 · "สคริปต์ไม่รู้ว่าข้างในงานทำอะไร" | taught |
| 18-3: 1, 2, 3 | 18-3 · opening, "ตอบได้จากบัตร" | taught |
| 18-3: 4 | 18-3 · "ห้องที่มีแค่ของที่ขอ" (eight cores) | taught |
| 18-3: 5, 6, 7 | 18-3 · "ตอบได้จากบัตร" (figure, runs) | taught |
| 18-3: 8, 12, 13 | 18-3 · "ทำได้น้อยลง" | taught |
| 18-3: 9, 10, 11 | 18-3 · "บัตรพวกนี้มีชื่อจริง" (last paragraph, popover), "ทำได้น้อยลง" (not everything fits) | brief |
| 18-3: 14, 15, 18, 23 | 18-3 · "บัตรพวกนี้มีชื่อจริง" (table, น้ำตาล's question) | taught |
| 18-3: 16 | 18-3 · "ตอบได้จากบัตร" (order of the first run) | brief |
| 18-3: 17, 22 | 18-3 · "ทำได้น้อยลง" (หมิว's odd job) | taught |
| 18-3: 19, 20, 21 | 18-3 · "ห้องที่มีแค่ของที่ขอ" | taught |
| 18-3: 24 | 18-6 · whole episode | taught |
| 18-4: 1, 2, 3, 4, 5, 6 | 18-6 · "ก๊อปโฟลเดอร์", "นาฬิกาหลุดเข้าไป", "หยิบช้ากว่าสร้าง" | taught |
| 18-4: 7, 8 | 18-6 · "ก๊อปโฟลเดอร์" | taught |
| 18-4: 9 | 18-2 · "ของที่เคนเคยบอก" | brief |
| 18-4: 10, 11, 12 | 18-6 · "หยิบช้ากว่าสร้าง" | taught |
| 18-4: 13, 14, 15, 16, 17 | 18-6 · "หยิบช้ากว่าสร้าง", "ถ้าทีมเราไม่ใช่ Google" | taught |
| 18-4: 19 | 18-6 · expander | brief |
| 18-4: 18, 25 | 18-6 · "ถ้าทีมเราไม่ใช่ Google" | brief |
| 18-4: 20 | 18-2 · "ถ้าทีมเราไม่ใช่ Google" (tonkla-lab, Go) | brief |
| 18-4: 21, 22, 23, 24 | 18-6 · "บ่ายวันพุธ", "แล้วต้องย้ายไป Bazel ไหม" | taught |
| 18-4: 26, 27, 28 | 18-6 · "นาฬิกาหลุดเข้าไป" (quote), "เย็นวันศุกร์" | taught |
| 18-5: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 | 18-4 · "แล้วชิ้นหนึ่งควรใหญ่แค่ไหน" | taught |
| 18-5: 11, 12, 13, 14, 15 | 18-4 · "ให้ใครเรียกได้บ้าง" | taught |
| 18-5: 16, 17, 18, 21, 22 | 18-4 · first two h2 | taught |
| 18-5: 19 | 18-4 · "ให้ใครเรียกได้บ้าง" (quote) | taught |
| 18-5: 20 | 18-4 · "ให้ใครเรียกได้บ้าง" (กิ่ง removes four imports) | taught |
| 18-5: 23, 24 | 18-4 · "ถ้าทีมเราไม่ใช่ Google" | brief |
| 18-6: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 31 | 18-5 · opening, "ไม่มีใครเลือก" | taught |
| 18-6: 11, 12, 13, 14, 15 | 18-5 · "ยังเป็นไฟล์เดิม" | taught |
| 18-6: 16, 17, 18, 19 | 18-5 · "ถ้าพรุ่งนี้โหลดไม่ได้"; the warning on vendoring: "ถ้าทีมเราไม่ใช่ Google" | taught |
| 18-6: 20, 21, 22, 23, 24, 26 | 18-5 · "สองตัวพาของคนละรุ่นมา" | taught |
| 18-6: 27 | 18-5 · "ไม่มีใครเลือก" (last paragraph), "ถ้าทีมเราไม่ใช่ Google" | brief |
| 18-6: 25 | 18-5 · "สองตัวพาของคนละรุ่นมา"; the why is in 16-4 | brief |
| 18-6: 28, 29, 30 | 18-5 · "กิ่งอยากทำ package"; release and lag: 18-6 · "เย็นวันศุกร์" | taught |

Left out on purpose: the Ant listing and its shell twin, Figures 18-1 to 18-4, the book's BUILD listing, the names FUSE and petabyte.
