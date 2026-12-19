# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 7 "Proof of work"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-7.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-7-1` (opener, 7.1-7.1.3), `chapter-7-2` (7.2-7.3.1), `chapter-7-3` (7.3.2-7.4.3), `chapter-7-4` (7.5-7.5.2), `chapter-7-5` (7.6-7.6.2), `chapter-7-6` (7.7-7.10). Reading time 6 / 4 / 5 / 5 / 6 / 7 min.
No code runs for this book (owner). Hashes, targets, nonces, probabilities and tables are quoted from the book, never computed by us. Only 7-3 has a "สมมุติ" passage (difficulty 2 vs 1 example); quiz items not from 7.9 are marked as ours. Every figure is redrawn.
Status: filled 2026-12-03 by the writer.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener (censorship resistance, PoW replaces signatures, fees, cheating made expensive not provable) | 7 | 7-1 intro paragraph; fees in 7-6; "expensive not provable" in 7-5 intro | brief (fig 1 overview not redrawn) |
| Central authority; shared-folder admin (ch 8); Lisa censors 10 CT outputs (Fig 2); Acme bribery | 7.1 | 7-1 · h2 "Lisa เลิกยืนยันธุรกรรมค่าคุกกี้" | taught |
| Several Lisas: Tom and Qi | 7.1 | 7-1 · h2 "ให้ Tom กับ Qi สร้างบล็อกด้วย" | taught |
| 7.1.1 Block collisions, miner term, height 100 (Fig 3) | 7.1.1 | 7-1 · same h2 | taught (fig 3 told in prose) |
| 7.1.2 Taking turns halts; lucky numbers 0-555 of 1,000,000, 1/1,800, 30 min each (Fig 4); honest-miner sidebar | 7.1.2 | 7-1 · h2 "จับเลขนำโชค" | taught |
| File naming by last 8 hex digits | 7.1.2 | 7-1 · same h2 | taught |
| Split at 106, what Tom/Qi/Lisa think | 7.1.2 | 7-1 · h3 "สองคนได้เลขพร้อมกัน" + own SVG | taught |
| Immediate resolution, longest chain rule, UTXO set from one chain, mempool, lost reward (Fig 5) | 7.1.2 | 7-1 · h3 "จบได้สามแบบ" | taught |
| Delayed resolution (Figs 6-7); split of split (Fig 8) | 7.1.2 | 7-1 · same h3 | taught |
| 7.1.3 Probability table (branch length 1-4), scientific notation sidebar | 7.1.3 | 7-1 · h2 "split ยาว ๆ แทบไม่เกิด" + table | taught |
| Splits in Bitcoin sidebar | 7.1.3 | 7-1 · expander "split ใน Bitcoin จริง" | expander |
| Four issues of lucky numbers | 7.1.3 | 7-1 · h3 "เลขนำโชคยังมีปัญหาสี่ข้อ" | taught |
| 7.2 Where were we: PoW selects a leader without a leader (Fig 9), essence of Bitcoin | 7.2 | 7-2 · h2 "เลือกผู้นำโดยไม่มีใครเป็นคนเลือก" | taught (fig 9 told in prose) |
| 7.3 Forcing honest numbers; signature replaced by PoW (Fig 10); block ID <= target (Fig 11); Qi's ID vs target | 7.3 | 7-2 · h2 "เปลี่ยนลายเซ็นเป็น proof of work" + own SVG | taught |
| Targets-in-Bitcoin sidebar (4-byte encoding 1c926eb9) | 7.3 | 7-2 · expander "Bitcoin เขียน target 32 ไบต์..." | expander |
| Retarget term, target treated as fixed for now | 7.3 | 7-2 · same h2 | taught |
| 7.3.1 Trial and error; Hello1! table; nonce 0,1,2 (Figs 12-15); cat-picture hash property (Fig 14); try 227,299,125 (Fig 16); winner 492781982 (Fig 18) | 7.3.1 | 7-2 · h2 "Qi หาค่า nonce ที่ผ่าน" + table | taught |
| Nonce 32-bit sidebar | 7.3.1 | 7-2 · expander "nonce มีให้ลองกี่ค่า" | expander |
| Each miner's block is unique (Tom can't reuse Qi's nonce) | 7.3.1 | 7-2 · h3 "Tom ลอก nonce ของ Qi ไปใช้ไม่ได้" | taught |
| 7.3.2 Self-contained verification (Fig 19), no central key source | 7.3.2 | 7-3 · h2 "บล็อกตรวจได้ด้วยตัวเอง" | taught |
| 7.3.3 Comparison (Fig 20, Table 1), 0.02 µs note | 7.3.3 | 7-3 · h2 "เหมือนจับเลขนำโชค..." + table | taught |
| Most-work chain, difficulty definition and formula, strongest/best chain | 7.3.3 | 7-3 · h3 "chain ที่แข็งแรงที่สุด..." + expander for formula | taught |
| 7.3.4 Running out of nonces: timestamp, txs, coinbase (Fig 21) | 7.3.4 | 7-3 · h2 "ลอง nonce ครบทุกค่าแล้วยังไม่ผ่าน" | taught |
| 7.4 Miners move out, 50 CT = $10, hashrate table (300 / 144) | 7.4 | 7-3 · h2 "นักขุดต้องย้ายไปขุดที่บ้าน" + table | taught |
| 7.4.1 Permissionless; Lisa doubles, Rashid joins (550 / 264) | 7.4.1 | 7-3 · h3 "ใครก็มาขุดได้..." + table | taught |
| Total Bitcoin hashrate sidebar (50 EH/s) | 7.4.1 | 7-3 · expander | expander |
| 7.4.2 Too-fast money creation (1.8x, 131 years); more splits (3,000 miners, 50% security) | 7.4.2 | 7-3 · h3 "บล็อกออกเร็วไปก็มีปัญหา" | taught |
| 7.4.3 What's fixed (three of four) | 7.4.3 | 7-3 · h3 "แก้ไปแล้วกี่ข้อ" | taught |
| 7.5 Retarget every 2,016 blocks, two weeks, direction of change, N = O × F, clamp 1/4..4 (Fig 22), clamp reason | 7.5 | 7-4 · h2 "ปรับ target ทุก 2,016 บล็อก" + own SVG graph | taught |
| 7.5.1 Clock drift (Tom behind Lisa, Fig 23); median time past; two-hour rule | 7.5.1 | 7-4 · h2 "เวลาในหัวบล็อกโกงไม่ได้มาก" | taught |
| Table 2 manipulated timestamp, factor 4, rejected | 7.5.1 | 7-4 · h3 "ถ้าไม่มีกติกานี้..." + table | taught |
| Timestamps in transactions (ch 9) sidebar | 7.5.1 | 7-4 · expander | expander |
| 7.5.2 Three reasons longest != strongest; natural split before retarget, 4 h apart (Fig 24) | 7.5.2 | 7-4 · h2 "chain ยาวที่สุดกับ chain ที่สะสมงานมากที่สุดแยกกันได้" (own สมมุติ A/B example added) | taught (fig 24 told in prose) |
| 7.6 Blocks anonymous, can Lisa double spend | 7.6 | 7-5 · intro | taught |
| 7.6.1 C and L (Fig 25); secret branch (Fig 26); 350 vs 200 Mhash/s; publish 2 blocks; C undone; stale | 7.6.1 | 7-5 · h2 "Lisa จ่ายค่าคุกกี้แล้วแอบดึงเงินคืน" + own SVG | taught |
| First-seen sidebar (Bitcoin Core) | 7.6.1 | 7-5 · expander | expander |
| 7.6.2 10 CT not worth it; cafe for 100,000 CT; six confirmations; event table (Fig 27); three reasons to give up | 7.6.2 | 7-5 · h2 "ร้านขอหก confirmation" + table | taught |
| Table 3 catch-up probabilities, formula, Lisa 0.10 at z=4 | 7.6.2 | 7-5 · h3 "ยิ่งต้องไล่ทันมาก..." + table | taught (4 of 6 columns, 6 of 8 rows shown). z defined once as blocks the attacker must gain to pass (behind + 1), matching the book's examples. The book prints the formula conditions swapped ("(q/p)^z if q > p"); the episode uses the correct q < p. |
| Confirmations sidebar (value-dependent) | 7.6.2 | 7-5 · same h3, last paragraph | taught |
| Tom tries (Fig 28), 0.011, honest earns 100,000 CT in 12 weeks | 7.6.2 | 7-5 · h3 "Tom ลองบ้าง" | taught |
| Tom + Lisa collude 54.5% (Fig 29), rewrite history, can't steal, panic, price crash, mining centralization | 7.6.2 | 7-5 · h2 "Tom กับ Lisa ร่วมมือกัน" | taught |
| Mitigation: five home miners, 1,300 Mhash/s, Lisa 15%, 49.9% (Fig 30); inefficient miners pushed out | 7.6.2 | 7-5 · h3 "ทางแก้คือขุดเองที่บ้าน" | taught (book's 49.9% kept; the story's own numbers give 650/1,300 = exactly 50%, said in one clause) |
| Bitcoin hashrate distribution sidebar | 7.6.2 | 7-5 · expander | expander (image not redrawn: real-world data snapshot) |
| 7.7 Multiple miners = censorship resistance; two problems | 7.7 | 7-6 · intro | taught |
| 7.7.1 200 KB vs 100 KB race (Fig 31), incentive to keep blocks small | 7.7.1 | 7-6 · h2 "บล็อกใหญ่แพ้การแข่ง" | taught |
| 7.7.2 Fee 13 → 10 + 2.5, 0.5 CT (Fig 32); tune urgency; fee bumping (ch 9) | 7.7.2 | 7-6 · h2 "John จ่ายค่าธรรมเนียมให้นักขุด" + own SVG | taught |
| Half a CT / satoshi sidebar; fees in Bitcoin sidebar | 7.7.2 | 7-6 · expander | expander |
| Fee per byte 0.00125; free selection; fees into coinbase (Fig 33); block reward widened | 7.7.2 | 7-6 · h3 "นักขุดดูค่าธรรมเนียมต่อไบต์" | taught |
| 7.7.3 1,000,000-byte limit; fee market (Fig 34); no fee market (Fig 35); Bitcoin 1 sat/byte | 7.7.3 | 7-6 · h2 "ขนาดบล็อกมีเพดาน" | taught (figs told in prose) |
| 7.7.4 Halving, electricity (Fig 36), Table 4, fees take over; Lightning Network | 7.7.4 | 7-6 · h2 "เมื่อ block subsidy เหลือศูนย์" + table | taught |
| 7.8 Recap | 7.8 | 7-6 · h2 "ทวนทั้งบท" | taught |
| 7.8.1 Table 5 concept mapping, Table 6 release 7.0 | 7.8.1 | 7-6 · same h2, two tables | taught |
| 7.9.1 Warm up (nine items) | 7.9.1 | 7-1 quiz (multiple miners, naive) · 7-2 quiz (check PoW, generate PoW) · 7-3 quiz (strongest chain, hashrate) · 7-4 quiz (15 days) · 7-5 quiz (50%) | taught 8 of 9; skipped: "in what way was Lisa a central authority in ch 6" (answered in 7-1 prose, a quiz would repeat chapter 6) |
| 7.9.2 Dig in (four items) | 7.9.2 | 7-6 quiz (big vs small block, small fee, Selma) · 7-4 quiz (rate doubles mid-period) | taught (all four) |
| 7.10 Summary | 7.10 | 7-6 · h2 "สรุปทั้งบท" | taught |

## Key points per section and where they land

**Opener-7.1.3** (7-1)
- One block producer can censor → h2 Lisa เลิกยืนยัน.
- Many producers collide; lucky draws pick one; splits resolve by longest chain → h2s ให้ Tom กับ Qi, จับเลขนำโชค.
- Splits die fast; lucky numbers can't be proven honest → h2 split ยาว ๆ, h3 ปัญหาสี่ข้อ.

**7.2-7.3.1** (7-2)
- PoW = leader without a leader → h2 เลือกผู้นำ.
- Valid if block ID <= target; nonce trial and error → h2s เปลี่ยนลายเซ็น, Qi หาค่า nonce.

**7.3.2-7.4.3** (7-3)
- Self-contained verification; most-work chain via difficulty → h2s บล็อกตรวจได้, เหมือนจับเลขนำโชค.
- Hashrate, permissionless mining, too-high block rate → h2 นักขุดต้องย้าย + h3s.

**7.5** (7-4)
- Retarget formula and clamp → h2 ปรับ target.
- Timestamp rules stop target manipulation → h2 เวลาในหัวบล็อก.
- Equal length, different strength → h2 chain ยาวที่สุดกับแข็งแรงที่สุด.

**7.6** (7-5)
- Secret branch double spend → h2 Lisa จ่ายค่าคุกกี้.
- Confirmations and catch-up probability → h2 ร้านขอหกการยืนยัน + h3s.
- Majority hashrate, its limits, its cost, decentralizing → h2 Tom กับ Lisa ร่วมมือกัน + h3.

**7.7-7.10** (7-6)
- Big blocks lose; fees compensate; fee per byte; fees in coinbase → h2s บล็อกใหญ่, John จ่ายค่าธรรมเนียม.
- Block size limit → fee market; subsidy to zero → h2s ขนาดบล็อก, block subsidy เหลือศูนย์.
- Recap, tables, summary → h2s ทวน, สรุป.
