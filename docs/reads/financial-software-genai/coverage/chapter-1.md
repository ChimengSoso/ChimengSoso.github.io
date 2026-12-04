# Coverage map · Build Financial Software with Generative AI · Chapter 1 "Exploring FinTech and generative AI"

Book pages p.3-28 (PDF pages 23-48; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-1-1` (opener, 1.1-1.4.1), `chapter-1-2` (1.5-1.5.3), `chapter-1-3` (1.5.4-1.5.7 + Summary). Reading time 9 / 7 / 8 min.
Runs: `.reads-src/financial-software-genai/ch01-run.md` (runner) + writer re-checks in SCRATCH run-notes/writer-extra.md (max=4/5 traces, psycopg3 PyPI lookup, 2x screenshots).
Status: filled 2026-12-04 by the writer; rows re-checked by the fixer after the review panel (2026-12-04). 32 rows: 24 taught, 5 brief, 3 expander, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (what FinTech is, full stack, what the book teaches) | p.3-4 | 1-1 · opening paragraphs + h2 "FinTech คืออะไร" | taught |
| 1.1 The Futuristic FinTech project | p.4-5 | 1-1 · h2 "เล่มนี้พาสร้างอะไร" (who it suits, four reasons to modernize) | taught |
| 1.2 ACH dashboard | p.5 | 1-1 · h2 "ACH: ระบบโอนเงินที่หลายคนใช้โดยไม่รู้ตัว" (uses, five foreign equivalents) | taught |
| Figure 1.1 Building the ACH dashboard (chapter map) | p.6 | 1-1 · h2 "เล่มนี้พาสร้างอะไร" (chapters 2-11 as a short list, incl. OFAC scanning) | brief: a list of chapter titles, the list carries it |
| Figure 1.2 Loading a file through the ACH dashboard | p.7 | 1-1 · redrawn as sequence SVG under the ACH h2 | taught |
| 1.2.1 How important is the ACH? | p.6-7 | 1-1 · h3 "ทำไม ACH ถึงสำคัญ" (Fed study trend, same-day ACH, real-time $10B by 2026; PromptPay comparison marked as ours) | taught |
| Figure 1.3 Year-over-year comparison of payment methods | p.8 | 1-1 · h3 "ทำไม ACH ถึงสำคัญ" (trend in words: ACH up, checks down) | brief: no numbers readable from the text, trend told in prose |
| 1.3 SAFe Agile | p.7-9 | 1-1 · h2 "ทำงานแบบ SAFe" (71%, 20,000 orgs, PI, sprint, epic/story, ROAM, fist-of-five) | taught |
| Definition box: program increment | p.8 | 1-1 · h2 "ทำงานแบบ SAFe" (PI term popup + prose) | taught |
| Sidebar: The Agile methodology | p.9 | 1-1 · expander "เกร็ด: เล่มไม่ได้สอน Agile และแนะนำให้อ่านอะไรต่อ" | expander |
| Figure 1.4 PI planning template in Miro | p.10 | 1-1 · h2 "ทำงานแบบ SAFe" (Miro board, ROAM, vote in prose) | brief: a template screenshot, its parts named in prose |
| 1.4 The ACH dashboard | p.9-13 | 1-1 · h2 "dashboard เก่ามีปัญหาอะไร" (resistance to change, business case, four limits, four requirements, swap freedom, modernization recurs) | taught |
| Figure 1.5 Legacy ACH interface | p.11 | 1-1 · same h2 (file drop-down, reject options, Process button in prose) | brief: described, not redrawn |
| Figure 1.6 Modern ACH dashboard | p.11 | 1-1 · not shown; the target is told through the requirements | brief: a mock-up image only, chapters 6-7 build the real UI |
| Figure 1.7 ACH dashboard initiative | p.12 | 1-1 · redrawn as architecture SVG (Docker, FastAPI/Python, Next.js, PostgreSQL, OpenAPI) | taught |
| 1.4.1 Tools of the trade | p.13 | 1-1 · h2 "เครื่องมือของทีม" (IDE first; JetBrains tools, VS Code, PlantUML, Qodana in prose; ChatGPT and Copilot as a list; one IDE is enough) | taught |
| 1.5 A first look at generative AI | p.13-14 | 1-2 · opening paragraphs (company asks for capabilities, limits, liabilities) | taught |
| 1.5.1 A better rubber duck | p.14 | 1-2 · h2 "เป็ดยางที่ตอบกลับได้" (rubber duck, Slack channel, genAI = ML + LLM, adoption) | taught |
| 1.5.2 Hello, Check 21! | p.14-17 | 1-2 · h2 "Hello, Check 21!" + h3 "ขยายทีละคำขอ" + h3 "ทำไมต้องคืนข้อความแทนพิมพ์เอง" (listings 1.1 and 1.4 shown, 1.2-1.3 as steps; all four run) | taught |
| Listings 1.1-1.4 | p.15-17 | 1-2 · CodeBlocks + run output (`$1,234,567.50`, ValueError on `abc`) | taught |
| Sidebar: Prompt engineering and problem formulation | p.17-18 | 1-2 · h3 "พูดให้ชัด ใช้ได้ทั้งกับ AI และกับคน" + expander for reading list | taught |
| 1.5.3 Help! This code is not working! | p.18-21 | 1-2 · h2 "บั๊กที่ซ่อนอยู่ในเงื่อนไขเดียว" + h3 "ถาม ChatGPT ว่าทำไม" (fixes A/B/C run) | taught |
| Listings 1.5-1.7 | p.18-19 | 1-2 · CodeBlocks, real output, failing pytest, our trace SVG | taught |
| 1.5.4 Help! I forgot the syntax! | p.21-23 | 1-3 · h2 "ลืม syntax ก็ยังทำกราฟได้" + h3 "ขั้นที่สาม: ชี้แล้วเปลี่ยนสี" (our D3 reconstruction, two 2x screenshots with SVG pointers) | taught |
| Figures 1.8-1.10 (bar chart stages) | p.21-23 | 1-3 · replaced by our own screenshots (stage 1 in words, stages 2 and 3 as figures) | taught |
| Sidebar: Verification | p.23-24 | 1-3 · h3 "โค้ดที่วางลงไป เราเป็นเจ้าของ" (own the code, regex shown, references perldoc/RFC 5322) | taught |
| 1.5.5 Did I just give away my data? | p.24-26 | 1-3 · h2 "ข้อมูลที่หลุดไปกับ prompt" + h3 "แล้วข้อมูลลูกค้าไปอยู่ไหน" (listing 1.8 run, fix, NPI, fake 000 SSNs) | taught |
| Listing 1.8 | p.25 | 1-3 · CodeBlock (computing part) + error + fixed line + `$55.00` | taught |
| Sidebar: Ownership | p.26 | 1-3 · expander "เกร็ด: โค้ดของบริษัท และโค้ดที่ AI เขียน เป็นของใคร" | expander |
| 1.5.6 Privacy and security | p.26 | 1-3 · h2 "ความเป็นส่วนตัวและความปลอดภัย" (training risk, Copilot claim dated to the book, NPI vs PII, smaller snippet, OWASP) | taught |
| 1.5.7 Staying up to date | p.26-27 | 1-3 · h2 "ข้อมูลของโมเดลอาจเก่า" (cutoff, psycopg2/3 story, newcomer, vulnerabilities; PyPI note marked as ours, re-checked on pypi.org 2026-12-04: psycopg3 is a 2013 placeholder 0.1 with no files, real package psycopg 3.3.9) | taught |
| Summary | p.27-28 | 1-3 · expander "สรุปบทที่ 1 ในหกบรรทัด" | expander |

Counts: taught 24 · brief 5 · expander 3 · skipped 0 (32 rows; listings have their own rows).

## Key points per section

### Opener (p.3-4)
- FinTech spans cash registers to crypto; simply, technology that improves handling money: 1-1 "FinTech คืออะไร".
- A full stack developer can trace a slow click from UI to API to one SQL statement: 1-1 same h2.
- The book teaches full stack through one real-world FinTech project: 1-1 opening.

### 1.1 (p.4-5)
- The reader joins fictional Futuristic FinTech; needs basic programming (loops, ifs); not one language: 1-1 "เล่มนี้พาสร้างอะไร".
- Products get modernized after mergers, regulation changes, repositioning, or costly upkeep: 1-1 same h2 (list).
- The project: modernize an ACH dashboard (DB, APIs, backend, UI) with generative AI helping: 1-1 opening + same h2.

### 1.2 / 1.2.1 (p.5-7)
- ACH moves payments and funds between US institutions; foreign equivalents EFT, SEPA, BACS, BECS, NACH: 1-1 ACH h2.
- Loading an ACH file is step one; the flow UI -> API -> processor -> DB: 1-1 sequence SVG.
- ACH volume grew while checks fell; same-day ACH; real-time growing but small next to ACH: 1-1 h3 "ทำไม ACH ถึงสำคัญ".
- Lessons carry over to any payment technology: 1-1 same h3.

### 1.3 (p.7-9)
- Agile is mainstream (71%); SAFe used by 20,000+ orgs and by the authors: 1-1 SAFe h2.
- PI = 8-12 weeks, ~4 two-week sprints; epics and user stories; names matter less than small pieces: 1-1 same h2.
- PI planning: one day, Miro board, ROAM risks, fist-of-five vote average >= 3 commits: 1-1 same h2 + quiz q2.
- Agile sidebar: Waterfall roots, uneven adoption, reading list: 1-1 expander.

### 1.4 (p.9-13)
- Modernizing is hard because users know the old system: 1-1 "dashboard เก่ามีปัญหาอะไร".
- Business wants analytics, fraud monitoring, customer access: same h2.
- Four legacy limits (no upload, totals only, IBM Power access, styling): same h2 list.
- Four requirements (PostgreSQL, Next.js, Docker, Python replacing COBOL) + FastAPI/OpenAPI: same h2 + SVG.
- Any component can be swapped; modernization recurs in a career: same h2.

### 1.4.1 (p.13)
- Tools: PyCharm, WebStorm, VS Code, Qodana, ChatGPT, Copilot; one IDE can do it all: 1-1 "เครื่องมือของทีม".
- Book is not a genAI textbook; shows where AI helps and hinders: 1-1 same h2 last paragraph + 1-2 expander (book list).

### 1.5 / 1.5.1 (p.13-14)
- Company wants capabilities, limits and liabilities of genAI understood: 1-2 opening.
- Rubber duck debugging; genAI is a duck that answers back; keep the real duck: 1-2 "เป็ดยางที่ตอบกลับได้".
- GenAI is a subset of ML built on LLMs, adopted beyond tech (HR, marketing): same h2.

### 1.5.2 (p.14-17)
- Refining a prompt (Check 21 summary -> customer benefits -> one word "Digitalization"): 1-2 "Hello, Check 21!".
- ChatGPT is not deterministic; answers vary: same h2.
- Four listings by four small prompts; all print the same balance (our run): 1-2 h3 "ขยายทีละคำขอ".
- Return the string, let the caller decide; the network-print story and technical debt: 1-2 h3 "ทำไมต้องคืนข้อความแทนพิมพ์เอง".
- AI helps only as much as the prompt says: same h3.

### Sidebar prompt engineering / problem formulation (p.17-18)
- Prompt engineering: clear, concise, correct, examples; garbage in, garbage out: 1-2 h3 "พูดให้ชัด...".
- Problem formulation: say what you did and what broke (ticket 123 example): same h3 + quiz q2.

### 1.5.3 (p.18-21)
- last_transactions keeps 2 instead of 3 (our run, matches book): 1-2 bug h2.
- Look beyond the code you suspect: same h2.
- Unit test fails `Expected 3, but got 2` (our run; book gives no output): same h2.
- ChatGPT: shadowing `max` + wrong condition; follow-up `>=` also works; it later preferred `>=` for readability: 1-2 h3 "ถาม ChatGPT ว่าทำไม".
- Our fixes A/B/C all pass; the condition is the real bug: same h3.
- AI is a tool, not the final word: same h3.

### 1.5.4 + Verification (p.21-24)
- AI helps when you know what you want; else little use: 1-3 "ลืม syntax ก็ยังทำกราฟได้".
- Three prompts: bar chart, axis labels, hover colour + value: same h2 + two screenshot figures.
- Book's tooltip did not follow the mouse; label off-centre and off-screen on the tallest bar: 1-3 h3 "ขั้นที่สาม".
- Generated code as learning material (`append`, `on`): same h3 + our code snippet.
- Never ship code you cannot understand; you own it (decade-old module story): 1-3 h3 "โค้ดที่วางลงไป เราเป็นเจ้าของ".
- Perl email regex; ask for references (perldoc, RFC 5322): same h3 + quiz q3.

### 1.5.5 + Ownership (p.24-26)
- Pasting a CSV with SSNs; ChatGPT recognized them: 1-3 "ข้อมูลที่หลุดไปกับ prompt".
- Listing 1.8 fails on quotes; fix with a second replace; $55.00 (our run): same h2.
- Entering NPI may expose it via training; 000 SSNs are invalid: 1-3 h3 "แล้วข้อมูลลูกค้าไปอยู่ไหน".
- Proprietary code, ToS/EULA, who owns generated code, fines: 1-3 expander.

### 1.5.6 (p.26)
- Code fed in may train the model; Copilot says it does not store/share: 1-3 privacy h2.
- NPI and PII; trade secrets (earnings report example): same h2.
- Shrink to a small generalized snippet; may find the bug yourself: same h2 + quiz q1.
- OWASP genAI guidance and Top 10 for LLMs: same h2.

### 1.5.7 (p.26-27)
- Models have a cutoff; usually qualify version questions: 1-3 "ข้อมูลของโมเดลอาจเก่า".
- psycopg2 vs psycopg3; "no such library as of Sept 2021"; drop-in assumption: same h2.
- Newcomers hesitate to ask; outdated suggestions can carry vulnerabilities; due diligence: same h2 + quiz q4.

### Summary (p.27-28)
- Restates the chapter; nothing new: 1-3 expander (six lines in our words).
