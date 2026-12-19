# Coverage map · How Large Language Models Work (Edward Raff, Drew Farris, Stella Biderman, Manning 2025) · Chapter 9 "Ethics of building and using LLMs"

Source: the book PDF, printed p.140-161 (PDF p.162-183), References not covered. Titles and page ranges only, no book text.
Episodes: `chapter-9-1` (opener, 9.1, 9.1.1, p.140-143), `chapter-9-2` (9.1.2 with both sidebars, p.144-146), `chapter-9-3` (9.2-9.2.2, p.146-152), `chapter-9-4` (9.3-9.3.3, p.152-156), `chapter-9-5` (9.4-9.5, Summary, p.156-161; last episode of the book). Reading time 6 / 6 / 9 / 8 / 10 min (after the panel fixes). The brief planned four; the writer made five so 9.3 (data) and 9.4 (outputs) each get their own episode and no episode passes ~9 min.
Runs: none (coordinator decision 2026-12-06). No model output is claimed; fig 9.3 (a GPT-4 screenshot) is described in words, not redrawn.
Our additions, marked in the text: the Japan trip with one chat box (สมมุติ), the mother who chats on LINE (สมมุติ), the copywriter friend (สมมุติ), the illustrator who posted for ten years (สมมุติ), the 1970 bar "ราว 300,000" (derived from the book's "doubling to 600,000"), the robot vacuum blocking the door (สมมุติ), the name principal-agent problem (marked "ผมเติม"), the team training its own LLM (สมมุติ), the headphone review (สมมุติ, on top of the book's negative-review example), the product 1M x $20 = $20M (arithmetic on the book's numbers), the open-source look-alike function (สมมุติ), the name low-background steel (marked), the link from mode collapse to ep 21's model collapse (marked "ผมเชื่อมเอง"); added by the fixer 2026-12-06: the lease-contract example (สมมุติ), the CEO bonus (สมมุติ), Russell's 1952 teapot details (marked), the scam-email threat model (สมมุติ), the two-layer license example (สมมุติ), the continental-drift example (สมมุติ), the restaurant-review numbers in mode collapse (สมมุติ), the steel-radiation reason (marked), the a/а homoglyph pair (marked), the duplicate-code check (marked), the chapter recap paragraph and the ปิดเล่ม section (ours). Own figures: separate systems vs one LLM, tested vs possible uses, ATM bars, creator data loop, fair use four factors, compensation cost, GPL three positions; drawn from the book's idea with our own content and labels (captions say "วาดเอง จากแนวคิดรูป N"): two alignment paths (robot vacuum + math-problem subgoal, idea of fig 9.1), iterative S-curves (fig 9.2), distribution narrowing over generations 1 / 10 / hundreds (fig 9.4).
Book notes: the book writes "Benigo" once for Bengio (typo, p.146). Ep 21 used "model collapse" (Shumailov's term, marked there as ours); this chapter of the book says "mode collapse", so ep 32 uses the book's term and says in one sentence that it is the same phenomenon as ep 21's model collapse (link marked as ours).
Status: filled 2026-12-06 by the writer. 43 rows: 40 taught (2 in expanders), 3 brief, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Opener: ethics not dull; complex topic; three main topics; not judging, outlining; building vs using; no names | p.140-141 | 9-1 · h2 "บทนี้ไม่ได้มาตัดสินว่าถูกหรือผิด" | taught |
| 9.1 Why build LLMs: reduce labour; applications (translation, transcription, OCR, search); science and creative uses; one model does everything; fear of losing creative work | p.141-142 | 9-1 · h2 "ทำไมคนอยากสร้าง LLM" + own figure | taught |
| 9.1.1 Pros: everything app; decomposing tasks, tailored explanations; chat interface familiar and democratising | p.142 | 9-1 · h2 "ข้อดีของแอปที่ทำได้ทุกอย่าง" | taught |
| 9.1.1 Cons: can do everything does not mean should; cannot test every use; bias examples (business meeting image) | p.142-143 | 9-1 · h2 "ใช้ได้ทุกงาน ไม่ได้แปลว่าควรใช้ทุกงาน" + own figure | taught |
| Research on deployed LLMs: dialect bias worse than 1920s stereotypes [1]; debunked race-based medicine [2]; explicit benchmarks insufficient; harm depends on use case | p.143 | 9-1 · h2 "อคติที่ข้อสอบมาตรฐานจับไม่ได้" | taught |
| No known design for broad and safe; user studies, monitoring and logging; enumerate known problems + RLHF; unknown problems infinite | p.143 | 9-1 · h2 "ทดสอบไม่หมด จึงต้องเฝ้าดูหลังเปิดใช้" | taught |
| NOTE FDA MedWatch postdeployment monitoring | p.143 | 9-1 · same h2 | taught |
| 9.1.2 Automate all work? automation removes hard jobs; farming 74% fewer since 1950 | p.144 | 9-2 · h2 "ครั้งนี้เครื่องเข้ามาถึงงานในออฟฟิศ" | taught |
| White-collar work disrupted (copywriting, visual arts, graphic design, banking); job loss not clear-cut; data as source of new jobs | p.144 | 9-2 · same h2 (job-loss claim); the "data drives new jobs" belief sits in h2 "ใช้งานของคนสร้างฟรี..." | taught |
| Sidebar: ATM and bank tellers (doubling to 600,000, 1970-2010; many causes) | p.144 | 9-2 · h2 "ตู้ ATM มาแล้ว พนักงานธนาคารกลับเพิ่ม" + own figure | taught |
| Machine translation and growing translation jobs; demand may grow for artists and writers | p.144-145 | 9-2 · h2 "เครื่องแปลเก่งขึ้น งานแปลก็เพิ่มขึ้น" | taught |
| "LLMs are different" claim; skepticism; regulation; 60% of US jobs are new inventions | p.145 | 9-2 · same h2, last paragraph | taught |
| Sidebar on training data: perverse duality; pyrrhic victory; data growth vs content growth; ad-revenue sites | p.145 | 9-2 · h2 "ใช้งานของคนสร้างฟรี อาจย้อนมาทำร้ายวงการ AI เอง" + own figure, h2 "เว็บที่เลี้ยงข้อมูลให้ LLM" | taught |
| Stack Exchange business change and deleted answers; search engines absorbing travel sites; similar but not identical; developers should pre-negotiate | p.145-146 | 9-2 · h2 "เว็บที่เลี้ยงข้อมูลให้ LLM แต่ไม่ได้อะไรกลับ" | taught |
| 9.2 Existential risk: Hinton and Bengio concerned; authors do not think realistic; two ideas (self-improvement, misaligned goals) | p.146-147 | 9-3 · h2 "คนเก่งระดับโลกก็กลัว" | taught |
| Self-improvement chain needs a leap; alignment needs physical reach; combined argument (self-preservation); fig 9.1 | p.147-148 | 9-3 · h2 "แต่ละความคิดต้องกระโดดข้ามอะไร" + own figure (two paths, our examples) | taught |
| Unfalsifiable logic; sidebar Russell's teapot; exponential argument; worth studying both sides | p.147-149 | 9-3 · h2 "กาน้ำชาในอวกาศ" | taught |
| 9.2.1 Self-improvement and iterative S-curve; fig 9.2; existence proof; nothing smarter known; intelligence not one axis; limits from section 7.4 | p.149 | 9-3 · h2 "ตัว S ที่ต่อกันไปเรื่อย ๆ" + own figure from the idea of 9.2 | taught |
| 9.2.2 Alignment problem defined; loss function (ch.4); CEO and shareholders; lawyers and loopholes | p.150 | 9-3 · h2 "alignment problem มีจริงและเก่าแก่" | taught |
| Would killing humans advance its goal? unplug; outcomes probabilistic; coexistence | p.150 | 9-3 · same h2 | taught |
| Whose values: RLHF data proprietary; labelers and companies; we must accept some mismatch | p.150-151 | 9-3 · h2 "ค่านิยมของใครอยู่ในโมเดล" | taught |
| Failure to align is a blessing; good-guys-only alignment; NOTE encryption backdoor; dual-use; threat models; coexisting systems | p.151-152 | 9-3 · h2 "ถ้าคุมได้สมบูรณ์ คนร้ายก็คุมได้" | taught |
| 9.3 Data sourcing: 1-15 trillion tokens (Llama 3.1 15T), about a million books; NOTE not literally books | p.152 | 9-4 · h2 "ข้อความเท่าหนังสือล้านเล่ม แต่ license ไม่ได้พูดถึงการฝึก AI" (hundreds of thousands to millions of books, about one million unique; the "3 to 30 million pages" figure is left out: it adds a third unit to tokens and books without a new idea) | brief |
| No license permits AI training; all rights reserved; licenses predate LLMs; acceptable use unclear; DMCA search engine protection | p.152 | 9-4 · same h2 | taught |
| 9.3.1 Fair use: four factors | p.153 | 9-4 · h2 "fair use ชั่งจากสี่ข้อ" + own figure | taught |
| Factors cut both ways; examples of fair use purpose (negative review, training apprentices); LLMs create new market without compensating | p.153 | 9-4 · same h2 | taught |
| Practitioner: uncertainty; create your own data (self-supervised base + small fine-tuning set); check model and data licenses | p.153-154 | 9-4 · h2 "ถ้าเป็นคนทำงาน ควรทำยังไง" | taught |
| Legal is not the same as ethical; deals and partnerships rare | p.154 | 9-4 · same h2 | taught |
| 9.3.2 Compensating creators: million books x $20; Stable Diffusion $1 per image > 1,000x training cost | p.154 | 9-4 · h2 "จ่ายเงินให้เจ้าของงานทุกคน แพงแค่ไหน" + own figure | taught |
| Pay at point of use; attribution research hard and costly; identifying owners; processing fees | p.154-155 | 9-4 · same h2 | taught |
| If LLMs dangerous, easy answer; otherwise hard; utilitarianism; fair use as recognition | p.155 | 9-4 · same h2, last paragraph | taught |
| 9.3.3 Public domain: why works enter it; MIT/Creative Commons; bias toward old texts | p.155-156 | 9-4 · h2 "ใช้แต่ข้อมูลไร้ลิขสิทธิ์ได้ไหม" | taught |
| NOTE US copyright term dates | p.156 | 9-4 · expander "เกร็ดจากเล่ม: งานเก่าแค่ไหนถึงหมดลิขสิทธิ์ในสหรัฐฯ" | taught (expander) |
| Sidebar: should a model be exposed to racism? | p.156 | 9-4 · expander "เกร็ดจากเล่ม: ควรให้โมเดลเห็นเนื้อหาเหยียดเชื้อชาติไหม" | taught (expander) |
| Unclear what is public domain | p.156 | 9-4 · paragraph after the expanders | taught |
| 9.4 Output concerns: internet content; fig 9.3 doctor/nurse; design, test, say no; legal complexity and feedback; matters when fine-tuning | p.156-157 | 9-5 · h2 "สิ่งที่อยู่ในเน็ต ก็ออกมาในคำตอบ" (fig 9.3 described, not redrawn) | taught |
| 9.4.1 Licensing of output: GPL viral; three modes; RAG for tracing; liability unclear; GPL as poison | p.157-158 | 9-5 · h2 "โค้ดที่ LLM เขียน ต้องเป็น GPL ไหม" + own figure | taught |
| 9.4.2 Poison the well: steel and nuclear tests; mode collapse; mode; fig 9.4 | p.158-159 | 9-5 · h2 "เหล็กยุคก่อนระเบิดนิวเคลียร์" + h2 "mode collapse: ข้อมูลจืดลงทุกรอบ" + own figure from the idea of 9.4 | taught |
| Release without contamination guards? watermarking; homoglyphs; teachers | p.159 | 9-5 · h2 "สายไปแล้วหรือยัง" | taught |
| NOTE mode collapse mitigation by injected new data (human edits, simulators, Lean) | p.160 | 9-5 · same h2, last paragraph | taught |
| Nontechnical: behaviour changes, Stack Exchange decline; ChatGPT ban policy; middle ground; user decides risk | p.160 | 9-5 · h2 "คำถามที่หายไปจาก Stack Exchange" | taught |
| 9.5 Other explorations: privacy, security, misuse; Introduction to Generative AI; closing of the book | p.160-161 | 9-5 · h2 "เรื่องที่เล่มไม่ได้เล่า"; the authors' closing and thanks in h2 "ปิดเล่ม" (one line, plus our close of the series) | brief |
| Summary | p.161 | 9-5 · h2 "ทบทวนทั้งบท" (one paragraph of ours keyed to the five episodes' hooks, covering the book's eight summary points; not a bullet-for-bullet translation) | brief |

## Key points per section (our words) and where they land

- Opener + 9.1: people build LLMs to cut labour and because one model does many tasks; that breadth also feeds the fear → 9-1 h2 1-2.
- 9.1.1: the chat interface lowers the bar for everyone; but a tool for everything cannot be tested for everything, bias hides from benchmarks, harm depends on the use case, so monitor after launch (MedWatch) → 9-1 h2 3-6.
- 9.1.2: past automation removed physical work, LLMs reach office work; ATMs and machine translation show job loss is not obvious; demand can grow; using creators' work for free can starve future models; Stack Exchange and Google flights show the tension; developers should negotiate first → 9-2 h2 1-5.
- 9.2: the fear joins self-improvement and misaligned goals (fig 9.1); the authors call it unfalsifiable (teapot); iterative S-curves vs limits of intelligence and computation; alignment is real and old (CEO, contracts) but killing humans is not a smart move; whose values RLHF encodes is hidden; perfect alignment would serve bad actors too (backdoor), so think dual-use and threat models → 9-3 h2 1-8.
- 9.3: training data is mostly all-rights-reserved under licenses that never imagined AI; fair use's four factors cut both ways; own data and license checks; legal is not ethical; paying creators up front costs more than training, paying at use needs attribution; public domain is old, biased and hard to verify → 9-4 h2 1-6.
- 9.4-9.5: outputs repeat internet bias; GPL makes output licensing unclear; LLM text may poison future data like radioactive steel, leading to mode collapse; watermarks (homoglyphs) and fresh data help; fewer human answers on Stack Exchange; the book ends → 9-5 h2 1-8.
