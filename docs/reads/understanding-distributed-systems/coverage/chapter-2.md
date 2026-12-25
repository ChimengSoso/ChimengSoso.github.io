# Coverage map · Understanding Distributed Systems · Chapter 2 "Reliable links" (p.17-24), with the opening of Part I (p.11-16; p.11, 12, 16 carry no text of substance)

Topics only, no book text. B numbers = ideas in the unit's digest. Episodes: `chapter-2-1` (p.13-14, p.17-18), `chapter-2-2` (p.18-20), `chapter-2-3` (p.17-18, p.20-24). About 7 / 5 / 6 min.
Status: filled 2026-12-24 by the writer, updated the same day by the fixer after the panel. Not built. "case" = carried by our own story, without the book's wording.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Part I Introduction** | p.13-15 | | |
| B1 The mistaken belief in a reliable network | p.13 | 2-1 · h2 "เครือข่ายสัญญาไว้แค่ไหน", quote | brief |
| B2 IP only tries | p.13-14, p.17 | same h2, paragraph 1 | taught |
| B13 Protocol as an agreement | p.13 | 2-1 · h2 "เปิดเว็บไม่ได้ สี่คน สี่อาการ", after the envelope figure | taught |
| B14 Stack of layers | p.13 | same h2, envelope figure and the three paragraphs after it (who opens which envelope; port rewriting is ours) | taught |
| B15, B16, B17, B18 Application, transport, internet, link | p.13-14 | same h2, symptom table and four paragraphs, one per caller + quiz 3 | taught |
| B19 Distributed because of the network (IPC itself: 1-1) | p.13 | 2-1 · h2 "รู้ไปแล้วได้อะไร", paragraph 1 | brief |
| B20 Layers leak (leaky abstraction itself: 1-2) | p.14 | 2-1 · h2 "เปิดเว็บไม่ได้ ...", last paragraph | taught |
| B21 The larger gain is design | p.14 | 2-1 · h2 "รู้ไปแล้วได้อะไร", paragraph 1 | taught |
| B57, B82, B83 Security, DNS, APIs | p.15 | see chapter-3.md | |
| Figure 1.3 | p.14 | own figure, nested envelopes | not redrawn |
| **2 opening** | p.17-18 | | |
| B3 Busy equipment drops packets | p.17 | 2-1 · h2 "เครือข่ายสัญญาไว้แค่ไหน", paragraph 2 | brief |
| B9, B12 Next hop only; BGP | p.17 | 2-1 · h2 "ไม่มีเราเตอร์ตัวไหนรู้ทางทั้งเส้น", paragraphs 1-2 | taught (B12 brief) |
| B10, B11 Addresses, IPv6 | p.17 | same h2, paragraphs 3-4 (the example address is ours) | brief |
| B4 What TCP gives | p.14, p.17 | 2-1 · h2 "TCP ทำให้หมดแล้ว" (limits ours) + quiz 1 | taught |
| B46 Two reasons to hold the sender back | p.17-18, p.21 | 2-3 · h2 "ทำไมไม่ปล่อยเต็มที่ตั้งแต่แรก", paragraph 2 | taught |
| **2.1 Reliability** | p.18 | | |
| B5 Confirmation and resend | p.18 | 2-1 · h2 "ส่ง 38 ชิ้นผ่านสายที่ไว้ใจไม่ได้" + run, quiz 2 | taught |
| B6 Numbered segments | p.18-19 | same h2 + figure; segment named in the next h2 | taught |
| B7 Checksum | p.18 | same h2, after the figure | taught |
| B8 Dependable from undependable | p.14, p.18 | 2-1 · h2 "TCP ทำให้หมดแล้ว", paragraph 2 | taught |
| **2.2 Connection lifecycle** | p.18-20 | | |
| B22, B23 Sockets pile up; TIME_WAIT | p.19-20 | 2-2 · h2 "อะไรหมด" (port range and 60 s from Linux sources) + quiz 1, 2 | taught |
| B24 Why it waits | p.20 | 2-2 · h2 "ปิดแล้วจะรออะไรอีก" | taught |
| B25, B26, B27 State in a socket, listening, three states | p.18 | 2-2 · h2 "สายอยู่ตรงไหน" | taught |
| B28, B29, B30 A lost round trip, three messages, starting numbers | p.18-19 | 2-2 · h2 "หนึ่งเที่ยวที่ยังไม่ได้ส่งข้าวสักกล่อง" + figure | taught |
| B31, B33 Distance; keep it open | p.19 | 2-2 · h2 "เปิดสายเดียวแล้วส่งให้หมด" + run | taught (B31 brief) |
| B32 Connection pool | p.20 | same h2, quote, quiz 3 | taught |
| B34 Closing frees state | p.19 | same h2, paragraph after the pool | brief |
| Figure 2.1 | p.19 | own figure, round trips as slots | not redrawn |
| **2.3 Flow control** | p.20-21 | | |
| B43, B44 Receive buffer; the receiver announces its room | p.20-21 | 2-3 · h2 "ใครเป็นคนตั้งเลข 64" + run, quiz 2 | taught |
| B45 Compared with rate limiting | p.21 | 2-3 · h2 "ใครเป็นคนตั้งเลข 64", next to last paragraph | brief |
| Figures 2.2, 2.3 | p.20-21 | our run instead | not redrawn |
| **2.4 Congestion control** | p.21-23 | | |
| B35 Window over round trip | p.22-23 | 2-3 · h2 "เที่ยวละ 64 KB" + figure, quote, quiz 1 | taught |
| B39 Shorter trips use the line better | p.23 | same h2, 203 against 31 minutes | taught |
| B38 The window can be tuned, distance cannot | p.23 | 2-3 · h2 "ใครเป็นคนตั้งเลข 64", paragraph on the deleted line | taught |
| B37, B40, B41 Slow beginning | p.21-22 | 2-3 · h2 "ทำไมไม่ปล่อยเต็มที่ตั้งแต่แรก" + figure | taught |
| B36, B42 Congestion window; grows, is cut, grows | p.21-22 | same h2, and expander with the exact phase names (RFC 5681) | taught |
| Figure 2.4 | p.22 | own figure with computed steps | not redrawn |
| **2.5 Custom protocols** | p.23-24 | | |
| B50, B51 UDP, datagrams | p.23 | 2-3 · h2 "เครื่องพิมพ์ที่ยังไม่มีใครรู้ที่อยู่", paragraphs 2-4 + quiz 3 | taught |
| B47, B48, B49 Stale data, waiting behind a gap, the price of guarantees | p.23-24 | same h2, paragraph 5 (the book's game in one clause) | taught |
| B52 A base for other protocols, HTTP/3 | p.23 | same h2, last paragraph | taught |

Ours, not in the book: all cases, code, runs and figures; what an ACK does not say; Linux port range and 60 s; pools with dead connections; routers that rewrite ports; a loss from bad Wi-Fi read as congestion; receive buffer auto-tuning; the start of 10 segments; UDP discovery; QUIC details.
Sources opened: RFC 768, 1122, 1812, 3022, 4271, 5681, 6928, 8085, 9000, 9002, 9114, 9293; Linux `ip-sysctl.rst`, `tcp.h`; man page connect(2).
