# Coverage map · How Large Language Models Work (Edward Raff, Drew Farris, Stella Biderman, Manning 2025) · Chapter 4 "How LLMs learn"

Source: the book PDF, printed p.46-64 (PDF p.68-86). Titles and page ranges only, no book text.
Episodes: `chapter-4-1` (opener, 4.1 intro, 4.1.1 loss function, p.46-51), `chapter-4-2` (4.1.2 gradient descent, SGD, Adam, p.51-54), `chapter-4-3` (4.2, 4.2.1, p.54-58), `chapter-4-4` (4.3-4.5 and Summary, p.58-64). Reading time 7 / 9 / 8 / 10 min (after the panel fixes). Split into four (not three) because the chapter has two run-heavy halves of 4.1 and a 4.3-4.5 block that alone is ~9 min.
Runs: our demo.py (numpy 2.5.5, Python 3.13, Windows 11, 2026-12-06), every number in a "ลองรันจริง" block is toy arithmetic (no model, no download). Listing 4.1 typed from the book and run: 3.1415916535897743. Listing 4.2 (Modula-3) not run (no compiler); its three errors are attributed to the book and the listing is not reproduced. Figs 4.8-4.10 (ChatGPT transcripts) not re-asked; retold in our words.
Our additions, marked in the text: learning rate (the book says only "a little bit"), momentum run is heavy-ball not full Adam, the "2 extra numbers per parameter" count for Adam's 3x, the batch-spread observation, the "accuracy already 1.0 but cross-entropy keeps pushing" observation, cross-entropy as the real training loss behind the book's "point" picture, the 8-of-10 false-claim arithmetic, the spaghetti-to-run link, the incident-report prompt example, the shop-bonus incentive example; added by the fixer: the first gradient step worked by hand and the learning-rate limit of 1 for the toy basin, the RNN vs transformer mechanism (whole sentence known during training), the sampling link to ep 7, the "10% of the brain" example, the river-puzzle boat rule, "our reading" of the attention explanation, Sutton's chess and Go example, the instruction-tuning name, and the size-vs-novelty link. Episode references use the site numbers (ตอนที่ N), "Section X.Y" is always the book.
Status: filled 2026-12-06 by the writer; revised 2026-12-06 by the fixer after the review panel. 35 rows: 34 taught (2 of them in expanders), 1 brief (the Summary), 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: why "learning"/"training" mislead; formulaic training; dumb decisions joke | p.46-47 | 4-1 · h2 "คำว่าเรียนรู้ ที่เล่มใช้แบบไม่เต็มใจ" | taught |
| 4.1 Gradient descent: two parts (loss function, gradients); training loop repeated many times | p.47 | 4-1 · h2 "สองชิ้นของการฝึก" | taught |
| 4.1.1 What is a loss function? Three criteria (money example) | p.47-48 | 4-1 · h2 "loss ที่ดีต้องผ่านสามข้อ" + summary figure (วาดเอง) at end of the accuracy h2 | taught |
| Loss function specificity (intelligent computer, IQ tests passed for a decade, debt) | p.48 | 4-1 · same h2, paragraphs "ข้อแรก" and "หนี้" | taught |
| Sidebar: A note on terminology (objective function, reward function, RL) | p.48 | 4-1 · expander "objective function กับ reward function คืออะไร" | taught (expander) |
| Loss function computability (debt inputs vs investment loss from historical data) | p.49 | 4-1 · h2 "คำนวณได้จริงไหม" | taught |
| Loss function smoothness (fig 4.1 investment returns, fig 4.2, cancer accuracy 48/50) | p.49-50 | 4-1 · h2 "เรียบไหม" + redrawn fig 4.2 | taught (fig 4.1 described, not redrawn: external photo-like chart) |
| Sidebar: How do you handle nonsmooth losses? (proxy problem, cross-entropy) | p.50 | 4-1 · h2 "accuracy เป็นขั้นบันได cross-entropy ลาดเรียบ" + run 1 + plot | taught |
| Incentive mismatch (train on what we can, not what we want) | p.50-51 | 4-1 · h2 "ฝึกจากสิ่งที่วัดได้ ..." (+ our shop-bonus example) | taught |
| 4.1.2 What is gradient descent? (fig 4.3, labels, versions v1.0/v2.0) | p.51 | 4-2 · h2 "วงจรเดิม วนเป็นพันล้านรอบ" + redrawn fig 4.3 | taught |
| NOTE: billions of updates, more data more steps, more than a lifetime of reading | p.52 | 4-2 · same h2 | taught |
| No guarantees, yet surprisingly practical | p.52 | 4-2 · same h2 last paragraph | taught |
| Ball on a hill (fig 4.4), local/global minima, nonconvex, "not an analogy" | p.52 | 4-2 · h2 "ลูกบอลกลิ้งลงแอ่ง" and "หลายแอ่ง ..." | taught (+ our learning-rate run and figure) |
| Greedy steps, stuck (fig 4.5), why greedy (computability) | p.53 | 4-2 · h2 "หลายแอ่ง แล้วลูกบอลติดแอ่งตื้น" + run 3 + own plot | taught |
| Important nuances: SGD (random subset, memory, a little data is almost as good, billion steps) | p.53-54 | 4-2 · h2 "ใช้ข้อมูลทีละ batch: SGD" + run 5 + bar figure | taught |
| Adam, momentum, 3x memory, GPUs = cash, discard after training | p.54 | 4-2 · h2 "Adam: ให้ลูกบอลมีแรงส่ง" + run 4 | taught |
| 4.2 LLMs learn to mimic human text (not memorize, new ideas, world model, facts); chess vs LM; misalignment | p.54-55 | 4-3 · h2 "LLM ถูกฝึกให้เลียนแบบข้อความ" | taught |
| Internet data (hundreds of GB), Inverse Scaling Prize, false common knowledge, biases, bugs breed bugs | p.55 | 4-3 · h2 "ยิ่งเก่ง ยิ่งพูดผิดแบบที่คนพูดกันบ่อย" | taught |
| 4.2.1 LLM reward functions: next-token, "This is a" test, point gained/lost, fig 4.6 | p.55-56 | 4-3 · h2 "ทายคำถัดไป ทุกช่วงของประโยค" + run 6 + fig 4.6 redrawn with our sentence | taught |
| RNN vs transformer parallel training, terabytes | p.55 | 4-3 · h2 "ฝึกทุกช่วงพร้อมกัน ..." + own figure | taught |
| Why mimicking text rewards falsehoods (made concrete) | p.54-56 | 4-3 · h2 "ฝึกจบแล้ว ความน่าจะเป็นตามความถี่ในข้อความ" (our toy-corpus run) | taught (our run illustrating the book's claim) |
| Why it looks like reasoning: "I love to eat", authors' background, context narrows (fig 4.7), brute-force association | p.56-57 | 4-3 · h2 "บริบทยิ่งยาว ยิ่งเดาแคบ" + fig 4.7 redrawn with our food lists | taught |
| Correlation is not causation; begging the question; spaghetti (fig 4.8) | p.57-58 | 4-3 · h2 "ถามนำผิด ก็ได้คำตอบผิดอย่างมั่นใจ" | taught (retold, not re-asked) |
| 4.3 LLMs and novel tasks: keyword search, citations, sounding board; avoid novel tasks; ducks and unicorns | p.58 | 4-4 · h2 "LLM เหมาะกับอะไร และควรเลี่ยงอะไร" | taught |
| Pi in Python (listing 4.1) vs Modula-3 (listing 4.2), three errors, overconfident friend, FLOAT(i) and 4.0*pi | p.58-59 | 4-4 · h2 "ค่า pi ใน Python ได้ ใน Modula-3 พลาด" + listing 4.1 run + own spectrum figure | taught (listing 4.2 described, not reproduced or run) |
| Perceived vs actual reasoning (spec online, no induction); widely used languages, SQL | p.60 | 4-4 · same h2 last paragraph | taught |
| 4.3.1 Failing to identify the correct task (GPT-3, instruction data, cabbage/goat/wolf, fig 4.9, no-constraint version, fuzzy match in attention) | p.60-61 | 4-4 · h2 "เปลี่ยนโจทย์นิดเดียว ก็ยังตอบโจทย์เดิม" + own figure | taught |
| 4.3.2 LLMs cannot plan (20 questions, fig 4.10) | p.61-62 | 4-4 · h2 "เล่น 20 คำถาม ..." + redrawn fig 4.10 | taught |
| 4.4 If LLMs cannot extrapolate well, can I use them? (most work not novel; scope; production) | p.62 | 4-4 · h2 "จำกัดขอบเขตการใช้งาน" paragraphs 1-2 | taught |
| Sidebar: How can I use an LLM without user input? (finite choices, prompts as code, pick data source) | p.62 | 4-4 · same h2, the three-item list of levers | taught |
| Novelty / outlier detection: prevention over detection | p.62-63 | 4-4 · same h2, "ป้องกันดีกว่าตรวจจับ" paragraph and the novelty-detection paragraph | taught |
| Sidebar: Applications for prompting (write the first quarter; instruction tuning research) | p.63 | 4-4 · expander "เขียน prompt ให้เป็นต้นของคำตอบ" under the scope h2 (+ our incident-report example) | taught (expander) |
| 4.5 Is bigger better? (bitter lesson, transformers scale, RNN, GAN) | p.63 | 4-4 · h2 "ใหญ่กว่า ดีกว่าไหม" paragraphs 1-2 | taught |
| Design constraints of size (latency, hardware, model growth vs consumer hardware, embedded, connectivity, battery) | p.63-64 | 4-4 · same h2 + own figure | taught |
| Summary (loss/reward, correlate with goal, gradient descent, mimic via next token, novel tasks fail) | p.64 | all points taught in the h2s above; closing paragraph of 4-4 links size back to inverse scaling (ep 10) and Modula-3 (our link, marked); no recap list | brief |

## Key points per section (our words) and where they land

- Opener: "learning" is a borrowed word; training just adjusts numbers by a fixed repeated procedure → 4-1 h2 1.
- 4.1: training = loss (how bad) + gradient descent (how to tweak), repeated → 4-1 h2 2.
- 4.1.1: a loss must be specific, computable, smooth; accuracy is a staircase so we train on a smooth proxy (cross-entropy); we train on what we can, which may not be what we want → 4-1 h2 3-7.
- 4.1.2: gradient = direction and amount; tiny changes billions of times; greedy, can stick in a local minimum; SGD uses small random batches; Adam adds momentum at 3x memory → 4-2 h2 1-5.
- 4.2: LLMs are rewarded for looking like training text, not for truth; better models copy common errors better → 4-3 h2 1-2.
- 4.2.1: next-token prediction on every prefix; transformers train prefixes in parallel; context narrows guesses, which looks like reasoning; leading questions get confident wrong answers → 4-3 h2 3-7.
- 4.3: works where examples exist, fails on novel tasks (Modula-3), on altered famous puzzles, and on anything needing a hidden plan (20 questions) → 4-4 h2 1-4.
- 4.4: limit scope, prefer prevention over novelty detection; prompt by writing the start of the desired output → 4-4 h2 5.
- 4.5: bigger scales and is more accurate but costs latency, hardware, connectivity, battery → 4-4 h2 6.
