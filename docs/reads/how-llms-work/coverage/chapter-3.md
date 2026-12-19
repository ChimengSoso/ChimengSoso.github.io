# Coverage map · How Large Language Models Work (Edward Raff, Drew Farris, Stella Biderman, Manning 2025) · Chapter 3 "Transformers: How inputs become outputs"

Source: the book PDF, printed p.29-45 (PDF p.51-67). Titles and page ranges only, no book text.
Episodes: `chapter-3-1` (opener, 3.1-3.2.1 word embeddings, p.29-36), `chapter-3-2` (3.2.1 positional information, 3.2.2, p.36-40), `chapter-3-3` (3.2.3-3.4 and Summary, p.40-45). Reading time 8 / 6 / 7 min.
Runs: our demo.py and writer_extra.py, numpy 2.5.5, Python 3.13, Windows 11, 2026-12-04. The book prints no code in this chapter; every number in a "ลองรันจริง" block is toy arithmetic with fixed seeds (no model, no download). The 2-D vectors (man/woman/king/queen/pie), the drinks dict and its weights, and pizza 20% are ours. Every figure is redrawn or our own.
Book vs run, stated in the episodes without mocking: 65.2 vs 65.1 gives 52.5% / 47.5% under softmax, not "near 50.5% and 49.5%" (p.42); 50.5% needs a gap of 0.02. The book's point (only differences matter; 0.2 vs 0.1 equals 65.2 vs 65.1) holds. Temperature: the book says "a number between 0 and 1" (p.43); our run at T=2 and T=100 works, so 0-1 is a limit some services set, not a limit of the math; the one service example given is ours and marked as ours (OpenAI Chat Completions API 0-2, default 1, docs read 2026-12).
Note for the book check: the run notes say the book wrote "depress" twice in the temperature sentence (p.43); the extracted text reads "exaggerate ... (high temperature) or depress ... (low temperature)", so there is no typo and the episode does not mention one.
Status: filled 2026-12-04 by the writer; revised 2026-12-04 by the fixer after the review panel (fix-log in the chapter scratch folder). 38 rows: 34 taught, 2 brief, 2 expander, 0 skipped.
Term use fixed by the fixer: "decoding" means step 7 only (token to text) in all three episodes; 3-3 says once that the book also uses the word more loosely.
Code shown: every "ลองรันจริง" output now has the code that printed it on the page (rerun as fixer_check.py, same numbers).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: LLMs work on tokens but cannot see letters; magic / magical / magician | p.29 | 3-1 · intro paragraph 1 | taught |
| Opener: cyclical conversion tokens to numbers to token; colleague with a calculator | p.30 | 3-1 · h2 "แปลงไปแปลงกลับ ทุกคำที่ตอบ" | taught |
| 3.1 Transformers predict tokens, not "reasoning" | p.30 | 3-1 · h2 "transformer มีสามแบบ" paragraph 1 | taught |
| 3.1 Encoder-only (BERT, RoBERTa), decoder-only (GPT, Gemini), encoder-decoder (T5, Google Translate; translation, summarization; costlier) | p.30-31 | 3-1 · same h2 list | taught |
| 3.1 Same three layers arranged differently; car engine analogy | p.31 | 3-1 · same h2 last paragraph | taught |
| Sidebar: neural network a misnomer (broad, not neuroscience, agreed assembly); house analogy; layer = smallest component | p.31 | 3-1 · expander "ชื่อ neural network ชวนเข้าใจผิดยังไง" | expander |
| 3.1.1 Embedding layer: dog/wolf vs red/France; words on a page to concepts in your head | p.31-32 | 3-1 · h2 "สามชั้นในตัว transformer" item 1 | taught |
| 3.1.1 Transformer layer: most computation, many layers, more in stronger models | p.32 | 3-1 · same h2 item 2 | taught |
| 3.1.1 Not "thinking": same effort every time, no introspection; fuzzy rules | p.32 | 3-1 · same h2 last paragraph | taught |
| 3.1.1 Output layer: inverse of embedding; choosing words for an answer; one-to-one token map | p.32-33 | 3-1 · same h2 item 3 | taught |
| 3.2 Seven steps (fig 3.2) | p.33 | 3-1 · h2 "เจ็ดขั้นจากข้อความถึงข้อความ" + own figure + paragraph mapping steps to episodes | taught |
| 3.2.1 Networks need changeable numbers; token id is fixed | p.34 | 3-1 · h2 "embedding layer คือตาราง" + run 1 (lookup table) | taught |
| Representing tokens with vectors: continuous numbers; one number fails (stock/capital/rare/debt, fig 3.3) | p.34 | 3-1 · h2 "เลขตัวเดียวแทนคำไม่ไหว" + own number-line figure | taught |
| Two numbers (fig 3.4: bland, rare, well-done, bank, stock); dimensions | p.35 | 3-1 · same h2: our two-number reasoning (money axis / ordinary-or-unusual axis) + one paragraph on fig 3.4 | brief (fig 3.4 described, not redrawn) |
| Embeddings = vectors of floats; dimension | p.35 | 3-1 · same h2 last paragraph | taught |
| Sidebar: curse of dimensionality; memory and computation; data grows exponentially; Richard E. Bellman | p.35 | 3-1 · expander "ทำไมไม่ใช้มิติเยอะ ๆ ไปเลย" | expander |
| Semantic space (wishy-washy), latent space | p.35-36 | 3-1 · h2 "คำใกล้กันชี้ไปทางเดียวกัน" paragraph 1 (latent space in the term popover) | taught |
| Fig 3.5 "make female" transformation; royal words co-located; many relations at once | p.36 | 3-1 · same h2 + our 2-D run (cosine, king - man + woman) + own figure | taught (our vectors are built so the result is exact; real embeddings only approximate, stated) |
| Relations not guaranteed; biases (doctor/male, nurse/female); reflection of data | p.36 | 3-1 · same h2 last three paragraphs (callback to magic/magical; not guaranteed; bias told with our own engineer example, the book's doctor/nurse pair only referenced) | taught |
| Adding positional information: transformer sees permutations as identical (fig 3.6, pie sentences) | p.36-37 | 3-2 · intro + h2 "transformer ไม่รู้ลำดับคำ" paragraph 1; run 4 (swap this/pie) in h2 "สูตรของ attention ในไม่กี่บรรทัด" | taught |
| Word embedding + positional embedding added (fig 3.7, I'm running 40/1101/2491); NOTE on relative positions | p.37 | 3-2 · same h2 + runs (to at positions 0 and 2) | taught |
| Naive approach works surprisingly well, also video and images | p.38 | 3-2 · same h2 last two paragraphs (reader's question "why not add 0, 1, 2" answered with the NOTE, then one line on the naive approach) | brief |
| 3.2.2 General-purpose mechanism vs encoded beliefs; query, key, value; Python dict; fuzzy weighted lookup (fig 3.8) | p.38-39 | 3-2 · h2 "dictionary ที่ไม่ต้องตรงเป๊ะ" + our dict run + own figure (drinks prices, ours) | taught |
| Attention: tune out bad keys; adaptive (boss vs fire alarm); query of current token vs keys of previous tokens; fig 3.9 pie | p.38-39 | 3-2 · h2 "attention: เลือกว่าจะฟังใคร" | taught |
| Sidebar: math of attention, softmax(QK/sqrt d)V, GPUs, softmax zeros, norm/feedforward/skip connection, Inside Deep Learning ch.11 | p.40 | 3-2 · h2 "สูตรของ attention ในไม่กี่บรรทัด" (dot product, @, .T, Wq/Wk/Wv, sqrt d explained; full numpy code shown) + expander "สูตรเต็มของหนึ่ง transformer layer" | taught (norm / feedforward / skip connection get a one-line gloss of ours in the expander) |
| Dozens of layers, only the last predicts; sorting, stacking | p.40 | 3-2 · h2 "หลายสิบชั้นซ้อนกัน" (what a middle layer passes on; sorting and stacking; why same mechanism differs per layer, ours) | taught |
| 3.2.3 Unembedding (the book also calls it decoding; we keep "decoding" for step 7 only); autoregressive loop (fig 3.10) | p.40-41 | 3-3 · h2 "จาก vector เป็นคะแนนของทุก token" (+ run 5) and h2 "ทีละ token วนจนเจอจุดจบ" | taught |
| EoS special token; max generation limit | p.41 | 3-3 · h2 "ทีละ token วนจนเจอจุดจบ" paragraph 2 | taught |
| Sampling tokens: two steps; different answers to the same question; fig 3.11 "I love to eat"; why randomness | p.41-42 | 3-3 · h2 "ทอยลูกเต๋าถ่วงน้ำหนัก" | taught |
| Sidebar: scores from -inf to inf, per token; relative differences; 65.2/-5.0, 65.2/65.1, 0.2/0.1 | p.42-43 | 3-3 · h2 "คะแนนห่างกันเท่าไร สำคัญกว่าคะแนนสูงแค่ไหน" + softmax runs | taught (book's 50.5/49.5 corrected to 52.5/47.5 with the run; book's point kept) |
| Unusual generations; chalk and pica | p.43 | 3-3 · h2 "token แปลก ๆ ตัวเดียว พาออกนอกทาง" paragraph 1 | taught |
| NOTE: nucleus (top-p) sampling; check your LLM's sampler | p.43 | 3-3 · same h2 paragraph 2 | taught |
| 3.3 Brainstorming vs offline search on a phone | p.43 | 3-3 · h2 "temperature: สร้างสรรค์หรือตรงเรื่อง" paragraph 1 (our own two use cases, the book's pair referenced) | taught |
| 3.3 Temperature definition, 0-1 range, default 0.7/0.8, exaggerate vs depress | p.43 | 3-3 · same h2 paragraph 2 and last paragraph | taught (range shown to be a service limit with the T=2 run) |
| 3.3 Water glass analogy: absolute zero vs boiling | p.43-44 | 3-3 · same h2 paragraph 2 (our loaded-dice picture first, the book's glass of water referenced) + runs T=0.01 and T=100 | taught |
| 3.3 Higher temperature gives more varied foods (beef wellington, vegetarian chili) | p.44 | 3-3 · same h2 after the bar figure | taught (+ our run: bars at T=0.2/1/2, 20 samples, 100,000 draws) |
| 3.4 Transformers in context; chapter 4 is training | p.44 | 3-3 · h2 "ก่อนไปบทหน้า" | taught |
| Summary (embeddings, positions, fuzzy dictionary, three transformer kinds, autoregressive, probabilities and sampling, controllable randomness) | p.44-45 | all points taught in the h2s above; no recap list | taught |

## Key points per section (our words) and where they land

- Opener: the model loops tokens to numbers to a new token, once per token → 3-1 h2 1.
- 3.1: transformers predict the next token; three kinds built from the same layers → 3-1 h2 2 (+ expander on "neural network").
- 3.1.1: embedding gives meaning numbers, many transformer layers apply fixed fuzzy rules, output layer turns numbers back into a token → 3-1 h2 3.
- 3.2: seven steps, five new → 3-1 h2 4 + figure.
- 3.2.1: an embedding is a vector from a lookup table; one number cannot hold relations; directions in the space carry meaning but are not guaranteed and carry data bias → 3-1 h2 5-7.
- 3.2.1 positions: attention alone ignores order; add a position vector to each token vector → 3-2 h2 1 + run 4 payoff in h2 4.
- 3.2.2: fuzzy dictionary with query/key/value; attention weights by similarity, most near zero; formula; many layers → 3-2 h2 2-5.
- 3.2.3: score every token, softmax to probabilities, weighted dice, loop until EoS; only score differences matter; odd tokens steer the rest; top-p → 3-3 h2 1-5.
- 3.3: temperature trades creativity for staying on topic; dividing scores by T sharpens or flattens without changing the order → 3-3 h2 6.
- 3.4: training comes next (chapter 4) → 3-3 h2 7.
