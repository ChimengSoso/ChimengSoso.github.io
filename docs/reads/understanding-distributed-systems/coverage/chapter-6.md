# Coverage map · Understanding Distributed Systems · Chapter 6 "System models" (p.57-59, with the opening of Part II p.55-56)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds6/digest.md). Status: filled 2026-12-24 by the writer, updated 2026-12-25 by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Part II opening** | p.55-56 |  |  |
| B1, B2, B3, B4 Acting in step; one machine to the user; not always wanted, not always possible | p.55 | 6-1 · h2 "กระดาษแผ่นที่ใช้ต่ออีกหลายบท", paragraph 2 | brief |
| B5 Describe by promises, leave technology out | p.55-56 | 6-1 · h2 "เจ๊หงส์ขอรายการ", paragraph 2 | taught |
| B6 Part I was the preparation | p.55 | 6-1 · h2 "กระดาษแผ่นที่ใช้ต่ออีกหลายบท", paragraph 2 | brief |
| B41, B44 Papers are easier than feared; a book goes only so deep | p.55 | same h2, expander "ถ้าอยากอ่านลึกกว่านี้" | expander |
| B43 The hardest part, most theory | p.55 | same h2, paragraph 2 (that it pays most is left out: praise) | brief |
| B42 Read again what is unclear | p.55 | nowhere | skipped: reading advice, nothing about systems |
| B45 Joke about Raft and Paxos | p.55 | nowhere | skipped: the reader knows neither name yet; left for chapter 10 |
| B46, B47, B48, B49, B50 Previews | p.56 | 6-1 · h2 "กระดาษแผ่นที่ใช้ต่ออีกหลายบท", last paragraph, one sentence | brief |
| B54 Detecting failures belongs to every such system | p.56 | 7-1 · h2 "214 ที่ไม่ขยับ บอกอะไรบ้าง" | taught |
| B97 A clock that does not measure time | p.56 | 8-2 · h2 "นับงานแทนนับวินาที" | taught |
| **Why a model** | p.57, p.59 |  |  |
| B7 A model is not the thing, yet lets us check a method | p.57 | 6-1 · h2 "กระดาษแผ่นที่ใช้ต่ออีกหลายบท", paragraph 1 | taught |
| B8, B9, B10 Settle what can happen; ignore the machinery; three headings | p.57 | 6-1 · h2 "เจ๊หงส์ขอรายการ" + quote | taught |
| B38, B39, B40 Keep asking what is assumed; details left out; further reading | p.59 | 6-1 · h2 "กระดาษแผ่นที่ใช้ต่ออีกหลายบท", paragraph 1; further reading in the expander | taught / expander |
| **Links** | p.57-58 |  |  |
| B22, B23, B24, B25, B26 Repeats, reliable link, loss, dropping repeats, fair-loss | p.57 | 6-1 · h2 "ใบสั่ง 600 ใบ", table of our run + quiz 3 | taught |
| B27, B28 TCP and TLS; authenticated reliable link | p.57-58 | same h2, last two paragraphs (limit of TCP is ours) | brief |
| **Processes** | p.58 |  |  |
| B11, B12 Memory lost at a restart; crash-recovery | p.58 | 6-1 · h2 "ถ้าไฟดับตอนสิบโมงครึ่ง", paragraphs 1-2 | taught |
| B13, B14, B15 Hardware gone for good; crash-stop; simpler methods | p.58 | same h2, paragraph 3 | taught |
| B17, B18, B19, B20, B21 Arbitrary faults, where used, the third, Byzantine, left aside | p.58 | same h2, paragraphs 5-8 + quiz 2 (fewer than a third: checked in the 1982 paper) | taught |
| B16 What tells the three apart | p.58 | same h2, last paragraph | taught |
| **Timing** | p.58-59 |  |  |
| B29, B30 Standing still without a fault; slow messages | p.58-59 | 6-1 · h2 "สามวินาทีที่ไม่มีใครรับปาก", paragraph 2 | taught |
| B31 Synchronous model | p.58 | same h2, last paragraph + quiz 1 | taught |
| B32, B33, B37 Asynchronous model: value and price | p.59 | same h2, after the runs | taught |
| B34, B35 Between the two; partially synchronous | p.59 | same h2, paragraph 3; the 1988 definition in an expander | taught |
| B36 The set used from here on | p.58-59 | 6-1 · h2 "กระดาษแผ่นที่ใช้ต่ออีกหลายบท", table | taught |

Ours: the summary with sleep(3), the paper of the shop, both runs, the 1988 definition.
Sources opened: Lamport, Shostak, Pease 1982; Dwork, Lynch, Stockmeyer 1988; Chandra, Toueg 1996.
