# Coverage map · How Large Language Models Work (Edward Raff, Drew Farris, Stella Biderman, Manning 2025) · Chapter 8 "Designing solutions with large language models"

Source: the book PDF, printed p.125-139 (PDF p.147-161). Titles and page ranges only, no book text.
Episodes: `chapter-8-1` (opener, 8.1, 8.2 intro up to automation bias, p.125-129), `chapter-8-2` (8.2 escape path, 8.2.1, 8.2.2, p.129-132), `chapter-8-3` (8.3-8.3.2, p.132-136), `chapter-8-4` (8.4-8.4.3, Summary, p.136-139). Reading time 8 / 7 / 8 / 7 min. The planned split was 2-3; the writer made four so that the problem (chatbot risk, automation bias) and the fixes (escape, process, LLM checks the person) each get one episode, and 8.3 and 8.4 each fill an episode of their own.
Runs: none (coordinator decision 2026-12-06). No model output is claimed. Embedding plot positions are drawn for illustration and said so in the text and caption.
Our additions, marked in the text: the software-company support desk opener (สมมุติ), the case details for Air Canada (BC tribunal, fare difference) and the Chevrolet dealer in Watsonville (no car actually sold), marked "ผมเติม"; the book's end-of-book references [1] BBC 23 Feb 2024 and [2] 18 Dec 2023 confirm these are the two news stories it cites, the reviewer who passes 99 drafts (สมมุติ), the 12-message customer (สมมุติ), the password-reset four-outcome table (our arrangement of p.131), the measures table (our arrangement of p.130; the "bot may answer but not refund" example is ours), the refund-approval case (สมมุติ), the failed-attempt counter (สมมุติ), the router-reset case (สมมุติ), the 1-5 frustration score (สมมุติ), the pendulum equation case (สมมุติ) and how such an AI finds an equation (ผมเติม), the "bot measured by calls closed" bad-incentive case (สมมุติ), k-means needs a group count and HDBSCAN does not (ผมเติม), the grandmother with arthritis (สมมุติ), three support messages replacing fig 8.4's go-kart sentences (สมมุติ), the neighbourhood outage pushed to 30 callers (สมมุติ), the link from outlier detection back to ep 11 (marked "ผมเชื่อมเอง"), the link from explanations back to ep 24's reviewer (marked), the "ถามคุณหมอ AI" app replacing the book's Einstein tutor and Dr. GPT (สมมุติ, book's examples mentioned in one line), own figures: automation bias dead end, four outcomes, generic vs targeted explanations, family-plan loop.
Book notes: fig 8.1's labels overlap in the PDF; read as email slow and unsatisfying, phone costly per hour, chatbot cheap per hour and easy to scale. The book says "a court" for the airline case (it was a tribunal); the episode says "ผู้ตัดสิน" for the book's sentence and names the tribunal in the marked addition (coordinator 2026-12-06).
Status: filled 2026-12-06 by the writer; rechecked 2026-12-06 by the fixer after the review panel (fix-log in the chapter scratch folder). 36 rows: 34 taught (1 in an expander), 2 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: LLM output valuable but errs; running example tech support; chapter plan (plan cut to one line so later answers are not revealed early; each episode opens its own turn) | p.125-126 | 8-1 · opening + h2 "ตัวอย่างเดียวตลอดบท: ฝ่าย tech support" | taught |
| 8.1 Just make a chatbot? current channels, fig 8.1, chatbot looks simpler, expert-system decision tree short-sighted (explained in one sentence) | p.126-127 | 8-1 · h2 "ภาพที่ดูง่ายเกินจริง" + figure adapted from 8.1 | taught |
| Cost of errors as the criterion; LLM may raise it; liability on deployer | p.127 | 8-1 · h2 "บอตพูดผิด บริษัทรับผิด" | taught |
| KPIs (customer retention vs outsourced call center); trial deployment before wholesale replacement | p.127 | 8-1 · h2 "รู้ก่อนเปิดจริง: ลองใช้คู่ระบบเดิม" | taught |
| NOTE trial and phantom deployments; past performance adage; degradation over time | p.127-128 | 8-1 · same h2 (+ our ticket example) | taught |
| Airline chatbot court case [1] | p.128 | 8-1 · h2 "บอตพูดผิด บริษัทรับผิด" | taught |
| Adversarial mindset question; $1 car within a day [2] | p.128 | 8-1 · same h2 | taught |
| Low risk: chatbot ok; assume high cost from here; limit direct access via repeatable patterns | p.128 | 8-1 · h2 "รู้ก่อนเปิดจริง", last paragraph | taught |
| 8.2 Human in the loop; RAG over manuals; fig 8.2 | p.128-129 | 8-1 · h2 "ให้คนตรวจทุกคำตอบ" + figure adapted from 8.2 | taught |
| Automation bias definition and paradox (accurate = no vigilance, inaccurate = slower) | p.129 | 8-1 · h2 "ผ่าน 99 ร่าง แล้วเผลอปล่อยร่างที่ 100" + own figure | taught |
| Phantom deployments reveal it; two options keeping human in the loop | p.129 | 8-1 · last paragraph (bridge) | taught |
| Escape to a human: novel situations, limits by messages or time, offer after failed attempts | p.129 | 8-2 · h2 "ทางหนีไปหาคน" | taught |
| NOTE SFT/RLHF "get a human" training example | p.130 | 8-2 · same h2 | taught |
| 8.2.1 Changing the process: final human approval, review once vs constant vigilance, deters adversaries (MBA aside dropped: a joke that teaches nothing) | p.130 | 8-2 · h2 "เปลี่ยนกระบวนการแทนการแก้โมเดล" | taught |
| Collateral (card hold), limit automation, authentication, randomised routing | p.130 | 8-2 · same h2, table (มาตรการ · กันอะไร · ราคาที่จ่าย) | taught |
| Trade-offs: customers dislike holds; $2 off alternative; case by case | p.130 | 8-2 · same h2 | taught |
| 8.2.2 Too risky for autonomy: LLM checks the person; agree = send, disagree = double-check; fig 8.3 | p.130-131 | 8-2 · h2 "กลับทิศ: คนเขียน LLM ตรวจ" + figure adapted from 8.3 | taught |
| Double-check variants (warning, alternative, call senior technician); signal risk | p.131 | 8-2 · three-item list after the figure | taught |
| No new risk when both wrong; over-questioning; alert fatigue; tune in trials; always test | p.131 | 8-2 · h2 "สี่กรณีเมื่อคนกับ LLM ..." + own figure | taught |
| Efficiency list (shorter chats, training needs and recurring errors, fewer escalations) | p.132 | 8-2 · h2 "คนยังเขียนเอง แล้วเร็วขึ้นตรงไหน" (one line per item) | brief |
| 8.3 intro: fight fire with fire; TTS/STT for accessibility | p.132 | 8-2 bridge + 8-3 · opening + h2 "เครื่องมืออื่นนอกจาก LLM" | taught |
| LLMs best with repetition and formulaic answers; subordinate role; classic ML via embeddings | p.132 | 8-3 · same h2 | taught |
| 8.3.1 Embeddings useful outside the transformer; similar text similar numbers; fig 8.4 | p.132-133 | 8-3 · h2 "embedding: แปลงข้อความเป็นพิกัด" + figure adapted from 8.4 (own sentences) | taught |
| Hundreds of algorithms take vectors; "creating embeddings" and its origin | p.133 | 8-3 · paragraph after the figure | taught |
| Four algorithm families with named algorithms; break out of LLM-only mindset | p.133-134 | 8-3 · h2 "สี่กลุ่มเครื่องมือที่รับ vector" (one line per item) | taught |
| NOTE Word2Vec 2013, LLM embeddings better but costlier, other modalities | p.134 | 8-3 · expander "กล่องในเล่ม: embedding มีมาก่อน LLM" | taught (expander) |
| 8.3.2 Design: STT in, TTS out, bail-out; queue descriptions to embedding API; clustering; routing to teams | p.134-135 | 8-3 · h2 "ออกแบบ call center ใหม่ด้วย embedding" | taught |
| Vetted predefined solutions pushed to waiting callers via the LLM; fig 8.5; embedding model may differ | p.135 | 8-3 · same h2 (+ our outage case) + figure adapted from 8.5 | taught |
| Combining with fig 8.3; anger regression to spread angry customers / protect new analysts | p.135 | 8-3 · h2 "ต่อยอดได้อีก" | taught |
| Not all support systems; work around hallucination and no new knowledge; two strategies; never rely on LLM alone | p.136 | 8-3 · same h2 | taught |
| 8.4 Explain-its-reasoning belief on both sides; explainability can harm [3] | p.126, 136 | 8-4 · opening + h2 "คำอธิบายทำให้คนเชื่อง่ายขึ้น แม้คำตอบผิด" | taught |
| Sidebar: requests from fear; to whom and from the problem; equation for physicist/chemist; data scientists debugging; no generic trust recipe; transparency, user evaluation, use case | p.136-137 | 8-4 · h2 "แล้ว explainable AI มีไว้ทำไม" + own figure | taught |
| 8.4.1 Transparency: which model and how modified; imitated person's consent; verifiable; discoverable not forced; set expectations; disclose automation | p.137-138 | 8-4 · h2 "ความโปร่งใสเริ่มจากคำถามง่าย ๆ" | taught |
| 8.4.2 Aligning incentives: greedy optimisation (ch.4); $2 off; honest presentation, not job outsourcing | p.138 | 8-4 · h2 "แรงจูงใจที่ไปทางเดียวกับผู้ใช้" | taught |
| 8.4.3 Feedback cycles: world changes, audits, think who benefits repeated; accessibility; family plan | p.138-139 | 8-4 · h2 "วงจรผลย้อน: ใครค่อย ๆ หลุดไป" + own figure | taught |
| Summary | p.139 | 8-4 · h2 "ทบทวนทั้งบท" (six bullets, our words) | brief |

## Key points per section (our words) and where they land

- Opener: the chapter turns what the book taught into a design method, using tech support as one running example → 8-1 h2 1.
- 8.1: a chatbot looks like a simplification but hides error handling; the deployer pays for errors (airline), bad actors find holes fast ($1 car); trial or phantom deployments first; a chatbot is fine only when errors are cheap → 8-1 h2 2-4.
- 8.2: a human reviewing LLM drafts (with RAG) suffers automation bias; good systems kill vigilance, bad ones are slower than none → 8-1 h2 5-6.
- 8.2 options and 8.2.1: give an escape to a person; change the process (final approval, collateral, authentication, random routing, rewards) → 8-2 h2 1-2.
- 8.2.2: flip roles so the LLM checks the human; adds little new risk; watch alert fatigue; brings efficiency through fewer errors → 8-2 h2 3-5.
- 8.3: use other tools; embeddings turn text into vectors where similar means close, unlocking clustering, outlier detection, visualisation, classification/regression; a voice call center that clusters the queue and pushes vetted fixes → 8-3 h2 1-6.
- 8.4: explanations raise trust whether or not they are right; explainable AI helps a specific expert audience when it comes from the problem; build trust with transparency, aligned incentives and audits that catch negative feedback cycles → 8-4 h2 1-6.
