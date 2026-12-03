# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 2 "Cryptographic hash functions and digital signatures"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-2.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-2-1` (opener, 2.1, 2.2, 2.2.1, 2.2.2), `chapter-2-2` (2.2.3-2.2.7), `chapter-2-3` (2.3-2.3.4), `chapter-2-4` (2.3.5-2.6). Reading time 8 / 5 / 6 / 8 min.
No code runs for this book (owner). Hash, key and signature values are quoted from the book, never computed by us. Our own examples open with "สมมุติ"; every figure is redrawn.
Status: filled 2026-12-03 by the writer, updated by the panel fixer. 54 rows: 45 taught, 5 brief, 3 expander, 1 skipped.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener (story runs to ch.8; hashes; imposter; Figure 1) | 2 | 2-1 · intro paragraphs | taught (fig 1, digital signatures in Bitcoin, not redrawn; covered by the 2-3/2-4 diagrams) |
| 2.1 The cookie token spreadsheet (From/To/CT, Lisa read-only for others, trust; Figure 2) | 2.1 | 2-1 · h2 "ตารางเหรียญคุกกี้ของ Lisa" | taught |
| Alice buys a cookie: balance 100 - 30 = 70 (Figures 3-4) | 2.1 | 2-1 · h3 "Alice ซื้อคุกกี้" + own table (rows ours, totals the book's) | taught |
| Sidebar: Bitcoin, the currency (pizza 10,000 BTC) | 2.1 | 2-1 · expander "พิซซ่า 10,000 BTC" | expander |
| Sidebar: Earn them (salary); buying CT for dollars | 2.1 | 2-1 · h3 "Alice ซื้อคุกกี้" last paragraph | taught |
| Append-only promise | 2.1 | 2-1 · same paragraph | taught |
| Reward 7,200 CT/day, first row is a reward (Figure 5) | 2.1 | 2-1 · h3 "เงินใหม่มาจากไหน" | taught |
| Halving every four years, approaches 21M; ch.7 for reward near 0 | 2.1 | 2-1 · same h3 (with our sum 7,200 × 1,461) | taught |
| Sidebar: Money supply curve (nodes rewarded like Lisa) | 2.1 | 2-1 · same h3, paragraph 3 | taught (curve not redrawn: ch.1-2 already has the supply curve) |
| Why 7,200 (50 BTC × 144 blocks) | 2.1 | 2-1 · expander "ทำไมต้อง 7,200 พอดี" | expander (ours, protocol fact, not in the book) |
| Lisa = miner; Table 1 concept table and how it evolves | 2.1 | 2-1 · h3 "ตารางเทียบที่จะตามเราไปทั้งเล่ม" + table | taught |
| Table 2 Release notes 1.0; made-up system disclaimer | 2.1 | 2-1 · same h3 last paragraph | taught |
| 2.2 Cryptographic hashes (atom analogy, fingerprint, cat picture; Figure 6) | 2.2 | 2-1 · h2 "Hash: ลายนิ้วมือของข้อมูล" + own SVG | taught |
| Sidebar: Bits? Bytes? Hex? | 2.2 | 2-1 · h3 "บิต ไบต์ และเลขฐานสิบหก" | taught |
| 256 bits = 32 bytes; SHA256 name; most used | 2.2 | 2-1 · same h3 | taught |
| Meaning of "hash", one-way, modified cat (Figure 7, two hashes) | 2.2 | 2-1 · h3 "แก้นิดเดียว hash เปลี่ยนหมด" | taught |
| 2.2.1 Why useful: integrity check (Figures 8-9) | 2.2.1 | 2-1 · h2 "เอา hash ไปใช้ทำอะไร" (three-step list) | taught (figs 8-9 replaced by the numbered list) |
| Sidebar: How sure? | 2.2.1 | 2-1 · same h2 paragraph 3 | taught |
| Bitcoin hashes payment history about every 10 min | 2.2.1 | 2-1 · same h2 last paragraph | taught |
| 2.2.2 How does it work: modulo sidebar | 2.2.2 | 2-1 · h2 "ลองทำ hash function ของเล่นเอง" | taught |
| Toy hash a1 02 12 6b c6 7d = 99 (Figure 10) | 2.2.2 | 2-1 · same h2 + own SVG with running sums | taught |
| Only 256 outputs, not cryptographic | 2.2.2 | 2-1 · same h2 last paragraph | taught |
| 2.2.3 Pre-image, hash, digest | 2.2.3 | 2-2 · h2 "สี่ข้อที่ hash function ตัวจริงต้องมี" | taught |
| Four properties (Figure 11 Hello! / Hello) | 2.2.3 | 2-2 · same h2, numbered list | taught |
| Collision / pre-image / second-pre-image resistance (Figure 12) | 2.2.3 | 2-2 · own three-box SVG + list | taught |
| 2.2.4 Illustration of "hard" (Hello! hash, Table 3 tries) | 2.2.4 | 2-2 · h2 "\"ยาก\" ในที่นี้ยากแค่ไหน" + table | taught |
| 60 M hashes/s, 2^255 tries, 3 × 10^61 years, trillion computers 3 × 10^49 | 2.2.4 | 2-2 · same h2 | taught |
| Sidebar: How big is 2^256 (atoms) | 2.2.4 | 2-2 · same h2 | taught |
| Security of Bitcoin rests on the three resistances | 2.2.4 | 2-2 · same h2 last paragraph | taught |
| 2.2.5 Sidebar: Double SHA256 | 2.2.5 | 2-2 · h2 "hash function ที่เจอบ่อย" last paragraph | taught |
| Table 4 (SHA256, SHA512, RIPEMD160, SHA-1, MD5); one collision = insecure | 2.2.5 | 2-2 · same h2 + table | taught |
| 2.2.6 Recap; toolbox (shredder, paper strips) | 2.2.6 | 2-2 · h2 "ใส่เครื่องมือชิ้นแรกลงกล่อง" | brief: recap paragraph cut (panel); shredder kept as a prose analogy, not drawn |
| 2.2.7 Exercises (bits/bytes, "hash me", 061a, "cat", toy hash properties, cat attacker) | 2.2.7 | 2-1 quiz (061a, hash me) · 2-2 quiz (bits/bytes, toy hash, cat attacker, "cat") | taught (all six as quiz items with answers) |
| 2.3 Digital signatures (handwritten vs tied to a private key) | 2.3 | 2-3 · h2 "ลายเซ็นดิจิทัลคืออะไร" | taught |
| 2.3.1 Typical use: cat picture to Fred, three phases (Figure 13) | 2.3.1 | 2-3 · h2 "ส่งรูปแมวให้ Fred" + own three-phase SVG | taught (plus our note on why the public key is handed over in person) |
| 2.3.2 Improving cookie token security (Mallory as Anne; Figures 14-15) | 2.3.2 | 2-3 · opening paragraph + h2 "Lisa เปลี่ยนกติกา" | taught |
| Sidebar: Key pair reuse | 2.3.2 | 2-3 · same h2 last paragraph | taught |
| 2.3.3 John generates a key pair (RNG, 256-bit, derivation; Figure 16) | 2.3.3 | 2-3 · h2 "John สร้างคู่กุญแจ" + own SVG | taught |
| One-way derivation; 32 vs 33 bytes; ch.4 | 2.3.3 | 2-3 · same h2 | taught |
| Two ways to use the key pair (Figure 17, browser padlock) | 2.3.3 | 2-3 · h3 "ใช้คู่กุญแจได้สองทาง" + own two-side SVG | taught |
| 2.3.4 Recap of key pairs | 2.3.4 | 2-3 · h2 "ทวนเรื่องคู่กุญแจ" | brief: one bold line |
| 2.3.5 Where were we? (ch.1 Alice signs; Figure 18) | 2.3.5 | 2-4 · h2 "ตรงกับบทที่ 1: Alice เซ็นธุรกรรม" | brief (fig 18 not redrawn: same big picture as ch.1) |
| 2.3.6 John signs (hash then encrypt; signature; Mallory variant; Figure 19) | 2.3.6 | 2-4 · h2 "John เซ็นการจ่ายเงิน" + own SVG | taught |
| Sidebar: Signatures in Bitcoin (not the only way) | 2.3.6 | 2-4 · same h2 last paragraph | brief (dated "2019"; "other ways" half dropped) |
| 2.3.7 Lisa verifies (A, B, C; Figure 20; same scheme; Figure 21) | 2.3.7 | 2-4 · h2 "Lisa ตรวจลายเซ็น" + own SVG | taught |
| ECDSA is not literal encryption | 2.3.7 | 2-4 · expander "ลายเซ็นของ Bitcoin เข้ารหัส hash จริงไหม" | expander (ours, flagged as outside the chapter) |
| 2.3.8 Private key security: Melissa theft story (Figure 22), Lisa refuses, John2 | 2.3.8 | 2-4 · h2 "ใครได้ private key ไป ก็ได้เงินไป" | taught |
| Sidebar: You are responsible; security shifted to keys; cleartext vs encrypted file; 50 CT vs cafe 10,000 CT | 2.3.8 | 2-4 · h3 "ความปลอดภัยย้ายไปอยู่ที่กุญแจ" | taught |
| Trade-offs: bank box vs phone; online/offline, cleartext/encrypted, whole/split (Figure 23); rule of thumb | 2.3.8 | 2-4 · h3 "ปลอดภัย กับ สะดวก ต้องเลือก" + own SVG + list | taught |
| 2.4 Recap, Table 5 (Email to Lisa), Table 6 release 2.0, Lisa could still cheat, toolbox | 2.4 | 2-4 · h2 "ระบบเหรียญคุกกี้รุ่น 2.0" | taught (Table 5 redrawn with the new row highlighted, then release note 2.0) |
| 2.5.1 Warm up (supply, Lisa over-reward, private key creation, signing key, why hash, what Mallory needs) | 2.5.1 | 2-1 quiz (supply) · 2-3 quiz (key creation) · 2-4 quiz (signing key, why hash, Mallory, Lisa over-reward) | taught (all six) |
| 2.5.2 Dig in (secret message to you; Laura signs for Fred) | 2.5.2 | 2-3 quiz (secret message) · 2-4 quiz (Laura) | taught |
| 2.6 Summary | 2.6 | 2-4 · h2 "สรุปทั้งบท" | brief: two bullets (the rest is revisited by the quizzes) |
| Decorative icons (u02 figures, "new" badges) | 2 | none | skipped: decorative pictures with no content of their own; toolbox icons are named in prose |

## Key points per section (our words) and where they land

**Opener / 2.1** (2-1)
- Money is rows in a shared sheet only Lisa writes; balance = received minus sent → h3 Alice ซื้อคุกกี้.
- New money only comes from Lisa's daily reward, which halves, capping at 21M → h3 เงินใหม่มาจากไหน.
- Concept table and release notes frame the whole book → h3 ตารางเทียบ.

**2.2-2.2.2** (2-1)
- A hash is a fixed-size fingerprint of any data; tiny change, totally different hash; one way → h2 Hash.
- bit, byte, hex; SHA256 = 256 bits = 32 bytes → h3 บิต ไบต์.
- Compare hashes to detect changes → h2 เอา hash ไปใช้ทำอะไร.
- Toy hash by adding bytes mod 256 gives 99, but has only 256 outputs → h2 ลองทำ hash ของเล่น.

**2.2.3-2.2.7** (2-2)
- Four properties; the fourth (only brute force) is what makes it cryptographic → h2 สี่ข้อ.
- Collision, pre-image, second-pre-image: what you hold vs what you must find → three-box SVG.
- "Hard" = 3 × 10^61 years; Bitcoin's security rests on it → h2 ยากแค่ไหน.
- One collision makes a hash insecure (SHA-1, MD5); Bitcoin uses double SHA256 → h2 hash function ที่เจอบ่อย.

**2.3-2.3.4** (2-3)
- Signatures tie a message to a private key, which stops imposters → opening + h2 Lisa เปลี่ยนกติกา.
- Three phases: prepare (once), sign, verify → h2 Fred.
- Private key = random 256-bit number; public key derived one way; 32 vs 33 bytes → h2 John สร้างคู่กุญแจ.
- Private-locks/public-unlocks is the base of signatures; the other direction is for secrets and unused by Bitcoin → h3 สองทาง.

**2.3.5-2.6** (2-4)
- Signature = hash of the message encrypted with the private key; valid only for that message → h2 John เซ็น.
- Verify = decrypt with public key, hash the message, compare; same scheme needed → h2 Lisa ตรวจ.
- Whoever holds the private key controls the money; no one reverses it → h2 ใครได้ private key ไป.
- More protection against theft = more risk of losing the key yourself → h3 ปลอดภัย กับ สะดวก.
- Release 2.0; email to Lisa ≈ transaction; Lisa can still cheat → h2 รุ่น 2.0.
