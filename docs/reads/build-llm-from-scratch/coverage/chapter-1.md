# Coverage map · Build a Large Language Model (From Scratch) (Sebastian Raschka, Manning 2025) · Chapter 1 "Understanding large language models"

Source: the book PDF, printed p.1-16 (PDF p.23-38). Titles and page ranges only, no book text.
Episodes: `chapter-1-1` (opener, 1.1-1.2, p.1-5), `chapter-1-2` (1.3-1.4, p.5-10), `chapter-1-3` (1.5-1.7 and Summary, p.10-16). Reading time 7 / 7 / 6 min.
No code and no runs in this chapter (concept chapter). Our own examples open with "สมมุติ" or are marked as ours in the tone line: the keyword email, the "ฝนตก รถติด" sentence, the spam feature row, the hospital, the medical-student comparison, the "มัน" pronoun case, "I love cats", "The cat sat on the mat", the three prompts (not run), "วันนี้ ฝน ตก หนัก มาก", the translation prompt in 1-3 (not run). Short explanations in parentheses (e.g. the other AI approaches) are ours, per the tone line. The "used in training" column and pass counts for table 1.1 are our arithmetic (share x 300 bn). Every figure is drawn by us; figures that follow a book figure say "(ปรับจากรูป N)".
Status: filled 2026-12-06 by the writer; updated 2026-12-06 by the review-panel fixer (headings, paragraph positions, 1.6 task list). 61 rows: 53 taught, 5 brief, 3 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: LLMs (ChatGPT) are deep neural networks, new era for NLP | p.1 | 1-1 · h2 "งานที่โมเดลรุ่นก่อนทำไม่ได้" paragraph 3 | taught |
| Opener: older methods good at spam classification and simple patterns, weak at instructions, context, new text; email-from-keywords example | p.1 | 1-1 · same h2 paragraphs 1-2 (our keyword email) | taught |
| Opener: "understand" means coherent, context-fitting text, not consciousness | p.2 | 1-1 · same h2 paragraph 4 | taught |
| Opener: deep learning on vast text, better translation, sentiment, QA | p.2 | 1-1 · same h2 paragraph 3 | taught |
| Opener: earlier NLP models task-specific, LLMs broad | p.2 | 1-1 · same h2 paragraph 3 | taught |
| Opener: success = transformer + vast data; nuances hard to encode by hand | p.2 | 1-1 · same h2 paragraph 5 | taught |
| Opener: book objective, ChatGPT-like LLM in code step by step | p.2 | 1-1 · intro paragraph 2 + same h2 paragraph 5 | taught |
| 1.1 Definition: neural network for human-like text, trained on massive data | p.2 | 1-1 · h2 "LLM คืออะไร" paragraph 2 | taught |
| 1.1 "Large" = parameters (adjustable weights, tens to hundreds of billions) + dataset | p.2 | 1-1 · same h2 paragraph 3 | taught |
| 1.1 Next-word prediction: sequential nature of language; surprisingly capable | p.2 | 1-1 · same h2 paragraphs 1 and 4 (our "ฝนตก" sentence shows why context is needed) | taught |
| 1.1 Transformer: selective attention to parts of the input | p.3 | 1-1 · same h2 paragraph 5 | taught (our weighting example) |
| 1.1 Generative AI / GenAI | p.3 | 1-1 · same h2 paragraph 6 | taught |
| Figure 1.1 AI > ML > DL > LLM, GenAI | p.3 | 1-1 · same h2 paragraphs 6-8 (AI, ML, DL glossed) then own nested SVG | taught (redrawn) |
| 1.1 ML: learn from data without explicit rules; spam filter with labelled examples, minimise error | p.3 | 1-1 · h2 "ให้เครื่องหากฎเองจากตัวอย่าง" paragraph 1 | taught |
| 1.1 Deep learning = 3+ layers; traditional ML needs manual feature extraction | p.3 | 1-1 · same h2 paragraphs 2-3 | taught |
| 1.1 Other AI approaches (rule-based, genetic algorithms, expert systems, fuzzy logic, symbolic reasoning) | p.4 | 1-1 · expander "AI ไม่ได้มีแค่ machine learning" | expander |
| 1.1 Spam features (prize/win/free, "!", all caps, suspicious links); DL needs no feature extraction; both need labels | p.4 | 1-1 · same h2 paragraphs 2-3 + own ML-vs-DL SVG | taught |
| 1.2 Applications: translation, new text, sentiment, summarisation, fiction/articles/code | p.4 | 1-1 · h2 "LLM ใช้ทำอะไรได้บ้าง" list | taught |
| 1.2 Chatbots/assistants: ChatGPT, Gemini (formerly Bard), augmenting Google Search / Bing | p.4 | 1-1 · same list | taught |
| 1.2 Knowledge retrieval in medicine/law | p.4 | 1-1 · same list | taught |
| 1.2 Automate almost any text task; more conversational, accessible technology | p.4 | 1-1 · same h2 paragraph after the list | brief |
| 1.2 Book focus: code a text-generating LLM, then techniques for queries | p.4 | 1-1 · same h2 paragraph after the list | taught |
| Figure 1.2 ChatGPT writing a poem (screenshot) | p.5 | 1-1 · same h2 paragraph 1 (the poem request as one example) | brief (screenshot not redrawn; the figure is not pointed at) |
| 1.3 Why build your own: understand mechanics and limits; knowledge for pretraining/fine-tuning open models | p.5 | 1-2 · h2 "ทำไมต้องสร้าง LLM เอง" paragraph 1 | taught |
| 1.3 NOTE: PyTorch, appendix A | p.5 | 1-2 · same paragraph + PyTorch gloss note | brief |
| 1.3 Custom LLMs outperform general ones (BloombergGPT, medical QA, appendix B) | p.5 | 1-2 · same h2 list item 1 | taught |
| 1.3 Data privacy; on-device (laptops, phones, Apple); latency, server cost; autonomy over updates | p.5-6 | 1-2 · same h2 paragraph 2 (our hospital) + list items 2-4 | taught |
| 1.3 Two stages: pretraining (broad) and fine-tuning (narrow) | p.6 | 1-2 · h2 "สองช่วงของการฝึก" paragraph 1 | taught |
| Figure 1.3 pretraining on raw text -> foundation model -> fine-tuned LLM | p.6 | 1-2 · own SVG after the fine-tuning list | taught (redrawn) |
| 1.3 Raw text = no labels; filtering (formatting, unknown languages) | p.6 | 1-2 · same h2 paragraph 2 | taught |
| 1.3 NOTE: no labels in pretraining, self-supervised learning | p.6 | 1-2 · same h2 paragraph 3 (hint: the answer is the next word; mechanism in 1-3) | taught |
| 1.3 Base/foundation model; GPT-3 as example; text completion; limited few-shot | p.7 | 1-2 · same h2 paragraph 4 | taught |
| 1.3 Instruction vs classification fine-tuning with examples | p.7 | 1-2 · same h2 list | taught |
| 1.3 Book codes pretraining, then both fine-tunings | p.7 | 1-2 · paragraph after the figure | brief |
| 1.4 Transformer, 2017 "Attention Is All You Need", built for EN->DE/FR translation | p.7 | 1-2 · h2 "transformer ตัวแรกเกิดมาเพื่อแปลภาษา" paragraph 1 | taught |
| 1.4 Encoder -> vectors capturing context; decoder generates output | p.7 | 1-2 · same h2 paragraph 2 | taught |
| Figure 1.4 translation, decoder completing the last word | p.8 | 1-2 · same h2 paragraph 3 + own SVG (our "I love cats") | taught (redrawn with our sentence) |
| 1.4 Self-attention weighs words, long-range dependencies; details ch.3; preprocessing in later chapters | p.7-8 | 1-2 · two paragraphs after the figure (our "มัน" case) | taught |
| 1.4 BERT (acronym) and GPT (acronym) built on the transformer; appendix B | p.8 | 1-2 · h2 "BERT เติมคำที่หาย GPT เขียนต่อ" paragraph 1 + glosses | taught |
| 1.4 BERT = encoder, masked word prediction, classification; X uses BERT for toxic content | p.8-9 | 1-2 · same h2 paragraph 2 | taught |
| Figure 1.5 BERT vs GPT | p.9 | 1-2 · own SVG (our "The cat sat on the mat") | taught (redrawn with our sentence) |
| 1.4 GPT = decoder, generation tasks (translation, summarisation, fiction, code) | p.9 | 1-2 · same h2 paragraph 3 | taught |
| 1.4 Zero-shot and few-shot; Figure 1.6 (completion, zero-shot, few-shot, no retraining) | p.9-10 | 1-2 · h2 "สั่งงานใหม่ได้โดยไม่ต้องฝึกใหม่" + own SVG with our prompts | taught (book prompts replaced by ours) |
| Sidebar: Transformers vs. LLMs | p.10 | 1-2 · expander "transformer กับ LLM ไม่ใช่คำเดียวกันเสมอไป" (restructured: book usage first, then the two exceptions) | expander |
| 1.5 Datasets of billions of words; Table 1.1 GPT-3 (CommonCrawl, WebText2, Books1, Books2, Wikipedia: tokens, proportions) | p.10-11 | 1-3 · h2 "GPT-3 อ่านอะไรมาบ้าง" + own bar SVG (after the paragraphs that explain shares and passes) | taught (table redrawn as bars) |
| 1.5 Token ~ words + punctuation; tokenization in ch.2; scale and diversity -> diverse tasks | p.11 | 1-3 · same h2 paragraphs 1 and last | taught |
| Sidebar: GPT-3 dataset details (proportions sum, 499 bn vs 300 bn, reason not given) | p.11 | 1-3 · paragraphs before the bar figure (+ our pass-count arithmetic) | taught |
| Sidebar: CommonCrawl 570 GB; LLaMA adds arXiv 92 GB, StackExchange 78 GB; Dolma 3 T tokens, copyright caveat | p.11 | 1-3 · expander "ข้อมูลพวกนี้ใหญ่แค่ไหนบนดิสก์..." | expander |
| 1.5 Foundation models for downstream tasks (the reason for the name); pretraining cost ~$4.6M (the reason to reuse) | p.11 | 1-3 · h2 "pretrain แพง จึงต้องใช้ซ้ำ" paragraph 1 | taught |
| 1.5 Open-source pretrained LLMs; fine-tune with smaller data, less compute, better performance | p.12 | 1-3 · same h2 paragraph 2 (open source glossed in 1-2) | taught |
| 1.5 Book pretrains a small model on consumer hardware, then loads open weights | p.12 | 1-3 · same h2 paragraph 3 | taught |
| 1.6 GPT paper (Radford et al., OpenAI); GPT-3 scaled up; ChatGPT = GPT-3 fine-tuned via InstructGPT | p.12 | 1-3 · h2 "ประโยคเดียว ได้โจทย์ฝึกหลายข้อ" paragraph 1 | taught |
| 1.6 GPT models also do spelling correction, classification, translation despite next-word pretraining | p.12 | 1-3 · same h2 paragraph 2 | taught |
| Figure 1.7 + self-supervised labels on the fly | p.12 | 1-3 · same h2 + own input/label SVG + paragraph after | taught (our sentence) |
| 1.6 Decoder only (Figure 1.8), left to right, autoregressive | p.12-13 | 1-3 · h2 "เขียนทีละคำ แล้ววนกลับเป็นอินพุต" + own iteration SVG | taught (redrawn with our words) |
| 1.6 Size: original 6 blocks; GPT-3 96 layers, 175 bn parameters | p.13 | 1-3 · same h2 paragraph 4 | taught |
| 1.6 GPT-3 (2020) old, Llama same concepts; book implements GPT and points to tweaks | p.13 | 1-3 · same h2 last paragraph | taught |
| 1.6 Emergent behaviour: translation without being trained for it; one model many tasks | p.13-14 | 1-3 · h2 "ความสามารถที่ไม่มีใครสอน" (our zero-shot translation prompt, not run) | taught |
| 1.7 Three stages, Figure 1.9 (9 steps) | p.14 | 1-3 · h2 "แผนของเล่ม: สามช่วง เก้าขั้น" list with the nine steps numbered + own SVG (chapter numbers from the table of contents); training loop glossed | taught (redrawn) |
| 1.7 Stage descriptions; pretraining cost thousands to millions; small educational dataset; open weights; stage 3 the most common real-world tasks | p.15 | 1-3 · paragraph after the figure (cost reason for stage 2, stage 3 choice) | taught |
| 1.7 Closing line (journey) | p.15 | none | brief (dropped: no content) |
| Summary (p.15-16): NLP shift, two training steps, transformer and attention, encoder/decoder, decoder-only GPT, large data, emergent properties, efficient fine-tuning, custom beats general | p.15-16 | every point is taught in the rows above; no recap section (house rule against recap) | taught (in place) |
