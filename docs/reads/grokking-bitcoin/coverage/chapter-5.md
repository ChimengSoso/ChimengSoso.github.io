# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 5 "Transactions"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-5.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-5-1` (opener, 5.1-5.2.1), `chapter-5-2` (5.2.2-5.2.4), `chapter-5-3` (5.3-5.4), `chapter-5-4` (5.5-5.5.3), `chapter-5-5` (5.6-5.11). Reading time 5 / 4 / 4 / 6 / 6 min.
No code runs for this book (owner). Scripts, hashes, public keys and addresses are quoted from the book, never computed by us. Our own examples open with "สมมุติ"; every figure is redrawn.
Status: filled 2026-12-03 by the writer.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener (Lisa can steal; transactions replace email and rows; programmable, 2-of-3 teaser; anyone verifies) | 5 | 5-1 · intro paragraphs | taught (fig 1 not redrawn: decorative overview) |
| Three problems: balance checks slow, two payments for two addresses, trust (fake row / raised amount, Figure 2) | 5.1 | 5-1 · h2 "ระบบเดิมมีปัญหาอะไร" (numbered list) | taught (fig 2 told in item 3) |
| Lisa cannot create money beyond 7,200 CT/day or steal beyond a PKH's funds | 5.1 | 5-1 · same h2 | taught |
| Sidebar "Minimize trust"; Lisa chooses to minimise needed trust | 5.1 | 5-1 · same h2, last paragraph | taught |
| Wallet looks the same; John scans, OK, signed transaction attached to an empty email (Figure 3) | 5.2 | 5-1 · h2 "John ซื้อคุกกี้ด้วยธุรกรรม" | taught (fig 3 told as the three-step list) |
| Transaction references UTXOs; Lisa checks existence/unspent and signatures; appends as is; anyone re-checks; create/confirm/verify | 5.2 | 5-1 · same h2 | taught |
| 5.2.1 Two inputs, two outputs (Figure 4) | 5.2.1 | 5-1 · h2 "หน้าตาธุรกรรมของ John" + own SVG | taught |
| Inputs: txid (double SHA256), index, empty signature placeholder; John's two inputs | 5.2.1 | 5-1 · h3 "input: ชี้ไปที่เงินก้อนเก่า" | taught |
| Sidebar: why double SHA256 (length-extension attack) | 5.2.1 | 5-1 · expander "ทำไม txid ต้อง hash สองรอบ" | expander |
| Outputs: amount + PKH; 10 CT to PKHC, 3 CT change to PKH3; $100/$75 analogy; outputs spent whole | 5.2.1 | 5-1 · h3 "output: จ่ายเท่าไร ให้ใคร และเงินทอน" | taught |
| Outputs really contain a program (forward pointer) | 5.2.1 | 5-1 · same h3, last paragraph | brief |
| Transaction fee: inputs ≥ outputs, difference is fee (ch 7); John pays none | 5.2.1 | 5-1 · same h3 | taught |
| Unsigned tx is public information; only John can sign | 5.2.1 | 5-1 · h2 "เซ็นธุรกรรม" | taught |
| One signature per input with the matching key (Figure 5); signature commits to the whole tx | 5.2.1 | 5-1 · same h2 + "สมมุติ" 10→100 example | taught |
| Sign the cleaned transaction so order does not matter | 5.2.1 | 5-1 · same h2 | taught |
| Public key added to each input because PKH is one-way | 5.2.1 | 5-1 · h3 "ทำไมต้องใส่ public key ไว้ใน input ด้วย" | taught |
| 5.2.2 Lisa's three checks; no more balance calc; unspent check seems costly | 5.2.2 | 5-2 · h2 "Lisa ยืนยันธุรกรรม" | taught |
| UTXO set (sidebar: all nodes keep one); entry = txid, idx, output (Figure 6) | 5.2.2 | 5-2 · h3 "UTXO set" | taught |
| Double spend (sidebar); missing entry = nonexistent or already spent | 5.2.2 | 5-2 · same h3 | taught |
| Verify signature: hash(pubkey) = PKH, then signature (Figure 7); both inputs | 5.2.2 | 5-2 · same h3, numbered list | taught |
| Update UTXO set: remove spent, add new (Figure 8) | 5.2.2 | 5-2 · own before/after SVG | taught |
| Rebuilding the UTXO set; anyone can build one; matters when Lisa is replaced | 5.2.2 | 5-2 · paragraph after the SVG | taught |
| 5.2.3 Anyone verifies; verifiers = full nodes (verifying node, node); Lisa is a full node that also writes | 5.2.3 | 5-2 · h2 "ใครก็ตรวจซ้ำได้" | taught |
| Lisa changes PKHC to PKHL; signatures break (Figure 9) | 5.2.3 | 5-2 · h3 "Lisa ขโมยไม่ได้แล้ว" | taught (fig 9 told in prose) |
| Public signatures reveal public key; belt and suspenders from ch 3 (Figure 10) | 5.2.3 | 5-2 · h3 "ข้อเสียเล็ก ๆ" | taught (fig 10 told in prose) |
| Don't reuse addresses (security + privacy, Acme, change outputs); wallets use fresh addresses | 5.2.3 | 5-2 · same h3 | taught |
| 5.2.4 Account-based vs value-based; Bitcoin is value-based | 5.2.4 | 5-2 · h2 "นับยอดบัญชี หรือนับเหรียญ" + "สมมุติ" banknote example | taught |
| 5.3 Pubkey script in output, signature script in input (Figure 11); Script language; OK = authentic | 5.3 | 5-3 · h2 "output เก็บโปรแกรมครึ่งหลัง" + program listing | taught |
| Stack; data pushed; OP_DUP, OP_HASH160, PKH1, OP_EQUALVERIFY, OP_CHECKSIG (Figures 12-16) | 5.3 | 5-3 · h2 "รันโปรแกรมทีละบรรทัด" + own stack SVG + numbered list | taught |
| OP_CHECKSIG on cleaned transaction; top item decides; input 1 likewise | 5.3 | 5-3 · paragraphs after the list | taught |
| 5.3.1 Pubkey script stipulates; only valid sig + matching pubkey passes | 5.3.1 | 5-3 · h2 "ทำไมต้องเป็นโปรแกรม" | taught |
| Sidebar: operators list on the web | 5.3.1 | 5-3 · expander "Script มี operator อีกเยอะ" | expander |
| Flexibility: no up-front use cases; sum-to-10 idea; pay to SHA256 pre-image of "Hello!" | 5.3.1 | 5-3 · same h2 + listing and walk-through | taught |
| 5.3.2 Old style <public key> OP_CHECKSIG / <signature>; names stayed; abstract view | 5.3.2 | 5-3 · h2 "ชื่อแปลก ๆ" | taught |
| Sidebar: scriptPubKey / scriptSig | 5.3.2 | 5-3 · expander "ชื่อที่นักพัฒนา Bitcoin เรียกกันจริง" | expander |
| 5.4 Where were we (ch 1 overview, Figure 17) | 5.4 | 5-3 · h2 "มาถึงไหนแล้ว" | brief (fig 17 not redrawn: same overview as ch 1) |
| 5.5 Pay-to-hash recap; other ways to authenticate | 5.5 | 5-4 · intro | brief |
| 5.5.1 Charity; Faiza alone: four risks; sharing the key fixes 1-2, worsens 3-4 | 5.5.1 | 5-4 · h2 "เงินกองกลางที่ไม่อยากฝากไว้กับคนเดียว" | taught |
| 2-of-3 multisig and its three good properties (Figure 18) | 5.5.1 | 5-4 · same h2 + own SVG | taught |
| Multisig program (Figure 19); bug sidebar: dummy item | 5.5.1 | 5-4 · h3 "โปรแกรม 2 ใน 3 ทำงานยังไง" | taught |
| OP_CHECKMULTISIG pops 3, keys, 2, signatures, dummy; verifies; OK (Figures 20-21) | 5.5.1 | 5-4 · same h3, numbered list | taught (figs told as the list) |
| Problems for donors: wallet support, sender doesn't care, fee on sender | 5.5.1 | 5-4 · h3 "แต่คนบริจาคลำบาก" | taught |
| 5.5.2 p2sh hides the script; redeem script (Figure 22); BIP16 sidebar | 5.5.2 | 5-4 · h2 "p2sh" + own SVG + expander | taught |
| Old software: forward compatible; "Why verify?" sidebar; sees pay-to-hash; redeem script never runs (Figure 23) | 5.5.2 | 5-4 · h3 "ซอฟต์แวร์เก่าเห็นอะไร" | taught |
| New software: p2sh pattern, saved stack, run redeem script (Figures 24-25) | 5.5.2 | 5-4 · h3 "ซอฟต์แวร์ใหม่รันต่ออีกชั้น" | taught (book's step numbers not used; described as "after the signature script items are pushed") |
| Lisa must run new software; else Faiza could take the money; new nodes reject the sheet (ch 11) | 5.5.2 | 5-4 · same h3 | taught |
| 5.5.3 Redeem script and its hash; two bad flyer options; p2pkh mistake burns money | 5.5.3 | 5-4 · h2 "แอดเดรส p2sh ขึ้นต้นด้วย 3" | taught |
| p2sh address: version 05, starts with 3 (Figure 26) | 5.5.3 | 5-4 · same h2 | taught |
| Why 3: last remainder 2, lookup, reversal (Figure 27) | 5.5.3 | 5-4 · expander "ทำไมเลขรุ่น 05 ทำให้ขึ้นต้นด้วย 3" | expander |
| Flyer 328qTX…wrB2ag; wallet builds p2sh output | 5.5.3 | 5-4 · same h2 + listing | taught |
| Can't constrain where money goes; timelocks later | 5.5.3 | 5-4 · last paragraph | brief |
| 5.6 Version, sequence number, lock time (ch 9) | 5.6 | 5-5 · h2 "ของอีกสามชิ้นในธุรกรรม" | brief (the book itself keeps it sparse) |
| 5.7 Coinbase transaction, coinbase input, only way to create money (Figure 28); rewards sidebar (ch 7) | 5.7 | 5-5 · h2 "เงินใหม่มาจาก coinbase" | taught (fig 28 told in prose) |
| Transaction graph, four coinbases (Figure 29); UTXO set shortens tracing; coinbase checks | 5.7 | 5-5 · same h2 + own simplified SVG | taught |
| 5.7.1 Transition from 4.0: one huge transaction; Bitcoin started empty | 5.7.1 | 5-5 · h3 "ย้ายจากรุ่น 4.0" | taught |
| 5.8 Lisa automates; what the reward pays for | 5.8 | 5-5 · h2 "สิ่งที่ยังต้องไว้ใจ Lisa" | taught |
| Censor and revert; Faiza censorship example | 5.8 | 5-5 · same h2 | taught |
| Revert scenario: cafe, Vera, rent payment, word against word (ch 6); Lisa cheating with own cookie | 5.8 | 5-5 · h3 "Lisa ลบธุรกรรมของ John" | taught |
| 5.9 Recap | 5.9 | 5-5 · h2 "ทวนทั้งบท" | taught |
| 5.9.1 Concept table (two rows removed); release 5.0 notes | 5.9.1 | 5-5 · same h2, two tables | taught |
| 5.10.1 Warm up (nine items) | 5.10.1 | 5-1 quiz (UTXOs 4/7/2, txid, public key, cleaned) · 5-3 quiz (authentic, pubkey script location) · 5-4 quiz (p2sh address) · 5-5 quiz (signature location) | taught (change-output item is covered inside the 4/7/2 item's explanation) |
| 5.10.2 Dig in (six items) | 5.10.2 | 5-4 quiz (100 CT to @C and @FEJ) · 5-2 quiz (UTXO count, full node trust, reuse drawback) · 5-3 quiz (sum to 10 with OP_ADD) | taught 5 of 6; skipped "anyone-can-spend pubkey script": the answer needs an operator or truth rule the chapter never introduces |
| 5.11 Summary | 5.11 | 5-5 · h2 "สรุปทั้งบท" | taught |

## Key points per section and where they land

**Opener-5.2.1** (5-1)
- Old system forces trust in Lisa; fix = let anyone verify → h2 ระบบเดิมมีปัญหาอะไร.
- Inputs point at old outputs by txid + index; outputs carry amount + PKH → h2 หน้าตาธุรกรรมของ John + h3s.
- Outputs are spent whole, so change; outputs ≤ inputs; gap is fee → h3 output.
- One signature per input over the cleaned whole transaction; public key in the input → h2 เซ็นธุรกรรม + h3.

**5.2.2-5.2.4** (5-2)
- UTXO set answers "unspent?"; catches double spends; anyone can rebuild it → h2 Lisa ยืนยันธุรกรรม.
- Full nodes verify Lisa; tampering breaks signatures → h2 ใครก็ตรวจซ้ำได้.
- Spending reveals the public key → don't reuse addresses → h3 ข้อเสียเล็ก ๆ.
- Account-based vs value-based → h2 นับยอดบัญชี หรือนับเหรียญ.

**5.3-5.4** (5-3)
- Output = pubkey script, input = signature script; joined program must end in OK → h2 output เก็บโปรแกรมครึ่งหลัง.
- p2pkh run on the stack, step by step → h2 รันโปรแกรมทีละบรรทัด.
- Programs let new payment types appear (pay to "Hello!" hash) → h2 ทำไมต้องเป็นโปรแกรม.
- Names come from the old <pubkey> OP_CHECKSIG form → h2 ชื่อแปลก ๆ.

**5.5** (5-4)
- 2-of-3 multisig removes single points of failure → h2 เงินกองกลาง.
- OP_CHECKMULTISIG reads counts, keys, signatures, dummy → h3 โปรแกรม 2 ใน 3.
- p2sh pays to a script hash; old software sees pay-to-hash, new runs the redeem script; Lisa must upgrade → h2 p2sh + h3s.
- Version 05 → addresses start with 3 → h2 แอดเดรส p2sh.

**5.6-5.11** (5-5)
- Version, sequence, lock time exist → h2 ของอีกสามชิ้น.
- Coinbase is the only source of new money; transaction graph → h2 เงินใหม่มาจาก coinbase.
- Remaining trust: censor and revert; revert leads to word against word → h2 สิ่งที่ยังต้องไว้ใจ Lisa + h3.
- Recap, tables, summary → h2 ทวนทั้งบท, สรุปทั้งบท.
