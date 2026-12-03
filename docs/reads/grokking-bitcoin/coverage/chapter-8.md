# Coverage map · Grokking Bitcoin (Kalle Rosenbaum, Manning 2019) · Chapter 8 "Peer-to-peer network"

Source: the author's open HTML (rosenbaum.se/book/grokking-bitcoin-8.html, CC BY-NC-SA 4.0). No page numbers, so places are given by section number. Titles only, no book text.
Episodes: `chapter-8-1` (opener, 8.1-8.3), `chapter-8-2` (8.4-8.4.3), `chapter-8-3` (8.4.4-8.5.1), `chapter-8-4` (8.6-8.7.2), `chapter-8-5` (8.7.3-8.11). Reading time 4 / 4 / 4 / 5 / 6 min.
No code runs for this book (owner). Commands and outputs in 8-5 are quoted from the book and labelled as such, never run by us. No episode has a "สมมุติ" passage; quiz items not from 8.10 are marked as ours. Every figure is redrawn; the 8-5 block-batch figure is our own drawing built on Fig 35.
Status: filled 2026-12-03 by the writer.

| Item | Section | Where taught | Status |
|---|---|---|---|
| Chapter opener: shared folder is the elephant, wallets email miners, follow a tx, leave cookie tokens, bootstrapping (Fig 1) | 8 | 8-1 intro paragraph; leaving tokens in 8-3; bootstrapping in 8-4 intro | taught (fig 1 told in prose) |
| Luke the admin is a central authority (Fig 2); Acme forces him; blocks still censorable | 8.1 | 8-1 · h2 "Luke ผู้ดูแลโฟลเดอร์กลาง..." | taught |
| 1 MB block x 100 nodes = 100 MB, block propagation slow | 8.1 | 8-1 · same h2, last paragraph | taught |
| Peer-to-peer network, gossip analogy (Fig 3), relay | 8.2 | 8-1 · h2 "ให้ node คุยกันเองแบบปากต่อปาก" | taught |
| Cafe refuses to relay to Lisa, Tom relays, well-connected (Fig 4) | 8.2 | 8-1 · same h2 + own SVG | taught |
| Transactions over the network, wallets no longer know miners (Fig 5), recipient notified | 8.2 | 8-1 · h3 "วอลเล็ตไม่ต้องรู้จักนักขุดอีก" | taught |
| TCP sidebar (browser example) | 8.3 | 8-1 · h2 "สอง node ต่อสายกันยังไง", last paragraph | taught |
| IP address, port 8333, Lisa 142.12.233.96 (Fig 6); Port 8333 sidebar | 8.3 | 8-1 · same h2 | taught |
| Three-message OS setup, handed to node software (Fig 7) | 8.3 | 8-1 · same h2 + own SVG | taught |
| Common language = protocol (Fig 8); inv message (Fig 9); abstraction sidebar | 8.4 | 8-2 · h2 "node ต้องพูดภาษาเดียวกัน" | taught |
| Lightweight wallets use the same protocol (Fig 10) | 8.4.1 | 8-2 · h2 "John ส่งธุรกรรมให้ Tom" | taught |
| John's tx to Tom: inv, getdata, tx (Figs 11-12); why not send whole tx (bandwidth) | 8.4.1 | 8-2 · same h2 + own SVG | taught |
| Tom forwards (Figs 13-14); Lisa first, skips Tom; Qi silent but remembers; cafe getdata (Fig 15); Qi invs Rashid; Rashid invs cafe only | 8.4.2 | 8-2 · h2 "ธุรกรรมแพร่ต่อจาก Tom" + table | taught (figs told as table) |
| Cafe's lightweight wallet on its own trusted node (Fig 16) | 8.4.3 | 8-2 · h2 "วอลเล็ตของร้านรู้ว่า..." | taught |
| Bloom filter test before inv; getdata (Fig 17); 0-conf choice; cafe waits | 8.4.3 | 8-2 · same h2 | taught |
| Four miners; tx propagation replaces email; Rashid's block (Fig 18) | 8.4.4 | 8-3 · h2 "Rashid เจอบล็อก..." | taught |
| headers, getdata, block (Fig 19); BIP130 sidebar | 8.4.4 | 8-3 · same h2 + own SVG; BIP130 in expander | taught / expander |
| Qi and Tom cross headers; Lisa requests (Fig 20) | 8.4.4 | 8-3 · same h2, last paragraph | taught |
| Headers to wallets unconditionally; getdata merkleblock (Figs 21-22); three checks; 1 confirmation | 8.4.5 | 8-3 · h2 "วอลเล็ตแบบเบาได้แค่ header" + own SVG | taught |
| Cafe: trusted node, big sparse bloom filter (Fig 23); cookie handed over | 8.4.5 | 8-3 · h3 "วอลเล็ตของร้านใช้ bloom filter ใหญ่ได้" | taught |
| More confirmations (Fig 24) | 8.4.6 | 8-3 · h2 "confirmation เพิ่มทีละบล็อก" | taught |
| Leaving cookie tokens; Table 1; evolution (Fig 25) | 8.5 | 8-3 · h2 "ลาเหรียญคุกกี้" + table | taught (fig 25 not redrawn: a recap of chapters 2-8 already told in each chapter's recap) |
| Bitcoin at a glance (numbers as of writing) | 8.5.1 | 8-3 · h3 "Bitcoin ตอนที่เล่มเขียน" | taught (marked as 2019 numbers) |
| Where were we (Fig 26) | 8.6 | 8-4 · h2 "Selma อยากรัน full node..." first sentence | brief |
| Bootstrapping questions; Selma's four steps (Fig 27) | 8.7 | 8-4 · intro + same h2 list | taught |
| Bitcoin Core and alternatives; bitconcore.org / hacked site risk | 8.7.1 | 8-4 · h2 "ขั้นที่ 1..." | taught |
| SHA256SUMS.asc signed by Core key (Fig 28); getting the public key from several sources (Lisa analogy); fingerprint; three sources; key server; verify signature and hash (Fig 29) | 8.7.1 | 8-4 · same h2 + own SVG | taught |
| Peer address IP:port | 8.7.2 | 8-4 · h2 "ขั้นที่ 2: หา peer กลุ่มแรก" | taught |
| Three sources of initial peers (Fig 30); connect to several; DNS seeds; no port from DNS | 8.7.2 | 8-4 · same h2 | taught |
| Handshake: version fields (protocol 70012, user agent, height, services, my address), verack (Fig 31) | 8.7.2 | 8-4 · h3 "จับมือทักกันก่อน" + own SVG | taught |
| Two peers risky (three cases) (Fig 32); getaddr / addr (Fig 33); connectivity; 100 connections, 8 outbound; firewall | 8.7.2 | 8-4 · h3 "ขอที่อยู่ของเพื่อนของเพื่อน" | taught |
| Initial nodes sidebar (disconnect after addr) | 8.7.2 | 8-4 · expander "เลิกต่อกับ node กลุ่มแรก" | expander |
| Sync / IBD; genesis hardcoded; build UTXO set from block 0; two phases | 8.7.3 | 8-5 · h2 "ขั้นที่ 3: ตามบล็อกเชนให้ทัน" | taught |
| getheaders, 2,000 x 80 bytes, stop below 2,000 (Fig 34); simplified sidebar | 8.7.3 | 8-5 · h3 "โหลด header ก่อน ทีละ 2,000" + expander | taught / expander |
| Strongest branch, getdata from many peers (Fig 35); bigger batches sidebar (16); initial download sidebar (210 GB) | 8.7.3 | 8-5 · h3 "แล้วโหลดตัวบล็อกจากหลาย peer พร้อมกัน" + own SVG | taught |
| New block during sync via headers | 8.7.3 | 8-5 · same h3, last paragraph | taught |
| Verifying early blocks: skip signatures (Fig 36); still check double spends, rewards; 0.17.0 block 534292; configurable | 8.7.3 | 8-5 · h3 "ข้ามการตรวจลายเซ็นของบล็อกเก่า" | taught (block hash not quoted, height is enough) |
| Normal operation (Fig 37) | 8.7.4 | 8-5 · h2 "ขั้นที่ 4: ทำงานปกติ" | taught |
| Running your own node: requirements, general steps | 8.8 | 8-5 · h2 "รัน full node เองตามเล่ม" | brief |
| 8.8.1 Download 0.17.0 with wget | 8.8.1 | 8-5 · same h2 (version, "get the latest") | brief |
| 8.8.2 Verify: signature file listing, sha256sum, fingerprint three sources (Donna), gpg recv-keys, gen-key, sign-key, list-keys [full], verify, upgrade shortcut | 8.8.2 | 8-5 · same h2, first CodeBlock + two paragraphs | brief (commands quoted from the book; full SHA256SUMS listing, gen-key prompts and list-keys output skipped: long tool output, the point is told in prose) |
| 8.8.3 Unpack, five programs, daemon, bitcoind -daemon | 8.8.3 | 8-5 · same h2, second CodeBlock + paragraph | taught |
| 8.8.4 IBD time; getblockchaininfo blocks vs headers, initialblockdownload; stop; appendix A | 8.8.4 | 8-5 · same h2, last paragraph | taught (only the three fields the book points at; softfork fields skipped, the book does not discuss them here) |
| 8.9 Recap; 8.9.1 following a tx; 8.9.2 joining | 8.9-8.9.2 | 8-5 · h2 "ทวนทั้งบท" | taught |
| 8.9.3 Table 2 and release 8.0 (Table 3) | 8.9.3 | 8-5 · same h2 + table | taught (table kept to 8.0-6.0 rows the book shows) |
| 8.10.1 Warm up (eleven items) | 8.10.1 | 8-1 quiz (shared folder, relay) · 8-2 quiz (inv, bloom filter decision, pending-tx notification) · 8-3 quiz (headers always sent, big bloom filter) · 8-4 quiz (verify before start, peer sources) · 8-5 quiz (new blocks after sync) | taught 10 of 11; skipped: "which node owners to threaten to isolate Lisa" (needs the book's network picture u08-18, which we would have to redraw for one question; the idea is covered by 8-1 quiz 3) |
| 8.10.2 Dig in (two items) | 8.10.2 | 8-2 quiz (Qi with TXID1/TXID2) · 8-5 quiz (18-minute outage) | taught (both) |
| 8.11 Summary | 8.11 | 8-5 · h2 "สรุปทั้งบท" | taught |

## Key points per section and where they land

**Opener-8.3** (8-1)
- One folder admin can censor blocks and slows propagation → h2 Luke.
- Gossip network; a well-connected node can't be cut off by one peer → h2 ให้ node คุยกันเอง.
- Wallets broadcast into the same network → h3 วอลเล็ตไม่ต้องรู้จักนักขุด.
- TCP connection over IP:port, set up by the OS → h2 สอง node ต่อสาย.

**8.4-8.4.3** (8-2)
- Protocol; inv = have, getdata = want, tx = the thing → h2s node ต้องพูดภาษาเดียวกัน, John ส่งธุรกรรม.
- Nodes remember who has what, so inv saves bandwidth → h2 ธุรกรรมแพร่ต่อ + table.
- Bloom filter gate to lightweight wallet; 0-conf choice → h2 วอลเล็ตของร้าน.

**8.4.4-8.5.1** (8-3)
- Blocks go headers → getdata → block → h2 Rashid เจอบล็อก.
- Wallets get headers always, merkleblock on request; three checks → h2 วอลเล็ตแบบเบาได้แค่ header.
- Confirmations grow; tokens become Bitcoin → h2s confirmation, ลาเหรียญคุกกี้.

**8.6-8.7.2** (8-4)
- Verify software by signature + hash, key checked by fingerprint from several sources → h2 ขั้นที่ 1.
- Three peer sources, several peers, handshake, getaddr/addr, connection counts → h2 ขั้นที่ 2 + h3s.

**8.7.3-8.11** (8-5)
- Headers first from one peer, blocks from many; UTXO set from block 0 → h2 ขั้นที่ 3 + h3s.
- Skip old signatures only → h3 ข้ามการตรวจลายเซ็น.
- Book's install walk-through; recap; release 8.0; summary → h2s รัน full node, ทวน, สรุป.
