# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 1 "Introduction to Bitcoin"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-1.html, CC BY-NC-SA 4.0). It has no page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-1-1` (opener, 1.1, 1.2), `chapter-1-2` (1.3, 1.4), `chapter-1-3` (1.5, 1.6, 1.7). Reading time 8 / 8 / 10 min.
No code runs for this book (owner). Our own examples open with "สมมุติ"; every figure is redrawn.
Status: filled 2026-12-03 by the writer. 50 rows: 38 taught, 10 brief, 1 expander (ours), 1 skipped.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener (goal of the book, assumed knowledge) | 1 | 1-1 · intro paragraphs before the first h2 (plus who wrote the book, what grok means, licence) | taught |
| 1.1 What is Bitcoin? (digital cash, no trusted third party, fiat, exchanges) | 1.1 | 1-1 · h2 "Bitcoin คืออะไร" | taught |
| Sidebar: Bitcoin or bitcoin? (B vs b, BTC/XBT) | 1.1 | 1-1 · h2 "Bitcoin คืออะไร" paragraph 2 | taught |
| Exchange names (kraken, bitstamp, localbitcoins) | 1.1 | 1-1 · h2 "Bitcoin คืออะไร" paragraph 3 | brief: named as the book's examples |
| No one controls Bitcoin, nodes, no sign-up (Figure 1) | 1.1 | 1-1 · h3 "ไม่มีใครเป็นเจ้าของ" | taught (fig 1 not redrawn: it pictures the actor list, the prose list carries it) |
| Permissionless + sidebar "Bitcoin doesn't care" | 1.1 | 1-1 · h3 "ไม่มีใครเป็นเจ้าของ" | taught |
| Ecosystem participants (7 groups) | 1.1 | 1-1 · list under h3 "ไม่มีใครเป็นเจ้าของ" | taught |
| The network's job; run your own node | 1.1 | 1-1 · h3 "เครือข่ายทำงานอะไร" | taught |
| 1.2 The big picture (Figure 2, four steps; Alice does not send coins) | 1.2 | 1-1 · h2 "ภาพใหญ่: Alice จ่าย Bob 1 BTC" + own four-step SVG | taught |
| Note: Figure 2 returns at the start of chapters 2-8 | 1.2 | 1-1 · h2 "ภาพใหญ่" paragraph 1 | brief |
| Sidebar: I thought Bitcoin was anonymous! | 1.2 | 1-1 · h2 "ภาพใหญ่" paragraph 1 | brief: one sentence, as in the book |
| 1.2.1 Step 1: Transactions (amount, address, signature; Figure 3) | 1.2.1 | 1-1 · h3 "ขั้นที่ 1: ธุรกรรม" | taught (fig 3 folded into the four-step SVG) |
| Sidebars: Transaction, Digital signatures; private key | 1.2.1 | 1-1 · same h3 + popovers (ch.2/5/9 pointers) | taught |
| 1.2.2 Step 2: The Bitcoin network (two checks, relay, peers; Figure 4) | 1.2.2 | 1-1 · h3 "ขั้นที่ 2" | taught (fig 4 folded into the four-step SVG) |
| Sidebar: Invalid transactions | 1.2.2 | 1-1 · h3 "ขั้นที่ 2" | taught |
| 1.2.3 Step 3: The blockchain; ordering problem (Figure 5) | 1.2.3 | 1-1 · h3 "ขั้นที่ 3" + own X/Y SVG | taught |
| Leader and block (Figure 6) | 1.2.3 | 1-1 · h3 "ขั้นที่ 3" | taught (fig 6 described in prose) |
| Sidebars: The blockchain (name), append-only | 1.2.3 | 1-1 · h3 "ขั้นที่ 3" + blockchain popover | taught |
| Rewards, hard problem, miners | 1.2.3 | 1-1 · h3 "ขั้นที่ 3" last two paragraphs (who leads, cost, reward, miner) | taught |
| 1.2.4 Step 4: Wallets (Figure 7, notify) | 1.2.4 | 1-1 · h3 "ขั้นที่ 4: วอลเล็ต" | taught (fig 7 described in prose) |
| Sidebar: Wallet duties; keys make addresses and signatures | 1.2.4 | 1-1 · h3 "ขั้นที่ 4" last paragraph | taught |
| 1.3 Problems with money today (intro) | 1.3 | 1-2 · h2 "ปัญหาของเงินทุกวันนี้" | brief: one-line section intro |
| 1.3.1 Segregation (38%, three causes) | 1.3.1 | 1-2 · h3 "1. คนไม่มีบัญชีธนาคารถูกกันออก" | taught |
| 1.3.2 Privacy issues (trace/censor/freeze/seize, elections, WikiLeaks 2010, Cyprus 2013, cash, Sweden) | 1.3.2 | 1-2 · h3 "2. ความเป็นส่วนตัว" | taught |
| 1.3.3 Inflation (Figure 8, Zimbabwe, hyperinflation, money supply, spiral) | 1.3.3 | 1-2 · h3 "3. เงินเฟ้อ" | taught (fig 8 replaced by our rice-plate example) |
| Table 1 Hyperinflations | 1.3.3 | 1-2 · own-words table | taught |
| Venezuela 2016-2018 figures | 1.3.3 | 1-2 · paragraph after table 1 | taught |
| 1.3.4 Borders (SEK to PHP) + Table 2 | 1.3.4 | 1-2 · h3 "4. โอนข้ามประเทศแพง" + table | taught |
| Fiat works fine within one country | 1.3.4 | 1-2 · last paragraph of h3 4 | taught |
| "Problems" / "Problems fixed" checklist sidebars | 1.3-1.4 | 1-2 · own problem-to-fix SVG as recap after h3 "ไร้พรมแดน" | taught |
| 1.4 The Bitcoin approach (intro) | 1.4 | 1-2 · h2 "ทางของ Bitcoin" | brief: one-line section intro |
| 1.4.1 Decentralized (Fed, equal nodes, centralized examples; Figure 9) | 1.4.1 | 1-2 · h3 "กระจายศูนย์" + own centralized/decentralized SVG | taught |
| Permissionless again; rules need broad consensus; 21 million | 1.4.1 | 1-2 · h3 "กระจายศูนย์" last two paragraphs | taught |
| 1.4.2 Limited supply (1/21M, 2140, 17M, 4%, halving; Figure 10) | 1.4.2 | 1-2 · h3 "จำนวนจำกัด" + supply curve SVG computed from the halving rule | taught |
| Why halving converges to 21M | 1.4.2 | 1-2 · expander "เกร็ด: ทำไม ลดลงครึ่งทุกสี่ปี ถึงไปจบที่ 21 ล้าน" | expander (ours, not in the book's ch.1; the 210,000-block halving is protocol fact, the book details rewards in ch.7) |
| 1.4.3 Borderless (Figure 11, ~60 min, irreversible) | 1.4.3 | 1-2 · h3 "ไร้พรมแดน" | taught (fig 11 not redrawn: a globe with arrows, prose carries it) |
| 1.5 How is Bitcoin used? (intro) | 1.5 | 1-3 · h2 "ใช้ Bitcoin ทำอะไรได้บ้าง" | brief |
| 1.5.1 Savings | 1.5.1 | 1-3 · h3 "เก็บออม" | taught |
| 1.5.2 Cross-border payments (Figure 12; exchanges as bridges) | 1.5.2 | 1-3 · h3 "ส่งเงินข้ามประเทศ" + own remittance SVG | taught |
| 1.5.3 Shopping | 1.5.3 | 1-3 · h3 "ซื้อของ" | taught |
| 1.5.4 Speculation (Figure 13, 2013 and 2017 bubbles, volatility vs non-inflationary) | 1.5.4 | 1-3 · h3 "เก็งกำไร" | taught (fig 13 price chart not redrawn: no price data to draw it honestly; the numbers are in the prose) |
| 1.5.5 Noncurrency uses: Ownership (chassis number, public keys) | 1.5.5 | 1-3 · h3 "ใช้ทำอย่างอื่นที่ไม่ใช่เงิน" | taught |
| 1.5.5 Proof of existence (hash, anchor) | 1.5.5 | 1-3 · same h3 + our song example | taught |
| 1.5.6 How is Bitcoin valued? (exchanges, supply/demand, Venezuela) | 1.5.6 | 1-3 · h2 "ราคาของ bitcoin มาจากไหน" | taught |
| 1.5.7 When not to use: Tiny payments + Table 3 + Lightning, satoshi | 1.5.7 | 1-3 · h2 "ตอนไหนที่ยังไม่ควรใช้" h3 "จ่ายเงินจิ๋ว" + table | taught |
| 1.5.7 Instant payments (20 min, double spend, pay-per-view) | 1.5.7 | 1-3 · h3 "จ่ายแล้วต้องจบทันที" (+ note on 20 vs 60 min) | taught |
| 1.5.7 Savings you can't afford to lose (six risks; sidebar Bitcoin security) | 1.5.7 | 1-3 · h3 "ความเสี่ยงที่ต้องรู้ก่อนเอาเงินก้อนใหญ่มาใส่" | taught |
| 1.6 Other cryptocurrencies (alt-coins, market cap, Table 4, scams) | 1.6 | 1-3 · h2 "เหรียญอื่นที่ไม่ใช่ Bitcoin" + table | taught (coin logos replaced by names) |
| Wowcoin / Wownet, network effect (Figure 14) | 1.6 | 1-3 · h3 "ทำเหรียญเองง่าย ให้คนมาใช้ยาก" + own pairs SVG | taught |
| 1.7 Summary | 1.7 | 1-3 · h2 "สรุปทั้งบท" (four bullets) | brief: restates the three episodes |
| Decorative icons (u01 figures without captions, vault icon) | 1.3-1.5 | none | skipped: decorative pictures with no content of their own |

## Key points per section (our words) and where they land

**Opener / 1.1** (1-1)
- Bitcoin is digital cash moved between people without a trusted third party → h2 Bitcoin คืออะไร.
- Bitcoin (system) vs bitcoin (unit), BTC → same h2.
- No owner; thousands of nodes; no sign-up; permissionless; everyone equal → h3 ไม่มีใครเป็นเจ้าของ.
- The network's three jobs; run a node to avoid trusting others → h3 เครือข่ายทำงานอะไร.

**1.2** (1-1)
- Four steps: sign and send, verify and relay, add to blockchain, notify wallets → four-step SVG + h3s.
- Alice asks the network to edit a shared ledger; she does not send coins → bold line under the SVG.
- The ordering problem needs a leader who sends blocks; reward vs hard problem → h3 ขั้นที่ 3.
- The wallet manages keys; address and signatures come from the private key → h3 ขั้นที่ 4.

**1.3** (1-2)
- Unbanked people are shut out (cost, documents, denial) → h3 1.
- Electronic money lets states trace, censor, freeze, seize; cash escapes this → h3 2.
- Inflation; hyperinflation comes from fast money-supply growth and spirals → h3 3.
- Cross-border transfers cost 4.9-16.3%; domestic money works → h3 4.

**1.4** (1-2)
- Decentralization removes the point of control; rule changes need consensus → h3 กระจายศูนย์.
- Max 21M, supply growth halves every four years, stops around 2140 → h3 จำนวนจำกัด.
- Borderless: same next door or abroad; about 60 min; irreversible → h3 ไร้พรมแดน.

**1.5-1.7** (1-3)
- Your keys are your money; savings on paper → h3 เก็บออม.
- Bitcoin as a cheaper remittance rail; exchanges are bridges → h3 ส่งเงินข้ามประเทศ.
- No card data handed to merchants → h3 ซื้อของ.
- Price swings come from speculation; the author expects stabilization → h3 เก็งกำไร.
- Data in payments: ownership transfer, proof of existence → h3 ใช้ทำอย่างอื่น.
- Price is set by exchanges and differs by market → h3 ราคามาจากไหน.
- Not for tiny payments (fee by bytes), instant payments (confirmation, double spend), or money you cannot lose → h2 ตอนไหนที่ยังไม่ควรใช้.
- Alt-coins, market cap, network effect → h2 เหรียญอื่น.
