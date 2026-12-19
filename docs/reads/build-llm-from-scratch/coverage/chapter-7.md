# Coverage map · Build a Large Language Model (From Scratch) (Sebastian Raschka, Manning 2025) · Chapter 7 "Fine-tuning to follow instructions"

Source: the book PDF, printed p.204-250 (PDF p.226-272), plus appendix C "Chapter 7" (p.307-310) for the exercise answers. Titles and page ranges only, no book text.
Episodes (split by coverage): `chapter-7-1` = ตอนที่ 37 (opener, 7.1-7.2, Exercise 7.1, p.204-211), `chapter-7-2` = ตอนที่ 38 (7.3 first half, p.211-218), `chapter-7-3` = ตอนที่ 39 (7.3 second half, Exercise 7.2, p.218-223), `chapter-7-4` = ตอนที่ 40 (7.4-7.5, p.223-229), `chapter-7-5` = ตอนที่ 41 (7.6, 7.7 response part, Exercise 7.3, p.229-236 + 237-238), `chapter-7-6` = ตอนที่ 42 (7.7 evaluation-methods part, 7.8, p.236-247), `chapter-7-7` = ตอนที่ 43 (Exercise 7.4, 7.9, Summary, p.247-250 + appendix C p.310). This chapter's last episode closes the book.
Runs (SCRATCH/bllm7/run-notes/run.md, day part, CPU, torch 2.15.0): data, split, collate drafts, cross-entropy demo, loaders, Exercise 7.1/7.2 at data level, all matching the book. Not run: the 355M model (weights not local, 1.42 GB, not downloaded), the fine-tune, response generation, Llama 3 8B judging (not local), Exercise 7.1-7.4 training. Those are retold from the BOOK (page given) or the REPO (ch07.ipynb saved outputs on mps, exercise-solutions.ipynb, instruction-data-with-response.json), labelled as such in the text. Evening slots for our 124M untouched answer/loss, the CPU timing probe and one optional llama3.2:3b judged example: SCRATCH/bllm7/evening-slots.md.
Book slips noted: p.241 box prints the phi3 command as `ollama run llama3` (7-6); appendix C text sketch shows `<user>` while its code uses `<|user|>` (7-1); p.231 table 0.86 min vs printed run 0.87 min (7-5). Also p.236 calls chapter 6 "completion fine-tuning" (classification is meant); not mentioned in the episode.
Status: filled 2026-12-18 by the writer. 54 rows: 47 taught, 7 brief, 0 skipped. Reading time 4 / 3 / 3 / 3 / 4 / 4 / 3 min (Thai chars of the body incl. quiz, excluding SVG, code and comments, / 1050).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: from classification to instructions; stage 3 step 9 (Figure 7.1) | p.204-205 | 7-1 · hook (book's 355M untouched answer, p.229) + h2 "ต่างจากบทที่ 6 ตรงไหน" paragraph 1 | taught |
| 7.1 Pretrained LLMs complete text but struggle with instructions; supervised instruction fine-tuning | p.205 | 7-1 · hook paragraph 3 + h2 "ต่างจากบทที่ 6 ตรงไหน" paragraph 2 (head kept, next-token at every position) + figure (วาดเอง) + paragraph 3 (supervised) | taught |
| 7.1 Instruction/response examples (Figure 7.2) | p.206 | 7-1 · h2 "ต่างจากบทที่ 6 ตรงไหน" last paragraph (one line, the book's three kinds) | brief |
| 7.1 Three stages, nine steps (Figure 7.3) | p.206 | 7-1 · h2 "เก้าขั้นของบทนี้" + figure with episode per step (ปรับจากรูป 7.3) | taught |
| 7.2 Dataset: 1,100 pairs made for the book; JSON; 204 KB; appendix B alternatives; Listing 7.1 download | p.207 | 7-1 · h2 "1,100 คู่" paragraph 1 (JSON glossed; file local and identical, not downloaded) + code + run | taught |
| 7.2 Entry structure: instruction / input / output; empty input (entries 50, 999) | p.207-208 | 7-1 · same h2, run + paragraph 2 | taught |
| 7.2 Prompt styles Alpaca vs Phi-3 (Figure 7.4); why Alpaca | p.208-209 | 7-1 · h2 "Alpaca กับ Phi-3" paragraphs 1-2 (prompt style, Alpaca, Phi-3 glossed) + figure (ลองรันจริง, ปรับจากรูป 7.4) | taught |
| 7.2 Exercise 7.1 changing prompt styles | p.209 | 7-1 · h2 "Exercise 7.1" (task, appendix C code, our run on entry 50, our 56.4 vs 38.9 tokens; the book's ~17% faster and score ~50, labelled) | taught |
| 7.2 Listing 7.2 format_input; desired_response; entries 50 and 999 printed | p.209-210 | 7-1 · h2 "format_input" + code + two runs | taught |
| 7.2 Listing 7.3 split 85/10/5 = 935 / 110 / 55 | p.210 | 7-1 · h2 "แบ่ง 935 / 110 / 55" + code + run (order train, test, val) | taught |
| 7.3 Step 2 of stage 1 (Figure 7.5); default vs custom collate function | p.211-212 | 7-2 · hook (our 91 vs 61) + h2 "collate function ตัวที่ต้องเขียนเอง" paragraph 1 (collate glossed) | taught |
| 7.3 Five substeps 2.1-2.5 (Figure 7.6) | p.212 | 7-2 · same h2 paragraph 2 + figure (ปรับจากรูป 7.6, episode per substep) | taught |
| 7.3 Listing 7.4 InstructionDataset, pretokenize (Figure 7.7) | p.212-213 | 7-2 · h2 "InstructionDataset" (pretokenize glossed; shared preamble token IDs from Figure 7.7) + code | taught |
| 7.3 endoftext as padding; ID 50256 via tiktoken | p.214 | 7-2 · h2 "เติมด้วย 50256" paragraph 1 + code + run | taught |
| 7.3 Per-batch padding (Figure 7.8); custom_collate_draft_1 and the toy batch | p.214-215 | 7-2 · same h2 paragraphs 2-3 (the +1 and [:-1] trick walked through on [5, 6]) + code + run | taught |
| 7.3 Targets = inputs shifted by one plus an end token (Figures 7.9-7.10); custom_collate_draft_2 | p.216-218 | 7-2 · h2 "เป้าคือ input ที่เลื่อนไปหนึ่งช่อง" + code + run + figure (ลองรันจริง, ปรับจากรูป 7.8 และ 7.10) + two paragraphs (first 50256 = stop signal, eos_id link; the rest is filler) | taught |
| 7.3 Replace padding with -100 but keep the first 50256 (Figures 7.11-7.12) | p.218-219 | 7-3 · hook (target row 2) + h2 "เปลี่ยน 50256 ส่วนเกินเป็น -100" paragraph 1 | taught |
| 7.3 allowed_max_length parameter (1,024 context) | p.218 | 7-3 · same h2 paragraph 2 ; h2 "allowed_max_length" (our length-3 run, not in the book; never fires on this data) + figure (ลองรันจริง, ปรับจากรูป 7.12) | taught |
| 7.3 Listing 7.5 custom_collate_fn and its output | p.220-221 | 7-3 · first h2 code + run | taught |
| 7.3 Cross-entropy demo 1.1269 / 0.7936 / 1.1269; ignore_index=-100 default; other IDs error | p.221-222 | 7-3 · h2 "ทำไมต้อง -100" (ignore_index glossed) + code + run + our IndexError run | taught |
| 7.3 Masking instruction tokens (Figure 7.13); reason: focus on responses, less overfitting | p.222 | 7-3 · h2 "ปิดส่วนคำสั่งด้วย -100 ด้วยดีไหม" paragraph 1 (instruction masking glossed, our entry-999 count first) + paragraph 2 + figure (ลองรันจริง) | taught |
| 7.3 Researchers divided; Shi et al. 2024 (not masking helps); the chapter does not mask | p.223 | 7-3 · same h2 paragraph 2 | taught |
| 7.3 Exercise 7.2 instruction and input masking | p.223 | 7-3 · h2 "Exercise 7.2" (task, appendix C code, why instruction_length-1, our data-level run 54 -> 20 / 57 -> 15 / 52,760 -> 17,876; the book's ~4 points worse, labelled) | taught |
| 7.4 Data loaders step (Figure 7.14) | p.223-224 | 7-4 · hook (our shapes) | brief |
| 7.4 Device inside the collate function; cuda / cpu / mps; mps note | p.224 | 7-4 · h2 "ย้ายข้อมูลไป device" paragraphs 1-2 (mps glossed; the repo notebook ran on mps) + code | taught |
| 7.4 functools.partial with device and allowed_max_length=1024 | p.224 | 7-4 · h2 "partial" (partial glossed) + code | taught |
| 7.4 Listing 7.6 loaders (shuffle, drop_last, num_workers) and batch shapes | p.225-226 | 7-4 · h2 "data loader สามตัว" + code + run (our batch counts 116 / 7 / 14 and width range) + seed caveat | taught |
| 7.5 Loading a pretrained LLM (Figure 7.15); why 355M; 1.42 GB note | p.226-227 | 7-4 · h2 "GPT-2 ตัวกลาง 355M" paragraph 1 | taught |
| 7.5 Listing 7.7 configs and loading; download log | p.227-228 | 7-4 · same h2 paragraph 2 + code (not run) + sizes figure (วาดเอง); download log not reprinted | taught |
| 7.5 Untouched model on val_data[0]; generate returns input + output; slicing; the book's output | p.228-229 | 7-4 · h2 "ลองก่อน fine-tune" + prompt run + code + slicing figure (วาดเอง) + the book's answer + reading ; EVENING E1 slot for our 124M answer | taught |
| 7.6 Fine-tuning step (Figure 7.16); reuse calc_loss_loader / train_model_simple; initial loss 3.826 / 3.762 | p.229-230 | 7-5 · h2 "loss ก่อนฝึก" + code + book and repo outputs (mps difference) ; EVENING E2 slot for our 124M loss | taught |
| 7.6 Box: hardware limitations; switch to 124M; cloud GPUs; run-time table | p.230-231 | 7-5 · h2 "ฝึกบนอะไร ใช้เวลาเท่าไร" + figure (ปรับจากตารางใน p.231, plus repo mps 3.35 min) + 0.86 vs 0.87 note ; EVENING E3 slot for our CPU probe | taught |
| 7.6 Listing 7.8 AdamW 5e-5, wd 0.1, 2 epochs, eval_freq 5; log; 0.87 min | p.231-232 | 7-5 · h2 "ฝึกสอง epoch" + code + book log excerpt + 232-step arithmetic + first-line-after-one-step note | taught |
| 7.6 Responses after each epoch; extra epochs not needed (overfitting) | p.232 | 7-5 · same h2 paragraph 3 (prepared vs cooked, endoftext written, text after it) + repo comparison ; h2 "เส้น loss" last paragraph | taught |
| 7.6 Loss plot (Figure 7.17): fast drop then slower | p.232-233 | 7-5 · h2 "เส้น loss ลงเร็วแล้วค่อยราบ" + figure (repo log, ปรับจากรูป 7.17) | taught |
| 7.6 Exercise 7.3 original Alpaca dataset (52,002 entries) | p.233 | 7-5 · h2 "Exercise 7.3" (task, ~50x, longer, GPU, batch / allowed_max_length advice from appendix C; not run) | brief |
| 7.7 Extracting responses (Figure 7.18); first three test entries side by side | p.233-236 | 7-5 · h2 "อ่านคำตอบสามข้อแรกเทียบเฉลย" + code + the book's output + reading (cumulus vs cumulonimbus) | taught |
| 7.7 Evaluation approaches: MMLU, chatbot arena, AlpacaEval; box conversational performance; human evaluation laborious; own test set | p.236-237 | 7-6 · hook + h2 "วัดคำตอบแบบไหนดี" (benchmark, MMLU, LLM-as-a-judge glossed) + flow figure (วาดเอง) | taught |
| 7.7 Listing 7.9 generate all 110, model_response, save JSON; timings; save gpt2-medium355M-sft.pth | p.237-238 | 7-5 · h2 "เก็บคำตอบทั้ง 110 ข้อ" (tqdm, sft glossed) + code + repo file excerpt (first entry + chlorine "C") | taught |
| 7.8 Llama 3 8B via Ollama (Figure 7.19); Ollama note (llama.cpp, inference only); box web APIs / GPT-4 | p.238-239 | 7-6 · h2 "Ollama" paragraph 1 (Ollama glossed) | taught |
| 7.8 Installing and running Ollama (Figure 7.20); ollama run llama3, 4.7 GB; llamas example; not deterministic; /bye | p.239-241 | 7-6 · same h2 paragraph 2 + command block | taught |
| 7.8 Box: alternative models (16 GB RAM, phi3 3.8B ~8 GB, 70B) | p.241 | 7-6 · same h2 paragraph 3 (+ the command slip) | brief |
| 7.8 check_if_running with psutil; box new Python session | p.241-242 | 7-6 · h2 "เช็กก่อนว่า Ollama รันอยู่" + code | brief |
| 7.8 Listing 7.10 query_model via REST API (seed, temperature 0, num_ctx) | p.242-243 | 7-6 · h2 "query_model" (REST API glossed) + code | taught |
| 7.8 Scoring the first three responses: 85 / 40 / 95; partial credit | p.243-246 | 7-6 · h2 "ลองให้ Llama 3 ให้คะแนนสามข้อ" + code + table (our one-line summaries) + our "my own response" observation ; EVENING E4 optional slot | taught |
| 7.8 Listing 7.11 integer-only scores; average 50.32; non-determinism; repeat and average | p.246-247 | 7-6 · h2 "เฉลี่ยทั้ง 110 ข้อ: 50.32" + code + book and repo (49.45) outputs + scores figure (วาดเอง) | taught |
| 7.8 Ways to improve; Note: Llama 3 8B base 58.51, instruct 82.6 | p.247 | 7-6 · same h2 last paragraph (reference scores) + h2 "อยากได้คะแนนสูงขึ้น" (four lines) | taught |
| 7.8 Exercise 7.4 LoRA | p.247 | 7-6 · last paragraph (pointer) ; 7-7 · h2 "Exercise 7.4" (task, appendix C code, 1.30 vs 1.80 min, ~28%, ~50; our appendix E timing contrast, labelled as a guess) | taught |
| 7.9 Conclusions (Figure 7.21) | p.247-248 | 7-7 · h2 "ทางทั้งเล่ม" + whole-book figure with ตอนที่ per step (ปรับจากรูป 7.21) | taught |
| 7.9.1 What's next: preference fine-tuning (DPO folder); bonus material | p.247-248 | 7-7 · h2 "ไปต่อจากนี้" (preference fine-tuning, DPO glossed) | brief |
| 7.9.2 Staying up to date: arXiv, X, Reddit r/LocalLLaMA, the author's blog | p.248 | 7-7 · h2 "ตามข่าววงการให้ทัน" (arXiv glossed) | taught |
| 7.9.3 Final words; Axolotl, LitGPT | p.248-249 | 7-7 · h2 "คำปิดของผู้เขียน" | taught |
| Summary (seven points) | p.249-250 | 7-7 · h2 "สรุปท้ายบท" (seven points retold one line each as a lookup list, each pointing to its episode; fixer 2026-12-18) | brief (lookup list, no new teaching) |
| Appendix C answers 7.1-7.4 | p.307-310 | 7-1, 7-3, 7-5, 7-7 · the four Exercise h2 | taught |

## Key points per section (our words) and where they land

- Opener / 7.1: a pretrained model only continues text (the book's 355M repeats the passive instruction); chapter 7 keeps the original head and trains next-token on instruction + answer text; 9 steps in 3 stages. -> 7-1 hook, h2 1-2.
- 7.2: 1,100 instruction / input / output dicts; Alpaca vs Phi-3 layouts (ours 56.4 vs 38.9 tokens); format_input skips an empty input; split 935 / 110 / 55. -> 7-1 h2 3-7.
- 7.3 (first half): pad each batch to its own longest (61 vs the set's 91); collate function; pretokenized InstructionDataset; targets shifted by one plus one end token. -> 7-2.
- 7.3 (second half): extra padding in targets becomes -100, which cross_entropy ignores; the first 50256 stays as the stop signal; optional truncation; masking instructions is debated and left as Exercise 7.2 (~4 points worse). -> 7-3.
- 7.4-7.5: loaders give 116 / 7 / 14 batches of varying width; device inside the collate; partial; 355M chosen as 124M is too small; generate returns prompt + answer, slice it off. -> 7-4.
- 7.6-7.7 (responses): same loop as pretraining; 3.826 -> 0.300 in 232 steps; correct passive after 2 epochs; three test answers include a near miss; 110 answers saved to JSON. -> 7-5.
- 7.7 (evaluation) - 7.8: exact match cannot grade free answers; LLM grader (Llama 3 8B via Ollama, query_model); 85 / 40 / 95; average 50.32 (repo 49.45); references 58.51 / 82.6; ways to improve. -> 7-6.
- Exercise 7.4 / 7.9 / Summary: LoRA ~28% faster on L4 with the same ~50 score; the book's 9 steps mapped to ตอนที่ 1-42; DPO as an optional next step; how to keep up; the author's view. -> 7-7.
