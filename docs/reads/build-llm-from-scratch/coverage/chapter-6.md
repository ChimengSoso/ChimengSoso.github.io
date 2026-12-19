# Coverage map · Build a Large Language Model (From Scratch) (Sebastian Raschka, Manning 2025) · Chapter 6 "Fine-tuning for classification"

Source: the book PDF, printed p.169-203 (PDF p.191-225), plus appendix C "Chapter 6" (p.306-307) for the exercise answers. Titles and page ranges only, no book text.
Episodes (split by coverage): `chapter-6-1` = ตอนที่ 30 (opener, 6.1-6.2, p.169-175), `chapter-6-2` = ตอนที่ 31 (6.3, p.175-181), `chapter-6-3` = ตอนที่ 32 (6.4-6.5, p.181-190), `chapter-6-4` = ตอนที่ 33 (6.6-6.7, p.190-200), `chapter-6-5` = ตอนที่ 34 (6.8, Exercises 6.1-6.3, Summary, p.200-203 + appendix C p.306-307). Exercise results are grouped in 6-5 (after the real training, so they can be compared with 95.67%); each exercise is announced at its book position with a pointer.
Runs (SCRATCH/bllm6/run-notes/run.md, also MAIN/.reads-src/build-llm-from-scratch/ch06-run.md): every listing run for real on CPU (Windows 11, Python 3.12, torch 2.15.0, i7-1355U). All printed numbers matched to every digit, including the whole 5-epoch log and 97.21 / 97.32 / 95.67; our run took 40.30 min (shared CPU) vs the book's 5.65 min. Exercise 6.3 run for real (75.67 vs appendix C 75.00). Exercises 6.1 and 6.2 run for real on the GPU computer 2026-12-13 (RTX 4060 Ti, torch 2.8.0+cu128, one run each, 5 epochs; own typing of the ch4 GPTModel, the main variant there gave the same 97.21 / 97.32 / 95.67): 6.2 = 100.00 / 97.99 / 97.67 in 1.15 min (appendix C test 96.67), 6.1 = 83.85 / 82.55 / 84.33 in 5.47 min (appendix C test 78.33; the 6-point gap is not explained, said so in 6-5). CPU step cost 30.33 s and 7.04 s vs 2.69 s. Not run: Listing 6.1 download (file already local); gpt_download.py (TensorFlow; replaced by gpt2-small-124M.pth as in ch5).
Book slips noted: Summary prints the vocabulary as 50,256 (body uses 50,257), mentioned in 6-5 closing. Figure 6.14's example values and label order look garbled in the PDF; we redrew it with our own run's numbers instead.
Status: filled 2026-12-12 by the writer; updated 2026-12-12 by the panel fixer. 42 rows: 37 taught, 5 brief, 0 skipped. Reading time 4 / 3 / 4 / 5 / 4 min (Thai chars of the body incl. quiz, excluding SVG and code, / 1050).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: stage 3, fine-tune the pretrained LLM for classification (Figure 6.1) | p.169-170 | 6-1 · opening paragraphs (hook: our real run of the spam prompt) + h2 "fine-tune สองแบบ" | taught |
| 6.1 Instruction vs classification fine-tuning (Figures 6.2-6.3) | p.170-171 | 6-1 · h2 "fine-tune สองแบบ" paragraphs 1-2 + figure (ปรับจากรูป 6.2-6.3) + paragraph 3 (book's tumour example + our review-stars example) | taught |
| 6.1 Box: choosing the right approach | p.171 | 6-1 · same h2 paragraphs 4-5 (trade-off in our frame with our 1,045-message figure; sentiment analysis glossed; specialist easier than generalist; ch7 pointer) | brief |
| 6.2 Three-stage plan (Figure 6.4) | p.172 | 6-1 · h2 "สามช่วง สิบขั้น" + figure with episode per stage (ปรับจากรูป 6.4) | taught |
| 6.2 Note: SMS vs email; email datasets in appendix B | p.172 | 6-1 · h2 "SMS 5,572 ข้อความ" paragraph 2 | brief |
| 6.2 Listing 6.1 download and unzip; load with pandas (Figure 6.5) | p.172-173 | 6-1 · same h2 paragraph 1 (UCI, zip, .tsv explained; not run, file local) + code + run (5,572; pandas glossed) | taught |
| 6.2 Label counts; class imbalance | p.173-174 | 6-1 · same h2 run + paragraphs 3-4 (ham glossed, imbalance glossed; our 86.6% all-ham baseline) | taught |
| 6.2 Undersampling; Listing 6.2; note on other methods (appendix B) | p.174 | 6-1 · h2 "ตัด ham ให้เหลือเท่า spam" paragraph 1 + code (undersampling glossed; book's reasons) | taught |
| 6.2 Labels to 0 / 1, like token IDs with a vocabulary of two | p.174 | 6-1 · same h2 paragraph 2 | taught |
| 6.2 Listing 6.3 random_split 70/10/20; save CSV | p.175 | 6-1 · h2 "แบ่งสามกอง 70 / 10 / 20" paragraphs 1-2 (int() arithmetic 1,045 / 149 / 300) + code + run + our label counts + data figure (วาดเอง) | taught |
| 6.3 Sliding window of ch2 vs messages of different lengths; truncate vs pad | p.175-176 | 6-2 · opening (our length range 2-120) + h2 "ตัดให้สั้น หรือเติมให้ยาว" paragraphs 1-2 (truncate glossed) | taught |
| 6.3 Pad with the ID 50256 of endoftext, checked with tiktoken (Figure 6.6) | p.176 | 6-2 · same h2 paragraph 3 + code + run + figure (ปรับจากรูป 6.6, the book's token IDs) | taught |
| 6.3 Listing 6.4 SpamDataset (encode, longest, truncate, pad, getitem) | p.176-178 | 6-2 · h2 "SpamDataset" paragraph 1 + code | taught |
| 6.3 max_length 120; SMS length; 1,024 limit; val/test padded/truncated to 120, truncation optional | p.178 | 6-2 · same h2 paragraphs 2-3 + code + run + our padding share (about 3/4) + figure (ลองรันจริง วาดเอง) | taught |
| 6.3 Exercise 6.1 increasing the context length | p.179 | 6-2 · paragraph after the length figure (task, pointer) ; 6-5 · h2 "Exercise 6.1" (our real GPU run 84.33% vs appendix C 78.33%; our CPU step timing) | taught |
| 6.3 One batch: 8 messages x 120, class labels as targets (Figure 6.7) | p.179 | 6-2 · h2 "data loader" paragraph 1 + figure (our first batch's labels, ปรับจากรูป 6.7) | taught |
| 6.3 Listing 6.5 data loaders; shapes [8, 120] / [8]; 130 / 19 / 38 batches | p.180-181 | 6-2 · same h2 paragraph 2 + code + run + batch arithmetic paragraph | taught |
| 6.4 Model setup (Figure 6.8); BASE_CONFIG; Listing 6.6 loading GPT-2 | p.181-182 | 6-3 · h2 "โหลด GPT-2 ตัวเดิม" paragraph 1 + code (our .pth substitute, labelled) | taught |
| 6.4 Coherent-text check "Every effort moves you" | p.182 | 6-3 · same h2 paragraph 2 + run | taught |
| 6.4 Instruction prompt test: model repeats the question | p.183 | 6-1 · hook (code + run) ; 6-3 · same h2 paragraph 3 (book's reading) | taught |
| 6.5 Replace output layer 50,257 -> 2 (Figure 6.9) | p.183-184 | 6-3 · h2 "เปลี่ยนหัว" paragraphs 1-2 (classification head glossed) + model figure | taught |
| 6.5 Box: output layer nodes (one node possible, needs another loss; nodes = classes) | p.183 | 6-3 · same h2 paragraph 3 | brief |
| 6.5 print(model) | p.185 | 6-3 · same h2 paragraph 1 (structure described; output not reprinted) | brief |
| 6.5 Box: fine-tuning selected layers vs all layers | p.185 | 6-3 · h2 "แช่แข็งเกือบทั้งตัว" paragraphs 1-2 (our 7M-trainable number first, then the book's lower/upper-layer reason, attributed); compute side effect in 6-5 h2 "Exercise 6.2" | taught |
| 6.5 Freeze; Listing 6.7 new head; unfreeze last block + final_norm (Figure 6.10) | p.186-187 | 6-3 · same h2 paragraph 2 (freeze glossed) + code + our parameter counts (163,037,184 -> 124,441,346; 1,538; 7,090,946 / 117,350,400; link to ตอนที่ 21) + figure (ปรับจากรูป 6.9-6.10) | taught |
| 6.5 Exercise 6.2 fine-tuning the whole model | p.186 | 6-3 · paragraph after the model figure (task, pointer) ; 6-5 · h2 "Exercise 6.2" (our real GPU run 97.67% vs appendix C 96.67%; our CPU step timing) | taught |
| 6.5 "Do you have time": output [1, 4, 2]; last row (Figure 6.11) | p.187-189 | 6-3 · h2 "ออกมาสี่แถว ใช้แถวเดียว" + code + run | taught |
| 6.5 Causal mask: only the last token sees all tokens (Figure 6.12) | p.189-190 | 6-3 · h2 "ทำไมต้องแถวสุดท้าย" paragraph 1 + figure (ปรับจากรูป 6.12, no attention values) + our causal check run + our note that the last position is usually padding | taught |
| 6.5 Exercise 6.3 first vs last token | p.190 | 6-3 · last paragraph (task, pointer) ; 6-5 · h2 "Exercise 6.3" (our real run 75.67% vs appendix C 75.00%, appendix reason + causal mask) | taught |
| 6.6 Evaluation utilities (Figure 6.13); softmax/argmax over 2 outputs, softmax optional (Figure 6.14) | p.190-192 | Figure 6.13 stage = 6-1 · h2 "สามช่วง สิบขั้น" figure (step 7); softmax/argmax = 6-4 · h2 "สองค่า เป็นหนึ่งคำตอบ" + code + run + figure (our numbers, ปรับจากรูป 6.14) | taught |
| 6.6 Listing 6.8 calc_accuracy_loader; device line; initial accuracy ~ random | p.192-193 | 6-4 · h2 "ทายถูกกี่เปอร์เซ็นต์" (accuracy glossed; 50% because balanced) + code + run | taught |
| 6.6 Accuracy not differentiable; cross entropy of the last token; Listing 6.9; initial loss | p.193-194 | 6-4 · h2 "ฝึกด้วย loss" paragraphs 1-3 (differentiable glossed, our nudge example; last-row slice and no flatten) + code + run + our note on why the initial loss is above ln 2 | taught |
| 6.7 Training loop (Figure 6.15); Listing 6.10 train_classifier_simple; evaluate_model reused | p.195-197 | 6-4 · h2 "train_classifier_simple" (two differences vs ตอนที่ 25) + code | taught |
| 6.7 Run: AdamW 5e-5, wd 0.1, 5 epochs, eval_freq 50, eval_iter 5; ~6 min M3 / <0.5 min GPU; log | p.197 | 6-4 · h2 "ฝึกจริง 5 epoch" (650 steps, last log 600) + code + full log (ours = book) + timing paragraph (40.3 min, 2.69 s/step uncontended) + reproducibility note | taught |
| 6.7 Listing 6.11 plot_values; loss curves (Figure 6.16); no overfitting | p.198-199 | 6-4 · h2 "loss ชุดฝึกกับชุดตรวจ" + figure (ลองรันจริง, ปรับจากรูป 6.16) + paragraph (contrast with ตอนที่ 25) | taught |
| 6.7 Box: choosing the number of epochs | p.199 | 6-4 · same h2 last paragraph | taught |
| 6.7 Accuracy curves (Figure 6.17); eval_iter=5 caveat | p.199-200 | 6-4 · h2 "ความแม่นจบที่ 97.5%" paragraph 1 (multiples of 2.5%) + figure (ลองรันจริง, ปรับจากรูป 6.17) | taught |
| 6.7 Full-set accuracy 97.21 / 97.32 / 95.67; train vs test; val vs test; dropout / weight decay | p.200 | 6-4 · same h2 code + run + three paragraphs (287 / 300; the book's general val-vs-test reason, labelled; our note that the gap is 2-3 messages) | taught |
| 6.8 Use the model (Figure 6.18); Listing 6.12 classify_review; book's two examples | p.200-202 | 6-5 · h2 "classify_review" (min(max_length, 1,024)) + flow figure (วาดเอง) + code + run (book's two + our two) | taught |
| 6.8 Save and load the model | p.202 | 6-5 · h2 "เซฟไว้ใช้ต่อ" + code + our file size 548 MB explained | taught |
| Summary (seven points) | p.202-203 | 6-5 · h2 "ปิดบทที่ 6" (one paragraph; each point taught in its episode; 50,256 slip; bridge to appendix E) | brief (no recap, by rule) |
| Appendix C answers 6.1-6.3 | p.306-307 | 6-5 · three Exercise h2 + comparison figure (all four our runs, the book's numbers in brackets) | taught |

## Key points per section (our words) and where they land

- Opener / 6.1: a pretrained-only model just continues text (our spam-prompt run); instruction fine-tuning = many tasks via instructions, more data; classification fine-tuning = fixed labels only, cheaper. -> 6-1 opening + h2 1.
- 6.2: SMS Spam Collection 5,572 (ham 4,825, spam 747) is imbalanced; undersample ham to 747; labels 0/1; shuffle and split 1,045 / 149 / 300. -> 6-1 h2 3-5.
- 6.3: messages differ in length; pad (not truncate) with 50256 to the longest training message (120); val/test use 120; targets are one label per message; 130 / 19 / 38 batches of 8. -> 6-2 all h2.
- 6.4: load GPT-2 small with the chapter-5 config; coherent text proves the weights; it cannot answer instructions. -> 6-3 h2 1 (+ 6-1 hook).
- 6.5: swap out_head 768 -> 50,257 for 768 -> 2; freeze everything, train the head + last block + final LayerNorm (7.09M of 124.4M); use only the last token's row because the causal mask lets only it see the whole message. -> 6-3 h2 2-5.
- 6.6: softmax/argmax over 2 values gives the label; accuracy = correct / all, ~50% before training; train on cross entropy of the last token because accuracy gives no gradient. -> 6-4 h2 1-3.
- 6.7: same loop as pretraining, counting examples and measuring accuracy per epoch; 5 epochs reach 95.67% test with no train/val gap. -> 6-4 h2 4-7.
- 6.8: classify_review repeats the dataset steps then argmax of the last row; save/load state_dict. -> 6-5 h2 1-2.
- Exercises: first token 75.67% (ours, appendix 75.00%), whole model 97.67% (ours, appendix 96.67%), pad to 1,024 84.33% (ours, appendix 78.33%). -> 6-5 h2 3-5.
