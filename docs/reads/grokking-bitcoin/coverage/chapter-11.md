# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 11 "Bitcoin upgrades"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-11.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-11-1` (opener, 11.1-11.1.1), `chapter-11-2` (11.1.2-11.1.4), `chapter-11-3` (11.2-11.3.2), `chapter-11-4` (11.3.3-11.3.5), `chapter-11-5` (11.3.6-11.6 + book close). Reading time 5 / 3 / 4 / 4 / 5 min.
No code runs for this book (owner). Values, dates, BIP parameters and tables are quoted from the book. One "สมมุติ" passage: the opener of 11-4 (the BIP34 + BIP66 clash, the book's own problem framed as a case). Our additions, flagged in tone lines: the closing paragraph of 11-5 tying the chapter back to Lisa's spreadsheet (last chapter of the book, no pointer onward). Every figure is redrawn.
Status: filled 2026-12-03 by the writer.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener: nodes independent, hard to roll out rules; miner signaling's weakness; users decide | 11 | 11-1 · h2 "ใครเป็นคนเปลี่ยนกติกา" | taught |
| Fork = change of consensus rules (vs open-source fork) | 11.1 | 11-1 · h2 "fork ในเล่มนี้แปลว่าอะไร" | taught |
| Vegetarian restaurant analogy: soft (vegan) vs hard (meat) | 11.1 | 11-1 · h3 "หลวมขึ้น หรือเข้มขึ้น" + own SVG | taught |
| Any fork risks a chain split | 11.1 | 11-1 · h3 "ทุก fork เสี่ยงทำให้บล็อกเชนแยก" | taught |
| Nonconsensus changes: "kill" message nobody installs; compact blocks (BIP152) | 11.1.1 | 11-1 · h2 "การเปลี่ยนที่ไม่ใช่ fork", h3 compact blocks + own SVG | taught |
| Hard fork 8,000,000 WU; split; minority New wastes work (Figs 4-6) | 11.1.2 | 11-2 · h2 "hard fork: ขยายบล็อกเป็น 8,000,000 WU" | taught |
| Majority New, Old regains majority, reorg of New branch (Fig 7) | 11.1.2 | 11-2 · h3 "ถ้านักขุดส่วนใหญ่ย้ายมา New" + own SVG | taught |
| Wipeout protection: hash change by nature; Bitcoin Cash height 478559, first block > 1 MB (Fig 8) | 11.1.2 | 11-2 · h3 "กันไม่ให้โดนลบ" + own SVG | taught |
| Soft fork: segwit anyone-can-spend, Old miner splits, New majority reorgs Old (Figs 9-11) | 11.1.3 | 11-2 · h2 "soft fork: segwit กับนักขุดที่ยังไม่อัปเกรด" | taught (figures told in prose) |
| Differences; Old branch in soft fork can't be protected | 11.1.4 | 11-2 · h2 "สองแบบต่างกันตรงไหน" + own SVG | taught |
| Two UTXO versions after split; value swings sidebar (Fig 12) | 11.2 | 11-3 · h2 "จ่ายค่าหนังสือ แต่เงินถูกจ่ายสองเชน" | taught (value swings, incl. no known price until traded, folded into 11.3 list) |
| Bookstore payment replayed on New (Figs 13-14) | 11.2 | 11-3 · same h2 + own SVG | taught |
| Replay protection; Bitcoin Cash FORKID; silly txid-minus-1 example (Fig 15) | 11.2.1 | 11-3 · h3 "กันการเล่นซ้ำ" + shortened txid code | taught |
| Why a lasting split hurts: exchanges, users, merchants, value | 11.3 | 11-3 · h2 "ทำไมกลัวบล็อกเชนแยกนัก" | taught |
| BIP16 coinbase /P2SH/, 550 of 1,000, flag day 1 April 2012, no split (Fig 16); UASF sidebar | 11.3.1 | 11-3 · h2 "p2sh: นักขุดเขียน /P2SH/ ไว้ใน coinbase" | taught (UASF label for p2sh given in 11-5, with a p2sh vs BIP34 comparison) |
| 80-byte header with version (Fig 17) | 11.3.2 | 11-3 · h2 "BIP34" + table | taught |
| BIP34 five steps, 750/950 of 1,000 (Figs 18-19) | 11.3.2 | 11-3 · same h2, ordered list + own SVG | taught |
| Why the 75% rule; Old miner false v2 block split, short-lived (Fig 20) | 11.3.2 | 11-3 · paragraphs after SVG | taught |
| Table 2 BIP34/66/65; miner-activated soft fork | 11.3.2 | 11-3 · table + last paragraph | taught |
| Problems: one at a time, versions not reusable; BIP34+BIP66 clash | 11.3.3 | 11-4 · opener (สมมุติ) + h2 "BIP9" | taught |
| Top bits 001, >= 20000000 supports BIP34/66/65, 29 bits (Fig 21) | 11.3.3 | 11-4 · h2 list + own SVG | taught |
| Parameters name/bit/start/timeout; states DEFINED..FAILED; 1,916 = 95%; MTP; timeout precedence; bit reset (Fig 22) | 11.3.3 | 11-4 · list + own state SVG + paragraph | taught |
| csv parameters (BIPs 68/112/113), three periods (Fig 23) | 11.3.4 | 11-4 · h2 "csv: ผ่านฉลุยในสาม period" | taught |
| segwit parameters, stuck ~30% (Fig 24), risk of FAILED | 11.3.5 | 11-4 · h2 "segwit: ค้างที่ 30%" | taught |
| Segwit2x / btc1, bit 4, 80% | 11.3.5 | 11-4 · list item | taught |
| BIP148, 1 Aug 2017; Core thought too risky | 11.3.5 | 11-4 · list item | taught |
| BIP91 parameters 336/269; behaves like BIP148; LOCKED_IN 21 July 2017, active 3 days later (Fig 25) | 11.3.5 | 11-4 · code + paragraphs | taught |
| Segwit LOCKED_IN 9 Aug, ACTIVE 24 Aug 2017; normal users did nothing (Fig 26) | 11.3.5 | 11-4 · paragraph + own timeline SVG | taught |
| Lessons: 5% veto; pay miners to follow rules (back-ref 5-5) | 11.3.5 | 11-4 · h3 "บทเรียน: 5% ขวางได้" | taught |
| UASF fictitious 99% users example; worthless rewards; electricity provider (Fig 27) | 11.3.6 | 11-5 · h2 "ผู้ใช้ 99% ไม่รับบล็อกใหญ่" | taught |
| First complying miner, higher fees, others switch, big-block branch wiped (Figs 28-30) | 11.3.6 | 11-5 · h3 "นักขุดคนแรกที่ยอม" + own SVG | taught |
| Economic majority | 11.3.6 | 11-5 · paragraph after SVG | taught |
| BIP16 as manual UASF; BIP9-like UASF in the making | 11.3.6 | 11-5 · h3 "p2sh คือ UASF แบบทำด้วยมือ" + h3 "วิธีใหม่ที่ออกแบบไว้" | taught |
| Recap: hard/soft, wipeout, BIP9, UASF hybrid: miner minority can no longer block (figs u11 10-12) | 11.4 | 11-5 · h3 "วิธีใหม่ที่ออกแบบไว้" + h2 "ทวนทั้งบท" | taught |
| Exercises warm up: soft fork characteristics; 51%->45% event; 80% soft fork split; LOCKED_IN wait | 11.5.1 | quizzes 11-1 Q1, 11-2 Q1-Q2, 11-4 Q1 | quiz (soft fork characteristics already quizzed in 11-1 Q1, so 11-5 Q1 now asks p2sh vs BIP34) |
| Exercises dig in: both-sides fork; why reassuring majority; replay; bit 12 MTP case; UASF <30%, 80%, non-upgraded nodes | 11.5.2 | quizzes 11-2 Q3, 11-3 Q1, 11-4 Q3, 11-5 Q3-Q4 | quiz (UASF <30% dropped: the book never teaches the minority outcome; 11-5 Q2 asks the new UASF method instead; "why reassuring majority" skipped as a quiz: answered in 11-3 BIP34 and p2sh text) |
| Summary | 11.6 | 11-5 · h2 "ทวนทั้งบท" | taught |
| Book close (ours) | n/a | 11-5 · h2 "ปิดเล่ม" after the quiz: layer-by-layer recap + what the book does not cover | ours |
