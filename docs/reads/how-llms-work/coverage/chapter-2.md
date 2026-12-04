# Coverage map · How Large Language Models Work (Edward Raff, Drew Farris, Stella Biderman, Manning 2025) · Chapter 2 "Tokenizers: How large language models see the world"

Source: the book PDF, printed p.14-28 (PDF p.36-50). Titles and page ranges only, no book text.
Episodes: `chapter-2-1` (opener, 2.1-2.2.3, p.14-22), `chapter-2-2` (2.2.4-2.5 and Summary, p.22-28). Reading time 11 / 9 min.
Runs: tiktoken 0.14.0, Python 3.13, Windows 11, 2026-12-04 (encodings gpt2, cl100k_base, o200k_base; r50k_base checked on fig 2.6). Every "ลองรันจริง" block is ours; the book prints no runnable code. The toy BPE corpus, the Thai/other-language translations and the cipher brute force are ours. Every figure is redrawn or our own.
Book vs run, stated in the episodes without mocking: New York = 2 tokens in all three encodings because they pre-split on spaces (book speaks of BPE in general: almost always 1, p.21); Amoxicillin/Amoxicillan share Am + oxic in r50k_base (GPT-3) and the other three (book: no common tokens in GPT-3, p.25); "1 2 3 4 5 6" = 6 tokens in gpt2 (space glued) but 11 in cl100k/o200k; fig 2.1 ids are cl100k ids, 834 is " dis" with a leading space.
Status: filled 2026-12-04 by the writer. 44 rows: 37 taught, 5 brief, 2 expander, 0 skipped. Panel fixes applied 2026-12-04.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: human reading is complex, LLMs simpler; start with the input | p.14 | 2-1 · intro paragraphs 1-2 | brief |
| 2.1 Tokens as numeric representations: neural networks need numbers; token = piece with an id (fig 2.1) | p.15 | 2-1 · h2 "ข้อความต้องกลายเป็นตัวเลขก่อน" + Hello World! run | taught |
| Token as the atom; letters vs words; dyslexic co-author aside | p.15 | 2-1 · same h2 paragraphs 4-5 | taught |
| Garbled typo sentence | p.15 | 2-1 · quote (short, p.15) + our run 23 vs 34 tokens | taught |
| 2.2 Language models see only tokens: ~30,000 words, GPT-3 vocab 50,257, subwords | p.15-16 | 2-1 · h2 "ชิ้นที่เล็กกว่าคำ แต่ใหญ่กว่าตัวอักษร" | taught |
| schoolhouse / thoughtful; semantic decomposition | p.16 | 2-1 · same h2 paragraph 2 (run: all three encodings match) | taught |
| Feature engineering; é language-detection example; tokenization is the feature engineering of LLMs | p.16 | 2-1 · same h2 paragraphs 3-4 | taught |
| Dis 4944 / dis 834, no inherent connection | p.16 | 2-1 · h3 "Dis กับ dis ในสายตาโมเดล" (run: cl100k ids, 834 = " dis"; gpt2 differs) | taught |
| Token / tokenization defined; space splitting limits; Chinese | p.16 | 2-1 · h2 "สี่ขั้นของ tokenization" paragraph 1 | taught |
| 2.2.1 Four steps (fig 2.2); middle two are the choices | p.16-17 | 2-1 · same h2 list + own figure (book example vs cl100k run) | taught |
| Vocabulary built in the last step; counter from 0; tokenizer as encoder | p.18 | 2-1 · same h2 last paragraph | taught |
| Vocabulary trade-off; one-year-old; slower, memory, deployment | p.18 | 2-1 · h2 "vocabulary ใหญ่ไปก็หนัก เล็กไปก็อ่านไม่ออก" paragraph 1 | taught |
| 2.2.2 GPT-NeoX 10 GB vocabulary, micro-SD, phones, RAM | p.18 | 2-1 · same h2 paragraph 2 (+ our note: tiktoken files < 4 MB, NeoX not checked) | taught |
| Out-of-vocabulary problem; vocab size part of model size | p.18 | 2-1 · same h2 paragraph 3 | taught |
| Normalization fig 2.3: lowercase, punctuation; Hello/hello | p.19 | 2-1 · h3 "ทำเป็นตัวพิมพ์เล็กดีไหม" paragraph 1 | taught |
| LLMs / LLms / llms typos | p.19 | 2-1 · same h3 + run (each casing a different sequence) | taught |
| Bill vs bill; ChatGPT corrects typos so keeps case | p.19 | 2-1 · same h3 paragraph 2 + run (Bill 28576, bill 30742) | taught |
| BERT era; normalization largely discarded; size vs accuracy trade-off | p.19 | 2-1 · same h3 last paragraph | taught |
| 2.2.3 Space splitting, split(" "), fig 2.4; "hello," problem; Chinese | p.20 | 2-1 · h2 "หั่นตามช่องว่าง: ง่าย แต่ภาษาไทยไม่เว้นวรรคระหว่างคำ" + run incl. a Thai sentence (ours) | taught |
| BPE: less hand feature engineering; custom segmenter, little normalization | p.20 | 2-1 · h2 "BPE: ให้เครื่องหาชิ้นที่เจอบ่อยเอง" paragraph 1 | taught |
| NOTE: products strip non-printing Unicode; normalization an open question | p.20 | 2-1 · expander "ตัวอักษรที่มองไม่เห็นถูกลบทิ้ง" | expander |
| BPE heuristic: letters, merge most frequent pair, repeat; i/n/g example; eating, drinking, ing suffix (fig 2.5) | p.21 | 2-1 · same h2 + our toy BPE run + own merge figure (eating) | taught (our corpus gives i+n before in+g; book's n+g order noted as the book's example) |
| NOTE: BPE expensive; tokenizer trained on a small subset (novel-sized) | p.21 | 2-1 · same h2 last paragraph | brief |
| New York as one token | p.21-22 | 2-1 · h2 "New York ได้กี่ token" + run and pre-split | taught (book speaks of BPE in general; OpenAI's three encodings pre-split on spaces, so 2 tokens; other tokenizers can merge) |
| loquacious = lo, qu, acious by GPT-4; -acious success, loqu split failure | p.22 | 2-1 · same h2 last paragraph (run matches) | taught |
| Manually added domain tokens; special tokens [UNK], [SYSTM]; multimodal switch tokens | p.22 | 2-1 · h2 "token ที่คนใส่เพิ่มเอง และเครื่องมือหลายเจ้า" + run of endoftext | taught (book's names noted as generic; real cl100k special tokens shown) |
| tiktoken; WordPiece, SentencePiece; BPE most used, Google | p.22 | 2-1 · same h2 paragraph 4 (tiktoken also introduced in h2 1) | taught |
| Vocabulary size chosen by the engineer | p.22 | 2-1 · same h2 last line | brief |
| 2.2.4 Risks recap; two concerns | p.22-23 | 2-2 · h2 "ประโยคยาวกว่า อาจได้ token น้อยกว่า" paragraph 1 | brief (recap of the previous episode cut; the two concerns kept) |
| Longer sentences do not mean more tokens; fig 2.6 running/runnin; greedy | p.23 | 2-2 · same h2 + own token figure (gpt2 ids match the book) | taught |
| Different tokenizers differ: bugs, unit tests, upgrades, evaluations sensitive to whitespace | p.23 | 2-2 · same h2 paragraphs 3-4 (run: o200k 2 vs 3; backstopped) | taught |
| Homoglyphs: Latin H vs Cyrillic Н; attacks; more tokens, cost | p.24 | 2-2 · h2 "ตัวอักษรหน้าเหมือน แต่เป็นคนละตัว" + run | taught |
| Zero width space U+200B; services normalize; OpenAI interface removes; on-device deployment | p.24 | 2-2 · same h2 (run: raw tiktoken does not strip, NFKC does not map Н; web page not tested) | taught |
| 2.3 Tokenization and LLM capabilities: scale vs representation limits; augment vocabulary | p.24 | 2-2 · h2 "tokenization จำกัดสิ่งที่ LLM ทำได้" (augment-vocabulary advice moved to the end of h2 "ภาษาไทยจ่ายแพงกว่า") | taught |
| 2.3.1 Word games: fig 2.7 Pineapple middle letter; poetry, rhyme, assonance | p.25 | 2-2 · h3 "เกมคำ" + run (+ strawberry, ours) | taught (fig 2.7 is a ChatGPT screenshot, described in prose) |
| Drug names: Amoxicillin vs Amoxicillan | p.25 | 2-2 · same h3 + run table | taught (contradicted: they share Am + oxic in r50k_base, GPT-3's own encoding, and in gpt2/cl100k/o200k; the book's point kept) |
| 2.3.2 Math: 123456 = 123 + 456; spacing digits gives six tokens | p.26 | 2-2 · h3 "คณิตศาสตร์" + digit run | taught (gpt2 6 tokens with glued spaces; newer encodings 11) |
| Fig 2.8 arithmetic error curves, digit-level tokenization learns better and faster | p.26 | 2-2 · same h3 last paragraph | taught (described in prose, not redrawn: training curves we cannot reproduce) |
| 2.3.3 Language equity: per-token pricing, tens of millions of tokens daily, time and cost | p.26-27 | 2-2 · h2 "ภาษาไทยจ่ายแพงกว่า" + our Thai/English runs, bar figure, table (Dzongkha row dropped: our translation could not be verified) | taught |
| Research: German/Italian ~50% more; Tumbuka, Bulgarian 2x; Dzongkha, Odia, Santali, Shan 12x | p.27 | 2-2 · same h2 last paragraph (+ Shan = ไทใหญ่) | taught |
| 2.4 Check your understanding Q1-Q2 (tokenize words, casing) | p.27 | 2-2 · h2 "แบบฝึกหัดท้ายบท" list + paragraph (answered from our run) | taught |
| 2.4 Q3 cipher GO + SLOW = STOP | p.27 | 2-2 · same h2 + expander "เฉลยโจทย์ GO + SLOW = STOP" (brute force, one solution 6253) | expander |
| 2.4 Q4-Q5 cost and ethics | p.27 | 2-2 · same h2 last paragraph | brief (Q5 left open as the book leaves it) |
| 2.5 Tokenization in context; Summary | p.27-28 | 2-2 · h2 "ก่อนไปบทหน้า" | taught (summary points are all taught above; no recap list) |

## Key points per section (our words) and where they land

- 2.1: the model receives only numbers; a token is a text piece with an id → 2-1 h2 1 (Hello World! = [9906, 4435, 0]).
- 2.2: tokens are mostly subwords; ids carry no relation between tokens → 2-1 h2 2 and h3 Dis/dis.
- 2.2.1: four steps, only normalization and segmentation are choices; vocabulary = numbered token list → 2-1 h2 3 + figure.
- 2.2.2: vocabulary size trades understanding against weight; lowercasing shrinks it but loses meaning, so modern LLMs keep case → 2-1 h2 4.
- 2.2.3: space splitting fails on punctuation and on Thai/Chinese; BPE merges frequent pairs; common strings get one token, rare words split; special tokens and other algorithms exist → 2-1 h2 5-8.
- 2.2.4: token count does not follow length and differs between tokenizers; homoglyphs and invisible characters change tokens → 2-2 h2 1-2.
- 2.3: letters and digits hidden inside tokens make word games, drug names and arithmetic hard; less-represented languages pay more tokens → 2-2 h2 3-4.
- 2.4-2.5: exercises answered by our runs; the tokenizer sets a ceiling on what the LLM can learn → 2-2 last two h2.
