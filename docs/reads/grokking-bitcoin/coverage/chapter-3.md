# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 3 "Addresses"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-3.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-3-1` (opener, 3.1, 3.2, 3.2.1), `chapter-3-2` (3.3-3.3.2), `chapter-3-3` (3.4, 3.4.1, 3.4.2 encoding and base58), `chapter-3-4` (3.4.2 decoding and checksum safety, 3.5-3.8). Reading time 4 / 4 / 5 / 5 min.
No code runs for this book (owner). Public keys, hashes, PKHs and addresses are quoted from the book, never computed by us. Our own examples open with "สมมุติ"; every figure is redrawn.
Status: filled 2026-12-03 by the writer. 37 rows: 31 taught, 4 brief, 1 expander, 1 skipped.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener (names become PKHs; typo burns money; addresses like email addresses; Figure 1) | 3 | 3-1 · intro paragraphs | taught (fig 1 not redrawn; the whole-chain figure in 3-4 covers it) |
| 3.1 Acme Insurances gets the sheet; Chloe's habits (Figure 2); coworkers see each other's balances; demand a fix | 3.1 | 3-1 · h2 "ตารางที่ใครก็เปิดดูได้" | taught |
| 3.2 Lisa tired of the name table; names replaced by public keys (Figure 3) | 3.2 | 3-1 · h2 "เปลี่ยนชื่อเป็น public key" + own before/after SVG (rows ours) | taught |
| Acme sees only public keys; Lisa deletes the table; payments must use public keys | 3.2 | 3-1 · same h2 | taught |
| Email parts (amount, sender key, recipient key, signature; Figure 4) | 3.2 | 3-1 · same h2, list | taught |
| Pseudonymous payments | 3.2 | 3-1 · same h2 + term popover | taught |
| 3.2.1 Faiza's 100 CT welcome gift; key pair; key goes to the payer, not Lisa (Figure 5) | 3.2.1 | 3-1 · h2 "Faiza รับเงินต้อนรับ 100 CT" + own flow SVG with the book's keys | taught |
| Lisa verifies signature and balance; ignores unknown recipient | 3.2.1 | 3-1 · same h2 | taught |
| Sidebar: Lisa in Bitcoin = miner | 3.2.1 | 3-1 · same h2 | brief (one sentence) |
| Summary of three changes; privacy improved, Lisa's work simpler | 3.2.1 | 3-1 · same h2 | brief |
| Email From field reveals sender; email stands in for p2p network (ch.8) | 3.2.1 | 3-1 · expander "แล้วอีเมลไม่บอกหรือว่าใครส่ง" | expander |
| Think-about question: Acme learns one name, sees all that person's payments | 3.2.1 | 3-1 · last paragraph + quiz 2 | taught |
| 3.3 Shortening: "John" 4 bytes vs 33-byte key; download and disk | 3.3 | 3-2 · intro | taught |
| 3.3.1 Hash the key with SHA256 then RIPEMD160 = PKH (Figure 6); also protects against key-derivation flaw | 3.3.1 | 3-2 · h2 "ย่อ public key ด้วย hash สองชั้น" + own SVG | taught (key-derivation protection explained with a "สมมุติ" case: public key hidden until first spend) |
| Sidebar: p2pkh | 3.3.1 | 3-2 · h3 "John ซื้อคุกกี้แบบใหม่" last paragraph + popover | taught |
| John buys a cookie: recipient PKH, sender still a public key, Lisa computes PKH (Figure 7) | 3.3.1 | 3-2 · same h3, numbered list | taught (fig 7 replaced by the two-point list) |
| 3.3.2 RIPEMD160 for shortness; SHA256 vs RIPEMD160 sample outputs; trade-off | 3.3.2 | 3-2 · h2 "ทำไมต้องสองตัว" + code block | taught |
| Why two: unknown, Satoshi gone; pre-image resistance survives one break (2^255) | 3.3.2 | 3-2 · h3 "ข้อดี" | taught |
| Small output set weakens chain (100 outputs, ~50 tries); flaw unlikely; no collision found | 3.3.2 | 3-2 · h3 "ข้อเสีย" | taught |
| Different makers (European university, NSA) | 3.3.2 | 3-2 · same h3 last paragraph | taught |
| Sidebar: Has privacy improved? No (one-to-one) | 3.3.2 | 3-2 · h3 "ความเป็นส่วนตัวดีขึ้นไหม" | taught |
| 3.4 Lisa accepts any recipient; John's typo c→d; 10 CT burned (Figure 8) | 3.4 | 3-3 · opening + h2 "พิมพ์ผิดตัวเดียว เงินหายถาวร" | taught (fig 8 told in prose with the book's PKHs) |
| Sidebar: Any recipient goes; errors can happen anywhere; Lisa never errs (joke) | 3.4 | 3-3 · same h2 | taught |
| 3.4.1 Where were we (ch.1 diagram; address = PKH for humans; Figure 9) | 3.4.1 | 3-3 · h2 "แอดเดรส: PKH ฉบับที่คนใช้" | brief (fig 9 not redrawn: same big picture as ch.1) |
| 3.4.2 Address = encoded PKH, two-way; same as common Bitcoin address; Faiza wants to pay John 20 CT; 19g6oo8f…gCenRBPD (Figures 10-12) | 3.4.2 | 3-3 · same h2 | taught (figs 10-12 folded into the encoding SVG and the 3-4 decoding SVG) |
| Sidebar: Who uses addresses (users only, Lisa never) | 3.4.2 | 3-4 · h2 "แปลงแอดเดรสกลับ" paragraph "ฝั่ง Lisa" | taught |
| Base58check encoding: version byte 0, double SHA256 checksum 4 bytes, 25 bytes (Figure 13) | 3.4.2 | 3-3 · h2 "base58check ทำอะไรกับ PKH" + own three-step SVG | taught |
| Compact encoding: hex 4 bits; base64 alphabet, 6 bits; look-alikes and + /; base58 alphabet | 3.4.2 | 3-3 · h3 "ทำไมต้อง 58 ตัวอักษร" | taught |
| Base58 by repeated division, lookup, leading-zero 1s, reverse; all addresses start with 1 (Figure 14); base-3 example 17 = 122; decoding left as exercise; skip note | 3.4.2 | 3-3 · h3 "เขียนเป็นฐาน 58 ด้วยการหารซ้ำ" + own base-3 SVG | taught (fig 14's step-by-step division of John's 25 bytes not reproduced: values only in the image) |
| Base58check decoding: decode, strip, recompute, compare; Faiza stops on mismatch (Figure 15) | 3.4.2 | 3-4 · h2 "แปลงแอดเดรสกลับ แล้วเทียบ checksum" + own SVG + list | taught |
| Checksum safety 2^32 ≈ 4.3 billion | 3.4.2 | 3-4 · same h2 last paragraph | taught |
| 3.5 Back to privacy: forensics sidebar; cafe spotted by 10 CT payments; Faiza tells Acme; letter to John; unique addresses per payment | 3.5 | 3-4 · h2 "ความเป็นส่วนตัว รอบสอง" | taught |
| 3.6 Recap (whole chain RNG → address), 3.6.1 concept table unchanged, release 3.0 (Table 2), toolbox | 3.6 | 3-4 · h2 "ทวนเส้นทางทั้งหมด" + own chain SVG + table | taught |
| 3.7.1 Warm up (why shorter; reversible; who decodes; base58 of 0047; what makes it safe) | 3.7.1 | 3-2 quiz (why shorter folded into intro) · 3-3 quiz (reversible) · 3-4 quiz (who decodes, what makes safe) | brief: "base58 of 0047" replaced by our base-3 quiz (7 → 21) in 3-3, kept as base-3 to stay with the base-3 example (0047 is workable by the chapter's own method: 12E); "why shorter" taught in prose, not a quiz |
| 3.7.2 Dig in (two addresses 5+8; addresses from sheet; public keys from sheet; unique addresses and Acme; key-derivation flaw; RIPEMD160 flaw) | 3.7.2 | 3-2 quiz (both flaws) · 3-4 quiz (5+8, addresses/public keys, unique addresses) | taught (all six; paying from several addresses now also in 3-4 prose under "ความเป็นส่วนตัว รอบสอง") |
| 3.8 Summary | 3.8 | 3-4 · h2 "สรุปทั้งบท" | taught (all five points) |
| Decorative icons (u03 figures, "new" badges) | 3 | none | skipped: decorative pictures with no content of their own |

## Key points per section (our words) and where they land

**Opener / 3.1 / 3.2 / 3.2.1** (3-1)
- Anyone holding the sheet reads everyone's habits → h2 ตารางที่ใครก็เปิดดูได้.
- Public keys replace names; payments become pseudonymous → h2 เปลี่ยนชื่อเป็น public key.
- Recipient gives the key to the payer; Lisa checks signature + balance only → h2 Faiza.
- One identified key exposes all its payments → last paragraph + quiz.

**3.3-3.3.2** (3-2)
- PKH = RIPEMD160(SHA256(public key)), 20 bytes → h2 ย่อ public key.
- Sender stays a public key; Lisa hashes it herself → h3 John ซื้อคุกกี้แบบใหม่.
- Two hashes: pre-image safety survives one break; small output set in either weakens all → h3 ข้อดี / ข้อเสีย.
- PKH gives no extra privacy → h3 ความเป็นส่วนตัวดีขึ้นไหม.

**3.4-3.4.2 encoding** (3-3)
- Lisa accepts any recipient, so a typo burns money → h2 พิมพ์ผิดตัวเดียว.
- Address = PKH for humans, reversible, Lisa never sees it → h2 แอดเดรส.
- Version 0 + PKH + 4-byte double-SHA256 checksum, then base58 → h2 base58check.
- 58 characters: drop look-alikes and + /; repeated division; addresses start with 1 → h3s.

**3.4.2 decoding / 3.5-3.8** (3-4)
- Decode, recompute checksum, compare; mismatch means stop; 1 in 4.3 billion slips → h2 แปลงแอดเดรสกลับ.
- Amounts and questions still leak identity; use a new address per payment → h2 ความเป็นส่วนตัว รอบสอง.
- Random number → private key → public key → PKH → address; release 3.0 → h2 ทวนเส้นทาง.
