# Coverage map · Understanding Distributed Systems · Chapter 32 "Observability" (p.315-321)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds31/digest.md). Status: filled by the writer, 2026-12-25. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **32 Observability, opening (p.315-316)** |  |  |  |
| B145 Something always fails | p.315 | 32-1 · h2 "เรื่องที่ไม่มีใครเตรียมคำถามไว้" | taught |
| B144 Looser promises, limits, repeats | p.315 | 32-1 · h2 "เรื่องที่ไม่มีใครเตรียมคำถามไว้" | taught |
| B143 Safety makes it tangled | p.315 | 32-1 · h2 "เรื่องที่ไม่มีใครเตรียมคำถามไว้" | taught |
| B146 Finding the cause is for people | p.315 | 32-1 · h2 "เรื่องที่ไม่มีใครเตรียมคำถามไว้" | taught |
| B135 Guess, then test | p.315 | 32-1 · h2 "เดาได้ แต่ลองไม่ได้" | taught |
| B136 Example of a guess | p.315 | 32-1 · h2 "ถามแผ่นกระดาษ" | taught |
| B134 Charts alone do not test a guess | p.315 | 32-1 · h2 "เดาได้ แต่ลองไม่ได้" | taught |
| B140 Observability | p.315-316 | 32-1 · h2 "เรื่องที่ไม่มีใครเตรียมคำถามไว้" | taught |
| B141 Short way from guess to answer | p.316 | 32-1 · h2 "เรื่องที่ไม่มีใครเตรียมคำถามไว้" | taught |
| B137 Fine notes with much around them | p.316 | 32-1 · h2 "เดาได้ แต่ลองไม่ได้" | taught |
| B194 Three sources | p.316 | 32-3 · h2 "ของสามอย่างมาจากแผ่นเดียวกัน" | taught |
| B196 Stores differ | p.316 | 32-3 · h2 "ของสามอย่างมาจากแผ่นเดียวกัน" | taught |
| B195 Which for what | p.316 | 32-3 · h2 "ของสามอย่างมาจากแผ่นเดียวกัน" | taught |
| B142 Monitoring lies inside | p.316 | 32-1 · h2 "เรื่องที่ไม่มีใครเตรียมคำถามไว้" | taught |
| **32.1 Logs (p.316-318)** |  |  |  |
| B147 Log: notes in time order | p.316 | 32-1 · h2 "เดาได้ แต่ลองไม่ได้" | taught |
| B149 Free text or fields | p.316 | 32-1 · h2 "ออเดอร์หนึ่งใบ บันทึกใบเดียว" | taught |
| B148 From ours and from others' programs | p.316-317 | 32-1 · h2 "เดาได้ แต่ลองไม่ได้" | taught |
| B185 File, helper, collecting place | p.317 | 32-3 · h2 "ห้าแสนแผ่นเรื่องปลา" | taught |
| B139 Walk back from the crash | p.317 | 32-1 · h2 "เรื่องที่ไม่มีใครเตรียมคำถามไว้" | taught |
| B138 The rare case, this one person | p.317 | 32-1 · h2 "เดาได้ แต่ลองไม่ได้" | taught |
| B180 Easy to write | p.317 | 32-3 · h2 "ห้าแสนแผ่นเรื่องปลา" | taught |
| B183 Waiting for the disk | p.317 | 32-3 · h2 "ห้าแสนแผ่นเรื่องปลา" | taught |
| B184 Disk full | p.317-318 | 32-3 · h2 "ห้าแสนแผ่นเรื่องปลา" | taught |
| B181 Dear to take in and keep | p.318 | 32-3 · h2 "ห้าแสนแผ่นเรื่องปลา" | taught |
| B182 Binary cheaper, still dear | p.318 | 32-3 · h2 "ห้าแสนแผ่นเรื่องปลา" | taught |
| B150 Mostly beside the point | p.318 | 32-1 · h2 "เดาได้ แต่ลองไม่ได้" | taught |
| **32.1 Logs, Best practices (p.318)** |  |  |  |
| B152 One note per piece | p.318 | 32-1 · h2 "ออเดอร์หนึ่งใบ บันทึกใบเดียว" | taught |
| B151 Piece of work | p.318 | 32-1 · h2 "ออเดอร์หนึ่งใบ บันทึกใบเดียว" | taught |
| B157 Carried along, written at the end | p.318 | 32-1 · h2 "ออเดอร์หนึ่งใบ บันทึกใบเดียว" | taught |
| B153 Who, what for, did it work | p.318 | 32-1 · h2 "ออเดอร์หนึ่งใบ บันทึกใบเดียว" | taught |
| B155 Parts of one's own work | p.318 | 32-1 · h2 "ออเดอร์หนึ่งใบ บันทึกใบเดียว" | taught |
| B154 Calls to others | p.318 | 32-1 · h2 "ออเดอร์หนึ่งใบ บันทึกใบเดียว" | taught |
| B156 No personal data | p.318 | 32-1 · h2 "ออเดอร์หนึ่งใบ บันทึกใบเดียว" | taught |
| B160 Two notes put together | p.318 | 32-2 · h2 "สามที่ ค้นสามรอบ" | taught |
| B161 Number of the request | p.318 | 32-2 · h2 "สามที่ ค้นสามรอบ" | taught |
| **32.1 Logs, Costs (p.318-319)** |  |  |  |
| B188 Levels, switched while running | p.319 | 32-3 · h2 "อีกสามทางที่ลดปริมาณ" | taught |
| B189 Up while searching | p.319 | 32-3 · h2 "อีกสามทางที่ลดปริมาณ" | taught |
| B186 Sampling | p.319 | 32-3 · h2 "เก็บใครไว้" | taught |
| B187 Failures kept more often | p.319 | 32-3 · h2 "เก็บใครไว้" | taught |
| B192 More machines, more notes | p.319 | 32-3 · h2 "ห้าแสนแผ่นเรื่องปลา" | taught |
| B193 Flood, refuse | p.319 | 32-3 · h2 "อีกสามทางที่ลดปริมาณ" | taught |
| B190 Only sums | p.319 | 32-3 · h2 "อีกสามทางที่ลดปริมาณ" | taught |
| B191 Then no look inside | p.319 | 32-3 · h2 "อีกสามทางที่ลดปริมาณ" | taught |
| **32.2 Traces (p.319-321)** |  |  |  |
| B162 Tracing | p.319 | 32-2 · h2 "เลขต้องไปกับงาน" | taught |
| B164 Trace | p.319 | 32-2 · h2 "ใครเรียกใคร" | taught |
| B163 Span | p.319 | 32-2 · h2 "ใครเรียกใคร" | taught |
| B165 Number at the start | p.319 | 32-2 · h2 "ใครเรียกใคร" | taught |
| B167 Handed on at each fork | p.319 | 32-2 · h2 "เลขต้องไปกับงาน" | taught |
| B166 Each station writes the number | p.320 | 32-2 · h2 "ใครเรียกใคร" | taught |
| B168 Collector | p.320 | 32-2 · h2 "ใครเอามาต่อกัน" | taught |
| B169 Zipkin and X-Ray | p.320 | 32-2 · h2 "ใครเอามาต่อกัน" | taught, with OpenTelemetry added by us |
| B172 One customer's request | p.320 | 32-2 · h2 "สามที่ ค้นสามรอบ" | taught |
| B175 Few hit, but badly | p.320 | 32-2 · h2 "ใครเรียกใคร" | taught |
| B174 What slow ones share | p.320 | 32-2 · h2 "ใครเรียกใคร" | taught |
| B173 Where the time goes | p.320 | 32-2 · h2 "ใครเรียกใคร" | taught |
| B176 Who causes how much work | p.320-321 | 32-2 · h2 "ใครเอามาต่อกัน" | taught |
| B177 Hard to add later | p.321 | 32-2 · h2 "เลขต้องไปกับงาน" | taught |
| B179 Others' code has to join in | p.321 | 32-2 · h2 "เลขต้องไปกับงาน" | taught |
| B178 Service mesh helps | p.321 | 32-2 · h2 "เลขต้องไปกับงาน" | taught |
| **32.3 Putting it all together (p.321)** |  |  |  |
| B158 Notes know only their service | p.321 | 32-2 · h2 "สามที่ ค้นสามรอบ" | taught |
| B159 One note, small part of the way | p.321 | 32-2 · h2 "สามที่ ค้นสามรอบ" | taught |
| B198 One note, no whole | p.321 | 32-3 · h2 "ของสามอย่างมาจากแผ่นเดียวกัน" | taught |
| B197 Figures and journeys are views | p.321 | 32-3 · h2 "ของสามอย่างมาจากแผ่นเดียวกัน" | taught |
| B199 A figure is the sum of notes | p.321 | 32-3 · h2 "ของสามอย่างมาจากแผ่นเดียวกัน" | taught |
| B200 Systems that work so | p.321 | 32-3 · h2 "ของสามอย่างมาจากแผ่นเดียวกัน" | taught |
| B170 Trace made from notes | p.321 | 32-2 · h2 "ใครเอามาต่อกัน" | taught |
| B171 Single spans, joined later | p.321 | 32-2 · h2 "ใครเอามาต่อกัน" | taught |
