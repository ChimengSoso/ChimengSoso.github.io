# Coverage map · Build a Large Language Model (From Scratch) (Sebastian Raschka, Manning 2025) · Appendix D "Adding bells and whistles to the training loop"

Source: the book PDF, printed p.313-321 (PDF p.335-343). Titles and page ranges only, no book text. Appendix C has no section for appendix D, and appendix D has no exercises.
Placement: own episode set after chapter 5 (Chi 2026-12-07). Episodes `appendix-d-1` (opener, D.1-D.2, p.313-317, ตอนที่ 28) and `appendix-d-2` (D.3-D.4, p.317-321, ตอนที่ 29).
Runs: every listing run for real (Windows 11, Python 3.12, torch 2.15.0 CPU). All printed numbers matched: warmup_steps 27, 0.0411 / 0.0185, the first four log lines and two samples of the 15-epoch run, last line 0.035 / 6.936 (book 6.938). Book inconsistency: its text and the captions of figures D.1-D.2 say 20 warmup steps; the code prints 27 and the episodes follow the code. The toy gradient matrix [[1, 2], [2, 4]] is the book's own (p.318; the PDF text drops the matrix image, but its norm 5 and factor max_norm/norm = 1/5 match), credited to the book with the page. Our additions: global gradient norm 2.2213 behind 0.0411 -> 0.0185, per-step gradient norms of the 15-epoch run, and a same-seed train_model_simple run at constant lr 0.001 for comparison (one seed, labelled a hint).
Status: filled 2026-12-11 by the writer; review panel fixes applied 2026-12-11 (fixer). 20 rows: 18 taught, 2 brief, 0 skipped. Reading time 4 / 6 min (Thai characters of the body incl. quiz / 1050).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: the appendix adds warmup, cosine decay and clipping to the training function for chapters 5-7 | p.313 | d-1 · opening paragraph + h2 "เริ่มจากของเดิมของบทที่ 5" paragraph 1 | taught |
| Opener: re-create GPTModel (seed 123, context 256) and the The Verdict loaders, same values as chapter 5 | p.313-314 | d-1 · same h2 paragraph 1 + abridged code (links ตอนที่ 24) | brief (identical to ch5, already taught) |
| D.1 Warmup idea: from initial_lr up to peak_lr; small first updates lower the risk of destabilising updates | p.314 | d-1 · h2 "warmup" paragraphs 1-2 (term glossed; our driving analogy marked สมมุติ; our reading marked ผม) | taught |
| D.1 Example settings: 15 epochs, 0.0001 -> 0.01 | p.315 | d-1 · same h2 paragraph 3 + code | taught |
| D.1 Warmup is usually 0.1%-20% of total steps; total_steps and int(0.2 x total) = 27 | p.315 | d-1 · same h2 paragraph 3 + code + run | taught |
| D.1 Book says "20 warmup steps" next to the printed 27 (also figure D.1 caption) | p.315-316 | d-1 · paragraph after figure 1 (our run reaches 0.01 at step 27) | taught |
| D.1 Loop template: lr_increment, global_step, set param_group["lr"], track_lrs; loss/update omitted | p.315 | d-1 · same h2 code + two paragraphs after (why set param_group each step) | taught |
| D.1 Plot of the warmup (figure D.1) | p.315-316 | d-1 · figure 1 (ลองรันจริง, ปรับจากรูป D.1) + run excerpt | taught |
| D.2 Cosine decay: lr follows a cosine curve after warmup; popular variant goes to near zero along a half-cosine | p.316 | d-1 · h2 "cosine decay" paragraph 2 (term glossed, annealing as the code comment's name) | taught |
| D.2 Why: slower updates late lower the risk of overshooting the loss minimum, keep late training stable | p.316 | d-1 · same h2 paragraph 1 (book's reason after our analogy) | taught |
| D.2 Code: min_lr = 0.1 x initial_lr, progress, 0.5 x (1 + cos(pi x progress)) | p.316-317 | d-1 · same h2 code + two paragraphs (our three-point check 1 / 0.5 / 0) | taught |
| D.2 Plot of warmup + cosine (figure D.2) | p.317 | d-1 · figure 2 (ลองรันจริง, ปรับจากรูป D.2) + run excerpt + paragraph (last step 0.0000121 not min_lr, why) | taught |
| D.3 Clipping idea: threshold, gradients scaled down; clip_grad_norm_ with max_norm=1.0 | p.317 | d-2 · h2 "gradient clipping" paragraph 1 (term glossed) | taught |
| D.3 "Norm" = length of the gradient vector, L2 / Euclidean norm; formula for a vector | p.317 | d-2 · same h2 paragraph 2 (term glossed, our [3, 4] -> 5 example) | taught |
| D.3 Same for matrices: example with norm 5, factor max_norm / norm = 1/5, scaled matrix | p.318 | d-2 · same h2 paragraph 3 (the book's matrix [[1, 2], [2, 4]], p.318, plus why max_norm / norm gives length 1) + figure (วาดเองจากตัวอย่างของเล่ม p.318) + paragraph after (direction kept, untouched below the cap, one factor for the whole model) | taught |
| D.3 New model, loss of one batch, backward fills .grad | p.318 | d-2 · h2 "ลองกับโมเดลจริง" paragraph 1 + code | taught |
| D.3 find_highest_gradient; 0.0411 before, 0.0185 after clipping | p.318-319 | d-2 · same h2 code + run + two paragraphs (our global norm 2.2213 and factor 0.450 explain the drop) | taught |
| D.4 train_model = train_model_simple + warmup, cosine, clipping (annotated diff); peak_lr read from the optimizer; clip only after warmup; returns track_lrs | p.319-320 | d-2 · h2 "train_model" paragraph 1 + flow figure (วาดเอง) + abridged code + paragraph "สังเกตสามอย่าง" | taught |
| D.4 Calling it: seed 123, AdamW(weight_decay=0.1), peak_lr 0.001, 15 epochs, eval_freq 5, eval_iter 1, initial_lr = min_lr = 1e-5 | p.320 | d-2 · h2 "ฝึก 15 epoch" code + paragraphs (peak_lr variable is unused; AdamW default 0.001 matches; this run's 0.00001 -> 0.001 -> 0.00001 vs the 0.01 demo; unused initial_lr/min_lr defaults) | taught |
| D.4 ~5 min on a MacBook Air; printed log; overfits on the tiny data but the function works; try a larger dataset and compare with train_model_simple | p.321 | d-2 · same h2 log + three paragraphs (our 36.5 min, memorised passage checked in the file) + h2 "clipping ทำงานตอนไหน" (ours) + h2 "เทียบกับ train_model_simple" (our same-seed comparison; Gutenberg bonus pointer, ตอนที่ 24) | taught (larger-data comparison: brief, we only compare on The Verdict) |

## Key points per section (our words) and where they land

- Opener: the three techniques plug into the chapter 5 loop; same model and data as chapter 5. → d-1 opening + h2 1.
- D.1: warmup starts small and adds the same amount each step until the peak; counted in steps (here 27 of 135); reason: avoid big early updates. → d-1 h2 2.
- D.2: after the peak the lr falls along half a cosine wave, slow-fast-slow, almost to min_lr; reason: do not overshoot late. → d-1 h2 3.
- D.3: L2 norm = length of all gradients together; over max_norm, every gradient is multiplied by max_norm / norm; the whole model shares one factor. → d-2 h2 1-2.
- D.4: train_model adds two places per step (set lr before the loss, clip after backward from step 27); the 15-epoch run reproduces the book and still overfits. → d-2 h2 3-4; our measurements in h2 5-6.
