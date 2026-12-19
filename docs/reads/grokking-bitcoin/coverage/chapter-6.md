# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 6 "The blockchain"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-6.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-6-1` (opener, 6.1-6.2), `chapter-6-2` (6.2.1), `chapter-6-3` (6.2.2-6.2.3), `chapter-6-4` (6.3, 6.3.1 basic), `chapter-6-5` (6.3.1 challenging part, 6.4), `chapter-6-6` (6.5-6.5.3), `chapter-6-7` (6.6-6.9). Reading time 3 / 3 / 3 / 4 / 4 / 4 / 4 min.
No code runs for this book (owner). Bloom-filter indexes, probabilities, flags, hash numbers and byte sizes are quoted from the book, never computed by us. No episode has a "สมมุติ" passage; our own quiz items are marked as ours. Every figure is redrawn.
Status: filled 2026-12-03 by the writer.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener (Lisa can still delete/censor; censorship in ch 7-8; blockchain gives proof of fraud; lightweight wallet teaser) | 6 | 6-1 · intro paragraphs | taught (fig 1 not redrawn: decorative overview) |
| Lisa buys a cookie and deletes the tx; different UTXO sets; word against word (Figure 2) | 6.1 | 6-1 · h2 "Lisa กินคุกกี้แล้วลบธุรกรรม" | taught (fig 2 told in prose) |
| Need to publish txs and their order tamper-evidently | 6.1 | 6-1 · same h2, last paragraph | taught |
| Blockchain replaces the spreadsheet; block every 10 min; each block references previous (Figure 3) | 6.2 | 6-1 · h2 "บล็อกต่อกันเป็นสาย" | taught |
| Height, height 0, chain tip (8 blocks, tip 7) | 6.2 | 6-1 · same h2 | taught |
| Sidebar: Bitcoin chain length 550,836 | 6.2 | 6-1 · expander "บล็อกเชนของ Bitcoin ยาวแค่ไหน" | expander |
| Block header protects txs and earlier chain (Figure 4) | 6.2 | 6-1 · h2 "หัวบล็อกมีสี่ช่อง" + own SVG | taught |
| Four header parts: previous block ID (double SHA256), merkle root, timestamp (rough), Lisa's signature; block ID; why "chain"; signature replaced by proof of work in ch 7 | 6.2 | 6-1 · same h2, numbered list | taught |
| 6.2.1 Shared folder sidebar (placeholder for p2p network, ch 8); create-only permissions; writing = confirming | 6.2.1 | 6-2 · h2 "สามขั้นของการสร้างบล็อก" | taught |
| Three steps: template, sign, publish | 6.2.1 | 6-2 · same h2, list | taught |
| Block template: pick txs, prev ID, merkle root, time (Figure 5) | 6.2.1 | 6-2 · h3 "ขั้นที่ 1" | taught (fig 5 told in prose) |
| Coinbase 50 CT per block, 144 blocks × 50 = 7,200 CT | 6.2.1 | 6-2 · same h3 | taught |
| Sidebar: block reward vs block subsidy, fees (ch 7) | 6.2.1 | 6-2 · expander "block reward กับ block subsidy" | expander |
| Signing with block-signing key (Figure 6); proof-of-work sidebar; commits to prev ID, merkle root, time; change breaks signature | 6.2.1 | 6-2 · h3 "ขั้นที่ 2" | taught |
| Public key on intranet and bulletin board; John cannot sign a block | 6.2.1 | 6-2 · same h3 | taught |
| Two risks: stolen key; replaced public key, use several sources | 6.2.1 | 6-2 · same h3, numbered list | taught |
| Publishing block_20.dat (Figure 7); nobody can change it; system administrator (ch 8) | 6.2.1 | 6-2 · h3 "ขั้นที่ 3" | taught |
| Transaction selection: 0 to all; order free except spending order (Figures 8-9) | 6.2.1 | 6-2 · h2 "ธุรกรรมในบล็อกเรียงยังไงก็ได้..." + own SVG | taught |
| 6.2.2 Lisa's cookie tx in block 21 (Figure 10); cafe's five checks | 6.2.2 | 6-3 · h2 "Lisa ลองลบธุรกรรมอีกครั้ง" | taught |
| block_21b: new merkle root, re-sign (Figure 11); two signed versions = proof (Figure 12); Lisa fired | 6.2.2 | 6-3 · h3 "ทางเดียวคือทำบล็อก 21 ฉบับใหม่" | taught |
| Blocks 22 and 23 already exist: redo 21-23; change invalidates all later blocks (Figure 13) | 6.2.2 | 6-3 · h3 "ถ้ามีบล็อกต่อท้ายแล้ว..." + own SVG | taught |
| 6.2.3 Why not sign everything every 10 min: three problems | 6.2.3 | 6-3 · h2 "ทำไมต้องเป็นสายบล็อก" | taught |
| Sign only newest block, indirectly all history (Figure 14); reinforcement matters for proof of work; new txs easy to find; merkle tree bonus | 6.2.3 | 6-3 · same h2 | taught (fig 14 told in prose) |
| 6.3 Full node, genesis block, company and cafe run full nodes | 6.3 | 6-4 · h2 "full node กับวอลเล็ตแบบเบา" | taught |
| Sidebar: SPV client/wallet names | 6.3 | 6-4 · same h2 (term popover) | taught |
| Mobile data plans; wallets connect to any full node | 6.3 | 6-4 · same h2 | taught |
| John's @a @b; two-step exchange (Figure 15); BIP37 sidebar; ch 8 forward pointer | 6.3 | 6-4 · h3 "John ขออะไรจาก full node" | taught |
| Step 1 sends a bloom filter, not addresses (privacy, Acme) | 6.3 | 6-4 · same h3 | taught |
| Step 2 needs a partial merkle tree; ongoing sync after first phase | 6.3 | 6-4 · same h3 | taught |
| 6.3.1 Acme rumour; creating the filter: 8 bits, PKHa 2,0,6, PKHb 5,0,3 (Figures 16-17) | 6.3.1 | 6-4 · h2 "สร้าง bloom filter" + own SVG | taught |
| Sidebar: why three hash functions | 6.3.1 | 6-4 · expander "ทำไมต้องฟังก์ชัน hash สามตัว และ 8 บิต" | expander |
| Using the filter: Tx1 PKHL 5,1,0; Tx2 PKHb 5,0,3; Tx3 PKHY 2,7,4, PKHZ 2,3,0; false positive (Figures 18-19) | 6.3.1 | 6-4 · h2 "full node ใช้ bloom filter กรองธุรกรรม" + table | taught |
| Challenging part: spends must be sent too (two reasons) | 6.3.1 | 6-5 · h2 "ธุรกรรมที่ John จ่ายออกก็ต้องส่งมา" | taught |
| What the node really tests: txid, TXO refs, signature-script items, output items (Figure 20); add public keys or UTXO refs | 6.3.1 | 6-5 · same h2 | taught |
| Throttling privacy and data traffic: ratio of 1s; (5/8)^3; 9 tests; ≈0.08, 92/100 | 6.3.1 | 6-5 · h2 "ตัวกรองยิ่งเต็ม..." | taught |
| General formula t, p, r; p = 9/10 gives r ≈ 0.23; 6/0.23 ≈ 26 bits, round to 32; caveats | 6.3.1 | 6-5 · h3 "อยากได้แค่ 1 ใน 10..." | taught |
| Problems: privacy leak, full-node scan cost / DoS; BIP157 and BIP158 | 6.3.1 | 6-5 · h2 "ปัญหาของ bloom filter" | taught |
| 6.4 Where were we (Figure 21): node got a block with two interesting txs; next send header + txs | 6.4 | 6-5 · h2 "มาถึงไหนแล้ว" | brief (fig 21 not redrawn: same overview as ch 1) |
| 6.5 Header + two txs cannot rebuild the root (Figure 22) | 6.5 | 6-6 · h2 "หัวบล็อกกับธุรกรรมอย่างเดียวพิสูจน์ไม่ได้" | taught |
| 6.5.1 Merkle tree steps: duplicate odd last item, double SHA256, concatenate pairs, hash up to root (Figure 23) | 6.5.1 | 6-6 · h2 "Lisa สร้าง merkle root ยังไง" + own SVG | taught |
| Any change changes the root, signature invalid (Figure 24) | 6.5.1 | 6-6 · paragraph after the SVG | taught |
| 6.5.2 Proving Tx2 with the bare minimum; wallet rebuilds the root (Figures 25-26) | 6.5.2 | 6-6 · h2 "พิสูจน์ว่า Tx2 อยู่ในบล็อก" | taught |
| 6.5.3 Partial tree = count, flags, hashes; depth first; build table (Figure 27); merkle proof name | 6.5.3 | 6-6 · h2 "ข้างในทำงานจริงยังไง" + h3 "ฝั่ง full node สร้าง" + table | taught |
| Verifying the partial tree: attach table, compute 2 then root, compare root and check Tx2 hash (Figures 28-29) | 6.5.3 | 6-6 · h3 "ฝั่งวอลเล็ตตรวจ" | taught |
| Two transactions in one proof left as exercise | 6.5.3 | 6-6 · same h3, last paragraph (answered by pointing to the book's 12-transaction example, which proves two transactions with one flag and hash list) | brief |
| Handling thousands: 12 txs, 14 flags, 7 hashes, ~240 vs ~464 bytes (Figure 30); Table 1 and its assumptions; logarithmic vs linear | 6.5.3 | 6-6 · h3 "ยิ่งบล็อกใหญ่ ยิ่งคุ้ม" + three rows of Table 1 | taught (three of six table rows shown) |
| Sidebar: 80-byte header; version in ch 11 | 6.5.3 | 6-6 · expander "หัวบล็อกของ Bitcoin ยาว 80 ไบต์เสมอ" | expander |
| 6.6 Full node knows; lightweight wallet checks headers and inclusion; can't check scripts, unspent, completeness; unknown rules (double reward) | 6.6 | 6-7 · h2 "วอลเล็ตแบบเบาตรวจอะไรไม่ได้" | taught |
| Node can hide txs; cafe in cahoots with Lisa | 6.6 | 6-7 · h3 "ร้านกับ Lisa ร่วมกันหลอก John" | taught |
| Multiple full nodes (Figure 31); trusted node + sidebar (Figure 32); only own full node is sure | 6.6 | 6-7 · h3 "สองทางลดความเสี่ยง" | taught (figs told in prose) |
| 6.7 Recap; Lisa can still censor (ch 7) | 6.7 | 6-7 · h2 "ทวนทั้งบท" | taught |
| 6.7.1 Table 2 (concept mapping) and Table 3 (release 6.0) | 6.7.1 | 6-7 · same h2, two tables | taught |
| 6.8.1 Warm up (seven items) | 6.8.1 | 6-1 quiz (prev block ref) · 6-3 quiz (merkle root commits) · 6-2 quiz (signature commits) · 6-7 quiz (new coins) · 6-4 quiz (all-1s filter) · 6-5 quiz (what is tested, non-cryptographic hashes) | taught (all seven) |
| 6.8.2 Dig in (eight items) | 6.8.2 | 6-6 quiz (five-tx tree, partial-root follow-up) · 6-2 quiz (signing-key risks) · 6-7 quiz (two censorship places) · 6-4 quiz (8-bit filter for @1/@2, indexes 6,1,7 and 1,5,7 from the text) | taught 5 of 8; skipped: double spend at same height (two-part open answer that does not fit multiple choice; the idea it tests, two signed blocks at one height are proof, is taught in 6-3), the transaction part of the filter exercise and the 12-tx txids (both need the book's exercise images), two-tx partial merkle tree (a drawing task that does not fit a multiple-choice quiz) |
| 6.9 Summary | 6.9 | 6-7 · h2 "สรุปทั้งบท" | taught |

## Key points per section and where they land

**Opener-6.2** (6-1)
- Deleting a tx leaves word against word → h2 Lisa กินคุกกี้แล้วลบธุรกรรม.
- Blocks chain back via prev ID; height and chain tip → h2 บล็อกต่อกันเป็นสาย.
- Header = prev ID, merkle root, timestamp, signature → h2 หัวบล็อกมีสี่ช่อง.

**6.2.1** (6-2)
- Template → sign → publish in a create-only shared folder → h2 สามขั้น.
- 50 CT per block keeps 7,200 CT per day → h3 ขั้นที่ 1.
- Signature commits to chain, txs, time; two key risks → h3 ขั้นที่ 2.
- Txs may spend only outputs to their left → h2 ธุรกรรมในบล็อก.

**6.2.2-6.2.3** (6-3)
- Two signed blocks at one height prove fraud → h3 ทางเดียว.
- Changing a block breaks every later block → h3 ถ้ามีบล็อกต่อท้าย.
- Chaining beats re-signing everything → h2 ทำไมต้องเป็นสายบล็อก.

**6.3-6.3.1 basic** (6-4)
- Lightweight wallets ask full nodes for headers and relevant txs → h2 full node กับวอลเล็ตแบบเบา.
- Bloom filter hides which addresses are John's; false positives on purpose → h2s สร้าง / ใช้ bloom filter.

**6.3.1 hard, 6.4** (6-5)
- Spends must also match; four tested groups → h2 ธุรกรรมที่จ่ายออก.
- Ratio of 1s trades privacy for data; sizing example → h2 + h3.
- Privacy leak and DoS; BIP157/158 → h2 ปัญหา.

**6.5** (6-6)
- Merkle root by pairwise hashing → h2 Lisa สร้าง merkle root.
- Three hashes prove Tx2 → h2 พิสูจน์ว่า Tx2.
- Flags + hashes, depth first; proof grows logarithmically → h2 ข้างในทำงานจริง + h3s.

**6.6-6.9** (6-7)
- Lightweight wallets trust full nodes; defences → h2 + h3s.
- Recap, tables, censorship remains → h2 ทวนทั้งบท, สรุปทั้งบท.
