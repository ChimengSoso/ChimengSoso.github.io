# Coverage map · Build a Large Language Model (From Scratch) (Sebastian Raschka, Manning 2025) · Chapter 4 "Implementing a GPT model from scratch to generate text"

Source: the book PDF, printed p.92-127 (PDF p.114-149). Titles and page ranges only, no book text.
Episodes (split by coverage): `chapter-4-1` = ตอนที่ 18 (opener, 4.1, p.92-99), `chapter-4-2` = ตอนที่ 19 (4.2, p.99-105), `chapter-4-3` = ตอนที่ 20 (4.3-4.4, p.105-113), `chapter-4-4` = ตอนที่ 21 (4.5-4.6, Exercises 4.1-4.2, p.113-122), `chapter-4-5` = ตอนที่ 22 (4.7, Exercise 4.3, Summary, p.122-127).
Runs: every listing and printed output run for real (Windows 11, Python 3.12, torch 2.15.0 CPU). Every printed number matched the book; float noise only (one logit 1.6754 vs 1.6755, the by-hand normalised mean 9.9341e-09 vs -5.9605e-08, three shortcut gradients differing in the 7th-8th digit). Our own extra runs (labelled in the episodes): DummyGPTModel parameter count, column means, LayerNorm vs nn.LayerNorm, eps arithmetic, 5/6 variance, GELU values and slopes, approximation error, FeedForward/attention/block counts, gradient ratios, same-initial-weights check, block mean change, parameter breakdown, real weight tying, float16 size, Exercise 4.2 medium/large, step-by-step generate with probabilities, argmax before/after softmax, train vs eval, context crop, Exercise 4.3 per-rate checks, official repo comparison.
Status: filled 2026-12-10 by the writer. 66 rows: 59 taught, 7 brief, 0 skipped. Reading time 4 / 4 / 4 / 3 / 4 min (Thai chars incl. quiz / 1050; code blocks, figures and term popovers not counted).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: chapter goals list; attention done, now the other blocks (Figure 4.1 stage 1 step 3) | p.92-93 | 4-1 · intro paragraph + h2 "GPT มองจากข้างบน" paragraph 1 | brief (stage figure redrawn in 1-3) |
| 4.1 GPT generates one token at a time; architecture simpler than its size (repeated parts) | p.93 | 4-1 · h2 "GPT มองจากข้างบน" paragraph 1 | taught |
| 4.1 Top-down view: embeddings, transformer blocks with masked MHA, output layers (Figure 4.2) | p.93-94 | 4-1 · same h2 paragraph 2 + stack figure (ปรับจากรูป 4.2) | taught |
| 4.1 Scale up to GPT-2 small 124M (Radford et al.); 117M corrected; ch6 loads 345/762/1,542M | p.93 | 4-1 · h2 "124 ล้านพารามิเตอร์" paragraph 1 (links back to ตอนที่ 12's 117M); sizes in 4-4 Exercise 4.2 | taught |
| 4.1 "Parameters" = trainable weights; 2,048 x 2,048 = 4,194,304 example | p.93-94 | 4-1 · same h2 paragraph 2 | taught |
| 4.1 Box: GPT-2 vs GPT-3 (open weights, 1.5B vs 175B, laptop vs cluster, 355/665 years) | p.94 | 4-1 · expander "ทำไมเล่มเลือก GPT-2" (355 years kept; 665 on RTX 8000 omitted) | brief |
| 4.1 GPT_CONFIG_124M, the seven keys explained | p.95 | 4-1 · h2 "dict เดียวกำหนดขนาดทั้งโมเดล" (config glossed) + code + two paragraphs | taught |
| 4.1 Placeholder approach; build order (Figure 4.3) | p.95-96 | 4-1 · h2 "สร้างโครงก่อน" paragraph 1 (placeholder glossed) + roadmap figure with episode per step (ปรับจากรูป 4.3) | taught |
| 4.1 Listing 4.1 DummyGPTModel, DummyTransformerBlock, DummyLayerNorm | p.96-97 | 4-1 · same h2 code + forward walk-through + arange/device paragraph | taught |
| 4.1 Data flow in and out (Figure 4.4): output count = input count, first token not in output | p.97-98 | 4-1 · h2 "สองประโยคเข้า" paragraph 3 + figure (ปรับจากรูป 4.4, real ids) | taught |
| 4.1 Tokenize two texts with tiktoken; ids | p.97-98 | 4-1 · same h2 code + run | taught |
| 4.1 DummyGPTModel output [2, 4, 50257] logits; 50,257 = vocabulary, converted back later | p.98-99 | 4-1 · same h2 run + paragraph 2 (+ our 77,981,184 parameter count) | taught |
| 4.2 Vanishing/exploding gradients make deep nets hard to train; NOTE pointing to A.4 | p.99 | 4-2 · h2 "ทำไมต้องจัดระเบียบ" paragraph 1 (term glossed) | taught |
| 4.2 Idea: mean 0, variance 1; faster convergence; where it sits in GPT-2 | p.99-100 | 4-2 · same h2 paragraph 2 (layer normalization, activation, variance glossed) | taught |
| 4.2 Figure 4.5 six outputs before/after | p.100 | 4-2 · before/after bar figure (ปรับจากรูป 4.5, real row) | taught |
| 4.2 Example layer Linear(5, 6) + ReLU, output; ReLU explained | p.100 | 4-2 · h2 "ตัวอย่างหกช่อง" code + run + paragraph (ReLU from ตอนที่ 15) | taught |
| 4.2 Mean and variance per row | p.101 | 4-2 · same h2 run + worked mean 0.1324 | taught |
| 4.2 keepdim=True | p.101 | 4-2 · h2 "dim=-1 คิดทีละแถว และ keepdim" paragraph 2 (keepdim glossed) | taught |
| 4.2 dim=0 vs dim=-1 (Figure 4.6); -1 works for 3-D tensors | p.101-102 | 4-2 · same h2 + figure (ปรับจากรูป 4.6, real means) + paragraph 2 | taught |
| 4.2 Normalise: subtract mean, divide by standard deviation; result | p.102 | 4-2 · h2 "ลบค่าเฉลี่ย หารด้วยส่วนเบี่ยงเบน" (std glossed, worked 0.616) + code + run | taught |
| 4.2 Tiny non-zero mean from finite precision; sci_mode=False | p.102-103 | 4-2 · same h2 paragraph after run | taught |
| 4.2 Listing 4.2 LayerNorm: eps, scale, shift trainable | p.103 | 4-2 · h2 "Listing 4.2" paragraphs 1-2 (eps glossed) + code (+ our 1,536 count) | taught |
| 4.2 Box: biased variance, unbiased=False, Bessel's correction, TensorFlow/GPT-2 compatibility | p.103 | 4-2 · expander "unbiased=False" (+ our 5/6 = 0.8333) | taught |
| 4.2 LayerNorm applied: mean 0, var 0.9995/0.9997 | p.103-104 | 4-2 · same h2 run + paragraph (our eps arithmetic, nn.LayerNorm match) | taught |
| 4.2 Progress figure 4.7 | p.104 | 4-2 · closing line before quiz | brief |
| 4.2 Box: layer norm vs batch norm | p.104-105 | 4-2 · expander "layer normalization ต่างจาก batch normalization" | taught |
| 4.3 Feed forward submodule; NOTE pointing to A.5 | p.105 | 4-3 · h2 "FeedForward" paragraph 1 | brief |
| 4.3 ReLU vs GELU and SwiGLU in LLMs; smoother, better performance | p.105 | 4-3 · h2 "GELU: ReLU ที่โค้งนุ่ม" paragraph 1 (GELU, SwiGLU glossed) | taught |
| 4.3 Exact GELU = x Phi(x); tanh approximation via curve fitting, used by GPT-2; Listing 4.3 | p.105 | 4-3 · same h2 paragraph 2 + code (+ our max error 0.00047) | taught |
| 4.3 Plot code; Figure 4.8 GELU vs ReLU | p.106 | 4-3 · same h2 paragraph + our curve figure drawn from the formula (ปรับจากรูป 4.8) | taught |
| 4.3 GELU non-zero gradient except near -0.75; smoothness; ReLU sharp corner; negatives still contribute | p.106 | 4-3 · h2 "โค้งนุ่มดีกว่ายังไง" (book's two reasons + our values and slopes, -0.75 slope 0.0011). Book slip "figure 4.18" for 4.8 not repeated | taught |
| 4.3 Listing 4.4 FeedForward (768 -> 3,072 -> 768) | p.107 | 4-3 · h2 "FeedForward" code (feed forward network glossed) | taught |
| 4.3 Figure 4.9 shapes through the layers; run [2, 3, 768] | p.107-108 | 4-3 · same h2 run + shape figure (ปรับจากรูป 4.9 และ 4.10) | taught |
| 4.3 Expansion to richer space then contraction (Figure 4.10); same in/out dims enables stacking | p.108 | 4-3 · same h2 paragraph after figure (+ our 4,722,432 count) | taught |
| 4.3 Progress figure 4.11 | p.109 | 4-3 · last paragraph of the episode | brief |
| 4.4 Shortcut = skip = residual; from residual networks in vision; vanishing gradient defined | p.109 | 4-3 · h2 "gradient ที่หายไประหว่างทาง" paragraph 1 (shortcut, ResNet glossed) | taught |
| 4.4 Shortcut adds a layer's output to a later layer's; alternative path for gradients (Figure 4.12) | p.109-110 | 4-3 · h2 "บวกอินพุตกลับเข้าไป" paragraph 1 + gradient table figure (ปรับจากรูป 4.12, real values) | taught |
| 4.4 Listing 4.5 ExampleDeepNeuralNetwork; shortcut only when shapes match | p.110-111 | 4-3 · h2 "gradient ที่หายไป" code; shape rule in h2 "บวกอินพุต" paragraph 2 | taught |
| 4.4 Setup [3,3,3,3,3,1], input [1,0,-1], seed 123 | p.111 | 4-3 · h2 "gradient ที่หายไป" paragraph 2 | taught |
| 4.4 print_gradients: MSE loss to target 0, backward, mean absolute gradient per weight | p.111-112 | 4-3 · same h2 paragraph 2 (MSE glossed) + code | taught |
| 4.4 Output without shortcut, vanishing from layers.4 to layers.0; NOTE on A.4/A.7 | p.112 | 4-3 · same h2 run + paragraph (+ our 25x ratio) | taught |
| 4.4 Output with shortcut; last layer still largest, rest stable | p.112-113 | 4-3 · h2 "บวกอินพุตกลับเข้าไป" (+ our 6x and our 1 + f' note, labelled) | taught |
| 4.4 Conclusion: core of LLMs, consistent gradient flow in ch5 | p.113 | 4-3 · last paragraph | brief |
| 4.5 Transformer block: repeated 12x; combines MHA, LayerNorm, dropout, FF, GELU (Figure 4.13) | p.113-114 | 4-4 · h2 "transformer block: สองช่วง" paragraph 1 (term glossed) + block figure (ปรับจากรูป 4.13) | taught |
| 4.5 Attention relates tokens; feed forward per position | p.113 | 4-4 · same h2 paragraph 2 | taught |
| 4.5 Listing 4.6 TransformerBlock; Pre-LayerNorm vs Post-LayerNorm; dropout after | p.115 | 4-4 · same h2 paragraph after figure (Pre/Post glossed) + code | taught |
| 4.5 Shortcut after each component; run [2, 4, 768] in/out | p.116 | 4-4 · same h2 code + run | taught |
| 4.5 Shape preserved by design; output rows are context vectors (Figure 4.14 progress) | p.116-117 | 4-4 · h2 "ขนาดเท่าเดิม เนื้อในเปลี่ยน" (+ our mean change 0.2453); figure 4.14 not redrawn | taught |
| 4.6 Replace placeholders; ch5 pretrain, ch6 load weights; overall structure (Figure 4.15), 12 vs 48 blocks | p.117-118 | 4-4 · h2 "GPTModel" paragraph 1 (structure already drawn in 4-1) | taught |
| 4.6 Listing 4.7 GPTModel; init and forward explained | p.119 | 4-4 · same h2 code + paragraph | taught |
| 4.6 Run on the batch: [2, 4, 50257] | p.120 | 4-4 · same h2 run + paragraph after | taught |
| 4.6 numel(); 163,009,536 parameters | p.120 | 4-4 · h2 "163 ล้าน หรือ 124 ล้าน" paragraph 1 (numel glossed) + breakdown figure (our real counts) | taught |
| 4.6 Weight tying; same shapes [50257, 768]; 124,412,160 | p.121 | 4-4 · same h2 paragraph 2 (glossed) + code + run (+ our real tie) | taught |
| 4.6 Separate layers train better (author), modern LLMs too; ch6 revisits | p.121 | 4-4 · same h2 paragraph after run | taught |
| 4.6 Exercise 4.1 FF vs attention parameters | p.121 | 4-4 · h2 "Exercise 4.1" (run 4,722,432 vs 2,360,064; checked vs appendix C; our block total) | taught |
| 4.6 Memory: float32 x 4 bytes = 621.83 MB | p.122 | 4-4 · h2 "163 ล้าน" last paragraph (float32 glossed; + our tied and float16 sizes) | taught |
| 4.6 Exercise 4.2 medium, large, XL by config | p.122 | 4-4 · h2 "Exercise 4.2" (run all three, table figure; XL matches appendix C; note on book's 345/762/1,542 labels) | taught |
| 4.7 Generation one token at a time (Figure 4.16 "Hello, I am a model ready to help") | p.122-123 | 4-5 · h2 "เขียนทีละ token" (marked as the book's illustration, not our run) | taught |
| 4.7 One step: decode outputs, softmax, argmax, append (Figure 4.17) | p.123-124 | 4-5 · h2 "หนึ่งรอบจากคะแนนเป็นคำ" + figure with our real first step (ปรับจากรูป 4.17) | taught |
| 4.7 Listing 4.8 generate_text_simple; context cropping; last time step | p.124-125 | 4-5 · same h2 code + paragraph (+ our crop check) | taught |
| 4.7 softmax monotonic so redundant; greedy decoding; ch5 sampling | p.125 | 4-5 · h2 "softmax ไม่เปลี่ยนตัวที่ชนะ" (monotonic, greedy glossed; + our six-step check) | taught |
| 4.7 Six iterations (Figure 4.18) | p.125-126 | 4-5 · our six-step table figure (real ids, tokens, probabilities) replaces the book's illustrative ids | taught |
| 4.7 Encode "Hello, I am", unsqueeze; eval() disables dropout | p.125-126 | 4-5 · h2 "ให้โมเดลที่ยังไม่ฝึกเขียน" paragraph 1 (eval glossed; + our train vs eval check) | taught |
| 4.7 Output ids, length 10, decoded gibberish; untrained, ch5 trains | p.126-127 | 4-5 · same h2 code + run + paragraphs (+ our probability vs uniform explanation, official repo match) | taught |
| Exercise 4.3 separate dropout rates (embedding, shortcut, attention) | p.127 | 4-5 · h2 "Exercise 4.3" (appendix C config + changed lines; run 163,009,536 and per-rate checks). Appendix C typo `logitss` not shown since the full code is not shown | taught |
| Summary (seven points) | p.127 | 4-5 · h2 "ปิดบทที่ 4" (one line pointing to chapter 5; each point is taught in its own episode) | brief (no recap, by rule) |

## Key points per section (our words) and where they land

- Opener / 4.1: GPT = embeddings + repeated transformer blocks + output layer; one config sets the size; parameters = trainable numbers (124M); build a runnable skeleton with placeholders first; [2, 4] ids give [2, 4, 50257] logits, the last row guesses the next word -> 4-1 all h2.
- 4.2: layer norm makes each row mean 0, variance 1 to keep deep training stable; dim=-1 per row, keepdim for broadcasting; eps, trainable scale/shift; unbiased=False to match GPT-2; independent of batch size -> 4-2 all h2.
- 4.3: GELU is a smooth ReLU with small negative outputs and non-zero slope almost everywhere; feed forward widens 4x then narrows, same shape in and out -> 4-3 h2 1-3.
- 4.4: without shortcuts gradients shrink toward the first layer (vanishing gradient); adding the input back keeps them alive -> 4-3 h2 4-5.
- 4.5: block = LN -> attention -> dropout -> + shortcut, then LN -> FF -> dropout -> + shortcut; Pre-LN; shape preserved, content becomes context vectors -> 4-4 h2 1-2.
- 4.6: GPTModel = DummyGPTModel with real parts; 163M because tok_emb and out_head are separate, weight tying gives 124M; 621.83 MB in float32; Exercises 4.1, 4.2 -> 4-4 h2 3-6.
- 4.7: generate token by token: last row -> softmax -> argmax (greedy) -> append; crop to context size; eval() for no dropout; untrained output is gibberish because the model has no preference yet; Exercise 4.3 -> 4-5 all h2.
