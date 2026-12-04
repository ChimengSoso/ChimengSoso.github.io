# Coverage map · How Large Language Models Work (Edward Raff, Drew Farris, Stella Biderman, Manning 2025) · Chapter 1 "Big picture: What are LLMs?"

Source: the book PDF, printed p.1-13 (PDF p.23-35). Titles and page ranges only, no book text.
Episodes: `chapter-1-1` (opener, 1.1-1.3, p.1-7), `chapter-1-2` (1.4-1.8 and Summary, p.7-13). Reading time 8 / 9 min.
No code runs for this chapter (concept chapter). Our own examples open with "สมมุติ"; the two Python snippets in 1-2 are our sketches with no output claimed; the GPU-card count, the 3,520x ratio, the 2-byte half and the 10,000 product are our arithmetic on the book's own numbers. Every figure is redrawn.
Status: filled 2026-12-04 by the writer; updated by the fixer after the panel. 34 rows: 28 taught, 3 brief, 3 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: hype, ChatGPT/OpenAI, Gemini, Copilot, Llama, Claude, DeepSeek; billions invested | p.1 | 1-1 · intro paragraph 1 | taught |
| Opener: aim of the book (what/why of limits, users, developers, decision makers, launchpad) | p.2 | 1-1 · intro paragraphs 2-3 | brief (retold in our own order after the copyright check; launchpad line dropped, the 1.2 list carries the goals) |
| 1.1 Generative AI in context: GPT = Generative Pretrained Transformer, start with "generative" | p.2 | 1-1 · h2 "generative AI คืออะไร" paragraph 3 | taught |
| Definition of generative AI + haiku prompt (Figure 1.1) | p.2 | 1-1 · h2 "generative AI คืออะไร" paragraphs 1-2 | taught (fig 1.1 is a ChatGPT screenshot, not redrawn; the prompt is quoted, the poem is not) |
| Figure 1.2 inputs/outputs; ChatGPT mainly text, audio/images experimental | p.3 | 1-1 · h2 "generative AI คืออะไร" paragraph 4 (+ maths, gene sequences, proteins in the fig 1.2 expander) | taught (fig in prose) |
| Figure 1.2 Monty Python swallow example | p.3 | 1-1 · expander "นกนางแอ่น..." | expander |
| Language model, NLP (CS + linguistics, 1940s translation) | p.3 | 1-1 · h2 "จาก language model ถึง LLM" | taught |
| What is new: much larger, much more data; name LLM; GPT as OpenAI's LLM | p.3 | 1-1 · same h2 paragraph 3 | taught |
| Figure 1.3 map of terms; transformer is the primary component (ch.3) | p.3-4 | 1-1 · same h2 + own term-map SVG | taught (redrawn) |
| Generative AI as a description of function (fig 1.3 caption) | p.4 | 1-1 · paragraph after the term map | taught |
| NOTE: audio (GPS), chess, protein folding; book sticks to text | p.4 | 1-1 · expander "generative AI มีมากกว่าข้อความกับภาพ" | expander |
| Size: rumoured 1.76T parameters, 4-byte floats, 7 TB, RAM, 80 GB GPUs, many GPUs | p.4 | 1-1 · h2 "ใหญ่แค่ไหนถึงเรียกว่า large" + own 88-card SVG | taught |
| Ordinary language models <= 2 GB, "over 5,000x smaller" | p.4 | 1-1 · same h2, paragraph after the SVG | taught (notes the page's own numbers give ~3,520x; 5,000x holds for models of ~1.4 GB or less) |
| Sidebar: Optimizing LLMs (mixed precision, 2 bytes, small accuracy cost) | p.4 | 1-1 · same h2, mixed-precision paragraph (+ our 44-card figure) | taught |
| Sidebar: GPU alternatives (TPU, Google Cloud 2018) | p.5 | 1-1 · expander "GPU ไม่ใช่ทางเดียว" | expander |
| 1.2 What you will learn: vocabulary, conversational understanding, limits, design around, when to avoid | p.5 | 1-1 · h2 "เล่มนี้สอนอะไร และเขียนให้ใคร" paragraph 1 | taught |
| Commonality across ChatGPT/Claude/Gemini; trade secrets | p.5 | 1-1 · same h2 paragraph 2 | taught |
| Wide audience; assumed background (basic coding, no math) | p.5 | 1-1 · same h2 paragraph 3 | taught |
| Little code; Raschka and Raff book recommendations; who should read | p.5 | 1-1 · same h2 paragraph 4 | taught |
| Two parts: what LLMs do / what humans do (risk, ethics) | p.6 | 1-1 · same h2 paragraph 5 | taught |
| Sidebar: Training LLMs is expensive (>= $100,000, $100 million, long shelf life) | p.6 | 1-1 · h3 "ทำไมไม่สอนฝึก LLM เอง" | taught |
| 1.3 Introducing how LLMs work: ChatGPT Nov 2022, free sign-up | p.6 | 1-1 · h2 "เก่งแบบนี้ ไม่ได้โผล่มาจากความว่างเปล่า" paragraph 1 | taught |
| Two-sentence summary experiment | p.6 | 1-1 · same h2 paragraphs 1-2 | taught (summary paraphrased, not quoted) |
| Figure 1.4 GPT-3.5 free vs GPT-4 paid; applications; unimagined uses | p.6-7 | 1-1 · same h2 paragraph 3 | taught (screenshot not redrawn, described in prose) |
| Not out of nowhere: a decade of steady progress, we know how they fail | p.7 | 1-1 · same h2 paragraph 4 | taught |
| Minimal background (author's mother); next chapter's question | p.7 | 1-1 · same h2 last paragraph | brief |
| 1.4 What is intelligence, anyway? AI as marketing name, false mental model; IQ, nature/nurture, book vs street smart, flavourings quote | p.7-8 | 1-2 · h2 "ปัญญาคืออะไรกันแน่" | taught |
| Rule-following computers; divisible-by-5 vs cat detector; whiskers | p.8 | 1-2 · h2 "งานที่คนทำได้ แต่เขียนเป็นขั้นตอนไม่ได้" + two own code sketches | taught |
| Learning from cat/not-cat examples; lion "didn't understand"; analogies mislead; book's caution | p.8-9 | 1-2 · same h2 paragraphs 3-5 | taught |
| 1.5 How humans and machines represent language differently (human learning, neural networks/deep learning as risky analogy, NOTE on algorithms+data+GPUs, Chomsky universal grammar, static learning, manipulable, realistic expectations) | p.9 | 1-2 · h2 "คนกับ LLM เก็บภาษาไว้คนละแบบ" + own human-vs-LLM SVG | taught |
| 1.6 Generative Pretrained Transformers and friends (GPT-1 2018, pretraining, open/restricted LLMs, foundation models, two reasons for generality, size and data matter most, ethics ch.9) | p.10 | 1-2 · h2 "GPT กับเพื่อน ๆ" | taught |
| 1.7 Why LLMs perform so well (clever vs bigger, CNN/LSTM/XGBoost, Figure 1.5, costs of size, "get more data") | p.10-12 | 1-2 · h2 "ทำไม LLM เก่ง..." + redrawn fig 1.5 | taught |
| 1.8 LLMs in action: good, bad, scary (silly failures, skepticism, tasks you cannot check, uses, bomb example and jailbreaks (jailbreak = our term, not in ch.1), 0.01% x 100M = 10,000, automation, second half of book) | p.12-13 | 1-2 · h2 "ดี ร้าย และน่ากลัว" | taught |
| Closing line + Summary (four bullets) | p.13 | 1-2 · h2 "ก่อนไปบทหน้า" | brief: only the two points not already taught (capability and reliability; conversion to/from the internal representation as the hook to ch.2) |

Also brief, not separate rows: the Optimizing/GPU sidebars' reference numbers [1]-[5] (cited as "เล่มอ้างแหล่งไว้" for the 1.76T rumour only).

## Key points per section (our words) and where they land

**Opener / 1.1** (1-1)
- Generative AI makes new media from data it saw; haiku example → h2 generative AI คืออะไร.
- Inputs/outputs mix freely; output depends on training → same h2.
- Language models are old (NLP, 1940s); LLMs are new because of size and data → h2 จาก language model ถึง LLM.
- Products are built on LLMs, LLMs use AI/ML/DL/NLP, transformer is the core → term-map SVG.
- 1.76T x 4 bytes = 7 TB = 88 cards of 80 GB; ordinary models ~2 GB → h2 ใหญ่แค่ไหน + card SVG.
- Mixed precision trades a little accuracy for memory; TPU is an alternative → same h2 + expander.

**1.2** (1-1)
- The book teaches vocabulary, mechanics, limits, when to avoid LLMs; common ground only → h2 เล่มนี้สอนอะไร.
- Audience is broad; basic coding enough; little code; two halves → same h2.
- Training is too expensive, so long-lived ideas over code → h3 ทำไมไม่สอนฝึก LLM เอง.

**1.3** (1-1)
- ChatGPT's two-sentence summary looks like magic but comes from a decade of steady progress → h2 เก่งแบบนี้...
- Next chapter asks how the computer summarised the intro → last paragraph.

**1.4** (1-2)
- Intelligence has no settled definition; IQ is a narrow timed score → h2 ปัญญาคืออะไรกันแน่.
- AI targets tasks people do but cannot specify; we learn from examples; "learning" and "understanding" are analogies → h2 งานที่คนทำได้...

**1.5** (1-2)
- Humans learn language interactively; LLMs learn from a static process and then chat → h2 คนกับ LLM + SVG.
- Neural networks loosely copy the brain; progress came from algorithms + data + GPUs → same h2.
- The learned representation is good, not error-free, and can be steered → same h2 last paragraph.

**1.6** (1-2)
- GPT-1 (2018) brought pretraining + transformers; many open and restricted LLMs; foundation models → h2 GPT กับเพื่อน ๆ.
- Size and data matter most → bullet list in same h2.

**1.7** (1-2)
- Old way: clever design; LLM way: simple algorithm, huge scale → h2 ทำไม LLM เก่ง + fig.
- Bigger costs speed, power, battery, upkeep; sometimes just get more data → same h2.

**1.8 / Summary** (1-2)
- Failing on easy tasks warns against trusting hard ones; work you cannot check yourself risks errors you cannot catch → h2 ดี ร้าย และน่ากลัว (+ our contract example).
- Jailbreaks exist; tiny error rates times huge user counts are large → same h2.
- Judge by capability and reliability; language must be converted in and out → h2 ก่อนไปบทหน้า.
