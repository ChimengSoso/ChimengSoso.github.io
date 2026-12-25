# Coverage map · Solutions Architect's Handbook · Chapter 3 "Attributes of the Solution Architecture" (p.53-76)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/sah3/digest.md). Status: filled 2026-12-25 by the writer, brought up to date by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening p.53-54** |  |  |  |
| B1 Qualities such as speed of growth or uptime are requirements too | p.53 | 3-1 · h2 "ห้าคนตอบไม่ซ้ำกันเลย" | taught |
| B2 A design decision rarely stays inside one project | p.53 | 3-1 · h2 "ทำเรื่องหนึ่งให้ดีขึ้น อีกเรื่องอาจแย่ลง" | taught |
| B3 Qualities pull on one another | p.53 | 3-1 · h2 "ทำเรื่องหนึ่งให้ดีขึ้น อีกเรื่องอาจแย่ลง" | taught |
| B4 The chapter's set is only the common part | p.53 | 3-1 · h2 "ทำเรื่องหนึ่งให้ดีขึ้น อีกเรื่องอาจแย่ลง" | taught |
| B5 Somebody must own the whole set and check it against what was asked and what customers expect | p.53 | 3-1 · h2 "350 บาทไปอยู่กับคอมสำรอง" | taught |
| B15 The book pairs its qualities (ten pairs) | p.54, p.60-76 | 3-1 · h2 "ห้าคนตอบไม่ซ้ำกันเลย" | taught |
| **Scalability and elasticity p.54-55** |  |  |  |
| B16 Being scalable = the system can take on more work | p.54 | 3-2 · h2 "เพิ่มได้แล้ว ลดคืนได้ด้วยไหม" | taught |
| B17 Being elastic = it also gets smaller again when the work drops | p.54 | 3-2 · h2 "เพิ่มได้แล้ว ลดคืนได้ด้วยไหม" | taught |
| B18 Rented public cloud made quick growing and shrinking practical | p.54 | 3-2 · h2 "สั่งวันนี้ ได้ของเมื่อไหร่" | taught |
| B19 Way one | p.54 | 3-2 · h2 "โตทีละชั้น ไม่ได้โตพร้อมกัน" | taught |
| B20 Out | p.55 | 3-2 · h2 "โตทีละชั้น ไม่ได้โตพร้อมกัน" | taught |
| B21 Way two | p.55 | 3-2 · h2 "โตทีละชั้น ไม่ได้โตพร้อมกัน" | taught |
| B22 Up becomes poor value past some size | p.55 | 3-2 · h2 "โตทีละชั้น ไม่ได้โตพร้อมกัน" | taught |
| B23 Relational databases are the usual place where people go up rather than out | p.55 | 3-2 · h2 "โตทีละชั้น ไม่ได้โตพร้อมกัน" | taught |
| B24 Up has a hard end | p.55 | 3-2 · h2 "โตทีละชั้น ไม่ได้โตพร้อมกัน" | taught |
| **The capacity dilemma in scaling p.56** |  |  |  |
| B25 Many businesses have a season | p.56 | 3-2 · h2 "เต็มอยู่ไม่กี่สัปดาห์ ว่างเกือบทั้งปี" | taught |
| B26 The dilemma | p.56 | 3-2 · h2 "เต็มอยู่ไม่กี่สัปดาห์ ว่างเกือบทั้งปี" | taught |
| B27 In your own server room the choice is made long before the need | p.56 | 3-2 · h2 "สั่งวันนี้ ได้ของเมื่อไหร่" | taught |
| B28 So an architect who owns hardware must forecast | p.56 | 3-2 · h2 "สั่งวันนี้ ได้ของเมื่อไหร่" | taught |
| **Scaling your architecture p.56-58** |  |  |  |
| B32 The parts of a three-tier system in one vendor's names | p.57 | none | not taught: one vendor's product names; opened in the unit on chapter 6 |
| B29 A rule can add and remove machines by itself | p.57 | 3-2 · h2 "เพิ่มได้แล้ว ลดคืนได้ด้วยไหม" | taught |
| B30 Such a rule has two thresholds with a gap | p.57 | 3-2 · h2 "เพิ่มได้แล้ว ลดคืนได้ด้วยไหม" | taught |
| B33 Servers are not the only thing that grows | p.58 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| **Static content scaling p.58** |  |  |  |
| B34 Pictures and film are read far more often than written | p.58 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B35 Kept on the web server they cause two separate troubles | p.58 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B37 Trouble two | p.58 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B36 Trouble one | p.58 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B38 Whole fixed pages can live in the file service as well | p.58 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| **Server fleet elasticity p.58-59** |  |  |  |
| B39 The program layer does the calculating and talks to the database | p.58 | 3-3 · h2 "ตาชั่งเพิ่มเป็นสอง รถออกได้ไม่ถึงสองเท่า" | taught |
| B40 A person's unfinished work (session) is what ties them to one server | p.58-59 | 3-3 · h2 "งานที่ค้างอยู่ในเครื่องเดียว" | taught |
| B41 So the first step is not the second machine but taking the session out into a store that all of | p.59 | 3-3 · h2 "งานที่ค้างอยู่ในเครื่องเดียว" | taught |
| B42 A key-value or document store suits records whose fields differ from person to person | p.59 | 3-3 · h2 "งานที่ค้างอยู่ในเครื่องเดียว" | taught |
| B43 Once the session is out | p.59 | 3-3 · h2 "งานที่ค้างอยู่ในเครื่องเดียว" | taught |
| **Database scaling p.59-60** |  |  |  |
| B44 Most applications keep their transactions in a relational database | p.59 | 3-3 · h2 "แบ่งข้อมูลไว้หลังสุด" | taught |
| B45 Therefore take work AWAY from the database before enlarging it | p.59 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B46 Then let one node take the writes and a copy answer the reads | p.59 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B48 Vendor limits | p.59 | none | not taught: vendor limits, wrong and dated (slipcheck 10) |
| B47 The price | p.59 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B49 A memory store (Memcached | p.59 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B50 Last | p.59-60 | 3-3 · h2 "แบ่งข้อมูลไว้หลังสุด" | taught |
| B51 The key is a design decision | p.60 | 3-3 · h2 "แบ่งข้อมูลไว้หลังสุด" | taught |
| B14 Growth that was not planned hurts twice | p.60 | 3-1 · h2 "350 บาทไปอยู่กับคอมสำรอง" | taught |
| B31 Think in both directions while designing | p.60 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B52 The set of moves to weigh per layer | p.60 | 3-3 · h2 "เรียงจากถูกไปแพง" | taught |
| B53 Growing well also supports staying up | p.60 | none | not taught: its converse is told in 3-4: more machines help against load, not against a lost site |
| **High availability and resiliency p.60-62** |  |  |  |
| B54 A stop costs twice | p.60 | 3-4 · h2 "ถ้าไม่อยากให้ค้างเลย ต้องเผื่อเท่าไหร่" | taught |
| B6 How much downtime is acceptable differs per application | p.60 | 3-1 · h2 "สองระบบ เรียงไม่เหมือนกัน" | taught |
| B7 Who uses it decides | p.60 | 3-1 · h2 "สองระบบ เรียงไม่เหมือนกัน" | taught |
| B8 More uptime costs more money | p.60 | 3-1 · h2 "99% คือหยุดได้สี่ชั่วโมง" | taught |
| B55 To survive the loss of a place | p.60 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| B56 Two sites in use together | p.60-61 | 3-4 · h2 "ไฟดับแบบเดียวกัน ในเดือนมิถุนายน" | taught |
| B57 The database is different | p.61 | 3-4 · h2 "ถ้าไม่อยากให้ค้างเลย ต้องเผื่อเท่าไหร่" | taught |
| B58 Being resilient is more than being up | p.61 | 3-4 · h2 "ไฟมาบ่ายสามโมง ยอดยังเป็นศูนย์" | taught |
| B59 Reacting | p.61 | 3-4 · h2 "ไฟมาบ่ายสามโมง ยอดยังเป็นศูนย์" | taught |
| B60 Acting early | p.61 | 3-4 · h2 "ไฟมาบ่ายสามโมง ยอดยังเป็นศูนย์" | taught |
| B61 The same mechanism lets you remove machines when it is quiet | p.61 | 3-4 · h2 "ไฟมาบ่ายสามโมง ยอดยังเป็นศูนย์" | taught |
| B62 Being up is not enough | p.62 | 3-4 · h2 "ไฟมาบ่ายสามโมง ยอดยังเป็นศูนย์" | taught |
| **Fault tolerance and redundancy p.62-64** |  |  |  |
| B63 Two words | p.62 | 3-4 · h2 "ไฟดับแบบเดียวกัน ในเดือนมิถุนายน" | taught |
| B64 Sum of the book | p.62-63 | 3-4 · h2 "ไฟดับแบบเดียวกัน ในเดือนมิถุนายน" | taught |
| B9 The same question for slowness | p.62, p.64 | 3-1 · h2 "99% คือหยุดได้สี่ชั่วโมง" | taught |
| B65 Full strength after the loss needs spare machines standing ready all the time | p.62-63 | 3-4 · h2 "ถ้าไม่อยากให้ค้างเลย ต้องเผื่อเท่าไหร่" | taught |
| B66 Whether to pay for it depends on the users and on how critical the work is | p.62, p.64 | 3-4 · h2 "ถ้าไม่อยากให้ค้างเลย ต้องเผื่อเท่าไหร่" | taught |
| **Disaster recovery and business continuity p.64-66** |  |  |  |
| B67 Some accidents take a whole region (power grid | p.64 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| B68 Question one for the owner | p.64 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| B69 Question two | p.64 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| B10 And for loss | p.64 | 3-1 · h2 "99% คือหยุดได้สี่ชั่วโมง" | taught |
| B70 The two answers differ per business | p.64 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| B71 Cheapest plan | p.65 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| B72 Next | p.65 | none | not taught: name and detail of a plan; chapter 9 |
| B73 Next | p.65 | none | not taught: name and detail of a plan; chapter 9 |
| B74 Dearest | p.66 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| B75 The pattern in the four | p.64-66 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| B76 Most organisations pick a cheaper plan | p.66 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| B77 Make that rehearsal part of normal operations | p.66 | 3-4 · h2 "ถ้าหายไปทั้งคลัง" | taught |
| **Extensibility and reusability p.66-67** |  |  |  |
| B78 Growth is not only more users | p.66 | 3-5 · h2 "ใส่ตัวแปลไว้ข้างระบบ" | taught |
| B79 Some organisations turn a group of features into a base from which several separate application | p.66 | 3-5 · h2 "เลขล็อตเลขเดียว ใช้สามที่" | taught |
| B80 The means | p.66 | 3-5 · h2 "ใส่ตัวแปลไว้ข้างระบบ" | taught |
| B81 Different front ends can pick the parts they need | p.66-67 | 3-5 · h2 "เลขล็อตเลขเดียว ใช้สามที่" | taught |
| B82 Extension | p.67 | 3-5 · h2 "ใส่ตัวแปลไว้ข้างระบบ" | taught |
| B83 Reuse | p.67 | 3-5 · h2 "เลขล็อตเลขเดียว ใช้สามที่" | taught |
| B84 The same idea exists inside the code | p.67 | none | not taught: inside the code: another book of the site teaches it |
| B98 Many features do not help if people cannot find or reach them | p.67 | 3-6 · h2 "ถามก่อนทำ นับหลังทำ" | taught |
| **Usability and accessibility p.68-69** |  |  |  |
| B99 The best sign of ease is that nobody notices it | p.68 | none | not taught: a saying; left out for length |
| B100 You learn what "easy" means by studying and testing with users | p.68 | 3-6 · h2 "หนุ่ยยืนดูสมาชิกเซ็นสิบคน" | taught |
| B101 Usable | p.68 | 3-6 · h2 "หนุ่ยยืนดูสมาชิกเซ็นสิบคน" | taught |
| B102 Part two | p.68 | 3-6 · h2 "หนุ่ยยืนดูสมาชิกเซ็นสิบคน" | taught |
| B103 Part three | p.68 | 3-6 · h2 "หนุ่ยยืนดูสมาชิกเซ็นสิบคน" | taught |
| B104 A powerful | p.68 | 3-6 · h2 "หนุ่ยยืนดูสมาชิกเซ็นสิบคน" | taught |
| B105 Users differ in equipment (slow line | p.68 | 3-6 · h2 "จอเดียวที่ทุกคนใช้ได้" | taught |
| B106 Accessible = everyone can use it | p.68 | 3-6 · h2 "จอเดียวที่ทุกคนใช้ได้" | taught |
| B107 For the architect this turns into hard facts | p.68 | 3-6 · h2 "จอเดียวที่ทุกคนใช้ได้" | taught |
| B108 Sometimes a separate version is needed | p.68 | 3-6 · h2 "จอเดียวที่ทุกคนใช้ได้" | taught |
| B109 Things to design for | p.68 | 3-6 · h2 "จอเดียวที่ทุกคนใช้ได้" | taught |
| B110 Localisation | p.68 | 3-6 · h2 "ตัวหนังสือสีเทา กลางแดด" | taught |
| B111 Satisfaction needs both ease and reach | p.68-69 | 3-6 · h2 "จอเดียวที่ทุกคนใช้ได้" | taught |
| B112 Before design | p.69 | 3-6 · h2 "ถามก่อนทำ นับหลังทำ" | taught |
| B113 Find out what users CANNOT do | p.69 | 3-6 · h2 "ถามก่อนทำ นับหลังทำ" | taught |
| B114 After launch | p.69 | 3-6 · h2 "ถามก่อนทำ นับหลังทำ" | taught |
| B115 Keep a door open for complaints and ideas | p.69 | 3-6 · h2 "ถามก่อนทำ นับหลังทำ" | taught |
| B116 A system seldom lives alone for long | p.69 | none | not taught: shown by 3-5 as a whole |
| **Portability and interoperability p.69-70** |  |  |  |
| B85 Interoperable = it works together with other systems through an agreed format or protocol | p.69 | 3-5 · h2 "03/05/70 คือวันไหน" | taught |
| B86 Look both ways | p.69 | 3-5 · h2 "พอมีคนข้างนอกใช้ จะแก้ตามใจไม่ได้แล้ว" | taught |
| B87 In any trade the work crosses many systems | p.69 | 3-5 · h2 "พอมีคนข้างนอกใช้ จะแก้ตามใจไม่ได้แล้ว" | taught |
| B88 So at design time | p.69 | 3-5 · h2 "พอมีคนข้างนอกใช้ จะแก้ตามใจไม่ได้แล้ว" | taught |
| B89 Agreed formats save money because no translation is needed in between | p.69 | 3-5 · h2 "03/05/70 คือวันไหน" | taught |
| B90 Trades have their own exchange standards | p.69 | 3-5 · h2 "03/05/70 คือวันไหน" | taught |
| B91 Without a trade standard | p.70 | 3-5 · h2 "03/05/70 คือวันไหน" | taught |
| B92 Portable = runs in another environment with no change or little change | p.70 | 3-5 · h2 "มีอะไรบ้างที่ย้ายเครื่องยาก" | taught |
| B93 It matters because languages | p.70 | 3-5 · h2 "มีอะไรบ้างที่ย้ายเครื่องยาก" | taught |
| B94 Phones | p.70 | 3-5 · h2 "มีอะไรบ้างที่ย้ายเครื่องยาก" | taught |
| B95 The choice is made early | p.70 | 3-5 · h2 "มีอะไรบ้างที่ย้ายเครื่องยาก" | taught |
| B96 How they connect | p.70 | 3-5 · h2 "ใส่ตัวแปลไว้ข้างระบบ" | taught |
| B97 Left out of the design | p.70 | 3-5 · h2 "มีอะไรบ้างที่ย้ายเครื่องยาก" | taught |
| **Operational excellence and maintainability p.70-71** |  |  |  |
| B117 Running well every day (few stops | p.70 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B118 Easy to change goes with it | p.70 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B119 "Design for operation": the drawing already says how it is put into use | p.70 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B120 Plan records | p.71 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B121 Let machines do the repeated steps | p.71 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B122 The way of releasing belongs in the design | p.71 | none | not taught: releasing: chapter 12 |
| B123 Rules and laws change while the system lives | p.71 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B124 Two ways to keep up to date | p.71 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B125 Either way | p.71 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B126 An automatic path from code to production (CI/CD) | p.71 | none | not taught: releasing: chapter 12 |
| B127 Handing over knowledge is part of the design | p.71 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B128 Two papers in the book's words | p.71 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B129 After an incident look for the cause | p.71 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| B130 It never finishes | p.71 | 3-7 · h2 "ถ้าคืนไหนโทรมาแล้วไม่มีคนรับ ใครเพิ่มเกรดใหม่ได้" | taught |
| **Security and compliance p.71-72** |  |  |  |
| B131 A break-in costs customers' trust and the name of the organisation | p.71 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B132 Rules depend on trade and place | p.71 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B133 Five places to ask about | p.72 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| **Authentication and authorization p.72** |  |  |  |
| B134 Being recognised and being allowed are two checks | p.72 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B135 Give the least access that does the job | p.72 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B136 Staff sign in with the organisation's directory | p.72 | none | not taught: sign-in protocols: chapter 8 |
| B137 Watch access all the time and act quickly on what is not allowed | p.72 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| **Web security p.73** |  |  |  |
| B138 The web door is open to strangers | p.73 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B139 Tools | p.73 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B140 And a written plan for the day it happens | p.73 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| **Network security p.73** |  |  |  |
| B141 Network | p.73 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B142 Watchers that detect or stop intruders (IDS | p.73 | none | not taught: watchers of the network: chapter 8 |
| **Infrastructure security p.73** |  |  |  |
| B143 Own server room | p.73 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B144 Every level and every office counts | p.73 | none | not taught: the other offices: only the co-op's two places; the figure for breaches has no source (slipcheck 31) |
| **Data security p.74** |  |  |  |
| B145 The other layers exist to protect the data in the end | p.74 | none | not taught: general remark |
| B146 Data has two states | p.74 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B147 Encryption moves the problem to the key | p.74 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B148 Decide per kind of data who may see it | p.74 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B149 Notice a breach the moment it happens | p.74 | none | not taught: chapter 8 |
| B150 Security checks built into development (DevSecOps) | p.74 | none | not taught: chapter 12 |
| B151 Some rules demand a trail of what happened | p.74 | none | not taught: the missing record of who opened the folder is told as a fact; duties of an audit trail: chapter 8 |
| B152 Data that points to a person needs encryption and few readers | p.74 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| B153 On your own site everything is yours to secure and certify | p.74 | 3-7 · h2 "เลขบัญชีสมาชิก ใครเปิดดูได้บ้าง" | taught |
| **Cost optimization and budget p.74-75** |  |  |  |
| B11 Every design has a budget over it | p.74 | 3-1 · h2 "350 บาทไปอยู่กับคอมสำรอง" | taught |
| B154 Watch cost from the trial version to the launch and after | p.75 | none | not taught: shown by the ceiling a month in 3-1 and 3-7 |
| B12 Saving is a trade like the others | p.75 | 3-1 · h2 "ทำเรื่องหนึ่งให้ดีขึ้น อีกเรื่องอาจแย่ลง" | taught |
| B155 Two usual leaks | p.75 | 3-7 · h2 "ซิม 299 บาทนี่ ของใคร" | taught |
| B156 A third | p.75 | 3-7 · h2 "ซิม 299 บาทนี่ ของใคร" | taught |
| B157 The remedy | p.75 | 3-7 · h2 "ซิม 299 บาทนี่ ของใคร" | taught |
| B158 Make or get | p.75 | 3-7 · h2 "ซิม 299 บาทนี่ ของใคร" | taught |
| B159 Count also how hard it is to learn and to put in | p.75 | 3-7 · h2 "ซิม 299 บาทนี่ ของใคร" | taught |
| B160 Pay once at the start | p.75 | none | not taught: chapters 5 and 11 |
| B161 Where it runs | p.75 | none | not taught: chapter 5 |
| B162 Alarms on the budget | p.75 | 3-7 · h2 "ซิม 299 บาทนี่ ของใคร" | taught |
| B163 Split the bill by department and by workload | p.75 | 3-7 · h2 "ซิม 299 บาทนี่ ของใคร" | taught |
| B164 As records grow | p.75 | none | not taught: chapter 11 |
| **Summary p.75-76** |  |  |  |
| B13 These qualities belong in the discussion from the first day of design | p.76 | 3-1 · h2 "350 บาทไปอยู่กับคอมสำรอง" | taught |
