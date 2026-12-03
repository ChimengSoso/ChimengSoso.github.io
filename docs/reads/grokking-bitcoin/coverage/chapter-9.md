# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 9 "Transactions revisited"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-9.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-9-1` (opener, 9.1-9.1.1), `chapter-9-2` (9.1.2-9.2.2), `chapter-9-3` (9.2.3), `chapter-9-4` (9.3-9.3.3), `chapter-9-5` (9.4-9.8). Reading time 4 / 4 / 5 / 5 / 6 min.
No code runs for this book (owner). Scripts, hex values and the tribute txid are quoted from the book. Only 9-3 has a "สมมุติ" passage (its first sentence, marked in its tone line); quiz items not from 9.7 are marked as ours. Every figure is redrawn.
Status: filled 2026-12-03 by the writer.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener: five topics (time locks, atomic swaps, data in tx, fee bumping, signature types) | 9 | 9-1 intro paragraph | taught |
| Time-locked tx; daughter inheritance Tx1 locked to 30 Apr 2019; no-fee note | 9.1 | 9-1 · h2 "ธุรกรรมที่เซ็นแล้ว แต่ยังลงบล็อกไม่ได้" | taught |
| Sequence numbers enable lock time (< ffffffff, e.g. fffffffe); sidebar "sequence numbers always present" | 9.1 | 9-1 · same h2, third paragraph | taught |
| Tx1 held offline, not broadcast, nodes reject | 9.1 | 9-1 · same h2 | taught |
| Invalidate Tx1: Tx2 / Tx3 four steps, order matters (Fig 2) | 9.1 | 9-1 · h3 "ถ้ายังไม่ตาย..." + list + own SVG | taught |
| Transaction malleability sidebar (segwit, ch10) | 9.1 | 9-1 · expander | expander |
| Two ways to measure time | 9.1.1 | 9-1 · h2 "นับเวลาได้สองแบบ" | taught |
| Block time vs median time past; died 24 Jan (Fig 3); not relayed before lock time | 9.1.1 | 9-1 · h3 "นับเป็นวันที่" | taught (Fig 3 told in prose) |
| Block height 571019 / 571020 (Fig 4); 52,596 blocks a year | 9.1.1 | 9-1 · h3 "นับเป็นความสูงของบล็อก" | taught |
| Relative time locks per input (Fig 5); BIP68 sidebar | 9.1.2 | 9-2 · h2 "ล็อกที่นับต่อจากเงินก้อนเดิม" | taught |
| 004013c6 decoded: bit 0, bit 9, 13c6 = 5,062 x 512 s ≈ 30 days (Fig 6) | 9.1.2 | 9-2 · same h2 + own SVG | taught |
| 000003e8 = 1,000 blocks (Fig 7); version 2 required, v1 still affects lock time and RBF | 9.1.2 | 9-2 · same h2 | taught |
| Time-locked outputs: tx locks alone only "might become valid"; output locks absolute/relative, time/height | 9.2 | 9-2 · h2 "ย้ายล็อกไปไว้ที่ output" | taught |
| Allowance 1 BTC on 1 May, CLTV script (Fig 8); OP_DROP sidebar; BIP65 | 9.2.1 | 9-2 · h3 "ค่าขนมล่วงหน้า" | taught |
| Four spending txs and validity; only one of the valid two confirms (Fig 9) | 9.2.1 | 9-2 · same h3 + table | taught |
| Relative time-locked outputs, CSV, BIP112 (Fig 10) | 9.2.2 | 9-2 · h3 "ล็อกแบบนับต่อที่ output" | taught (Fig 10 told in one sentence) |
| Digital contracts definition; atomic swap teaser | 9.2.2 | 9-2 · same h3 | taught |
| Atomic sidebar; John and Fadime, 2 BTC for 100 NMC; Namecoin | 9.2.3 | 9-3 · h2 "คนแปลกหน้าสองคน..." | taught |
| Conversation: secret S, hash H, public keys | 9.2.3 | 9-3 · h3 "ความลับ S..." | taught (public key values not quoted, not needed) |
| Two contract txs, two spending paths each, 48 h / 24 h, CSV (Fig 11) | 9.2.3 | 9-3 · h2 "สัญญาสองฉบับ..." + own SVG | taught |
| Who broadcasts first; Fadime finds John's p2sh by rebuilding the redeem script | 9.2.3 | 9-3 · h3 "ใครส่งสัญญาก่อน" | taught |
| Swap step 1: John reveals S, p2sh check, stack 1 = true branch (Fig 12) | 9.2.3 | 9-3 · h2 "แลกจริงในสองก้าว" | taught |
| Swap step 2: Fadime copies S (Fig 13); conditional payments | 9.2.3 | 9-3 · same h2 | taught |
| Atomic swap failure: four cases; atomic only if Fadime can act | 9.2.3 | 9-3 · h2 "ถ้ามีคนไม่ทำตาม" | taught |
| Storing stuff: Sassaman tribute (Listing 1), txid, explorer sidebar | 9.3 | 9-4 · h2 "ข้อความไว้อาลัย..." | taught (ASCII art not reproduced: long and not needed for the point) |
| 78 outputs, 20-char lines, fake PKH as ASCII; last 10 lines table | 9.3 | 9-4 · same h2 + code block of the last line | taught (only the last line shown; the 10-line table repeats the same idea) |
| Unspendable, unprovable, UTXO set burden; 157sXYpj address | 9.3.1 | 9-4 · h2 "output ที่ไม่มีใครใช้ได้..." | taught |
| OP_RETURN provably unspendable; 0 BTC or burn | 9.3.1 | 9-4 · h3 "OP_RETURN..." | taught |
| Policies: 83 bytes, one per tx; policy vs consensus (ch10, ch11) | 9.3.1 | 9-4 · same h3 | taught |
| Ampere token protocol, three creation rules, PKHA published (Fig 14) | 9.3.2 | 9-4 · h2 "token ติดตามเจ้าของรถ" + list | taught |
| Transfer rules; dealer PKHD; Fadime PKHF (Figs 15-16) | 9.3.2 | 9-4 · same h2 + own SVG | taught |
| Starting the car: challenge, signature, pubkey vs PKHF, lightweight wallet (Fig 17) | 9.3.3 | 9-4 · h2 "สตาร์ตรถด้วยลายเซ็น" | taught |
| Stuck tx: book store, 1,000 sat / 226 bytes ≈ 4.4 sat/byte (Fig 18) | 9.4 | 9-5 · h2 "ค่าธรรมเนียมต่ำไป..." | taught |
| 20x fee replacement dropped; first-seen policy; Bitcoin Core (Fig 19); exercise hint | 9.4 | 9-5 · same h2 | taught (skipped: the "keep this in mind for Exercise 11" hint, it only points to an exercise number) |
| Sending to miners directly: incentives, impractical, IP privacy | 9.4 | 9-5 · same h2, last paragraph | taught |
| Opt-in RBF 2016, BIP125, sequence < fffffffe (Fig 20); replacement ffffffff final, fffffffd replaceable | 9.4.1 | 9-5 · h2 "opt-in RBF..." | taught |
| Origin of sequence numbers, repurposed | 9.4.1 | 9-5 · same h2, last paragraph | taught |
| CPFP: stuck parent (Fig 21), child spends change (Fig 22), miner must include both; bookstore 9.9998 / 0.0002 | 9.4.2 | 9-5 · h2 "child pays for parent" + own SVG | taught |
| Whole tx signed (Fig 23); SIGHASH ALL/SINGLE/NONE x ANYONECANPAY = 6 (Fig 24); ALL normal | 9.5 | 9-5 · h2 "ลายเซ็นครอบส่วนไหน..." + table | taught (Fig 24 told as a table of the five settings) |
| Recap: four locks table; atomic swap idea; OP_RETURN tokens; RBF | 9.6 | 9-5 · h2 "ทวนทั้งบท" + table | taught (four-locks table kept; the prose recap folded into the 9.8 bullets) |
| Table 1 sequence values | 9.6 | 9-5 · same h2 + table + row-by-row reading list (thresholds explained once, hex digit to bits for the 7fffffff line) | taught |
| 9.7.1 Warm up (six items) | 9.7.1 | 9-1 quiz (inputs enable lock time, miner check) · 9-2 quiz (where relative lock lives) · 9-3 quiz (txs per chain) · 9-4 quiz (fake PKH vs OP_RETURN) · 9-5 quiz (why replace) | taught (all six) |
| 9.7.2 Dig in (five items) | 9.7.2 | 9-2 quiz (absolute vs relative) · 9-4 quiz (p2sh OP_RETURN) · 9-5 quiz (first-seen, RBF security) | taught 4 of 5; skipped: the snow-bet redeem script with Beth (the book marks it hard and optional, and it needs the book's script figure u09-05 redrawn for one question) |
| 9.8 Summary | 9.8 | 9-5 · h2 "สรุปทั้งบท" | taught |

## Key points per section and where they land

**Opener-9.1.1** (9-1)
- A signed tx can be invalid until a date; sequence < ffffffff switches lock time on → h2 ธุรกรรมที่เซ็นแล้ว.
- Cancel by double-spending yourself, give the new locked tx before broadcasting → h3 ถ้ายังไม่ตาย.
- Date locks compare with median time past; height locks with block height → h2 นับเวลาได้สองแบบ.

**9.1.2-9.2.2** (9-2)
- Relative lock per input, read from sequence bits; tx version 2 → h2 ล็อกที่นับต่อ + SVG.
- Locks in the output bind every spender (CLTV, CSV) → h2 ย้ายล็อกไปไว้ที่ output + h3s.

**9.2.3** (9-3)
- Secret S ties two contracts; 48 h > 24 h protects Fadime; John broadcasts first → all h2s.
- Failure cases; atomicity depends on who holds S → h2 ถ้ามีคนไม่ทำตาม.

**9.3-9.3.3** (9-4)
- Fake PKHs bloat the UTXO set forever; OP_RETURN is provably unspendable → h2s.
- Token: first output = owner; car checks a signed challenge → h2s token, สตาร์ตรถ.

**9.4-9.8** (9-5)
- First-seen drops replacements; RBF opt-in by sequence; CPFP via a child → h2s.
- SIGHASH chooses what a signature commits to → h2 ลายเซ็นครอบส่วนไหน.
