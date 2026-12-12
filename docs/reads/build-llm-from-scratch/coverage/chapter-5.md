# Coverage map · Build a Large Language Model (From Scratch) (Sebastian Raschka, Manning 2025) · Chapter 5 "Pretraining on unlabeled data"

Source: the book PDF, printed p.128-168 (PDF p.150-190). Titles and page ranges only, no book text.
Episodes (split by coverage): `chapter-5-1` = ตอนที่ 23 (opener, 5.1.1-5.1.2, p.128-140), `chapter-5-2` = ตอนที่ 24 (5.1.3, p.140-146), `chapter-5-3` = ตอนที่ 25 (5.2, p.146-151), `chapter-5-4` = ตอนที่ 26 (5.3, Exercises 5.1-5.3, p.151-159), `chapter-5-5` = ตอนที่ 27 (5.4-5.5, Exercises 5.4-5.6, Summary, p.159-168).
Runs (SCRATCH/bllm5/run-notes/run.md): every listing run for real on CPU (Windows 11, Python 3.12, torch 2.15.0). 5.1 and 5.3 toy numbers match the book to every printed digit; the real 10-epoch training took 33.7 min, the first two log lines match the book, later numbers and samples differ (ours quoted as ours); GPT-2 124M text and Exercise 5.5 losses match. Not run: gpt_download.py / TensorFlow (replaced by the author's PyTorch conversion of the same weights; Listing 5.5 run on a params dict rebuilt from it, labelled as a circular check); Exercise 5.6 (larger weights not on this machine; parameter counts only).
Status: filled 2026-12-10 by the writer. 74 rows: 64 taught, 10 brief, 0 skipped. Reading time 5 / 3 / 4 / 4 / 6 min (5-1 updated by the fixer) (Thai chars incl. quiz / 1050; code blocks and figures not counted).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: chapter goals; stage 2 = pretraining, training loop, evaluation, save/load, OpenAI weights (Figure 5.1) | p.128-129 | 5-1 · h2 "บทนี้ฝึกโมเดลของเรา" paragraph 1 (stages from ตอนที่ 3) | taught |
| Box: weight parameters, .weight, model.parameters() | p.129 | 5-1 · same h2 paragraph 2 | brief |
| 5.1 Overview of the chapter's seven steps (Figure 5.2) | p.129-130 | 5-1 · roadmap figure with episode per step (ปรับจากรูป 5.2) | taught |
| 5.1.1 GPT_CONFIG_124M with context 256 (laptop), dropout 0 possible; back to 1,024 later | p.130-131 | 5-1 · h2 "ตั้งโมเดลใหม่" paragraph 1 + code | taught |
| 5.1.1 Three-step generation: encode, logits, decode (Figure 5.3) | p.131 | 5-1 · same h2 paragraph 2 (recalls chapter 4) | brief |
| 5.1.1 Listing 5.1 text_to_token_ids / token_ids_to_text; untrained output | p.131-132 | 5-1 · same h2 code + run + paragraph (PDF "?" vs real character) | taught |
| 5.1.1 Need a numeric quality measure; loss as progress indicator | p.132 | 5-1 · intro paragraph + h2 "คำตอบที่ถูก" last paragraph | taught |
| 5.1.2 Five-step generation with a 7-word vocabulary (Figure 5.4) | p.132-133 | 5-1 · h2 "คำตอบที่ถูก" (steps retold on the real two-text example; 7-word note in last paragraph) | brief |
| 5.1.2 Inputs and targets, targets shifted by one | p.133 | 5-1 · same h2 paragraph 1 + code | taught |
| 5.1.2 Logits -> softmax probas [2, 3, 50257]; argmax ids; decoded outputs vs targets | p.134-135 | 5-1 · same h2 paragraph 2 + code + run | taught |
| 5.1.2 Goal: raise probability at the target index (Figure 5.6); 1/7 vs 1/50,257 | p.135-136 | 5-1 · same h2 figure (ปรับจากรูป 5.6, real values) + paragraph after | taught |
| 5.1.2 Target probabilities printed for both texts | p.136 | 5-1 · same h2 code + run + paragraph | taught |
| Box: backpropagation needs a loss function | p.137 | 5-1 · paragraph after figure (link to ตอนที่ 14) | brief |
| 5.1.2 Log of probabilities (Figure 5.7 step 4); why log (lecture in appendix B) | p.137-138 | 5-1 · h2 "จากหกความน่าจะเป็น" paragraphs 1-2 (log glossed; our product-to-sum reason labelled as ours) | taught |
| 5.1.2 Average log probability -10.7940; negate to 10.7940 = cross entropy | p.138 | 5-1 · same h2 paragraph 3 + code + run + six-step figure (ปรับจากรูป 5.7) | taught |
| Box: cross entropy = difference between two distributions; same as negative average log probability | p.138 | 5-1 · h2 "cross_entropy" paragraph after run | taught |
| 5.1.2 Shapes of logits/targets; flatten(0, 1); F.cross_entropy gives 10.7940 | p.138-139 | 5-1 · same h2 paragraph 1 + code + run (+ our uniform-guess loss 10.82) | taught |
| Box: perplexity = exp(loss) = 48,725.8; effective vocabulary size | p.139-140 | 5-1 · h2 "Perplexity" (glossed) | taught |
| 5.1.3 Plan: losses on the whole training and validation sets (Figure 5.8) | p.140 | 5-1 last paragraph + 5-2 intro | brief |
| 5.1.3 The Verdict: public domain, small, laptop minutes; NOTE Project Gutenberg 60,000 books | p.140-141 | 5-2 · h2 "ข้อมูลเล็กโดยตั้งใจ" paragraph 1 + expander | taught |
| Box: cost of pretraining (Llama 2 7B, 184,320 GPU hours, 2T tokens, ~$690,000) | p.141 | 5-2 · expander "ฝึก LLM ตัวจริงแพงแค่ไหน" | taught |
| 5.1.3 Load text; 20,479 characters, 5,145 tokens; small on purpose | p.141 | 5-2 · same h2 paragraph 2 + code + run | taught |
| 5.1.3 Split and chunk into batches (Figure 5.9); max_length 256 | p.141-142 | 5-2 · h2 "แบ่งส่วนฝึกกับส่วนตรวจ" + figure (ปรับจากรูป 5.9, real counts) | taught |
| 5.1.3 NOTE variable-length inputs generalise better | p.142 | 5-2 · paragraph after loader run | brief |
| 5.1.3 train_ratio 0.90, split_idx | p.142 | 5-2 · same h2 paragraph 1 (+ our 18,431 / 2,048) | taught |
| 5.1.3 create_dataloader_v1 for both sets (drop_last, shuffle) | p.143 | 5-2 · same h2 paragraph 2 + code | taught |
| 5.1.3 Small batch size; 1,024+ in practice | p.143 | 5-2 · paragraph after loader run | taught |
| 5.1.3 Loader check: 9 train batches, 1 val batch; x and y same shape | p.143-144 | 5-2 · run + paragraph (+ our first-row check and 4,608 tokens per epoch) | taught |
| 5.1.3 calc_loss_batch | p.144 | 5-2 · h2 "loss ทีละ batch" paragraph + code | taught |
| 5.1.3 Listing 5.2 calc_loss_loader, num_batches | p.144-145 | 5-2 · same h2 + code | taught |
| 5.1.3 Device selection; losses 10.98 / 10.98 untrained; would approach 0 (Figure 5.10) | p.145 | 5-2 · same h2 code + run + paragraphs + number-line figure (วาดเอง) | taught |
| 5.2 Straightforward loop; NOTE appendix D (warmup, cosine annealing, clipping) | p.146 | 5-3 · h2 "loop การฝึกแปดขั้น" paragraph 2 | taught |
| 5.2 Training loop eight steps (Figure 5.11); NOTE appendix A | p.146-147 | 5-3 · same h2 paragraph 1 + figure (ปรับจากรูป 5.11) | taught |
| 5.2 Listing 5.3 train_model_simple (tokens_seen, global_step, eval_freq) | p.147 | 5-3 · same h2 code + paragraph | taught |
| 5.2 evaluate_model (eval, no_grad, eval_iter) | p.147-148 | 5-3 · h2 "ตัวช่วยสองตัว" paragraph + code | taught |
| 5.2 generate_and_print_sample | p.148 | 5-3 · same h2 + code | taught |
| Box: AdamW vs Adam, weight decay | p.148 | 5-3 · h2 "AdamW แล้วกดฝึก" paragraph 1 (AdamW, weight decay glossed) | taught |
| 5.2 Training call (seed 123, lr 0.0004, weight_decay 0.1, 10 epochs); ~5 min on MacBook Air | p.149 | 5-3 · same h2 code + paragraph (our 33.7 min, labelled) | taught |
| 5.2 Printed log: loss from 9.781 to 0.391; commas, "and", then grammatical text | p.149 | 5-3 · our real log (first two lines equal the book's) + two paragraphs (book's 6.661 and 0.391 quoted as the book's) | taught |
| 5.2 Val loss stays high (6.452) | p.149 | 5-3 · h2 "loss ชุดฝึกลง" paragraph 2 (book's numbers vs ours) | taught |
| 5.2 plot_losses; Figure 5.12; divergence after epoch 2 = overfitting | p.150 | 5-3 · same h2 + our loss-curve figure (ปรับจากรูป 5.12, our data) | taught |
| 5.2 Memorisation; search "quite insensible to the irony" | p.150 | 5-3 · same h2 paragraph 3 (memorization glossed; we searched our own sample's sentence in the-verdict.txt) | taught |
| 5.2 Expected with tiny data; usually one epoch on large data; NOTE Gutenberg | p.151 | 5-3 · same h2 paragraph 4 (Gutenberg note already in 5-2 expander) | taught |
| 5.2 Our spike at step 20 (not in the book) | - | 5-3 · expander (ours, linked to appendix D's warmup/clipping) | taught |
| 5.2 Progress figure 5.13 | p.151 | 5-3 · last paragraph before quiz | brief |
| 5.3 Decoding strategies; model to CPU, eval; generate_text_simple 25 tokens; same output every time | p.151-152 | 5-4 · h2 "greedy ได้ประโยคเดิมทุกครั้ง" (decoding strategy glossed; our greedy-twice check) | taught |
| 5.3.1 Greedy vs sampling from the distribution; 9-word vocab and logits; argmax "forward" | p.152-153 | 5-4 · h2 "สุ่มตามความน่าจะเป็น" paragraph 1 + code | taught |
| 5.3.1 multinomial; print_sampled_tokens 1,000 draws (582 forward ...) | p.153-154 | 5-4 · same h2 code + run + paragraphs (multinomial glossed; + our softmax percentages; bincount minlength note) | taught |
| 5.3.1 Temperature = divide logits by T; >1 flatter, <1 sharper; plot (Figure 5.14) | p.154-155 | 5-4 · h2 "temperature" + code + bar figure (ปรับจากรูป 5.14, our values) | taught |
| 5.3.1 T=1 forward ~60%; T=0.1 ~argmax; T=5 pizza ~4% | p.154-155 | 5-4 · paragraph after figure (ours 57.2 / 99.1 / 4.3%) | taught |
| Exercise 5.1 pizza frequencies; faster exact way | p.155 | 5-4 · h2 "Exercise 5.1" (run 0 / 0 / 32; scaled_probas[2][6] = 0.0430; checked vs appendix C) | taught |
| 5.3.2 Top-k: keep k highest, -inf mask, softmax (Figure 5.15); same trick as causal mask | p.155-156 | 5-4 · h2 "top-k" paragraph + figure (ปรับจากรูป 5.15, real softmax) | taught |
| 5.3.2 topk, where, softmax code and outputs | p.156-157 | 5-4 · same h2 code + run + paragraph | taught |
| 5.3.3 Listing 5.4 generate (top-k, temperature, multinomial, argmax when 0, eos_id) | p.157-158 | 5-4 · h2 "Listing 5.4" paragraph + code | taught |
| 5.3.3 Run top_k=25, T=1.4; differs from the memorised passage | p.158 | 5-4 · same h2 run (ours, labelled) + paragraph (+ our T=1.4 without top-k) | taught |
| Exercise 5.2 settings vs applications | p.158 | 5-4 · h2 "Exercise 5.2" (our grid on our model, appendix C answer); revisited on GPT-2 in 5-5 | taught |
| Exercise 5.3 deterministic settings | p.159 | 5-4 · h2 "Exercise 5.3" (deterministic glossed; each setting checked; seed vs greedy) | taught |
| 5.4 Why save; Figure 5.16; torch.save(state_dict), .pth convention | p.159 | 5-5 · h2 "เซฟ weight ไว้ใช้ทีหลัง" + code (+ our 652.9 MB arithmetic) | taught |
| 5.4 Load into a new GPTModel, map_location, eval() and dropout | p.159-160 | 5-5 · same h2 paragraphs (+ our reload check) | taught |
| 5.4 Save optimizer too (AdamW per-parameter history); model_and_optimizer.pth; restore | p.160 | 5-5 · h2 "จะฝึกต่อ ต้องเซฟ optimizer ด้วย" (checkpoint glossed) + code + size figure (วาดเอง, real sizes) | taught |
| Exercise 5.4 continue one more epoch in a new session | p.160 | 5-5 · h2 "Exercise 5.4" (real run in a new process; + our fresh-optimizer comparison and the lr 5e-4 overwrite) | taught |
| 5.5 OpenAI shared GPT-2 weights; saves retraining cost; chapter 6 reuse | p.160-161 | 5-5 · h2 "weight ของ OpenAI" paragraph 1 | taught |
| 5.5 TensorFlow + tqdm install; gpt_download.py; inspect the file | p.161 | 5-5 · same h2 paragraph 2 (retold, not run; TensorFlow glossed; the advice to read the file first included) | brief |
| 5.5 download_and_load_gpt2: seven files; NOTE if download fails | p.161-162 | 5-5 · same h2 paragraph 2 (498 MB file); our route in paragraph 4 (Hugging Face glossed, repo name, why 702.5 MB); the failure NOTE not repeated | brief |
| 5.5 settings and params dicts; keys; wte (50257, 768) | p.162-163 | 5-5 · same h2 paragraph 3 (+ our reading of the key names) | taught |
| 5.5 Four sizes, same architecture (Figure 5.17) | p.163-164 | 5-5 · h2 "config ต้องตรงกับ GPT-2" + table figure (ปรับจากรูป 5.17, our counts) | taught |
| 5.5 model_configs, NEW_CONFIG, context 1,024, qkv_bias True (bias not common any more) | p.164 | 5-5 · same h2 paragraph after figure + code (+ our 124,439,808 and +27,648) | taught |
| 5.5 assign() shape check | p.165 | 5-5 · h2 "Listing 5.5" paragraph 1 (our mismatch run; book's missing f noted) | taught |
| 5.5 Listing 5.5 load_weights_into_gpt: split c_attn, transposes, out_head = wte (weight tying) | p.165-166 | 5-5 · same h2 mapping figure (ปรับจาก Listing 5.5) + code (shortened) + paragraph (our transpose reason labelled) | taught |
| 5.5 Naming guesswork; assign and incoherent text as safety nets | p.166 | 5-5 · same h2 paragraph 2 | taught |
| 5.5 Generate with seed 123, top_k 50, T 1.5: coherent text | p.166-167 | 5-5 · h2 "GPT-2 เขียนต่อ" code + run (identical to the book) + our greedy and Exercise 5.2 revisit | taught |
| Exercise 5.5 pretrained losses on The Verdict | p.167 | 5-5 · h2 "Exercise 5.5" (run 3.755 / 3.560 vs appendix C; both explanations; compared with ours) | taught |
| Exercise 5.6 larger GPT-2 sizes | p.167 | 5-5 · h2 "Exercise 5.6" (the two changed lines from appendix C; not run, weights absent; our parameter counts) | taught |
| Summary (seven points) | p.167-168 | 5-5 · h2 "ปิดบทที่ 5" (one line to chapter 6; each point taught in its own episode) | brief (no recap, by rule) |

## Key points per section (our words) and where they land

- Opener / 5.1.1: chapter 5 trains the GPT of chapter 4; context cut to 256 for a laptop; two helpers convert text and ids -> 5-1 h2 1-2.
- 5.1.2: the target is the next token; training raises its probability; loss = minus the mean log probability of the targets (cross entropy, 10.79 untrained, about the "know nothing" 10.82); perplexity = exp(loss) -> 5-1 h2 3-6.
- 5.1.3: 90/10 split of The Verdict, 9 train batches and 1 val batch of 2 x 256; calc_loss_loader averages batch losses; untrained 10.98 -> 5-2 all h2.
- 5.2: standard loop (zero_grad, loss, backward, step) plus logging and samples; AdamW with weight decay; train loss falls to ~1, val stalls ~6.1-6.3: overfitting and verbatim memorisation; real LLMs train on huge data for ~1 epoch -> 5-3 all h2.
- 5.3: sampling replaces argmax; temperature divides logits (low = sharp, high = flat); top-k sets all but k logits to -inf; generate() combines them; deterministic with temperature 0 or top_k=1 -> 5-4 all h2.
- 5.4: save state_dict; to continue training save AdamW state too (two extra numbers per weight, 3x the file) -> 5-5 h2 1-3.
- 5.5: GPT-2 weights load into our class after matching config (context 1,024, qkv_bias) and names (split, transpose, weight tying); the loaded model writes coherent text; pretrained losses show no train/val gap -> 5-5 h2 4-9.
