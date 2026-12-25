# Coverage map · Solutions Architect's Handbook · Chapter 4 "Principles of Solution Architecture Design" (p.77-102)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/sah4/digest.md). Status: filled 2026-12-25 by the writer, headings and shortened rows corrected the same day by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening p.77-78** |  |  |  |
| B1 Principles are how the qualities of the last chapter get into a design | p.77 | none | not taught: said in chapter 3 (3-1) |
| B2 The set is the common part only; product and trade add their own | p.77 | none | not taught: same limit as B4 of chapter 3 (3-1) |
| **Scaling workloads p.78-79** |  |  |  |
| B3 Two ways to meet a peak | p.78 | 4-1 · h2 "รอให้แถวยาวแล้วโทร หรือให้คนช่วยมาตามเวลา" | taught |
| B4 You react when it comes from nowhere or when you have never been through such a load | p.78 | 4-1 · h2 "รอให้แถวยาวแล้วโทร หรือให้คนช่วยมาตามเวลา" | taught |
| B5 A group has a smallest number, which carries ordinary days, and a largest, beyond which it never grows | p.78 | 4-1 · h2 "เรียกคนมาช่วยได้มากที่สุดกี่คน" | taught |
| B6 A rule tied to a measure, here processor use, adds one at a time | p.78 | 4-1 · h2 "โทรตามคนช่วย กว่าจะมาถึงอีกห้าสิบนาที" | taught |
| B7 Both ways stand on the same ground | p.79 | 4-1 · h2 "เรียกคนมาช่วยได้มากที่สุดกี่คน" | taught |
| **Predictive scaling p.79-81** |  |  |  |
| B8 Forecast is the way to prefer, where it is possible | p.79 | 4-1 · h2 "รอให้แถวยาวแล้วโทร หรือให้คนช่วยมาตามเวลา" | taught |
| B9 Peaks lie on top of one another in different lengths | p.79 | 4-1 · h2 "รอให้แถวยาวแล้วโทร หรือให้คนช่วยมาตามเวลา" | taught |
| B10 What you plan from it need not be machines; it can be keeping more answers ready | p.79 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| B11 The more tangled the load and the more data about it, the more a forecast is worth | p.79 | 4-1 · h2 "เรียกคนมาช่วยได้มากที่สุดกี่คน" | taught |
| B12 A program can make the forecast from history and turn it into a timetable of smallest numbers | p.79-81 | 4-1 · h2 "เรียกคนมาช่วยได้มากที่สุดกี่คน" | taught, shortened: the product only as an example of 14 days of history |
| B13 The timetable changes through the day; it is a floor that moves | p.81 | 4-1 · h2 "เรียกคนมาช่วยได้มากที่สุดกี่คน" | taught |
| B14 The real reason to be early | p.81 | 4-1 · h2 "โทรตามคนช่วย กว่าจะมาถึงอีกห้าสิบนาที" | taught |
| B15 Late help makes the crowd bigger | p.81 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| **Reactive scaling p.82-83** |  |  |  |
| B16 Forecasts improve, yet a surprise will come; the first event of its kind has no history | p.82 | 4-1 · h2 "รอให้แถวยาวแล้วโทร หรือให้คนช่วยมาตามเวลา" | taught |
| B17 Before such an event | p.82 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| B18 Steps that are not the goal get crowded too; the sign-in page is the one people forget | p.82 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| B19 Then ask what can be taken off the machines | p.82 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| B20 Pictures and film leave the web server | p.82 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| B21 A door that shares out, and more machines behind it | p.82 | none | not taught: 3-2 and 3-3 have it |
| B22 The database gets less to do | p.83 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| **Building a resilient architecture p.83-85** |  |  |  |
| B33 Assume every part will fail, and draw what happens then | p.83 | 4-2 · h2 "เครื่องพิมพ์เสีย ทำไมตาชั่งต้องหยุดด้วย" | taught |
| B34 Resilient = still there for the customer AND coming back by itself | p.83 | none | not taught: 3-4 has it |
| B35 Three things it must come back from | p.83 | none | not taught as a list; crowd in 4-1, flood and broken part in 4-2 |
| B36 It is asked of each layer, network and database and protection included, not of the program alone | p.83 | 4-2 · h2 "เบอร์ของคลังโดนโทรผิดทั้งเช้า" | taught |
| B37 "Come back" needs a time agreed beforehand, for the stop and for the loss | p.83 | 4-2 · h2 "เดินตามรถหนึ่งคัน แล้วถามทุกจุด" | taught |
| B38 Doubles only where they are needed, found by looking, not everywhere | p.83 | 4-2 · h2 "เดินตามรถหนึ่งคัน แล้วถามทุกจุด" | taught |
| B39 Decide in advance which parts are repaired and which are exchanged; exchanging is often quicker | p.83 | 4-3 · h2 "A เกือบถูกล้าง ทั้งที่มีเบาะแสอยู่ในนั้น" | taught |
| B40 A flood of false visitors is a question of staying up as well as of security | p.83 | 4-2 · h2 "เบอร์ของคลังโดนโทรผิดทั้งเช้า" | taught |
| B41 First defence | p.83 | 4-2 · h2 "เบอร์ของคลังโดนโทรผิดทั้งเช้า" | taught |
| B42 You cannot see the abnormal without knowing the normal | p.84 | 4-2 · h2 "เบอร์ของคลังโดนโทรผิดทั้งเช้า" | taught |
| B43 A content network absorbs much of it, and a filter turns some away | p.84 | 4-2 · h2 "เบอร์ของคลังโดนโทรผิดทั้งเช้า" | taught |
| B44 Growing during an attack is the last means, but have it ready | p.84 | 4-2 · h2 "เบอร์ของคลังโดนโทรผิดทั้งเช้า" | taught |
| B45 Doubles at growing distance | p.84 | 4-2 · h2 "เดินตามรถหนึ่งคัน แล้วถามทุกจุด" | partly: two places for a server and the name that points to them; the content network and the longer walk were cut |
| B46 Go along the way of a request and give each stop its answer | p.85 | 4-2 · h2 "เดินตามรถหนึ่งคัน แล้วถามทุกจุด" | taught |
| B47 Someone must ask each machine whether it is well, at the balancer and at the name lookup | p.85 | 4-2 · h2 "ตัววัดอุณหภูมิตอบว่า "ปกติ" อยู่สามสิบเอ็ดชั่วโมง" | taught with the cold-room box; the balancer is in 4-4, the name lookup only as the remark in the section before |
| B48 Two depths of the question | p.85 | 4-2 · h2 "ตัววัดอุณหภูมิตอบว่า "ปกติ" อยู่สามสิบเอ็ดชั่วโมง" | taught |
| B49 The worst case is a chain | p.85 | 4-2 · h2 "เครื่องพิมพ์เสีย ทำไมตาชั่งต้องหยุดด้วย" | taught |
| B50 Means | p.85 | 4-2 · h2 "เครื่องพิมพ์เสีย ทำไมตาชั่งต้องหยุดด้วย" | taught |
| **Design for performance p.85-87** |  |  |  |
| B23 The book ties speed to money | p.85 | 4-1 · h2 "ซ้อมให้คนแน่นก่อนถึงวันจริง" | taught |
| B24 Speed is considered in every layer, watched after launch and improved without end | p.86 | 4-1 · h2 "ซ้อมให้คนแน่นก่อนถึงวันจริง" | taught |
| B25 Part of slowness is outside your reach | p.86 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| B26 In theory growth goes unnoticed; in practice there is a dip while new machines join | p.86 | 4-1 · h2 "ซ้อมให้คนแน่นก่อนถึงวันจริง" | taught |
| B27 So do not trust the rule on paper | p.86 | 4-1 · h2 "ซ้อมให้คนแน่นก่อนถึงวันจริง" | taught |
| B28 Choose a server by the work | p.86 | 4-1 · h2 "ซ้อมให้คนแน่นก่อนถึงวันจริง" | taught |
| B29 Discs have a speed of their own, counted in reads and writes per second | p.86 | 4-1 · h2 "ซ้อมให้คนแน่นก่อนถึงวันจริง" | taught |
| B30 An answer can be kept in many places on its way | p.86 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| B31 Every place needs an answer to two things | p.86 | 4-1 · h2 "ถ้า 389 คนเปิดใบชั่งพร้อมกันจะเป็นยังไง" | taught |
| B32 Speed counts as an ongoing duty of the architect, since it touches profit | p.87 | none | not taught: chapter 7 |
| **Using replaceable resources p.87** |  |  |  |
| B51 How it begins | p.87 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | taught |
| B52 Result one | p.87 | 4-3 · h2 "มีอะไรที่อยู่แค่ใน A" | taught |
| B53 Result two | p.87 | 4-3 · h2 "มีอะไรที่อยู่แค่ใน A" | taught |
| B54 Result three | p.87 | none | partly: spreading a new version calmly, 4-3 last section |
| B55 The turn | p.87 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | taught |
| **Creating immutable infrastructure p.87-88** |  |  |  |
| B56 Immutable | p.87 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | taught |
| B57 Condition one | p.87 | 4-3 · h2 "มีอะไรที่อยู่แค่ใน A" | taught |
| B58 Condition two | p.87 | 4-3 · h2 "มีอะไรที่อยู่แค่ใน A" | taught |
| B59 Think of infrastructure as software | p.87 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | taught |
| B60 New ones are born from one prepared image that has everything needed, protection included | p.87 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | taught |
| B61 Virtual machines made this practical, since making one is cheap | p.87 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | taught |
| B62 It is also a way to heal | p.87 | 4-3 · h2 "A เกือบถูกล้าง ทั้งที่มีเบาะแสอยู่ในนั้น" | taught |
| B63 But first save its records, or the cause goes with it | p.88 | 4-3 · h2 "A เกือบถูกล้าง ทั้งที่มีเบาะแสอยู่ในนั้น" | taught |
| B64 One source image makes every environment alike | p.88 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | taught |
| **Canary testing p.88** |  |  |  |
| B66 Canary | p.88 | 4-3 · h2 "ชั่งผ่านยี่สิบคัน ไว้ใจได้แค่ไหน" | taught |
| B67 If it is well, more new ones and fewer old ones, step by step | p.88 | 4-3 · h2 "ชั่งผ่านยี่สิบคัน ไว้ใจได้แค่ไหน" | taught |
| B68 If it is ill, few people met it, and the visitors are sent back to the old ones | p.88 | 4-3 · h2 "ชั่งผ่านยี่สิบคัน ไว้ใจได้แค่ไหน" | taught |
| B69 Plan this before the first release | p.88 | 4-3 · h2 "ชั่งผ่านยี่สิบคัน ไว้ใจได้แค่ไหน" | taught |
| B70 The architect sets one standard way of releasing for the organisation | p.88 | none | not taught: chapter 12 |
| B71 The saying about cattle and pets | p.88 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | link only, to Understanding Distributed Systems |
| B72 The gain | p.88 | 4-3 · h2 "A เกือบถูกล้าง ทั้งที่มีเบาะแสอยู่ในนั้น" | taught |
| **Think loose coupling p.88-91** |  |  |  |
| B73 The older way | p.88 | 4-4 · h2 "ส่งใบปิดยอดทิ้งไว้ แล้วต่างคนต่างกลับบ้าน" | taught |
| B74 If every front machine knows every back machine by address, one sick back machine gives errors at all front ones | p.89 | 4-4 · h2 "เนตรถือสายอยู่ ต้องได้คำตอบเดี๋ยวนี้" | taught |
| B75 And adding or removing one means changing the settings of all the others | p.89 | 4-4 · h2 "เนตรถือสายอยู่ ต้องได้คำตอบเดี๋ยวนี้" | taught |
| B76 The cure is a third thing in between, so that neither side knows how many there are on the other | p.89 | 4-4 · h2 "เนตรถือสายอยู่ ต้องได้คำตอบเดี๋ยวนี้" | taught |
| B77 Kind one, a balancer | p.90 | 4-4 · h2 "เนตรถือสายอยู่ ต้องได้คำตอบเดี๋ยวนี้" | taught |
| B78 Then each side grows by itself, and a sick machine is taken out without anyone changing settings; the damage stays at that one | p.90 | 4-4 · h2 "เนตรถือสายอยู่ ต้องได้คำตอบเดี๋ยวนี้" | taught |
| B79 Kind two, a queue | p.90 | 4-4 · h2 "ส่งใบปิดยอดทิ้งไว้ แล้วต่างคนต่างกลับบ้าน" | taught |
| B80 It suits work in stages, where each stage lays its result ready for the next | p.90 | 4-4 · h2 "ส่งใบปิดยอดทิ้งไว้ แล้วต่างคนต่างกลับบ้าน" | taught |
| B81 The putter does not wait | p.91 | 4-4 · h2 "ส่งใบปิดยอดทิ้งไว้ แล้วต่างคนต่างกลับบ้าน" | taught |
| B82 Several workers can empty the queue together, and their number can fall when it is empty | p.91 | 4-4 · h2 "ส่งใบปิดยอดทิ้งไว้ แล้วต่างคนต่างกลับบ้าน" | taught |
| B83 The book says the thing in between takes care of failure and growth for you | p.89, p.91 | 4-4 · h2 "ก่อนเลิกรอกัน ต้องตกลงอะไรกันบ้าง" | taught |
| B84 In a larger system the line runs between whole services | p.91 | none | not taught: chapter 6 |
| B85 Gains | p.91 | none | not taught: 3-5 has it |
| **Think service not server p.91-92** |  |  |  |
| B86 Think of the service offered, not of the machine it runs on | p.91 | 4-4 · h2 "แยกเป็นโปรแกรมเล็ก ๆ หลายตัวเลยดีไหม" | taught |
| B87 Thinking so also eases putting it in use and looking after it | p.91 | none | not taught: 21-1 of Understanding Distributed Systems argues the cost |
| B88 Two styles | p.91 | none | not taught: chapter 6 |
| B90 The gain named most | p.91, p.92 | 4-4 · h2 "แยกเป็นโปรแกรมเล็ก ๆ หลายตัวเลยดีไหม" | taught |
| B89 One program with one database | p.92 | 4-4 · h2 "แยกเป็นโปรแกรมเล็ก ๆ หลายตัวเลยดีไหม" | taught |
| B94 Taking an old program apart is possible in small independent pieces | p.92 | none | not taught: chapters 6 and 17 |
| B92 Small changes | p.92 | 4-4 · h2 "แยกเป็นโปรแกรมเล็ก ๆ หลายตัวเลยดีไหม" | taught |
| B91 Ask which function is used often and which seldom; that is where a cut pays | p.92 | 4-4 · h2 "แยกเป็นโปรแกรมเล็ก ๆ หลายตัวเลยดีไหม" | taught |
| B95 The book wants the architect to have small services in mind from the start | p.92 | 4-4 · h2 "แยกเป็นโปรแกรมเล็ก ๆ หลายตัวเลยดีไหม" | taught |
| B93 The book | p.92 | 4-4 · h2 "แยกเป็นโปรแกรมเล็ก ๆ หลายตัวเลยดีไหม" | taught |
| **Using the right storage p.93-95** |  |  |  |
| B96 The habit | p.93 | 4-5 · h2 "ข้อมูลแบบไหนควรแยกไปเก็บที่อื่น" | taught |
| B97 The book's judgement | p.93 | 4-5 · h2 "ข้อมูลแบบไหนควรแยกไปเก็บที่อื่น" | taught |
| B98 Choose by the need, so that it can grow without losing speed | p.93 | 4-5 · h2 "ข้อมูลแบบไหนควรแยกไปเก็บที่อื่น" | taught |
| B99 May it be lost or damaged? | p.93 | 4-5 · h2 "ฐานข้อมูลตัวเดียวรับสิบล้านแถวไหวไหม" | taught |
| B100 Must it always be reachable, or can one wait an hour? | p.93 | 4-5 · h2 "คนที่มาขอข้อมูล รอได้นานแค่ไหน" | taught |
| B101 How soon must an answer come? | p.93 | 4-5 · h2 "คนที่มาขอข้อมูล รอได้นานแค่ไหน" | taught |
| B102 How much goes in and out per second? | p.93 | 4-5 · h2 "ตามใบชั่งใบหนึ่งไปทั้งวัน" | taught |
| B103 How big is it, and | p.93 | 4-5 · h2 "ฐานข้อมูลตัวเดียวรับสิบล้านแถวไหวไหม" | taught |
| B104 How many use it at the same moment? | p.93 | 4-5 · h2 "ข้อมูลแบบไหนควรแยกไปเก็บที่อื่น" | taught |
| B105 How exact and mutually agreeing must it be? Money | p.93 | 4-5 · h2 "ข้อมูลแบบไหนควรแยกไปเก็บที่อื่น" | taught |
| B106 What will be asked of it | p.93 | 4-5 · h2 "ฐานข้อมูลตัวเดียวรับสิบล้านแถวไหวไหม" | taught |
| B107 Twelve kinds of data, each with a kind of store | p.93-94 | 4-5 · h2 "ข้อมูลแบบไหนควรแยกไปเก็บที่อื่น" | taught, shortened: tables and the three ways to keep files; SAN and NAS left out, EFS in one clause |
| B108 About fifty product names stand beside them, state of January 2022 | p.93-94 | none | left out: product names of 2022 |
| B109 The right place also lets another layer grow | p.95 | none | not taught: 3-3 has it |
| B110 Data has a temperature | p.95 | 4-5 · h2 "คนที่มาขอข้อมูล รอได้นานแค่ไหน" | taught |
| B111 Hot | p.95 | 4-5 · h2 "คนที่มาขอข้อมูล รอได้นานแค่ไหน" | taught |
| B112 Warm | p.95 | 4-5 · h2 "คนที่มาขอข้อมูล รอได้นานแค่ไหน" | taught |
| B113 Cold | p.95 | 4-5 · h2 "คนที่มาขอข้อมูล รอได้นานแค่ไหน" | taught |
| B114 Cooler places are cheaper, so temperature is a cost decision too | p.95 | 4-5 · h2 "คนที่มาขอข้อมูล รอได้นานแค่ไหน" | taught |
| B115 Know the data first, then the technology | p.95 | 4-5 · h2 "คนที่มาขอข้อมูล รอได้นานแค่ไหน" | taught |
| **Think data-driven design p.95-96** |  |  |  |
| B116 Follow the data through the business | p.95 | 4-5 · h2 "ตามใบชั่งใบหนึ่งไปทั้งวัน" | taught |
| B117 Storing, handling and protecting it rightly is the first duty of any program | p.95 | none | not taught: a slogan |
| B118 Need for speed leads to memory, heavy pictures to a content network | p.96 | none | not taught: 3-2 and 3-3 have it |
| B119 Mostly read or mostly written? The answer changes the design | p.96 | 4-5 · h2 "ตามใบชั่งใบหนึ่งไปทั้งวัน" | taught |
| B120 Machines' own data | p.96 | none | not taught: chapter 10 |
| B121 Business data | p.96 | 4-5 · h2 "ตามใบชั่งใบหนึ่งไปทั้งวัน" | taught |
| B122 So an architect thinks past the program to what the data is worth to the organisation | p.96 | none | not taught: a promise without evidence; the use of the slips for sales is in 4-5 |
| **Overcoming architectural constraints p.96-97** |  |  |  |
| B123 Limits pull on each other | p.96 | none | not taught: chapter 2 has the limits |
| B124 See a limit as a problem to be solved, not as a wall; it can bring out better ideas | p.96, p.97 | 4-6 · h2 "เรื่องที่ขยับได้ กับเรื่องที่ขยับไม่ได้" | taught |
| B125 Give up something openly | p.97 | 4-6 · h2 "เรื่องที่ขยับได้ กับเรื่องที่ขยับไม่ได้" | taught |
| B126 Inside the house, cost may win over speed | p.97 | none | not taught: 3-1 has it |
| B127 Sometimes being there early is worth more than being complete | p.97 | none | not taught: said only through the 16 days of 4-6 |
| B128 In a big organisation technology itself is a limit | p.97 | 4-6 · h2 "เรื่องที่ขยับได้ กับเรื่องที่ขยับไม่ได้" | taught |
| B129 Yet keep it possible to renew, and to attach parts from elsewhere | p.97 | none | not taught: 3-5 has it |
| B130 Free choice inside, one agreed door outside | p.97 | 4-6 · h2 "เรื่องที่ขยับได้ กับเรื่องที่ขยับไม่ได้" | taught |
| B131 Even a very old system can get such a door in front | p.97 | 4-6 · h2 "เรื่องที่ขยับได้ กับเรื่องที่ขยับไม่ได้" | taught |
| B132 Working in short rounds helps with limits | p.97 | none | not taught: chapter 2 has it |
| **Taking the minimum viable product approach p.97-98** |  |  |  |
| B133 Start from the customer and think backwards | p.97 | 4-6 · h2 "ถ้าวันแรกไม่มีข้อนี้ ผู้ซื้อจะทำยังไง" | taught |
| B134 Must | p.97 | 4-6 · h2 "ถ้าวันแรกไม่มีข้อนี้ ผู้ซื้อจะทำยังไง" | taught |
| B135 Should | p.97 | 4-6 · h2 "ถ้าวันแรกไม่มีข้อนี้ ผู้ซื้อจะทำยังไง" | taught |
| B136 Could | p.98 | 4-6 · h2 "ถ้าวันแรกไม่มีข้อนี้ ผู้ซื้อจะทำยังไง" | taught |
| B137 Won't | p.98 | 4-6 · h2 "ถ้าวันแรกไม่มีข้อนี้ ผู้ซื้อจะทำยังไง" | taught |
| B138 First delivery = the musts | p.98 | 4-6 · h2 "ถ้าวันแรกไม่มีข้อนี้ ผู้ซื้อจะทำยังไง" | taught |
| B139 Why it works | p.98 | 4-6 · h2 "ทำทุกข้ออย่างละนิดได้ไหม" | taught |
| B140 Condition | p.98 | 4-6 · h2 "ทำทุกข้ออย่างละนิดได้ไหม" | taught |
| B141 Use tells what to enlarge | p.98 | 4-6 · h2 "แล้วรอบหน้าทำอะไร" | taught |
| B142 Early use shows where to put the money, and results are the argument for asking for more | p.98 | 4-6 · h2 "แล้วรอบหน้าทำอะไร" | taught |
| **Adding security everywhere p.98-99** |  |  |  |
| B143 One gap can do lasting harm to the organisation | p.98 | none | not taught: 3-7 has it |
| B144 Security can change the design, so find the needs before drawing | p.99 | 4-7 · h2 "ถามเรื่องความปลอดภัยก่อนเริ่มวาดแบบ" | taught |
| B145 It belongs in the ground | p.99 | none | not taught: 3-7 has the places |
| B146 The rooms with the machines | p.99 | none | not taught: 3-7 has it |
| B147 The network lets no stranger reach a server | p.99 | none | not taught: 3-7 has it |
| B148 People are recognised, and may do only what is theirs | p.99 | 4-7 · h2 "ถามเรื่องความปลอดภัยก่อนเริ่มวาดแบบ" | taught |
| B149 Data on the move is protected | p.99 | 4-7 · h2 "ใครก็ดูได้ แล้วจะเข้ารหัสทำไม" | taught |
| B150 Data at rest is protected | p.99 | 4-7 · h2 "ใครก็ดูได้ แล้วจะเข้ารหัสทำไม" | taught |
| B151 Incidents are recorded and people are told | p.99 | 4-7 · h2 "ถามเรื่องความปลอดภัยก่อนเริ่มวาดแบบ" | taught |
| B152 Protection has a price | p.99 | 4-7 · h2 "ใครก็ดูได้ แล้วจะเข้ารหัสทำไม" | taught |
| B153 So the book asks where encryption is really needed | p.99 | 4-7 · h2 "ใครก็ดูได้ แล้วจะเข้ารหัสทำไม" | taught |
| B154 Regulated trades | p.99 | 4-7 · h2 "ถามเรื่องความปลอดภัยก่อนเริ่มวาดแบบ" | taught |
| B155 So a trail of actions is part of the design | p.99 | 4-7 · h2 "ถามเรื่องความปลอดภัยก่อนเริ่มวาดแบบ" | taught |
| **Applying automation everywhere p.100-101** |  |  |  |
| B158 The book's reason | p.100 | 4-7 · h2 "เลขที่พิมพ์ผิด เครื่องส่งต่อได้เร็วกว่าคน" | taught |
| B159 And people get freer for interesting problems, which lifts the mood of a team | p.100 | 4-7 · h2 "งานซ้ำชิ้นไหนควรให้เครื่องทำ" | taught |
| B160 Its rule | p.100 | 4-7 · h2 "งานซ้ำชิ้นไหนควรให้เครื่องทำ" | taught |
| B161 Tests | p.100 | 4-7 · h2 "งานซ้ำชิ้นไหนควรให้เครื่องทำ" | taught, one sentence and a link |
| B162 The book also wants tests at the size of real use, and careful releasing | p.100 | none | only the load test before opening, 4-1 |
| B163 Setting up machines | p.100 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | taught |
| B65 The same thing written as a script | p.100 | 4-3 · h2 "สร้างเครื่องที่สามจากสิ่งที่จดไว้อย่างเดียว" | taught |
| B164 Watching | p.100 | 4-7 · h2 "งานซ้ำชิ้นไหนควรให้เครื่องทำ" | taught, one sentence and a link |
| B165 Releasing | p.100 | 4-7 · h2 "งานซ้ำชิ้นไหนควรให้เครื่องทำ" | taught, one sentence and a link |
| B156 Protection also gets automated | p.99, p.100 | none | not taught: chapter 8 |
| B157 Watch what goes in and out at the border of the system | p.101 | none | not taught: chapter 8; unclear in the book |
| B166 Automation gives calm, and it is a part of the design, not an extra | p.101 | 4-7 · h2 "งานซ้ำชิ้นไหนควรให้เครื่องทำ" | taught |
| **Summary p.101** |  |  |  |
| B167 Summary | p.101 | none | not taught: summary |
