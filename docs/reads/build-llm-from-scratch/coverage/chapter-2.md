# Coverage map · Build a Large Language Model (From Scratch) (Sebastian Raschka, Manning 2025) · Chapter 2 "Working with text data"

Source: the book PDF, printed p.17-49 (PDF p.39-71). Titles and page ranges only, no book text.
Episodes: `chapter-2-1` (opener, 2.1-2.2, p.17-24), `chapter-2-2` (2.3-2.5, p.24-35), `chapter-2-3` (2.6, p.35-41), `chapter-2-4` (2.7-2.8 and Summary, p.41-49). Reading time 6 / 7 / 5 / 4 min (Thai chars incl. quiz / 1050; code blocks not counted).
Runs: every listing and printed output run for real (Windows 11, Python 3.12, torch 2.15.0 CPU, tiktoken 0.14.0; book used tiktoken 0.7.0). All printed outputs match the book, incl. the seeded 6x3 embedding matrix. One difference: the printed BPE sample string lacks a space ("terraces" "of ..."), so the code as printed gives `terracesof` and ID 1659; with the space our IDs match the book's 20 IDs (explained in 2-2, not called a bug). Our own extra runs (labelled in the episodes): token piece decoding, ' the' vs 'the', Thai bytes (แมว 6 tokens), row/batch counts, lowercase vocab count, one-hot check, same-token-two-positions check, seeded 4x3 position vectors, parameter count.
Our own examples: the 2D word map (สมมุติ, values invented), the three สมมุติ documents joined by <\|endoftext\|>. Every figure drawn by us; figures that follow a book figure say "(ปรับจากรูป N)", the others "(วาดเอง)".
Status: filled 2026-12-07 by the writer; updated 2026-12-07 by the fixer after the panel (see SCRATCH fix-log). 59 rows: 55 taught, 4 brief, 0 skipped (expanders noted inside rows).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: recap (decoder-only GPT, next-word pretraining) and Figure 2.1 (stage 1 step 1) | p.17-18 | 2-1 · h2 "neural network คิดเลขเป็นอย่างเดียว" paragraph 1 | brief (the three-stage figure was redrawn in 1-3) |
| Opener: chapter plan (tokens, BPE, sampling, vectors) | p.18 | 2-1 · same h2 paragraph 3 (incl. BPE and the input-target sampling step) + pipeline figure (our real tokens/IDs) | taught (redrawn from 2.19 with our data) |
| 2.1 NNs cannot process raw text; text is categorical; continuous vectors | p.18 | 2-1 · same h2 paragraphs 1-2 | taught |
| 2.1 NOTE vectors/tensors appendix A.2.2 | p.18 | not mentioned | brief (pointer only; vector glossed in 1-2, tensor glossed in 2-3) |
| 2.1 Embedding definition; different data types need distinct embedding models (Figure 2.2) | p.18-19 | 2-1 · same h2 paragraph 2 | taught (figure 2.2 not redrawn; text covers it) |
| 2.1 Embedding = mapping discrete objects to continuous space; main purpose | p.19 | 2-1 · h2 "embedding: วางคำลงบนแผนที่" paragraph 2 | taught |
| 2.1 Word vs sentence/paragraph/document embeddings; RAG (out of scope) | p.19 | 2-1 · same h2 paragraph 4 (RAG glossed) | taught |
| 2.1 Word2Vec: predict context from word or vice versa; similar contexts -> similar meanings; Figure 2.3 clusters | p.19-20 | 2-1 · same h2 paragraph 3 + our 2D map figure (สมมุติ) | taught (figure 2.3 replaced by our own map) |
| 2.1 Dimensions 1 to thousands; trade-off | p.19 | 2-1 · same h2 paragraph 5 | taught |
| 2.1 LLMs produce own embeddings in the input layer, updated in training, task-specific; contextualized output embeddings in ch.3 | p.20 | 2-1 · same h2 last paragraph + expander | taught |
| 2.1 Visualisation limited to 3D; GPT-2 small 768, GPT-3 175B 12,288; "hidden state" dimensionality | p.20 | 2-1 · same h2 paragraph 5 + expander "ชื่ออื่นของขนาด embedding" | taught |
| 2.1 Steps ahead: split text, words to tokens, tokens to vectors | p.20 | 2-1 · h2 1 paragraph 3 | taught |
| 2.2 Tokens = words or special characters (Figure 2.4) | p.21 | 2-1 · h2 "หั่นข้อความทีละขั้นด้วย regex" paragraph 1 | taught |
| 2.2 The Verdict, Edith Wharton, public domain; download options | p.21-22 | 2-1 · h2 "วัตถุดิบ: เรื่องสั้นหนึ่งเรื่อง" paragraph 1 | taught (download code not shown; file location named) |
| 2.2 Listing 2.1 read file: 20,479 chars, first 99 chars | p.22 | 2-1 · same h2 code + run | taught |
| 2.2 NOTE real LLM data = GBs; one book suffices for learning | p.22 | 2-1 · same h2 last paragraph | taught |
| 2.2 re.split on whitespace; punctuation still attached | p.22-23 | 2-1 · regex h2 code "สามรอบแรก" + paragraph after | taught |
| 2.2 Keep capitalisation (proper nouns, sentence structure, generation) | p.23 | 2-1 · same h2 paragraph "สังเกตว่าไม่มีรอบไหน..." (+ our lowercase count 1,130 -> 1,076) | taught |
| 2.2 Split on [,.] and whitespace; empty strings; strip | p.23 | 2-1 · same code block + paragraph | taught |
| 2.2 NOTE keep or drop whitespace (memory vs code indentation); later scheme keeps it | p.23 | 2-1 · same h2 paragraph on spaces; payoff in 2-2 BPE "เรื่องที่สาม" | taught |
| 2.2 Full pattern (? quotes --), 10 tokens, Figure 2.5 | p.23-24 | 2-1 · same h2 code + figure (ปรับจากรูป 2.5) | taught |
| 2.2 Whole story: 4,690 tokens, first 30 | p.24 | 2-1 · same h2 last code + run | taught |
| 2.3 Vocabulary: unique tokens sorted, mapped to integers (Figure 2.6) | p.24-25 | 2-2 · h2 "คลังคำ" paragraph 1 (our counts: ',' 229, 'the' 168) | taught |
| 2.3 vocab_size 1,130; Listing 2.2 first 51 entries | p.25-26 | 2-2 · same h2 code + run (+ why punctuation first, The 93 vs the 988) | taught |
| 2.3 Apply vocab to new text (Figure 2.7); inverse vocabulary for decoding | p.26 | 2-2 · h2 "encode ไปทาง decode กลับ" paragraph 1 | taught |
| 2.3 Listing 2.3 SimpleTokenizerV1 encode/decode; sample sentence IDs and decode (Figure 2.8) | p.27-28 | 2-2 · same h2 code, run, figure (ปรับจากรูป 2.8 with real IDs), paragraph on the stray spaces | taught |
| 2.3 KeyError 'Hello'; need large diverse training sets | p.28-29 | 2-2 · h2 "คำที่ไม่อยู่ในคลัง" | taught |
| 2.4 Special tokens <\|unk\|> and <\|endoftext\|> (Figure 2.9) | p.29 | 2-2 · h2 "token พิเศษ" paragraph 1 | taught |
| 2.4 <\|endoftext\|> between independent documents (Figure 2.10) | p.29-30 | 2-2 · same h2 paragraph 2 + our สมมุติ figure with our own three sources: recipe, weather forecast, cafe review (ปรับจากรูป 2.10) | taught |
| 2.4 Vocabulary 1,132; last five entries | p.30 | 2-2 · same h2 code + run | taught |
| 2.4 Listing 2.4 SimpleTokenizerV2; sample with two sentences; IDs 1130/1131; decode with <\|unk\|> | p.31-32 | 2-2 · same h2 (only the changed lines of the class shown) + run + paragraph | taught |
| 2.4 [BOS], [EOS], [PAD] | p.32 | 2-2 · same h2 list (one line each) | taught |
| 2.4 GPT uses only <\|endoftext\|>, also for padding; mask makes pad token irrelevant; no <\|unk\|>, BPE instead | p.32 | 2-2 · same h2 last paragraph | taught |
| 2.5 BPE used for GPT-2/3/ChatGPT; tiktoken (Rust), pip install, version 0.7.0 | p.33 | 2-2 · h2 "BPE: หั่นคำแปลกเป็นชิ้นที่รู้จัก" paragraph 1 | taught |
| 2.5 encode with allowed_special; IDs; decode | p.33 | 2-2 · same h2 code + run + paragraph on the one-space difference + piece-by-piece decode (ours) | taught |
| 2.5 <\|endoftext\|> = 50256, vocab 50,257; unknown words encoded without <\|unk\|> | p.34 | 2-2 · same h2 "เห็นสามเรื่อง" paragraphs 1-2 (+ paragraph 3 on spaces inside tokens, ours) | taught |
| 2.5 Unknown words -> subwords/characters (Figure 2.11); Exercise 2.1 | p.34 | 2-2 · h2 "ทำไม BPE ไม่เจอคำที่ไม่รู้จัก" + figure (ลองรันจริง, matches 2.11) | taught |
| 2.5 How BPE builds the vocabulary (merge frequent pairs, "de", frequency cutoff) | p.34-35 | 2-2 · same h2 last paragraph, told with our own example (the i+n merge from the how-llms-work ตอนที่ 3 tiny-BPE run, linked) + expander on Thai bytes (ours, byte/UTF-8 glossed) | brief (book itself only sketches it) |
| 2.6 Input-target pairs for next-word prediction (Figure 2.12); masking past the target | p.35 | 2-3 · h2 "อินพุตกับเป้าหมาย ห่างกันหนึ่งช่อง" paragraph after figure | taught |
| 2.6 BPE on whole story 5,145 tokens; skip first 50; x and y with context size 4; four pairs as IDs and text | p.35-36 | 2-3 · same h2 code + run + our shift figure | taught |
| 2.6 Data loader returning input/target tensors (Figure 2.13); NOTE Dataset/DataLoader, appendix A | p.36-37 | 2-3 · h2 "หน้าต่างเลื่อน" paragraph 1 (tensor, Dataset/DataLoader glossed) | taught |
| 2.6 Listing 2.5 GPTDatasetV1 | p.37-38 | 2-3 · same h2 code + two paragraphs (+ our row count 5,141) | taught |
| 2.6 Listing 2.6 create_dataloader_v1 (drop_last, num_workers, shuffle) | p.38 | 2-3 · same h2 paragraph before the code | taught |
| 2.6 batch_size 1, max_length 4, stride 1: first and second batch; inputs of 256+ in practice | p.39 | 2-3 · same h2 code + run + paragraph (+ our 39 rows at 256/128, BPE pieces of row 1) | taught |
| 2.6 Stride and Figure 2.14 | p.39-40 | 2-3 · same h2 figure (ปรับจากรูป 2.14 with the story's real first 8 tokens) | taught |
| 2.6 Exercise 2.2 (2/2 and 8/2) | p.39 | 2-3 · same h2 run block (ours) | taught |
| 2.6 Batch size trade-off (memory vs noisy updates), hyperparameter | p.39-40 | 2-3 · h2 "ทีละหลายแถว: batch" paragraph 1 | taught |
| 2.6 batch 8, stride 4 output; no skipped words; overlap -> overfitting | p.40-41 | 2-3 · same h2 code + run + two paragraphs (+ our 1,286 rows, 160 batches) | taught |
| 2.7 Token IDs -> embedding vectors (Figure 2.15); random init, optimised in ch.5 | p.41-42 | 2-4 · h2 "embedding layer คือตารางให้เปิดหา" paragraphs 1 and 3 | taught |
| 2.7 Why continuous vectors: backpropagation; NOTE appendix A.4 | p.42 | 2-4 · same h2 paragraph 1 (backpropagation glossed, note names A.4) | taught |
| 2.7 Vocab 6, dim 3, seed 123, weight matrix; ID 3 lookup; 4x3 for [2,3,5,1] (Figure 2.16) | p.42-43 | 2-4 · same h2 code, runs, figure (ปรับจากรูป 2.16 with the real values) | taught |
| 2.7 NOTE one-hot + matrix multiplication equivalence; trainable layer | p.43 | 2-4 · same h2 last paragraphs + our allclose run | taught |
| 2.8 Self-attention has no notion of position; same ID -> same vector (Figure 2.17) | p.43-44 | 2-4 · h2 "token เดิม ได้ vector เดิม" paragraphs 1-2 (our [2,3,5,2] check) | taught |
| 2.8 Absolute vs relative positional embeddings (Figure 2.18); choice depends on application | p.45 | 2-4 · same h2 paragraph 3 (our cinema-seat analogy) + our figure with the real seeded values | taught |
| 2.8 GPT uses learned absolute positions, unlike fixed encodings of the original transformer | p.45 | 2-4 · same h2 paragraph 4 | taught |
| 2.8 256-dim token embedding of the batch: [8, 4] -> [8, 4, 256] | p.46-47 | 2-4 · h2 "ขนาดจริง: 256 มิติ" code + run (+ our parameter count) | taught |
| 2.8 pos_embedding_layer with torch.arange(context_length) -> [4, 256]; context_length; truncate longer input | p.47 | 2-4 · same h2 paragraph + code | taught |
| 2.8 Add (broadcast over the batch) -> input_embeddings [8, 4, 256]; Figure 2.19 | p.47-48 | 2-4 · same h2 paragraph (broadcasting glossed) + our shape figure | taught |
| Summary (seven points) | p.48-49 | 2-4 · h2 "ปิดบทที่ 2" (one paragraph walking the real example through the pipeline) | brief (no item-by-item list, by rule) |

## Key points per section (our words) and where they land

- Opener / 2.1: text must become numbers; embedding maps discrete things to points in a continuous space; similar contexts give nearby points; dimensions trade detail for cost; LLMs train their own embedding layer -> 2-1 h2 1-2.
- 2.2: tokenizing = splitting into words + punctuation; keep capitals; spaces optional; 4,690 tokens -> 2-1 h2 3-4.
- 2.3: vocabulary = sorted distinct tokens -> IDs; encode/decode; unknown words break it -> 2-2 h2 1-3.
- 2.4: <\|unk\|> and <\|endoftext\|>; other models' [BOS]/[EOS]/[PAD]; GPT uses only <\|endoftext\|> -> 2-2 h2 4.
- 2.5: BPE splits unknown words into known pieces down to characters (bytes), 50,257 vocab; built by merging frequent pairs -> 2-2 h2 5-6.
- 2.6: x and y shifted by one; sliding window with stride; batches; stride = length avoids overlap -> 2-3 all h2.
- 2.7: embedding layer = lookup table of random, trainable rows; equivalent to one-hot x matrix -> 2-4 h2 1.
- 2.8: same token same vector, attention blind to order; absolute vs relative; GPT learned absolute; shapes [8,4,256] + [4,256] -> 2-4 h2 2-3.
