# Coverage map · Build a Large Language Model (From Scratch) (Sebastian Raschka, Manning 2025) · Appendix A "Introduction to PyTorch"

Source: the book PDF, printed p.251-288 (PDF p.273-310); exercise answers in appendix C p.310-312. Titles and page ranges only, no book text.
Placement: own episode set after chapter 3, before chapter 4 (Chi 2026-12-07). Episodes `appendix-a-1` (A.1-A.2, p.251-261, ตอนที่ 13), `appendix-a-2` (A.3-A.4, p.261-265, ตอนที่ 14), `appendix-a-3` (A.5, p.265-269, ตอนที่ 15), `appendix-a-4` (A.6-A.7, p.270-278, ตอนที่ 16), `appendix-a-5` (A.8-A.9 and Summary, p.278-288, ตอนที่ 17).
Runs: every listing run for real (Windows 11, Python 3.12, torch 2.15.0 CPU, no GPU). All printed outputs matched the book except: the torch version; the shuffle order of the DataLoader (same groups, other order; drop_last drops another row); `.grad` prints without the tuple the book shows on p.264. GPU-only parts (.to("cuda"), Exercise A.4 GPU time, nccl DDP) are retold from the book with pages; our CPU stand-ins are labelled (device-agnostic loop on CPU, CPU matmul timings, two-process gloo DDP).
Status: filled 2026-12-10 by the writer. 76 rows: 64 taught, 9 brief, 3 expander, 0 skipped. Reading time 8 / 5 / 7 / 10 / 9 min (fixer recount 2026-12-10: prose incl. quiz / 1050 plus code and output lines / 30; figures not counted). Panel fixes applied 2026-12-10 (see fix-log in the chapter scratch).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: what the appendix is for; skip if you know deep learning | p.251 | a-1 · opening paragraph (why it sits before chapter 4; the book's "skip if you know deep learning" with page) | brief |
| A.1 PyTorch: open source, most used in research since 2019 (Papers With Code), ~40% in Kaggle 2022 | p.251 | a-1 · h2 "PyTorch สามชั้น" paragraph 1 | taught |
| A.1 Usability with flexibility | p.251-252 | a-1 · same h2 paragraph 1 | brief |
| A.1.1 Three components: tensor library (NumPy + GPU), autograd, deep learning library (Figure A.1) | p.252 | a-1 · same h2 paragraph 2 + figure (ดัดแปลงจากรูป A.1 p.252, with the episode of each part) | taught |
| A.1.2 AI / machine learning / deep learning (Figure A.2) | p.252-253 | a-1 · h2 "deep learning ฝึกยังไง" paragraph 1 (points back to ตอนที่ 1, which taught the nesting with a figure) | brief (taught in ep 1) |
| A.1.2 Machine learning uses (recommendation, spam, voice, self-driving); deep learning for unstructured data | p.253 | a-1 · same h2 paragraph 1 (by pointing back) | brief |
| A.1.2 Supervised learning workflow: training, evaluation, inference (Figure A.3) | p.253-254 | a-1 · same h2 paragraphs 2 (spam example, supervised learning glossed) | taught |
| A.1.2 LLM version: labels from the text itself (next word); generation at inference | p.254 | a-1 · same h2 paragraph 3 (links ep 2 self-supervised, ep 6 shifted targets) | taught |
| A.1.3 Python version one or two releases older | p.254 | a-1 · h2 "ติดตั้ง" list item 1 | taught |
| A.1.3 CPU vs GPU builds; pip install torch; CUDA; ROCm note; pytorch.org menu (Figure A.4) | p.255 | a-1 · same h2 list item 2 (CUDA glossed) | taught (ROCm note skipped: one-line pointer to a URL) |
| A.1.3 Pin torch 2.4.0; torch.__version__ | p.256 | a-1 · same h2 list item 3 + our run (2.15.0+cpu) | taught |
| A.1.3 Box: PyTorch and Torch (Lua) | p.256 | a-1 · expander "ทำไมชื่อ PyTorch" | expander |
| A.1.3 torch.cuda.is_available(); GPU not required for early chapters | p.256 | a-1 · same h2 code + our run (False) + paragraph after | taught |
| A.1.3 Google Colab GPU runtime (Figure A.5) | p.257 | a-1 · same h2 paragraph after the run | brief |
| A.1.3 Box: PyTorch on Apple Silicon, mps | p.257 | a-1 · same paragraph; again in a-5 device section | taught |
| Exercise A.1 install; Exercise A.2 environment check script | p.257 (answers p.310-311) | a-1 · same h2 last paragraph (our run of the check script: what passed, what is deliberately not installed) | taught |
| A.2 Tensors generalise vectors/matrices; rank (Figure A.6) | p.258 | a-1 · h2 "tensor มีกี่มิติ" paragraphs 1-2 (scalar, matrix, rank glossed) + figure (ดัดแปลงจากรูป A.6 p.258, values of Listing A.1) | taught |
| A.2 Tensors as data containers; NumPy-like plus autograd and GPU; box NumPy-like API | p.258 | a-1 · paragraph after the figure (NumPy glossed in h2 1) | taught |
| A.2.1 Listing A.1 creating 0D-3D tensors | p.258-259 | a-1 · same h2 code | taught |
| A.2.2 int64 default; float32 from floats; why float32; .to(torch.float32) | p.259-260 | a-1 · h2 "ชนิดของตัวเลข" (dtype glossed) + code + run + paragraph | taught |
| A.2.3 .shape, .reshape, .view | p.260 | a-1 · h2 "shape, view และ .T" code + run | taught |
| A.2.3 Two syntaxes because of Lua Torch roots; view needs contiguous memory, reshape copies | p.260-261 | a-1 · same h2 last paragraph (links the .contiguous() of ep 12) + expander | taught |
| A.2.3 .T transpose is not reshape | p.261 | a-1 · same h2 paragraph after run + our view-vs-.T figure (วาดเอง) | taught |
| A.2.3 .matmul and @ | p.261 | a-1 · same h2 paragraph (our 14 = 1·1+2·2+3·3) | taught |
| A.3 Autograd and dynamic computation graphs; graph defined | p.261-262 | a-2 · h2 "ทายหนึ่งข้อ" last paragraph (computation graph glossed) | taught |
| A.3 Listing A.2 logistic regression forward pass; loss | p.262 | a-2 · same h2 (logistic regression, sigmoid, loss glossed; three steps with our full-precision z and a) + code + run | taught |
| A.3 Figure A.7 graph; PyTorch builds it in the background | p.262 | a-2 · figure (ดัดแปลงจากรูป A.7-A.8 p.262-263, real numbers) | taught |
| A.4 requires_grad builds the graph; backpropagation = chain rule (Figure A.8) | p.263 | a-2 · h2 "ไล่ย้อนจาก loss" paragraphs 1-2 (partial derivative, chain rule glossed) | taught |
| A.4 Box: partial derivatives and gradients | p.263 | a-2 · same h2 paragraph 1 | taught |
| A.4 What you need to know: chain rule gives gradients to minimise the loss (gradient descent ahead in A.7) | p.263-264 | a-2 · same h2 paragraph after the figure (one line in our words, tied to the w1 example) | taught |
| A.4 Listing A.3 grad(), retain_graph; outputs -0.0898, -0.0817 | p.264 | a-2 · h2 "ให้ PyTorch คิดให้" paragraph 1 + code + run; our hand check in h2 2 | taught |
| A.4 .backward() fills .grad of leaf nodes | p.264 | a-2 · same h2 (leaf node glossed) + code + run (note: real print has no tuple) | taught |
| A.4 No manual calculus needed | p.265 | a-2 · same h2 last paragraph | taught |
| A.5 Multilayer perceptron (Figure A.9) | p.265 | a-3 · h2 "เครือข่ายสามชั้น" paragraph 1 (MLP, hidden layer glossed) + our layer figure | taught (figure A.9 replaced by our 50-30-20-3 figure) |
| A.5 Subclass nn.Module: __init__ layers, forward, backward not written | p.265 | a-3 · same h2 paragraph 2 (links ep 10) | taught |
| A.5 Listing A.4; Sequential; ReLU between layers; matching sizes; logits | p.266-267 | a-3 · same h2 paragraph 3 (Sequential, ReLU, logits glossed) + code + run | taught |
| A.5 num_inputs/num_outputs as variables for reuse | p.266 | a-3 · paragraph after the run | taught |
| A.5 Trainable parameter count 2,213; requires_grad counts as trainable | p.267 | a-3 · h2 "นับพารามิเตอร์" + figure (our per-layer split) + code + run | taught |
| A.5 Linear = weight matrix + bias; feedforward / fully connected | p.267 | a-3 · same h2 paragraphs 1 and last | taught |
| A.5 layers[0].weight, shape [30, 50], bias, requires_grad default | p.267 | a-3 · same h2 last paragraph (links Exercise 3.1 in ep 10) | taught |
| A.5 Random init differs per run; small random numbers break symmetry | p.267-268 | a-3 · h2 "เลขสุ่มตั้งต้น" paragraphs 1-2 (our 0.0804 vs book 0.1174) | taught |
| A.5 manual_seed(123) reproduces | p.268 | a-3 · same h2 code + run (matches book) | taught |
| A.5 Forward pass on a random X; model(x) calls forward; three scores | p.268 | a-3 · h2 "ส่งข้อมูลผ่านโมเดล" paragraph 1 + code + run | taught |
| A.5 grad_fn=<AddmmBackward0> | p.268-269 | a-3 · same h2 paragraph after run (grad_fn glossed) | taught |
| A.5 torch.no_grad() for inference | p.269 | a-3 · same paragraph (no_grad glossed) | taught |
| A.5 Return logits; loss functions combine softmax for efficiency/stability; softmax by hand; near-equal shares untrained | p.269 | a-3 · same h2 paragraphs 2-3 + our softmax figure | taught |
| A.6 Dataset and DataLoader idea (Figure A.10) | p.270 | a-4 · h2 "Dataset บอกวิธีหยิบ" paragraph 1 (links ep 6) | taught (figure A.10 told in prose) |
| A.6 Listing A.5 toy data; label rule (start at 0, below output count) | p.270-271 | a-4 · h2 "ข้อมูลห้าแถว" + code | taught |
| A.6 Listing A.6 ToyDataset: __init__, __getitem__, __len__; len 5 | p.271-272 | a-4 · h2 "Dataset บอกวิธีหยิบ" list + code | taught |
| A.6 Listing A.7 DataLoader; epoch; reshuffle each epoch; short last batch | p.272 | a-4 · same h2 code + run + our batch figure + paragraphs (epoch glossed; our order differs from the book, said plainly) | taught |
| A.6 Listing A.8 drop_last | p.273 | a-4 · same h2 code + our run (2 batches) + paragraph (which row drops depends on the order: ours vs book; this is the loader the training loop uses) | taught |
| A.6 num_workers: main process vs workers (Figure A.11); small data, notebooks; 4 often good | p.273-274 | a-4 · h2 "num_workers" paragraphs 1-2 (worker process glossed; figure A.11 told in prose) + our Windows main-guard note | taught |
| A.7 Listing A.9 training loop: model(2,2), SGD lr 0.5, 3 epochs, zero_grad/backward/step; losses | p.274-275 | a-4 · h2 "วงวนการฝึก" (optimizer, learning rate, cross entropy glossed) + our loop figure + list + code + run | taught |
| A.7 lr and epochs as hyperparameters | p.275 | a-4 · same h2 paragraph after run | taught |
| A.7 Exercise A.3 parameter count | p.275 (answer p.311) | a-4 · same h2 last paragraph (752 by hand and by run, checked against appendix C) | taught |
| A.7 Validation set vs test set | p.275 | a-4 · same h2 (validation set glossed) + quiz 3 | taught |
| A.7 model.train()/model.eval(); dropout, batch norm | p.275-276 | a-4 · same h2 paragraph (links ep 11) | taught (batch norm not named) |
| A.7 cross_entropy applies softmax inside; step = subtract lr x gradient; zero_grad note | p.276 | a-4 · list items 2, 3, 5 | taught |
| A.7 Predictions: logits, softmax (set_printoptions), argmax, ==, sum, 100% | p.276-277 | a-4 · h2 "ทายถูกกี่แถว" paragraphs 1-2 (argmax glossed) + code + run | taught |
| A.7 Listing A.10 compute_accuracy; scales by batching; .item() | p.277-278 | a-4 · same h2 paragraph + code + run (1.0, 1.0) | taught |
| A.8 torch.save(state_dict); .pth/.pt | p.278-279 | a-5 · h2 "เก็บโมเดลลงไฟล์" paragraph 1 (state_dict glossed) + our file figure (5,885 bytes, six keys) | taught |
| A.8 load_state_dict; architecture must match | p.279 | a-5 · same h2 paragraph 2 + code + run + weights_only note | taught |
| A.9 GPU intro: single then multiple | p.279 | a-5 · opening paragraph | brief |
| A.9.1 Device concept; cuda.is_available; .to("cuda"); device='cuda:0'; cuda:1 | p.279-280 | a-5 · h2 "tensor อยู่บน device ไหน" (device glossed) + code + our run (AssertionError) + book output with page | taught |
| A.9.1 Mixed devices -> RuntimeError | p.280 | a-5 · same h2 last paragraph (short quote with page) + quiz 2 | taught |
| A.9.2 Listing A.11 three-line change; device-agnostic line; no speedup for tiny model | p.280-281 | a-5 · h2 "ฝึกบน GPU ตัวเดียว" + code + our CPU run (same losses) | taught |
| A.9.2 Box: PyTorch on macOS (mps device line) | p.282 | a-5 · same h2 paragraph after run | taught |
| Exercise A.4 CPU vs GPU matmul | p.282 (answer p.311-312) | a-5 · same h2 last paragraphs (book's V100 63.8 vs 13.8 microseconds from appendix C; our CPU-only timings; GPU part not run) | taught (GPU half retold) |
| A.9.3 Distributed training: why | p.282 | a-5 · h2 "หลาย GPU" paragraph 1 | brief |
| A.9.3 DDP: process per GPU, model copies, DistributedSampler, averaged gradients (Figures A.12-A.13) | p.282-283 | a-5 · same h2 paragraphs 1-2 (DDP glossed) + figure (ดัดแปลงจากรูป A.12-A.13 p.283, our CPU numbers) | taught |
| A.9.3 Speedup ~2x / 8x; DDP needs a script, not a notebook | p.283-284 | a-5 · paragraph after the figure | taught |
| A.9.3 Listing A.12 imports; Listing A.13 ddp_setup, nccl, DistributedSampler, pin_memory, DDP wrap, set_epoch, mp.spawn, rank, destroy_process_group | p.284-286 | a-5 · four-item list (rank, DistributedSampler glossed) + shortened code | taught |
| A.9.3 Box: CUDA_VISIBLE_DEVICES | p.286 | a-5 · expander | expander |
| A.9.3 Outputs with one and two GPUs; duplicate prints; rank == 0 | p.287 | a-5 · expander (our run prints the header and exits with 0 GPUs) | expander (retold) |
| A.9.3 Box: Fabric as an alternative API | p.288 | a-5 · expander last sentence | brief |
| Summary (eight points) | p.288 | a-5 · h2 "ปิดภาคผนวก A" (two sentences; the episodes teach each point) | brief (no recap, by rule) |

## Key points per section (our words) and where they land

- A.1: PyTorch = tensor library + autograd + deep learning parts; supervised learning trains on labelled examples, then predicts; for an LLM the label is the next word -> a-1 h2 1-2.
- A.1.3: pip install torch picks CPU or CUDA; check version and cuda; no GPU is fine for early chapters (Colab, mps) -> a-1 h2 3.
- A.2: rank = number of indexes; float32 default for floats; view keeps order, .T flips; @ multiplies -> a-1 h2 4-6.
- A.3-A.4: the computation is a graph; backpropagation walks it back with the chain rule; requires_grad marks what to track; .backward() fills .grad (our hand numbers equal autograd) -> a-2 all h2.
- A.5: nn.Module with Sequential; parameters live in Linear layers (2,213); random init breaks symmetry; forward returns logits; no_grad for prediction -> a-3 all h2.
- A.6: Dataset = how to fetch one row; DataLoader = shuffle and batch; epoch; drop_last; num_workers trade-off -> a-4 h2 1-3.
- A.7: five steps per batch; lr and epochs are hyperparameters tuned on a validation set; train/eval modes; argmax to labels; accuracy in batches -> a-4 h2 4-5.
- A.8: save state_dict, rebuild the same class, load -> a-5 h2 1.
- A.9: tensors live on a device; same device or error; three lines make the loop device-agnostic; DDP copies the model per GPU, splits data, averages gradients -> a-5 h2 2-4.
