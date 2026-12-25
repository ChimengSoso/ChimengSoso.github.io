# Coverage map · Clean Architecture · Chapter 28 "The Test Boundary" (p.249-253)

Topics only, no book text. B numbers = ideas in the unit's digest. Episode: `chapter-28-1`.
Status: filled 2026-12-23 by the writer, updated by the fixer (round 2 and depth M). Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| B42, B45, B47 Part of the system, farthest out | p.250 | h2 "เทสต์ก็มีที่อยู่ในแบบแปลน" | taught, main claim, quoted |
| B43 Names of test kinds disputed | p.250 | | skipped: he leaves it out himself |
| B44 All kinds alike in the arrows | p.250 | h2 "เทสต์ก็มีที่อยู่ในแบบแปลน" | one clause, with our limit (speed and what they find differ) |
| B46 Delivered apart, to test machines | p.250 | h2 "ทางลัดที่หน้าร้านต้องไม่มี", after the packing run | brief |
| B48 A model for other parts | p.250 | h2 "เทสต์ก็มีที่อยู่ในแบบแปลน" | one clause, the aspect named: standing apart |
| B49, B50 Tests seen as outside the design | p.251 | h2 "เทสต์ก็มีที่อยู่ในแบบแปลน" | taught |
| B51, B52, B54 Fragile tests and their effect | p.251 | h2 "พังจริง ก็แดงสี่ข้อเดิม" | taught by a run |
| B53 His example with pages | p.251 | | skipped: his example |
| B55, B56 Do not lean on what changes often | p.251 | h2 "เทสต์แปดข้อที่ไม่รู้จัก price.py", last paragraph | taught |
| B57, B59, B60, B63 The testing API hides the shape | p.252 | h2 "เทสต์แปดข้อที่ไม่รู้จัก price.py" | taught by a run |
| B58, B66 Extra powers, delivered apart | p.252-253 | h2 "ทางลัดที่หน้าร้านต้องไม่มี" | taught: all three powers from our own shop |
| B61, B62 Structural coupling | p.252 | h2 "แดงเพราะหาชื่อไม่เจอ" | taught by a run |
| B64, B65 Tests grow specific, code general | p.252 | h2 "เทสต์แปดข้อที่ไม่รู้จัก price.py", `total` beside one test | taught |
| B67 What well-designed tests give | p.253 | h2 "เทสต์แปดข้อที่ไม่รู้จัก price.py", after the run with one red | taught by the two runs |
| B68 Suites nobody planned | p.253 | h2 "พังจริง ก็แดงสี่ข้อเดิม" | brief: such suites get thrown away |

Ours: the tidied money files, the same four reds with and without a fault, one entrance that all eight tests share, all eight red from one new field, packing with and without the short cut, a green test that kept a wrong amount (to_collect without quilts), limits. Opened: CWE-489, Software Engineering at Google chapter 12.
