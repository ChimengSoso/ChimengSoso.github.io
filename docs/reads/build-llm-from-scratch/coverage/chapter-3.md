# Coverage map · Build a Large Language Model (From Scratch) (Sebastian Raschka, Manning 2025) · Chapter 3 "Coding attention mechanisms"

Source: the book PDF, printed p.50-91 (PDF p.72-113). Titles and page ranges only, no book text.
Episodes (planned split, by coverage): `chapter-3-1` (opener, 3.1-3.3.1, p.50-61), `chapter-3-2` (3.3.2-3.4.1, p.61-70), `chapter-3-3` (3.4.2-3.5.1, p.70-78), `chapter-3-4` (3.5.2-3.6.1, p.78-85), `chapter-3-5` (3.6.2 and Summary, p.86-91).
Runs: every listing and printed output run for real (Windows 11, Python 3.12, torch 2.15.0 CPU). Every printed tensor matched the book to 4 decimals, incl. the seeded ones and the dropout pattern. One cosmetic difference: grad_fn of the MultiHeadAttention output prints `UnsafeViewBackward0` here, `ViewBackward0` in the book. Our own extra runs (labelled in the episodes): the seeded W_query/W_key/W_value values, Exercise 3.1-3.3 answers, mask-then-renormalise equals the -inf trick, the leakage check (edit the last token, rows 0-4 unchanged), the sqrt(d) scaling demo on random vectors, register_buffer listing, parameter counts.
Status: filled 2026-12-07 by the writer. 68 rows: 64 taught, 4 brief, 0 skipped. Reading time 5 / 4 / 4 / 4 / 3 min (Thai chars incl. quiz / 1050; code blocks and figures not counted).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: chapter place in the three stages (Figure 3.1) | p.50-51 | 3-1 · h2 "สี่ขั้นของบทนี้" paragraph 1 | brief (the stage figure was redrawn in 1-3) |
| Opener: four attention variants built on each other (Figure 3.2) | p.51-52 | 3-1 · same h2 paragraph 2 + ladder figure with the episode of each step (ปรับจากรูป 3.2) | taught |
| 3.1 Word-by-word translation fails (Figure 3.3) | p.52 | 3-1 · h2 "แปลทีละคำไม่ได้" paragraph 1 (the book's German example, short) | taught |
| 3.1 Encoder-decoder; RNN feeds previous output back in | p.52-53 | 3-1 · same h2 paragraph 2 (RNN glossed; encoder/decoder from 1-2) | taught |
| 3.1 Encoder squeezes the whole input into its final hidden state (Figure 3.4) | p.53 | 3-1 · same h2 paragraph 3 + figure top half (ปรับจากรูป 3.4) | taught |
| 3.1 Limitation: decoder cannot reach earlier hidden states; loss of context on long dependencies | p.53-54 | 3-1 · same h2 paragraph 3 + quiz 1 | taught |
| 3.2 Bahdanau attention (2014): decoder looks at all input tokens selectively (Figure 3.5) | p.54 | 3-1 · h2 "Bahdanau attention" paragraph 1 + figure bottom half (ปรับจากรูป 3.5, line widths illustrative) | taught |
| 3.2 Three years later: transformer drops RNNs, self-attention inspired by Bahdanau | p.54-55 | 3-1 · same h2 paragraph after the figure | taught |
| 3.2 Self-attention definition; place in GPT (Figure 3.6) | p.55 | 3-1 · same h2 last two paragraphs (figure 3.6 not redrawn; text covers it) | taught |
| 3.3 Intro: cornerstone, toughest part | p.55 | 3-1 · same h2 last paragraph | brief |
| 3.3 Box: the "self" in self-attention (one sequence vs two sequences) | p.56 | 3-1 · same h2 paragraph "สามปีต่อมา" (self = same sequence, pixels too, vs Bahdanau across two) | taught |
| 3.3.1 Goal: context vector z(i) per input, enriched embedding (Figure 3.7) | p.56-57 | 3-1 · h2 "ตัวอย่างหกคำ" paragraph 2 (context vector, query glossed) | taught |
| 3.3.1 Six-token example "Your journey starts with one step", 3-d inputs | p.57 | 3-1 · same h2 paragraph 1 + code | taught |
| 3.3.1 Step 1: attention scores for query x(2) by dot product (Figure 3.8) | p.57-58 | 3-1 · h2 "ขั้น 1" paragraph 1 (worked by hand: 0.9544) + code + run | taught |
| 3.3.1 Box: understanding dot products; dot product as similarity | p.58-59 | 3-1 · same h2 loop-vs-torch.dot code + paragraph on similarity | taught |
| 3.3.1 Step 2: normalise to weights summing to 1 (Figure 3.9); simple division | p.59 | 3-1 · h2 "ขั้น 2" paragraph 1 (1.4950 / 6.5617) | taught |
| 3.3.1 softmax: extreme values, gradients, always positive; softmax_naive; overflow/underflow; torch.softmax | p.59-60 | 3-1 · same h2 paragraphs 2-5 (worked e^x, our negative-score run, overflow glossed) | taught |
| 3.3.1 Step 3: context vector z(2) as weighted sum (Figure 3.10) | p.60-61 | 3-1 · h2 "ขั้น 3" + code + our worked table figure (real run) | taught |
| 3.3.2 All tokens: 6x6 attention weights (Figure 3.11) | p.61 | 3-2 · h2 "ทั้งหกคำในคราวเดียว" heatmap figure (ปรับจากรูป 3.11, real values) | taught |
| 3.3.2 Three steps (Figure 3.12); nested loop scores; inputs @ inputs.T | p.62-63 | 3-2 · same h2 paragraphs 1-2 (matmul and transpose glossed) + code | taught |
| 3.3.2 softmax dim=-1 normalises each row; row sums | p.63 | 3-2 · same h2 paragraph after the run | taught |
| 3.3.2 all_context_vecs = attn_weights @ inputs; row 2 equals z(2) | p.63-64 | 3-2 · same h2 last paragraph | taught |
| 3.4 Intro: scaled dot-product attention, trainable weights (Figure 3.13) | p.64-65 | 3-2 · h2 "ทำไมต้องมี weight ที่ฝึกได้" (our สมมุติ on why the simple version cannot learn) | taught |
| 3.4.1 Wq, Wk, Wv project inputs to query/key/value (Figure 3.14) | p.65 | 3-2 · h2 "สามบทบาท" paragraph 1 | taught |
| 3.4.1 d_in=3, d_out=2 (GPT uses equal sizes); seed 123; requires_grad=False | p.66 | 3-2 · same h2 paragraph 3 + code (+ our printed W_query) | taught |
| 3.4.1 query_2, key_2, value_2 | p.66 | 3-2 · same h2 code + run + paragraph | taught |
| 3.4.1 Box: weight parameters vs attention weights | p.66 | 3-2 · same h2 last paragraph + quiz 3 | taught |
| 3.4.1 keys/values for all inputs, shapes [6, 2] | p.67 | 3-2 · same h2 code + run | taught |
| 3.4.1 Attention score omega22 = 1.8524; all scores for query 2 (Figure 3.15) | p.67-68 | 3-2 · h2 "คะแนน หารด้วย √2" paragraph 1 + code + run + our table figure | taught |
| 3.4.1 Scale by sqrt(d_k), softmax (Figure 3.16) | p.68-69 | 3-2 · same h2 paragraph 2 (1.8524 -> 1.3098) + figure column | taught |
| 3.4.1 Box: rationale behind scaled dot-product (small gradients, step-like softmax) | p.69 | 3-2 · h2 "หาร √d ไปทำไม" (our random-vector run first, then the book's reason in our words; gradient glossed; our note on why √d) | taught |
| 3.4.1 Context vector = weighted sum of values (Figure 3.17), [0.3061, 0.8210] | p.69-70 | 3-2 · h2 "คะแนน หารด้วย √2" code/run + figure bottom row + paragraph after | taught |
| 3.4.1 Box: why query, key, value (database analogy) | p.70 | 3-2 · h2 "สามบทบาท" paragraphs 1-2 (filing-cabinet image first, then the three roles; our note on why three tables) | taught |
| 3.4.2 Listing 3.1 SelfAttention_v1 (nn.Module, __init__, forward); output; row 2 check | p.70-71 | 3-3 · h2 "รวบเป็นคลาส SelfAttention_v1" (nn.Module, forward pass glossed) + code + run | taught |
| 3.4.2 Figure 3.18 summary (X, Wq/Wk/Wv, Q/K/V, weights, Z) | p.71-72 | 3-3 · same h2 figure (ปรับจากรูป 3.18, shapes only; the book's numbers there are not real weights, so none used) | taught |
| 3.4.2 nn.Linear without bias = matmul; better initialisation; Listing 3.2 SelfAttention_v2; different output | p.71-73 | 3-3 · h2 "SelfAttention_v2 ใช้ nn.Linear" (nn.Linear, bias, weight initialization glossed) + code + run | taught |
| 3.4.2 Exercise 3.1 transfer weights (nn.Linear stores transposed) | p.73 | 3-3 · same h2 + our run (allclose True) | taught |
| 3.5 Intro: causal and multi-head ahead | p.74 | 3-3 · opening paragraph + h2 "ห้ามมองคำอนาคต" | brief |
| 3.5 Causal (masked) attention: only previous and current tokens (Figure 3.19) | p.74-75 | 3-3 · h2 "ห้ามมองคำอนาคต" (tied to the shifted input/target of ตอนที่ 6) + masked figure | taught |
| 3.5.1 Three steps: softmax, zero above diagonal, renormalise (Figure 3.20) | p.75 | 3-3 · h2 "มาส์กสามขั้น" paragraphs 1-2 | taught |
| 3.5.1 Code: weights from sa_v2, tril mask, multiply, divide by row sums | p.75-76 | 3-3 · same h2 code + run (worked 0.2041 / 0.3700) + figure (ปรับจากรูป 3.19, real values) | taught |
| 3.5.1 Box: information leakage | p.76-77 | 3-3 · h2 "ข้อมูลอนาคตรั่วเข้ามาไหม" (leakage glossed) + our edit-last-token run | taught |
| 3.5.1 -inf trick: triu mask, masked_fill, softmax (Figure 3.21) | p.77-78 | 3-3 · h2 "ทางลัด: ใส่ -inf ก่อน softmax" + code + run (+ our allclose) | taught |
| 3.5.2 Dropout: ignore random units in training only; reduce overfitting | p.78 | 3-4 · h2 "dropout" paragraph 1 (dropout, inference glossed; our สมมุติ football opener) | taught |
| 3.5.2 Two places in attention; after weights is more common (Figure 3.22) | p.78-79 | 3-4 · same h2 paragraph 2 + before/after figure (ปรับจากรูป 3.22, real values) | taught |
| 3.5.2 Rate 0.5 demo on ones; later 0.1-0.2; scale by 1/0.5 = 2 | p.78-80 | 3-4 · same h2 paragraph 2, code, run, paragraph 3 | taught |
| 3.5.2 Dropout on attention weights; OS-dependent output note | p.80 | 3-4 · same h2 paragraph 4 (journey row fully zeroed; ours matched the book on Windows) | taught |
| 3.5.3 Batch of two copies, [2, 6, 3] | p.80 | 3-4 · h2 "CausalAttention" paragraph 1 + code + run | taught |
| 3.5.3 Listing 3.3 CausalAttention: transpose(1,2), masked_fill_ in place, mask truncated to num_tokens, dropout | p.81 | 3-4 · same h2 code + the four-point paragraphs (in-place glossed) | taught |
| 3.5.3 register_buffer: moves with the model to CPU/GPU | p.81 | 3-4 · same h2 fourth point (buffer, GPU glossed) + our named_buffers/state_dict run | taught |
| 3.5.3 Output [2, 6, 2]; progress so far (Figure 3.23) | p.81-82 | 3-4 · same h2 last paragraph (+ our printed values, reused in the wrapper section) | taught (figure 3.23 told in one sentence) |
| 3.6 Multi-head: several independent heads; single causal attention = single-head | p.82 | 3-4 · h2 "หลายหัวดีกว่าหัวเดียว" paragraph 1 (multi-head glossed) | taught |
| 3.6.1 Stack several self-attention instances with own weights (Figure 3.24) | p.82-83 | 3-4 · same h2 paragraphs 1-2 | taught (figure 3.24 folded into our two-head figure) |
| 3.6.1 Listing 3.4 MultiHeadAttentionWrapper; torch.cat on last dim (Figure 3.25) | p.83-84 | 3-4 · same h2 code + figure (ปรับจากรูป 3.25, real Your row) | taught |
| 3.6.1 Example output [2, 6, 4]; duplicated batch gives equal rows | p.84-85 | 3-4 · same h2 run + paragraph after the figure (+ our note: first head equals the CausalAttention run) | taught |
| 3.6.1 Exercise 3.2 two-dimensional output with two heads | p.85 | 3-4 · same h2 + our run (d_out=1 -> [2, 6, 2]) | taught |
| 3.6.1 Heads run one after another in the list; can be parallel | p.85 | 3-4 · same h2 last paragraph | taught |
| 3.6.2 One class instead of two; split by reshaping | p.86 | 3-5 · h2 "ตารางใหญ่ตัวเดียว" paragraph 1 | taught |
| 3.6.2 Listing 3.5 MultiHeadAttention (assert, head_dim, view, transpose, mask, out_proj) | p.86-87 | 3-5 · h2 "Listing 3.5" code + paragraphs (view glossed) | taught |
| 3.6.2 Same concept as the wrapper; one big layer split into heads (Figure 3.26) | p.87-88 | 3-5 · h2 "ตารางใหญ่ตัวเดียว" + figure (ปรับจากรูป 3.26) | taught |
| 3.6.2 view (b, T, d_out) -> (b, T, heads, head_dim); transpose to (b, heads, T, head_dim) | p.87-88 | 3-5 · h2 "Listing 3.5" paragraphs 2-3 + our shape-trace figure (real run) | taught |
| 3.6.2 Batched matmul demo a @ a.transpose(2,3) equals per-head results | p.88-89 | 3-5 · h2 "คูณทีละหัวในคำสั่งเดียว" (batched matmul glossed) + code + run | taught |
| 3.6.2 Transpose back, flatten to (b, T, d_out); out_proj optional, common (appendix B) | p.89-90 | 3-5 · h2 "ประกอบหัวกลับ และ out_proj" paragraphs 1-2 (contiguous explained, out_proj glossed) | taught |
| 3.6.2 Why more efficient: one matmul for keys etc. instead of one per head | p.90 | 3-5 · h2 "เร็วกว่า wrapper จริงไหม" (book's reason with page + our real CPU timing: 1.2-1.3x at GPT-2 size) + quiz 1 | taught |
| 3.6.2 Usage, output [2, 6, 2] | p.90 | 3-5 · same h2 code + run (+ grad_fn name difference) | taught |
| 3.6.2 GPT-2 small 12 heads, 768; largest 25 heads, 1,600; d_in = d_out | p.90 | 3-5 · h2 "ขนาดจริงของ GPT-2" paragraph 1 | taught |
| 3.6.2 Exercise 3.3 GPT-2 size module (context length 1,024) | p.91 | 3-5 · same h2 paragraph 2 + our run (2,360,064 params, head_dim 64, vs wrapper 1,769,472) | taught |
| Summary (eleven points) | p.91 | 3-5 · h2 "ปิดบทที่ 3" (two lines: what is trainable, pointer to chapter 4; the episodes already teach each summary point) | brief (no recap, by rule) |

## Key points per section (our words) and where they land

- Opener / 3.1-3.2: word-by-word translation fails; an RNN squeezes the sentence into one hidden state; Bahdanau attention lets the decoder look at every input word with different strength; the transformer kept the looking and dropped the RNN; self-attention looks inside one sequence -> 3-1 h2 1-3.
- 3.3.1: context vector = weighted mix of all tokens; score = dot product (similarity); softmax turns scores into positive shares summing to 1; z(2) = weighted sum -> 3-1 h2 4-7.
- 3.3.2: same three steps for all tokens with matrix multiplication; softmax per row (dim=-1) -> 3-2 h2 1.
- 3.4.1: three trainable tables Wq, Wk, Wv give query, key, value; weight parameters differ from attention weights; scores divided by sqrt(d_k) so softmax does not turn step-like and kill gradients; context vector mixes values -> 3-2 h2 2-5.
- 3.4.2: wrap as nn.Module (v1); nn.Linear without bias = matmul with better init (v2); same math (Exercise 3.1) -> 3-3 h2 1-2.
- 3.5-3.5.1: causal attention hides future tokens (zero above the diagonal and renormalise, or -inf before softmax); no leakage -> 3-3 h2 3-6.
- 3.5.2: dropout zeroes random attention weights in training only and scales survivors by 1/(1-p) -> 3-4 h2 1.
- 3.5.3: CausalAttention handles batches; transpose(1,2); in-place masked_fill_; mask as a buffer -> 3-4 h2 2.
- 3.6.1: multi-head = several causal attentions with own weights, outputs concatenated -> 3-4 h2 3.
- 3.6.2: one big projection then split with view/transpose; batched matmul runs every head at once; out_proj; GPT-2 small 12 heads x 64 = 768 -> 3-5 all h2.
