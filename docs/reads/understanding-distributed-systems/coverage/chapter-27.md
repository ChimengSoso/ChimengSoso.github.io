# Coverage map · Understanding Distributed Systems · Chapter 27 "Downstream resiliency" (p.253-260)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds27/digest.md). Status: filled by the writer, corrected by the fixer after the three readers, 2026-12-25. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **27 Downstream resiliency, opening and 27.1 Timeout (p.253-255)** |  |  |  |
| B19 Fail fast instead of hanging | p.253 | 27-1 · h2 "ยี่สิบช่อง รอบริษัทเดียวกันหมด" | taught |
| B4 Chapter turns to those we call | p.253 | 27-1 · h2 "ยี่สิบช่อง รอบริษัทเดียวกันหมด" | taught |
| B2 So limit every wait | p.253 | 27-1 · h2 "สองคนตอบคำถามเดียวกัน" | taught |
| B1 Even the best service disappoints one day | p.253 | 27-1 · h2 "ยี่สิบช่อง รอบริษัทเดียวกันหมด" | taught |
| B3 Waiting for ever leaks and stops us | p.253 | 27-1 · h2 "ยี่สิบช่อง รอบริษัทเดียวกันหมด" | taught |
| B14 Other waits too | p.253 | 27-1 · h2 "เขียนไว้ที่เดียว" | taught |
| B12 Some cannot be set at all | p.253 | 27-1 · h2 "ไม่ตั้งไว้ แล้วมันรอนานแค่ไหน" | taught |
| B11 XMLHttpRequest: no limit either | p.253-254 | 27-1 · h2 "ไม่ตั้งไว้ แล้วมันรอนานแค่ไหน" | taught |
| B9 Browser fetch: no limit at first | p.254 | 27-1 · h2 "ไม่ตั้งไว้ แล้วมันรอนานแค่ไหน" | taught |
| B10 Python requests and Go: none | p.254 | 27-1 · h2 "ไม่ตั้งไว้ แล้วมันรอนานแค่ไหน" | taught |
| B7 No default in many libraries | p.254 | 27-1 · h2 "ไม่ตั้งไว้ แล้วมันรอนานแค่ไหน" | taught |
| B8 A generous default is better than none | p.254 | 27-1 · h2 "ไม่ตั้งไว้ แล้วมันรอนานแค่ไหน" | taught |
| B13 Distrust a library without a limit | p.254-255 | 27-1 · h2 "ไม่ตั้งไว้ แล้วมันรอนานแค่ไหน" | taught |
| B6 False timeouts accepted | p.255 | 27-1 · h2 "สองคนตอบคำถามเดียวกัน" | taught |
| B5 Statistics give the limit | p.255 | 27-1 · h2 "สองคนตอบคำถามเดียวกัน" | taught |
| B18 Record time, code, given up | p.255 | 27-1 · h2 "สองคนตอบคำถามเดียวกัน" | taught |
| B17 Watch the seams | p.255 | 27-1 · h2 "เขียนไว้ที่เดียว" | taught |
| B16 One shared function | p.255 | 27-1 · h2 "เขียนไว้ที่เดียว" | taught |
| B15 Sidecar | p.255 | 27-1 · h2 "เขียนไว้ที่เดียว" | taught |
| **27.2 Retry with 27.2.1 and 27.2.2 (p.255-258)** |  |  |  |
| B22 Two ways after a failure | p.255 | 27-2 · h2 "ใบไหนไม่ต้องลอง" | taught |
| B21 Short disturbance: a pause helps | p.255 | 27-2 · h2 "ลองใหม่ได้กี่ใบ" | taught |
| B20 Overloaded: at once makes it worse | p.255-256 | 27-2 · h2 "ลองใหม่ได้กี่ใบ" | taught |
| B24 Longer each time, until an end | p.256 | 27-2 · h2 "เช้าวันพุธ 10:20 กับอีกหนึ่งวินาที" | taught |
| B26 Exponential backoff with cap | p.256 | 27-2 · h2 "เช้าวันพุธ 10:20 กับอีกหนึ่งวินาที" | taught |
| B25 The numbers | p.256 | 27-2 · h2 "เช้าวันพุธ 10:20 กับอีกหนึ่งวินาที" | taught |
| B28 Same moment, same count | p.256 | 27-2 · h2 "เช้าวันพุธ 10:20 กับอีกหนึ่งวินาที" | taught |
| B23 The wave | p.256 | 27-2 · h2 "เช้าวันพุธ 10:20 กับอีกหนึ่งวินาที" | taught |
| B27 Jitter | p.256 | 27-2 · h2 "เช้าวันพุธ 10:20 กับอีกหนึ่งวินาที" | taught |
| B38 Retry queue | p.256-257 | 27-2 · h2 "ใบไหนไม่ต้องลอง" | taught |
| B37 Somebody else later | p.257 | 27-2 · h2 "ใบไหนไม่ต้องลอง" | taught |
| B35 A reason that stays | p.257 | 27-2 · h2 "ใบไหนไม่ต้องลอง" | taught |
| B36 Stop at once | p.257 | 27-2 · h2 "ใบไหนไม่ต้องลอง" | taught |
| B34 Not idempotent | p.257 | 27-2 · h2 "ใบไหนไม่ต้องลอง" | taught |
| B32 Must the middle retry | p.257 | 27-2 · h2 "สามคนที่ต่างก็หวังดี" | taught |
| B30 The middle makes the top wait | p.257 | 27-2 · h2 "สามคนที่ต่างก็หวังดี" | taught |
| B29 Layers multiply | p.258 | 27-2 · h2 "สามคนที่ต่างก็หวังดี" | taught |
| B31 Pressure brings the lower down | p.258 | 27-2 · h2 "สามคนที่ต่างก็หวังดี" | taught |
| B33 Retry at one level | p.258 | 27-2 · h2 "สามคนที่ต่างก็หวังดี" | taught |
| **27.3 Circuit breaker (p.258-260)** |  |  |  |
| B40 Made for short trouble | p.258 | 27-3 · h2 "เจ็ดวินาทีที่ไม่ต้องเสีย" | taught |
| B39 Slowness spreads to our callers | p.258 | 27-3 · h2 "เจ็ดวินาทีที่ไม่ต้องเสีย" | taught |
| B42 Notice and stop | p.258 | 27-3 · h2 "เบรกเกอร์ที่ไม่ได้อยู่ในตู้ไฟ" | taught |
| B41 The call not made | p.258 | 27-3 · h2 "เบรกเกอร์ที่ไม่ได้อยู่ในตู้ไฟ" | taught |
| B44 The name | p.258 | 27-3 · h2 "เบรกเกอร์ที่ไม่ได้อยู่ในตู้ไฟ" | taught |
| B43 One part fails, we stay fast | p.258 | 27-3 · h2 "เจ็ดวินาทีที่ไม่ต้องเสีย" | taught |
| B46 Only for a time | p.258-259 | 27-3 · h2 "เบรกเกอร์ที่ไม่ได้อยู่ในตู้ไฟ" | taught |
| B45 Retry or breaker | p.259 | 27-3 · h2 "ใครเป็นคนลองว่าหายหรือยัง" | taught |
| B50 Three states | p.259 | 27-3 · h2 "เบรกเกอร์ที่ไม่ได้อยู่ในตู้ไฟ" | taught |
| B48 Closed | p.259 | 27-3 · h2 "เบรกเกอร์ที่ไม่ได้อยู่ในตู้ไฟ" | taught |
| B49 Too many: opens | p.259 | 27-3 · h2 "ศุกร์ที่ 23 ไม่มีอะไรเสีย แต่มันตัด" | taught |
| B47 Open | p.259 | 27-3 · h2 "เบรกเกอร์ที่ไม่ได้อยู่ในตู้ไฟ" | taught |
| B55 A business decision | p.259 | 27-3 · h2 "เจ๊หงส์ต้องตอบก่อนนัท" | taught |
| B53 Graceful degradation | p.259 | 27-3 · h2 "เจ๊หงส์ต้องตอบก่อนนัท" | taught |
| B54 Something is better than nothing | p.259-260 | 27-3 · h2 "เจ๊หงส์ต้องตอบก่อนนัท" | taught |
| B52 Half-open | p.260 | 27-3 · h2 "ใครเป็นคนลองว่าหายหรือยัง" | taught |
| B51 Trial decides | p.260 | 27-3 · h2 "ใครเป็นคนลองว่าหายหรือยัง" | taught |
| B57 After how many, how long | p.260 | 27-3 · h2 "ห้าในสิบมาจากไหน" | taught |
| B56 Learn from earlier failures | p.260 | 27-3 · h2 "ห้าในสิบมาจากไหน" | taught |
