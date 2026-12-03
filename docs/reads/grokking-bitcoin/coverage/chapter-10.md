# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 10 "Segregated witness"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-10.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-10-1` (opener, 10.1.1), `chapter-10-2` (10.1.2-10.1.3), `chapter-10-3` (10.1.4), `chapter-10-4` (10.2-10.2.3), `chapter-10-5` (10.2.4-10.2.5), `chapter-10-6` (10.2.6-10.4), `chapter-10-7` (10.5-10.8). Reading time 3 / 3 / 3 / 5 / 3 / 5 / 4 min.
No code runs for this book (owner). Addresses, hex values, times and tables are quoted from the book. No episode has a "สมมุติ" passage. Our additions, each flagged in its episode's tone line or in the text: the Bech32 bit walk-through of the first 8 data characters in 10-4 (character table from BIP173; result matches the book's witness program), the reason the coinbase wtxid is zero in 10-5, the line-by-line formula expansion in 10-7, and why p2wpkh addresses have 38 characters in 10-6. Every figure is redrawn.
Status: filled 2026-12-03 by the writer.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener: shortcomings, malleability, inefficient verification; 2015 conference; segwit touches addresses, tx/block format, storage, network; old software keeps working | 10 | 10-1 · h2 "บทนี้แก้อะไร" | taught |
| 10.1 Problems solved by segwit (intro line) | 10.1 | 10-1 · h2 "บทนี้แก้อะไร" last paragraph | brief |
| Malleability: Tx1/Tx2/Tx3 inheritance, Qi makes Tx2M, Tx2M mined, Tx3 forever invalid (Figs 1-3) | 10.1.1 | 10-1 · h2 "มรดกที่พังเพราะ txid เปลี่ยน" + own SVG | taught |
| "Malleate" sidebar | 10.1.1 | 10-1 · expander | expander |
| Three classes (Fig 4): container format (BIP66, block 363724), crypto trick, OP_DUP OP_DROP | 10.1.1 | 10-1 · h2 "Qi แก้ txid ได้สามแบบ" list | taught |
| Relay policies limit classes 2-3, miners can still mine them | 10.1.1 | 10-1 · same h2, last paragraph | taught |
| Copy pubkey script into the signing input; reuse attack without it; dummy-byte sidebar (Figs 5-6) | 10.1.2 | 10-2 · h2 "ทำไมแต่ละลายเซ็นต้องเห็นธุรกรรมไม่เหมือนกัน" | taught (Figs 5-6 told as a two-step list) |
| Verification repeats per input; double inputs = double sigs x double size; 1/4/16 ms; 1,024 inputs > 4 min; "why 1 ms" sidebar; DoS; linear 512 ms (Fig 7) | 10.1.2 | 10-2 · h2 "input เพิ่มสองเท่า เวลาเพิ่มสี่เท่า" + own bar SVG | taught |
| Waste of bandwidth: light wallet can't verify sigs; 107-byte p2pkh sig script; Table 1; merkle proof needs txid (Fig 8) | 10.1.3 | 10-2 · h2 "ลายเซ็นที่ lightweight wallet โหลดมาฟรี ๆ" + table | taught |
| OP_ codes are single bytes (87, ae); OP_NOP1-10 = b0-b9; CLTV = NOP2 = b1 | 10.1.4 | 10-3 · h2 "operator คือไบต์เดียว" | taught |
| Allowance script (Fig 9); new node 4 steps vs old node 4 steps | 10.1.4 | 10-3 · h2 "node ใหม่กับ node เก่าอ่าน script เดียวกัน" + own SVG | taught |
| Stricter rules, old nodes succeed whenever new do = soft fork; ch11 pointer (book says so) | 10.1.4 | 10-3 · same h2, last paragraph | taught |
| Why OP_DROP; table b1/b2 | 10.1.4 | 10-3 · h2 "OP_DROP มีไว้ทำไม" + table | taught |
| Only 10 NOPs, must mimic NOP; need another mechanism | 10.1.4 | 10-3 · h2 "ทางนี้ไปได้อีกไม่ไกล" | taught |
| 10.2 Solutions: txid without sig script would break old software (Fig 10); BIP141; forward/backward compatible; witness meaning; segregated (Fig 11) | 10.2 | 10-4 · h2 "ย้ายลายเซ็นไปแนบท้าย" + own SVG | taught |
| Segwit addresses: Amy/laptop, bc1qeqzj..., BIP173, Bech32 vs base58check (case, QR, reading aloud, checksum guarantees) | 10.2.1 | 10-4 · h2 "แอดเดรสแบบใหม่: bc1q..." | taught |
| bc + 1 + data; version 0; witness program c8052b79...3176cba8 | 10.2.1 | 10-4 · same h2 | taught |
| Decoding steps (Fig 12); checksum sidebar | 10.2.1 | 10-4 · h3 "Amy ถอดแอดเดรสยังไง" + five-step list + our bit walk-through of the first characters | taught |
| Amy's pubkey script with only data (Fig 13); accepted, confirmed, laptop delivered | 10.2.1 | 10-4 · end of h3 | taught |
| Spending: popcorn machine 0.09 BTC, fee 0.01; empty sig script, witness field (Fig 14); multiple inputs, mixing legacy | 10.2.2 | 10-4 · h2 "จ่ายเงินจาก output แบบ segwit" | taught |
| New node: pattern version + 2-40 bytes; "remember p2sh"; version 00 has p2wpkh (20) and p2wsh (32); "why witness program" sidebar; unknown version accepted (Fig 15) | 10.2.3 | 10-4 · h2 "node ใหม่ตรวจยังไง" | taught (sidebar in the witness program term popover) |
| p2pkh vs p2wpkh: where the parts come from; OP_CHECKSIG meaning changes (10.2.6); why p2wpkh = malleability | 10.2.3 | 10-4 · same h2 | taught |
| Old node: sees two data items, nonzero = true, anyone-can-spend (Fig 16) | 10.2.3 | 10-4 · h2 "node เก่าเห็นอะไร" | taught |
| Nonstandard sidebar; 95% hashrate assumption; ch11 pointer (book says so) | 10.2.3 | 10-4 · same h2, list | taught |
| Block inclusion: witness commitment in coinbase; witness root hash over wtxids; coinbase wtxid zero; reserved value (Figs 17-18) | 10.2.4 | 10-5 · h2 "บล็อกผูกตัวเองกับ witness" + own SVG | taught |
| Reserved value stored in coinbase witness so nodes can rebuild the commitment | 10.2.4 | 10-5 · same h2 | taught |
| Old nodes verifying the block: no witnesses, anyone-can-spend, legacy txs fully verified (Fig 19) | 10.2.4 | 10-5 · h3 "node เก่าตรวจบล็อกนี้" | taught |
| p2wsh: charity wallet recap (Fig 20); recipient pays for complexity; naming joke | 10.2.5 | 10-5 · h2 "p2wsh: p2sh แบบ segwit" | taught |
| Witness script = old redeem script, hashed (Fig 21); address 00 983b97... / bc1qnqa... | 10.2.5 | 10-5 · same h2, list + code | taught |
| Popcorn guy pays (Fig 22); 20 vs 32 bytes and why | 10.2.5 | 10-5 · same h2 | taught |
| Spending p2wsh: 0.08 -> 0.07 to shelter, witness = sigs + script; vs big p2sh sig script (Fig 23) | 10.2.5 | 10-5 · h3 "กองการกุศลใช้เงิน" | taught |
| Verifying p2wsh input (Figs 24-25) | 10.2.5 | 10-5 · h3 "full node ตรวจ input แบบ p2wsh" list | taught |
| New hashing: BIP143; intermediate hash; per input outpoint, script, amount (Fig 26); "simplified" sidebar (three intermediate hashes); 262,144 ms -> 512 ms | 10.2.6 | 10-6 · h2 "hash สองขั้น" + own SVG | taught |
| Signature commits to amount; hardware wallet sidebar; offline wallet can't see fee (Fig 27); wrong amount -> invalid | 10.2.6 | 10-6 · h2 "ลายเซ็นผูกกับยอดเงิน" | taught |
| Bandwidth savings: ~50% less or smaller bloom filter | 10.2.7 | 10-6 · h2 "ประหยัดข้อมูล และอัปเกรด Script ได้" | taught |
| Upgradable script: version byte; eight NOPs left; mimic NOP limit | 10.2.8 | 10-6 · same h2 | taught |
| Wallet compatibility: Nina, p2wpkh nested in p2sh, 3KsJ..., redeem script 00 bb4d... (Fig 28); spending (Fig 29); p2wsh nested too | 10.3 | 10-6 · h2 "วอลเล็ตเก่าจ่ายเข้าวอลเล็ต segwit" | taught |
| Recap of payment types (Figs 30-35) | 10.4 | 10-6 · h2 "ทวนแบบการจ่ายทั้งหก" + table | taught (six figures told as one table) |
| Block limits: 1,000,000 bytes and 20,000 sigops | 10.5 | 10-7 · intro + h2s | taught |
| Block size limit: 2010, DoS; 10 s x 5 peers = 50 s, splits; poor connections pushed to light wallets | 10.5.1 | 10-7 · h2 "เพดานขนาดบล็อก" | taught |
| Signature operations limit 20,000, arbitrary | 10.5.2 | 10-7 · h2 "เพดานการตรวจลายเซ็น" | taught |
| Hard fork definition, 8,000,000-byte example, permanent split; ch11 pointer (book says so) | 10.5.3 | 10-7 · h2 "ขยายเพดานแบบไม่ให้บล็อกเชนแตก" | taught |
| Block weight, base block 4 WU, witness 1 WU, 4,000,000 WU (Fig 36) | 10.5.3 | 10-7 · same h2 + own SVG | taught |
| Formula T <= 4e6/(4-3r); Table 2 | 10.5.3 | 10-7 · h3 "ใหญ่ขึ้นได้เท่าไร" + code + table | taught |
| Three reasons for the witness discount | 10.5.3 | 10-7 · h3 "ทำไม witness ได้ส่วนลด" | taught |
| Sigops 80,000, legacy counts 4, segwit 1; range 20,000-80,000 | 10.5.3 | 10-7 · h3 "เพิ่มเพดานการตรวจลายเซ็นด้วยวิธีเดียวกัน" | taught |
| Recap: four problems | 10.6 | 10-7 · h2 "ทวนทั้งบท" table (left column) | taught |
| Solutions recap incl. coinbase commitment, no split | 10.6.1 | 10-7 · same h2 table (right column) + paragraph | taught |
| 10.7.1 Warm up (seven items) | 10.7.1 | 10-1 quiz (which part, why a problem) · 10-2 quiz (quadratic, light wallet needs sigs) · 10-3 quiz (redefine OP_NOP5) · 10-4 quiz (which address is p2wpkh, against the p2wsh bc1qnqa... and a p2sh 3... address) · 10-6 quiz (witness version use, Nina's 3KsJ address) | taught (all seven) |
| 10.7.2 Dig in (four items) | 10.7.2 | 10-4 quiz (old node validity) · new-node verification taught as text in 10-4 h2 "node ใหม่ตรวจยังไง" (10-5 quiz items are our own, not book exercises) | taught 1 of 4 as quiz, 1 as text; skipped: the fee merkle root design exercise and its follow-up (open-ended design questions that rely on the book's hint figure u10-09; a multiple-choice item would give the answer away) |
| 10.8 Summary | 10.8 | 10-7 · h2 "ทวนทั้งบท" (first four points in the table, other three as bullets) | taught |

## Key points per section and where they land

**Opener-10.1.1** (10-1)
- txid covers the signature script, which the signature does not cover; a relayer can change the txid and break a child tx → h2 มรดกที่พัง.
- Three classes; BIP66 fixed one; relay policy only slows the others → h2 Qi แก้ txid ได้สามแบบ.

**10.1.2-10.1.3** (10-2)
- Per-input hashing of the whole tx: double inputs = x4 time; 1,024 inputs > 4 min → h2 input เพิ่มสองเท่า.
- Light wallets download signatures they can't use, only to compute txids → h2 ลายเซ็นที่ lightweight wallet โหลด.

**10.1.4** (10-3)
- New meaning for an OP_NOP byte is a soft fork; on success it must act exactly like a NOP (hence OP_DROP) → all h2s.

**10.2-10.2.3** (10-4)
- Signature data moves to the witness, txid no longer covers it → h2 ย้ายลายเซ็นไปแนบท้าย.
- Bech32 address = hrp + version + witness program + checksum → h2/h3 แอดเดรส.
- New node: version 00 + 20 bytes = p2wpkh; old node sees anyone-can-spend, protected by policy and hashrate → h2s node ใหม่ / node เก่า.

**10.2.4-10.2.5** (10-5)
- Coinbase OP_RETURN commits to all witnesses via wtxid merkle root → h2 บล็อกผูกตัวเองกับ witness.
- p2wsh = p2sh with the script in the witness, 32-byte SHA256 → h2 p2wsh.

**10.2.6-10.4** (10-6)
- Intermediate hash makes hashing linear; signatures commit to amounts → h2s hash สองขั้น, ลายเซ็นผูกกับยอดเงิน.
- Version byte for upgrades; nested in p2sh for old wallets → h2s.

**10.5-10.8** (10-7)
- Weight: base 4 WU, witness 1 WU, 4M WU cap keeps old limit on the base block → h2 ขยายเพดาน.
