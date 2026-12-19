# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 4 "Wallets"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-4.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-4-1` (opener, 4.1), `chapter-4-2` (4.2-4.2.2), `chapter-4-3` (4.3-4.4), `chapter-4-4` (4.5-4.5.3), `chapter-4-5` (4.6-4.7), `chapter-4-6` (4.8-4.11). Reading time 4 / 5 / 4 / 4 / 5 / 5 min.
No code runs for this book (owner). Addresses, URIs, seeds, words, curve points and keys are quoted from the book, never computed by us (the 11 curve points in 4-6 are the book's Figure 26 redrawn). Our own examples open with "สมมุติ"; every figure is redrawn.
Status: filled 2026-12-03 by the writer. 54 rows: 45 taught, 5 brief, 3 expander, 1 skipped.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener (users' burden grew; wallet app; HD wallets and seed; optional math; Lisa unchanged; Figure 1) | 4 | 4-1 · intro paragraphs | taught (fig 1 not redrawn: decorative overview) |
| Sidebar: popular wallets (Bitcoin Core, Electrum, GreenBits, BRD) | 4.1 | 4-1 · expander "วอลเล็ตของ Bitcoin ที่มีอยู่จริง" | expander |
| Six wallet tasks (create addresses, manage keys, transfer payment details, pay, track funds, back up) | 4.1 | 4-1 · h2 "วอลเล็ตต้องทำอะไรบ้าง" + own six-box SVG | taught |
| "Wallet" is a misnomer (keyring; money in the sheet) | 4.1 | 4-1 · same h2 | taught |
| John buys a cookie with the app; QR code; payment URI ct:…?amount=10; John checks and taps OK (Figure 2) | 4.1 | 4-1 · h2 "John จ่ายค่าคุกกี้ด้วยการสแกน" (numbered list) | taught (fig 2 told as the list) |
| Sidebar: QR codes ("Hello" sample) | 4.1 | 4-1 · same h2, QR code popover | brief (sample image not redrawn) |
| Sidebar: BIPs and BIP21 (bitcoin: URIs) | 4.1 | 4-1 · expander "ใน Bitcoin ใช้ URI แบบนี้จริง (BIP21)" | expander |
| Wallet selects a funded key, signs, emails; Lisa unchanged (Figure 3); three key pairs, many addresses good for privacy | 4.1 | 4-1 · h2 "หลังกด OK วอลเล็ตทำอะไรแทน John" + own SVG (balances ours) | taught |
| Wallets poll the sheet, update balance, notify (Figure 4) | 4.1 | 4-1 · h2 "เงินเข้าแล้วหรือยัง" | taught |
| Sidebar: unconfirmed transactions; balance waits for the sheet (Lisa may not approve, corruption, spam) | 4.1 | 4-1 · same h2 + popover | taught |
| 4.2 Backup feature: text file of all keys emailed (Figure 5); sidebar "Why back up?" | 4.2 | 4-2 · intro + h2 "รอบแรก: ส่งกุญแจทั้งหมดเข้าอีเมล" | taught |
| Problems: risk of theft; excessive backups for every new key | 4.2 | 4-2 · same h2 | taught |
| Three solutions (auto backup, pre-create 100, encrypt with password); pick 2 + 3 | 4.2 | 4-2 · same h2, numbered list | taught |
| Password-encrypted backup and restore (Figure 6) | 4.2 | 4-2 · h2 "รอบสอง: ล็อกไฟล์ด้วยรหัสผ่าน" + own SVG | taught |
| 4.2.1 Entropy: 64 chars = 6 bits, 8 chars = 48 bits = 48 coin flips; origin of the word | 4.2.1 | 4-2 · h2 "รหัสผ่านแข็งแค่ไหน วัดเป็นบิต" + popover | taught |
| 2,048-word dictionary: 4 words 44 bits, 5 words 55 bits | 4.2.1 | 4-2 · same h2 | taught |
| Entropy depends on attacker knowledge (second char known = 42 bits; unknown length = higher); brute force | 4.2.1 | 4-2 · h3 "entropy ขึ้นกับว่าคนเดารู้อะไร" | taught |
| Cherry-picking j0Hn4321; attack lists; 10^6 words × 10^5 variations ≈ 37 bits ≈ 1 day vs 48 bits ≈ 2,000 days (5.5 years) | 4.2.1 | 4-2 · h3 "คนเลือกเองไม่ใช่การสุ่ม" + own bar SVG | taught |
| 4.2.2 Four problems: more to secure, forgotten password (LastPass, KeePass), technology advances, randomness is hard | 4.2.2 | 4-2 · h2 "ล็อกด้วยรหัสผ่านแล้ว ยังมีปัญหาอะไร" | taught |
| 4.3 Seed idea; one paper backup (Figure 7); HD wallet as a tree | 4.3 | 4-3 · h2 "กุญแจทั้งวอลเล็ตงอกจากเลขสุ่มก้อนเดียว" | taught |
| Sidebars: BIP32, BIP44 | 4.3 | 4-3 · expander "ใน Bitcoin คือ BIP32 กับ BIP44" | expander |
| Rita's tree: master private key, two accounts, five + three leaves; upside-down tree (Figure 8) | 4.3 | 4-3 · h3 "ต้นไม้กุญแจของ Rita" + own tree SVG | taught |
| Sidebar: zero-based indexes; paths like m/1/0 | 4.3 | 4-3 · same h3 + index popover | taught |
| Three processes: seed (128 bits), master xprv, descendants (Figure 9) | 4.3 | 4-3 · h3 "สามขั้นสร้างต้นไม้" | taught (fig 9 folded into the two derivation SVGs) |
| xprv = private key + chain code (Figure 10); private key like old-type; leaves vs internal keys; chain code from right half; master xprv created differently | 4.3 | 4-3 · h2 "xprv: private key ที่มี chain code ติดมาด้วย" | taught |
| Seed 128 vs 256 bits; longer seed means more writing | 4.3 | 4-3 · same h3 "สามขั้น" | brief |
| 4.3.1 Master xprv: HMAC-SHA512 of seed, left = master private key, right = chain code (Figure 11); "CT seed" sidebar | 4.3.1 | 4-3 · h3 "master xprv: hash seed แล้วผ่าครึ่ง" + own SVG | taught |
| 4.3.2 Child xprv: parent public key + index + chain code into HMAC; left + parent private key mod 2^256; right = child chain code (Figure 12) | 4.3.2 | 4-3 · h3 "xprv ลูก" + own SVG + numbered list | taught |
| Why addition: hash inputs are the xpub; addition stops xpub holders deriving child private keys | 4.3.2 | 4-3 · h3 "ทำไมต้องบวก private key ของพ่อ" | taught |
| 4.4 Where were we (six duties, five done; Figure 13) | 4.4 | 4-3 · h2 "มาถึงไหนแล้ว" | brief (fig 13 not redrawn: same as the six-task SVG in 4-1) |
| 4.5 Back up the seed only; Rita's seed 16432a…819d; write once, lock away; typos still fatal; sidebar: key paths (BIP44) | 4.5 | 4-4 · h2 "จด seed ลงกระดาษ แต่ยังพิมพ์ผิดง่าย" + expander for paths | taught |
| 4.5.1 Mnemonic sentence (12 words, Rita's sentence); restore from words; sidebar BIP39; three steps (Figure 14) | 4.5.1 | 4-4 · h2 "seed เป็นคำภาษาอังกฤษ 12 คำ" + expander + own three-step SVG | taught |
| Skip note: 4.5.2-4.5.3 optional | 4.5.2 | 4-4 · paragraph after the three-step SVG | brief |
| 4.5.2 SHA256 checksum 4 bits (0111), 12 groups of 11 bits, BIP39 word list of 2,048; sentence means nothing; Rita stores the paper (Figure 15) | 4.5.2 | 4-4 · h2 "แปลงเลขสุ่มเป็นคำ" + own SVG | taught |
| 4.5.3 Seed from sentence: 2,048 HMAC-SHA512, first key "mnemonic", XOR outputs, 512-bit seed (Figure 16) | 4.5.3 | 4-4 · h2 "แปลงคำเป็น seed" + own SVG + XOR popover | taught |
| PBKDF2 and key stretching | 4.5.3 | 4-4 · same h2 + popovers | taught |
| Rita drops phone in the ocean; restore; checksum check by reversing (Figure 17); deposit vs depend vs depends; 1/16 weakness and why it is acceptable | 4.5.3 | 4-4 · h3 "มือถือจมทะเล" | taught |
| 4.6 Cafe web shop; xprv on web server (Figure 18); Mallory takes only that account; servers attract attacks | 4.6 | 4-5 · h2 "วาง xprv ไว้บนเว็บ เสี่ยงแค่ไหน" | taught |
| xpub = public key + chain code (Figure 19); one-way; M vs m; whole xpub tree, receive not spend (Figure 20) | 4.6 | 4-5 · h2 "xpub: สร้างแอดเดรสได้ แต่ใช้เงินไม่ได้" + own twin-tree SVG | taught |
| Xpub derivation: left half to public key, public key "addition" (Figures 21-22); addition mod 2^256 on the private side | 4.6 | 4-5 · h3 "บวกแบบ public key" + own SVG | taught |
| 4.7 Warning (skippable); Mallory steals m/1/1 (10 CT) + M/1; minus trick index 0, 1 (Figure 23); master xpub case | 4.7 | 4-5 · h2 "Mallory กับเครื่องหมายลบ" | taught |
| Hardened derivation m/1' (Figures 24-25); no xpub children; leaves must stay normal; protects M + m/1'/1, not M/1' + m/1'/1 | 4.7 | 4-5 · h2 "hardened: hash จาก private key ของพ่อ" + own SVG | taught |
| 4.8 / 4.8.1 Curve y² = x³ + 7 mod p, toy mod 11 (Figure 26); "curve? only dots" sidebar; secp256k1; G = (6,5); 5G | 4.8.1 | 4-6 · h2 "public key คือจุดบนเส้นโค้ง" + own point-plot SVG | taught |
| Point addition (6,5)+(2,2) = (7,8) via (7,3) (Figure 27); third point always exists; doubling slope 2, (3,10) → (3,1) (Figure 28); elliptic curve calculator sidebar | 4.8.1 | 4-6 · h3 "บวกจุด และคูณสองจุด" + expander for slope formula | taught (wrap-around line of fig 27 described, not drawn; fig 28 told in prose) |
| 5G by binary 101, three steps | 4.8.1 | 4-6 · h3 "คูณ 5G ด้วยเลขฐานสอง" | taught |
| 4.8.2 Why secure: ~256 steps forward, no point division, only trying keys | 4.8.2 | 4-6 · h2 "ทำไมย้อนกลับไม่ได้" | taught |
| 4.8.3 Xpub derivation proof c = p + h, C = Gh + Gp = Gc (Figures 29-30) | 4.8.3 | 4-6 · h2 "ทำไมบวก public key แล้ว xpub ใช้ได้" | taught (figs 29-30 told through the equation) |
| 4.8.4 Encoding: John's key, even/odd y, 02/03 prefix, 33 bytes (Figure 31); double root at (5,0) | 4.8.4 | 4-6 · h2 "ทำไม public key ยาว 33 ไบต์" + expander for (5,0) | taught |
| 4.9 Recap (HD tree, hardening, 12-24 words, M/1' on the web server) | 4.9 | 4-6 · h2 "ทวนทั้งบท" | taught |
| 4.9.1 Concept table unchanged (Table 1); release 4.0 (Table 2) | 4.9.1 | 4-6 · same h2, two tables | taught |
| 4.10.1 Warm up (URI; 10-char coin flips; password backup problems; three seed steps; xprv; xpub; hardened m/2/1/7'; M/2/1/7' from M/2/1) | 4.10.1 | 4-1 quiz (URI) · 4-2 quiz (coin flips, problems) · 4-4 quiz (three steps) · 4-3 quiz (xprv) · 4-5 quiz (xpub, both hardened items) | taught (all eight) |
| 4.10.2 Dig in (derive master xprv from master xpub + m/4/1; 0 BTC on m/4/1; better approach; employees with xpub; Anita and the shared xpub) | 4.10.2 | 4-5 quiz (m/4/1 with 0 BTC + better approach in the answer; employees) · 4-5 expander (Anita) | brief: the step-by-step "how would you calculate" item is folded into the m/4/1 quiz answer; Anita's answer is our reading of the hint |
| 4.11 Summary | 4.11 | 4-6 · h2 "สรุปทั้งบท" | taught (all eight points) |
| Decorative icons (u04 figures, "new" badge) | 4 | none | skipped: decorative pictures with no content of their own |

## Key points per section (our words) and where they land

**Opener / 4.1** (4-1)
- A wallet app does the manual work; it holds keys, not money → h2 วอลเล็ตต้องทำอะไรบ้าง.
- A payment URI in a QR code carries address and amount (BIP21 in Bitcoin) → h2 John จ่ายค่าคุกกี้.
- The wallet picks a funded key, signs, emails; Lisa sees nothing new → h2 หลังกด OK.
- Balances change only when the payment is in the sheet → h2 เงินเข้าแล้วหรือยัง.

**4.2-4.2.2** (4-2)
- Emailing plain keys risks theft and needs a backup per new key → h2 รอบแรก.
- Entropy in bits; depends on attacker knowledge and real randomness; 37 vs 48 bits → h2 รหัสผ่านแข็งแค่ไหน + h3s.
- Four leftover problems → h2 ล็อกด้วยรหัสผ่านแล้ว ยังมีปัญหาอะไร.

**4.3-4.4** (4-3)
- One seed, one backup forever; keys as a tree with index paths → h2 กุญแจทั้งวอลเล็ตงอก + h3 ต้นไม้ของ Rita.
- xprv = private key + chain code; master from HMAC-SHA512(seed) → h2 xprv + h3 master.
- Child = left half + parent private key; addition keeps xpub holders out → h3 xprv ลูก + h3 ทำไมต้องบวก.

**4.5-4.5.3** (4-4)
- Back up only the seed; hex is typo-prone → h2 จด seed ลงกระดาษ.
- 128 bits + 4-bit checksum → 12 × 11 bits → 12 words → h2 แปลงเลขสุ่มเป็นคำ.
- 2,048 rounds of HMAC-SHA512 + XOR (PBKDF2, key stretching) → h2 แปลงคำเป็น seed.
- Restore checks the checksum; 1 in 16 slip chance → h3 มือถือจมทะเล.

**4.6-4.7** (4-5)
- xpub makes addresses without private keys → h2 xpub.
- Public-side "addition" mirrors private-side addition → h3 บวกแบบ public key.
- Leaked child private key + parent xpub = parent private key (minus trick) → h2 Mallory.
- Hardened derivation hashes the parent private key; limits damage to one account → h2 hardened.

**4.8-4.11** (4-6)
- Public key = private key × G on y² = x³ + 7; add and double → h2 จุดบนเส้นโค้ง + h3s.
- No point division, so one-way → h2 ทำไมย้อนกลับไม่ได้.
- C = G(p + h) = Gc explains xpub derivation → h2 ทำไมบวก public key.
- 02/03 + x = 33 bytes → h2 ทำไม 33 ไบต์.
- Recap, tables, summary → h2 ทวนทั้งบท, สรุปทั้งบท.
