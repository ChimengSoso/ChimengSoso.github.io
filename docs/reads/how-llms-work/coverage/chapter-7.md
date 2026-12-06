# Coverage map · How Large Language Models Work (Edward Raff, Drew Farris, Stella Biderman, Manning 2025) · Chapter 7 "Misconceptions, limits, and eminent abilities of LLMs"

Source: the book PDF, printed p.107-124 (PDF p.129-146). Titles and page ranges only, no book text.
Episodes: `chapter-7-1` (opener, 7.1 intro, p.107-111), `chapter-7-2` (7.1.1-7.1.2, p.111-115), `chapter-7-3` (7.2-7.3, p.115-119), `chapter-7-4` (7.4-7.4.2, Summary, p.120-124). Reading time 5 / 6 / 7 / 7 min (after the panel fix, 2026-12-06). The planned split was three; the writer made four because 7.2 + 7.3 + 7.4 together came to about 15 minutes.
Runs: none (coordinator decision 2026-12-06). No model output is claimed.
Our additions, marked in the text: the toddler scene, the 10,000 expense reports (the spine of 7-1's strengths, weaknesses and rules: all สมมุติ), the hot/danger example, the drawing student, the information example, the photocopy picture, the name and mechanism of "model collapse" (marked as ours), the urgent/not-urgent email prompt and the 80% Monday/Wednesday figure, the 20,000 -> 2 million user case, the 3 a.m. ticket, the emoji before/after replacement, the reindeer sweater (replaces fig 7.6's text), 2+2 vs 17x23 and the "every token passes the same layers" reason (marked as our reading), the sudoku example, the angry-chat vs bank-transfer pair, the O(n^3) -> O(n^6) worked case, the link from O(n^2) to attention (ep 6), the TC0-vs-ep-18 reconciliation, AlphaGo 2016, the correct NP definition next to the book's short version, the closing recap paragraph (our words), the watt bars drawn to scale (numbers from p.115). Fig 7.1 is no longer redrawn: 7-1 has our own figure pairing the three weaknesses with the book's four rules (pairing marked as ours).
Book slips noted (not repeated as fact): the chapter title says "eminent" (likely "emergent"), and the chapter does not discuss emergent abilities as a topic; p.121 describes NP as "at least O(e^n)", which the episode labels as a simplification; table 7.1 is garbled in the PDF, rows read as factorization O(e^n) (quantum O(n^3)), TSP O(e^n), LP O(n^3), IP O(e^n).
Status: filled 2026-12-06 by the writer; updated 2026-12-06 by the panel fixer. 27 rows: 25 taught (table 7.1 and TC0 detail in expanders), 1 expander (sidebar), 1 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: misconceptions (self-improving, smarter than people, solve everything); real concerns in the last two chapters | p.107 | 7-1 · h2 "ความเชื่อที่เกินจริง" | taught |
| Chapter plan: learning differs, operation is computing not thinking, limits from computer science | p.108 | 7-1 · same h2, second paragraph | taught |
| 7.1 Human vs LLM learning: LLM training (gradient descent, RLHF) unlike human learning; conversation drives language acquisition | p.108 | 7-1 · h2 "เด็กได้ยินกี่คำ กว่าจะพูดเป็น" | taught |
| 15,000 words/month, 20,000 x 100 years = 24 million vs GPT-3's hundreds of billions; fluent by 18 | p.109 | 7-1 · same h2 | taught |
| Order of acquisition: simple words first vs all words at once by frequency; may hurt high-level links | p.109 | 7-1 · same h2 + own figure (child vs LLM) | taught |
| Scale and parallel work as the key advantage, in use and in training | p.109 | 7-1 · h2 "สิ่งที่ LLM ชนะขาด" (+ our expense-report case) | taught |
| Benefits list: broad background, close enough is fine (first drafts, rephrasing), trained fast for $1-10 million, cheap per use | p.109-110 | 7-1 · h2 "จุดแข็งกับจุดอ่อน", list told through our expense-report case | taught |
| Drawbacks: costly training amortized, unknown cost to fix, humans learn in weeks; no adaptation to unexpected inputs; easily fooled (loan example), guardrails | p.110-111 | 7-1 · same h2, three paragraphs | taught |
| Fig 7.1 strengths/weaknesses -> deployment factors -> four rules of thumb | p.110 | 7-1 · rules paragraph (applied to the expense case) + own figure weakness -> rule (deployment-factor column not redrawn; its points are in the strengths/weaknesses text) | taught |
| 7.1.1 Self-improvement idea: train, generate, retrain | p.111 | 7-2 · h2 "ให้ LLM สร้างข้อมูลมาฝึกตัวเอง" | taught |
| Information theory argument: fixed information, noisy copy of the distribution, rounds degrade, need outside information | p.111 | 7-2 · h2 "ถ่ายเอกสารจากสำเนา..." + own loop figure | taught |
| Runaway fear; diminishing returns; fig 7.2 S-curve; constraints (power, data, compute) | p.111-112 | 7-2 · h2 "ทุกเทคโนโลยีเจอเพดาน" + figure adapted from 7.2 | taught |
| Moore's law; fig 7.3 transistors vs frequency, power, single-thread; GPU cost | p.112-113 | 7-2 · same h2 | taught (fig 7.3 told in words, not redrawn) |
| Sidebar: don't judge LLMs by human tests (MCAT, bar, IQ; correlation vs causation; blood sugar) | p.112-113 | 7-2 · expander "กล่องในเล่ม" | expander |
| Outside information examples: physics simulator, Apple iris 3D models, compilers and Lean (ch.6); plateau, human-built tools, second economic limit | p.113-114 | 7-2 · h2 "ข้อมูลจากข้างนอกช่วยได้ แต่ก็ถึงเพดาน" | taught |
| 7.1.2 Few-shot = in-context learning; one-shot, two-shot; prompt engineering (fig 7.4); better than zero-shot without SFT/RLHF | p.114 | 7-2 · h2 "ใส่ตัวอย่างใน prompt: few-shot" + own prompt figure (structure of fig 7.4) | taught |
| Not training (weights fixed, Monday = Wednesday); abstract learning, matches fine-tuning [6]; NOTE: best with little data, diminishing returns, move to SFT/RLHF | p.114-115 | 7-2 · h2 "few-shot ไม่เปลี่ยนโมเดล แต่ให้ผลคล้ายการฝึก" | taught |
| 7.2 10 W brain vs 2,000 W workstation vs 10,000-15,000 W server, 1,500x; efficiency has many kinds (fig 7.5) | p.115-116 | 7-3 · h2 "สมอง 10 วัตต์ ..." + own bar figure | taught |
| 7.2.1 Power: unknown true costs, loss leaders, nuclear plants, 6x price swings, 20,000 users vs millions | p.115-116 | 7-3 · h2 "ไฟฟ้า: ราคาวันนี้อาจไม่ใช่ราคาจริง" | taught |
| 7.2.2 Latency, scalability, availability; review staffing; fig 7.5 rows (multimodal humans faster, fixed model as strength) | p.116 | 7-3 · h2 "เร็ว ขยายง่าย เปิดได้ตลอด" + redrawn fig 7.5 | taught |
| 7.2.3 Refinement: people in the loop, logging, DSPy (5.5.2); emoji example and NOTE (code replaces emoji); data drift and mitigations | p.117 | 7-3 · h2 "ปรับให้ดีขึ้น: ต้องมีคนอยู่ในวงจร" | taught ("iDroids and appleBots" joke skipped) |
| 7.3 Not models of the world: sweater question; LLM thinks only by writing; WARNING think = calculate, 10 tokens same work; fig 7.6 | p.117-118 | 7-3 · h2 "คนคิดในหัวก่อนพูด LLM ต้องเขียนออกมา" + own figure (structure of fig 7.6) | taught |
| CoT "Let's think step by step"; still errs; two explanations (more computation, training data); WARNING world model undefined; Ha & Schmidhuber 2018; LLM world models [12] | p.119 | 7-3 · h2 "\"ค่อย ๆ คิดทีละขั้น\" ช่วยเพราะอะไร" | taught |
| 7.4 Runaway AI; complexity; Big-O with 2/4/4.4/8 days; WARNING + Grokking Algorithms; LLM O(n^2); contradiction argument; table 7.1 | p.120-121 | 7-4 · h2 1-3 + own bar figure; table 7.1 in expander "ตาราง 7.1 ในเล่ม" | taught (table 7.1: expander) |
| Complexity classes P, NP (NOTE nondeterministic); Merrill & Sabharwal TC0 -> P; fig 7.7; n^c tokens -> O(n^2c), plus training and prompt cost | p.121-122 | 7-4 · h2 "ชั้นของโจทย์ ..." (P, NP, NP-complete/hard one line each) + figure adapted from 7.7; TC0/Regular detail in expander | taught |
| 7.4.1 Fuzzy problems; no ML when no error is acceptable; Suzy/John examples | p.122 | 7-4 · h2 "โจทย์ที่ไม่มีคำตอบเป๊ะ เหมาะกับ LLM" | taught (book's Suzy/John examples replaced by our angry-chat vs bank-transfer pair) |
| 7.4.2 Humans approximate NP-hard; TSP approximation within 2x; chess (GPT-3.5, evals PR, game databases); repetitive mildly varying work; Go adversarial bot | p.122-123 | 7-4 · h2 "ใกล้พอก็พอ แม้โจทย์จะยาก" | taught (links to evals PR and chess database told, not printed) |
| Summary (scale, novelty, similar to training data, prompt engineering first, no self-improvement, fuzzy) | p.124 | 7-4 · h2 "ทบทวนทั้งบท": one paragraph of ours keyed to the chapter's three topics (learning, compute not think + three kinds of cost, limits); the book's five points are inside it | brief |

## Key points per section (our words) and where they land

- Opener: popular beliefs about LLMs are overblown; the chapter answers them with how LLMs learn, compute and are limited → 7-1 h2 1.
- 7.1: people learn language from far fewer words, through talk, simple to hard; LLMs see everything at once; their edge is scale; strengths and weaknesses lead to four rules of thumb → 7-1 h2 2-4.
- 7.1.1: generated data adds no information, so self-training loops degrade; technology follows S-curves (Moore's law); outside tools help but plateau and cost money → 7-2 h2 1-4.
- 7.1.2: few-shot examples help without changing weights; it behaves like inefficient fine-tuning; use it with little data, then move to SFT/RLHF → 7-2 h2 5-6.
- 7.2: power is one kind of efficiency; real costs are uncertain and grow with success; LLMs win on latency, scale, availability; they need people, logs and drift handling to improve → 7-3 h2 1-4.
- 7.3: LLMs have no silent thinking, only computation through writing tokens; CoT helps for possibly mundane reasons; world models are undefined and still research → 7-3 h2 5-6.
- 7.4: Big-O; LLMs are O(n^2) so cannot exactly solve harder tasks; intermediate tokens lift them at most to P at a quadratic blow-up; fuzzy problems and approximations suit them; adversarial novelty does not → 7-4 h2 1-7.
