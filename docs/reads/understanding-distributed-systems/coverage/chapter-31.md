# Coverage map · Understanding Distributed Systems · Chapter 31 "Monitoring" (p.297-313)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds31/digest.md). Status: filled by the writer, 2026-12-25. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **31 Monitoring, opening (p.297-298)** |  |  |  |
| B11 First job: notice and call | p.297 | 31-1 · h2 "ครัวว่างเพราะอะไร" | taught |
| B12 Second job: overview on a screen | p.297 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B3 Black-box monitoring came first | p.297 | 31-1 · h2 "กดอย่างที่ลูกค้ากด" | taught |
| B4 White-box monitoring | p.297 | 31-1 · h2 "กดอย่างที่ลูกค้ากด" | taught |
| B10 statsd, Etsy 2011 | p.297 | 31-1 · h2 "กดอย่างที่ลูกค้ากด" | taught |
| B5 That it hurts, and where from | p.297 | 31-1 · h2 "ครัวว่างเพราะอะไร" | taught |
| B8 For others' services and how ours feels | p.297 | 31-1 · h2 "กดอย่างที่ลูกค้ากด" | taught |
| B6 Synthetics | p.297-298 | 31-1 · h2 "กดอย่างที่ลูกค้ากด" | taught |
| B7 Same place, same door as the customer | p.298 | 31-1 · h2 "กดอย่างที่ลูกค้ากด" | taught |
| B2 Outside finds what inside cannot | p.298 | 31-1 · h2 "ครัวว่างเพราะอะไร" | taught |
| B9 Doors with rare visitors | p.298 | 31-1 · h2 "กดอย่างที่ลูกค้ากด" | taught |
| B1 Inside all fine, only less asked | p.298 | 31-1 · h2 "ครัวว่างเพราะอะไร" | taught |
| **31.1 Metrics (p.298-301)** |  |  |  |
| B13 Metric: values over time | p.298 | 31-1 · h2 "อยากรู้อะไรตอน 10:25" | taught |
| B19 Labels | p.298 | 31-1 · h2 "ป้ายที่ไม่ควรติด" | taught |
| B18 Cut one figure along lines | p.298 | 31-1 · h2 "ป้ายที่ไม่ควรติด" | taught |
| B20 Each combination is a row | p.298 | 31-1 · h2 "ป้ายที่ไม่ควรติด" | taught |
| B16 The least: load, inside, those we call | p.298 | 31-1 · h2 "อยากรู้อะไรตอน 10:25" | taught |
| B17 Both sides measure | p.298 | 31-1 · h2 "อยากรู้อะไรตอน 10:25" | taught |
| B14 Somebody must write them into the code | p.298-299 | 31-1 · h2 "อยากรู้อะไรตอน 10:25" | taught |
| B15 Questions beside each line | p.299 | 31-1 · h2 "อยากรู้อะไรตอน 10:25" | taught |
| B25 One slip per event | p.299 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| B26 Helper on the machine, bundles | p.300 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| B28 Dear on the way in | p.300 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| B27 Dear when asked | p.300 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| B21 Worked out beforehand | p.300 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| B22 One number per hour and place | p.300 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| B30 Several step lengths | p.300-301 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| B29 Add up early | p.301 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| B24 No way back from the sum | p.301 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| B23 Kept so: enough for alarms and charts | p.301 | 31-1 · h2 "เก็บใบสั่ง หรือเก็บแค่ยอด" | taught |
| **31.2 Service-level indicators (p.301-304)** |  |  |  |
| B42 Not every figure wakes somebody | p.301 | 31-2 · h2 "ดีกี่ใบ จากทั้งหมดกี่ใบ" | taught |
| B43 SLI | p.301 | 31-2 · h2 "ดีกี่ใบ จากทั้งหมดกี่ใบ" | taught |
| B48 Moving window, one number | p.301 | 31-2 · h2 "ดีกี่ใบ จากทั้งหมดกี่ใบ" | taught |
| B44 Good among all | p.301 | 31-2 · h2 "ดีกี่ใบ จากทั้งหมดกี่ใบ" | taught |
| B45 From 0 to 1 | p.302 | 31-2 · h2 "ดีกี่ใบ จากทั้งหมดกี่ใบ" | taught |
| B47 Speed as a fraction | p.302 | 31-2 · h2 "ดีกี่ใบ จากทั้งหมดกี่ใบ" | taught |
| B46 Availability as a fraction | p.302 | 31-2 · h2 "ดีกี่ใบ จากทั้งหมดกี่ใบ" | taught |
| B50 After what comes where | p.302 | 31-2 · h2 "จับเวลาตรงไหน" | taught |
| B51 Closest to the customer, or next best | p.302 | 31-2 · h2 "จับเวลาตรงไหน" | taught |
| B49 The customer's device sees most | p.302 | 31-2 · h2 "จับเวลาตรงไหน" | taught |
| B33 A spread, not a number | p.302 | 31-2 · h2 "สี่สิบออฟฟิศในเลขเดียว" | taught |
| B32 Shape with a long tail | p.302-303 | 31-2 · h2 "สี่สิบออฟฟิศในเลขเดียว" | taught |
| B31 The average hides | p.303 | 31-2 · h2 "สี่สิบออฟฟิศในเลขเดียว" | taught |
| B34 Percentile | p.303 | 31-2 · h2 "เดินไปดูท้ายแถว" | taught |
| B35 High percentiles show the tail | p.303 | 31-2 · h2 "เดินไปดูท้ายแถว" | taught |
| B37 Frequent customers meet it most | p.303 | 31-2 · h2 "เดินไปดูท้ายแถว" | taught |
| B40 Waiting costs sales | p.303 | 31-2 · h2 "เดินไปดูท้ายแถว" | taught, without the figure of 7% (one vendor's report) |
| B38 Slow ones keep the service busy | p.303-304 | 31-2 · h2 "เดินไปดูท้ายแถว" | taught |
| B39 Little's law | p.303 | 31-2 · h2 "เดินไปดูท้ายแถว" | taught |
| B36 Short tail: content, tough, cheap | p.304 | 31-2 · h2 "เดินไปดูท้ายแถว" | taught |
| B41 Worst cases lift the average | p.304 | 31-2 · h2 "เดินไปดูท้ายแถว" | taught |
| **31.3 Service-level objectives (p.304-306)** |  |  |  |
| B52 SLO | p.304 | 31-3 · h2 "ช้าได้ 132 กล่อง" | taught |
| B55 Tells users what to expect | p.304 | 31-3 · h2 "11:45 จนเคยตัว" | taught |
| B56 SLA | p.304 | 31-3 · h2 "ช้าได้ 132 กล่อง" | taught |
| B53 A goal written out | p.304 | 31-3 · h2 "ช้าได้ 132 กล่อง" | taught |
| B54 Error budget | p.304 | 31-3 · h2 "ช้าได้ 132 กล่อง" | taught |
| B66 Budget gone: repairs first | p.304 | 31-3 · h2 "พองบหายไป 110 กล่อง" | taught |
| B69 Size of an incident | p.304 | 31-3 · h2 "พองบหายไป 110 กล่อง" | taught |
| B67 Short and long window | p.304-305 | 31-3 · h2 "พองบหายไป 110 กล่อง" | taught |
| B68 Several windows | p.305 | 31-3 · h2 "พองบหายไป 110 กล่อง" | taught |
| B58 Too loose, too strict | p.305 | 31-3 · h2 "ช้าได้ 132 กล่อง" | taught |
| B57 100% cannot be had | p.305 | 31-3 · h2 "เลขบนกระดาน" | taught |
| B61 Start loose, tighten | p.305 | 31-3 · h2 "เลขบนกระดาน" | taught |
| B60 Not today's level; from users back | p.305 | 31-3 · h2 "เลขบนกระดาน" | taught |
| B59 Beyond three nines | p.305 | 31-3 · h2 "ช้าได้ 132 กล่อง" | taught as the author's rule of thumb |
| B64 Few, and looked at again | p.305 | 31-3 · h2 "พองบหายไป 110 กล่อง" | taught |
| B65 Complaints while all is green | p.305-306 | 31-3 · h2 "พองบหายไป 110 กล่อง" | taught |
| B62 Several have to agree | p.306 | 31-3 · h2 "เลขบนกระดาน" | taught |
| B63 A goal that wins an argument | p.306 | 31-3 · h2 "พองบหายไป 110 กล่อง" | taught |
| B70 People rely on what they get | p.306 | 31-3 · h2 "11:45 จนเคยตัว" | taught |
| B71 Chaos testing | p.306 | 31-3 · h2 "11:45 จนเคยตัว" | taught |
| B73 Do others live with the promised level | p.306 | 31-3 · h2 "11:45 จนเคยตัว" | taught |
| B72 Do the safety nets hold | p.306 | 31-3 · h2 "11:45 จนเคยตัว" | taught |
| **31.4 Alerts (p.306-308)** |  |  |  |
| B80 Condition, then something is set off | p.306 | 31-4 · h2 "ดังแล้วใครรับ" | taught |
| B81 Program or telephone | p.306 | 31-4 · h2 "ดังแล้วใครรับ" | taught |
| B74 Actionable | p.306 | 31-4 · h2 "สิบนาทีในกลุ่มที่ปิดเสียง" | taught |
| B75 Busy processor is a poor alarm | p.306-307 | 31-4 · h2 "สิบนาทีในกลุ่มที่ปิดเสียง" | taught |
| B82 Alarm from the budget | p.307 | 31-4 · h2 "ฟังจากงบ" | taught |
| B77 Precision | p.307 | 31-4 · h2 "สิบนาทีในกลุ่มที่ปิดเสียง" | taught |
| B78 Recall | p.307 | 31-4 · h2 "สิบนาทีในกลุ่มที่ปิดเสียง" | taught |
| B76 Noise and silence | p.307 | 31-4 · h2 "สิบนาทีในกลุ่มที่ปิดเสียง" | taught |
| B79 One up, the other down | p.307 | 31-4 · h2 "ฟังจากงบ" | taught |
| B83 Below the goal for an hour | p.307 | 31-4 · h2 "ฟังจากงบ" | taught |
| B85 Tiny share of the budget | p.307 | 31-4 · h2 "ฟังจากงบ" | taught |
| B84 Calls for nothing | p.307 | 31-4 · h2 "ฟังจากงบ" | taught |
| B86 Wait longer: late | p.307 | 31-4 · h2 "ฟังจากงบ" | taught |
| B88 Burn rate | p.307 | 31-4 · h2 "ไหม้เร็วกี่เท่า" | taught |
| B90 What the numbers mean | p.307 | 31-4 · h2 "ไหม้เร็วกี่เท่า" | taught |
| B89 Several steps | p.308 | 31-4 · h2 "ไหม้เร็วกี่เท่า" | taught |
| B87 SRE workbook | p.308 | 31-4 · h2 "ไหม้เร็วกี่เท่า" | taught |
| B91 Few alarms for weak spots | p.308 | 31-4 · h2 "ดังแล้วใครรับ" | taught |
| B92 Restart until mended | p.308 | 31-4 · h2 "ดังแล้วใครรับ" | taught |
| **31.5 Dashboards with its three kinds (p.308-310)** |  |  |  |
| B94 State at a glance | p.308 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B93 Attic of charts | p.308 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B95 First who and what for | p.308 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B101 The sorting is a suggestion | p.308 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B96 Page for everybody | p.309 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B99 Page by address | p.309 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B100 In, work, out | p.309-310 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B97 Page for the owners | p.310 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B98 Neighbours | p.310 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| B102 Entrance to the hunt | p.310 | 31-5 · h2 "ใครเงยหน้าขึ้นมาดู" | taught |
| **31.5.1 Best practices (p.310-311)** |  |  |  |
| B115 Charts follow the figures | p.310 | 31-5 · h2 "กราฟที่แก้ด้วยมือจะไม่ตรงกัน" | taught |
| B116 Kept as text with the code | p.310 | 31-5 · h2 "กราฟที่แก้ด้วยมือจะไม่ตรงกัน" | taught |
| B111 Important at the top | p.310 | 31-5 · h2 "จัดให้ตาไม่ต้องเดา" | taught |
| B110 One time zone | p.310 | 31-5 · h2 "จัดให้ตาไม่ต้องเดา" | taught |
| B108 Same stretch, same step | p.311 | 31-5 · h2 "จัดให้ตาไม่ต้องเดา" | taught |
| B109 Opening window | p.311 | 31-5 · h2 "จัดให้ตาไม่ต้องเดา" | taught |
| B107 Few lines, few points | p.311 | 31-5 · h2 "จัดให้ตาไม่ต้องเดา" | taught |
| B105 Like sizes in one chart | p.311 | 31-5 · h2 "เส้นที่นอนอยู่ก้นกราฟ" | taught |
| B106 Middle and extremes apart | p.311 | 31-5 · h2 "เส้นที่นอนอยู่ก้นกราฟ" | taught |
| B114 Words beside the chart | p.311 | 31-5 · h2 "จัดให้ตาไม่ต้องเดา" | taught |
| B112 Line at the alarm level | p.311 | 31-5 · h2 "จัดให้ตาไม่ต้องเดา" | taught |
| B113 Line at each release | p.311 | 31-5 · h2 "จัดให้ตาไม่ต้องเดา" | taught |
| B103 Gaps | p.311 | 31-5 · h2 "เส้นที่นอนอยู่ก้นกราฟ" | taught |
| B104 Always send 0 or 1 | p.311 | 31-5 · h2 "เส้นที่นอนอยู่ก้นกราฟ" | taught |
| **31.6 Being on call (p.312-313)** |  |  |  |
| B132 Only if easy to run | p.312 | 31-6 · h2 "ค่าของการไม่ได้ไปไหน" | taught |
| B130 Builds so that it rarely rings | p.312 | 31-6 · h2 "ค่าของการไม่ได้ไปไหน" | taught |
| B131 Knows it best | p.312 | 31-6 · h2 "ค่าของการไม่ได้ไปไหน" | taught |
| B126 Wears down when quiet | p.312 | 31-6 · h2 "ค่าของการไม่ได้ไปไหน" | taught |
| B129 Made good | p.312 | 31-6 · h2 "ค่าของการไม่ได้ไปไหน" | taught |
| B127 No new functions that week | p.312 | 31-6 · h2 "ค่าของการไม่ได้ไปไหน" | taught |
| B128 Mend what annoys | p.312 | 31-6 · h2 "ค่าของการไม่ได้ไปไหน" | taught |
| B120 Alarm brings the sheet | p.312 | 31-6 · h2 "ใบครึ่งแผ่น" | taught |
| B121 Sheet to script | p.312 | 31-6 · h2 "ใบครึ่งแผ่น" | taught |
| B119 Write where others read | p.312 | 31-6 · h2 "จดลงกระดาษก่อน" | taught |
| B117 Mitigate first | p.312 | 31-6 · h2 "จดลงกระดาษก่อน" | taught |
| B118 Roll back or add machines | p.312-313 | 31-6 · h2 "จดลงกระดาษก่อน" | taught |
| B122 Then why | p.312 | 31-6 · h2 "ไม่ถามว่าใครทำ" | taught |
| B124 Effort by damage | p.312-313 | 31-6 · h2 "ไม่ถามว่าใครทำ" | taught |
| B123 Postmortem | p.313 | 31-6 · h2 "ไม่ถามว่าใครทำ" | taught |
| B125 Whole team repairs | p.313 | 31-6 · h2 "ไม่ถามว่าใครทำ" | taught |
| B133 SRE books | p.313 | 31-6 · h2 "ไม่ถามว่าใครทำ" | taught in one clause |
