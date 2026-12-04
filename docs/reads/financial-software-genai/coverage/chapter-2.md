# Coverage map · Build Financial Software with Generative AI · Chapter 2 "Parsing payments"

Book pages p.29-62 (PDF pages 49-82; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-2-1` (2.1-2.3 intro), `chapter-2-2` (2.3.1-2.3.3 + sidebar), `chapter-2-3` (2.4-2.4.4), `chapter-2-4` (2.5-2.5.4), `chapter-2-5` (2.6-2.7.3 + Summary). Reading time 6 / 6 / 7 / 5 / 7 min.
Runs: `.reads-src/financial-software-genai/ch02-run.md` (runner) + writer re-runs in SCRATCH fin2/writer-check (lowercase BDD step passes as printed; trailer scenario passes with block count 10; PowerShell Measure-Object output; check_file outputs).
Reconstructions (said in each episode): sample.ach lines 3-7 are ours (lines 1-2 are the book's strings, padding rebuilt), rebuilt by the fixer as a valid ARC batch under the book's ARC batch header (3 debits, code 27, check serial numbers in 40-54, no addenda; Nacha ACH Developer Guide + Operating Rules Appendix Three); the addenda record taught in 2-4 is a separate example of ours, outside the ARC batch; the full parser, the starting-point class wrapper, the listing 2.4 recording stubs, the BDD When step / fixture / trailer steps, check_file and the bad files are ours.
Book text errors told plainly: listing 2.16 "block count should be 1" vs its own string (10); listing 2.17 `parsed_record = match ...` is a SyntaxError.
Status: filled 2026-12-04 by the writer. 49 rows: 43 taught, 3 brief, 1 expander, 2 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (what the chapter covers) | p.29 | 2-1 · opening paragraphs | brief: a three-bullet preview, the episodes carry it |
| 2.1 Modernizing our legacy software | p.29-30 | 2-1 · h2 "งานแรกของทีม: spike" (spike/enabler story, mainframe coupling, four KPIs, NDA rule, free vs premium ChatGPT) | taught |
| 2.2 Understanding the ACH | p.31 | 2-1 · h2 "เงินเดือนเดินทางยังไง" (10,000+ banks, PPD payroll story with Originator/Receiver named, routing number, operators, Nacha); 2-1 h3 "ไฟล์ตัวอย่างของเรา" says our sample is an ARC debit story, not payroll | taught |
| Figure 2.1 ACH processing flow | p.31 | 2-1 · redrawn SVG (Originator, ODFI, operator, RDFI, Receiver) | taught |
| 2.3 Parsing an ACH file (intro) | p.32-34 | 2-1 · h2 "ไฟล์ที่ทุกบรรทัดยาว 94 ตัวอักษร" (story + subtasks, 1970s standard, fixed-width ASCII, records/fields, six types) | taught |
| Figure 2.2 ACH file layout | p.32 | 2-1 · redrawn SVG (nesting with batch/file brackets) | taught |
| Figure 2.3 Example ACH file | p.33 | 2-1 · h3 "ไฟล์ตัวอย่างของเรา" (our 7-line file, provenance stated) + h3 "อ่านหนึ่งบรรทัดให้ออก" (type 6 ruler + field table + slicing) | taught: the book's image is replaced by our reconstruction, labelled |
| Six record types list | p.33 | 2-1 · list under the same h2 | taught |
| Figure 2.4 ACH processing flow (flowchart) | p.34 | 2-1 · h2 "ผังการแกะไฟล์ ..." redrawn SVG | taught |
| Existing packages (pyNacha, carta-ach, python-ach, MIT) | p.34 | 2-1 · same h2, last two paragraphs | taught |
| 2.3.1 Asking ChatGPT to parse an ACH file | p.34-38 | 2-2 · h2 "ChatGPT 3.5 ..." + h2 "ChatGPT 4 ..." | taught |
| Listing 2.1 (ChatGPT 3.5) | p.34-35 | 2-2 · loop shown, book's 3 problems, our run (one dict, entries lost) + trace table | taught |
| Listing 2.2 (ChatGPT 4) | p.35-37 | 2-2 · trimmed code, our run (7 dicts, padding kept) | taught |
| Listing 2.3 (separate functions) | p.37-38 | 2-2 · trimmed code, dict dispatch explained, FileNotFoundError run | taught |
| Templates / skeletons, treat AI code as our own | p.38 | 2-2 · paragraph after listing 2.3 | taught |
| 2.3.2 Parsing an ACH file with Copilot + Listing 2.4 | p.38-39 | 2-2 · h2 "Copilot: ส่งแต่ละบรรทัดผิดฟังก์ชัน" (comment prompts, autocomplete, our routing run + table, ValueError on type 9) | taught |
| 2.3.3 Generative AI: Trust but verify | p.40 | 2-2 · h2 "เชื่อได้ แต่ต้องตรวจ" (hidden business-rule bugs, chair, TDD/XP, three questions, IDE, Snyk in ch.3) | taught |
| Sidebar: Reduce cognitive load with formatting and linters | p.41 | 2-2 · h3 "ให้เครื่องจัดรูปโค้ดแทนเรา" (cognitive load, COBOL/RPG columns, black/perltidy/gofmt/Prettier, SonarLint/SonarQube/ESLint) + quiz q4 | taught |
| 2.4 Automated testing | p.41-42 | 2-3 · h2 "เริ่มจากเทสต์ที่ตอบง่ายที่สุด" (unit tests either way, short cycles, the four questions) | taught |
| 2.4.1 Testing the number of records read | p.42 | 2-3 · same h2 (wc -l + PowerShell, our run 7, count test, reasons it may fail) | taught |
| 2.4.2 Parsing the records | p.42-45 | 2-3 · h2 "วางโครงโปรเจกต์ก่อนลงมือ" (format recap, no XSD, ChatGPT 4 as start) | taught |
| Listing 2.5 (starting point) | p.43-44 | 2-3 · named as the start; its code is the split version already shown in 2-2; our red run uses it wrapped in a class | brief: same code as listings 2.2/2.3, not repeated |
| Listing 2.6 (folder structure) + black | p.44-45 | 2-3 · CodeBlock + six-item list + black/PyCharm | taught |
| Sidebar: Defensive coding | p.45 | 2-3 · last two paragraphs of the same h2 (1-5 example, six practices) | taught |
| 2.4.3 File header record (type 1) | p.45-48 | 2-3 · h2 "file header (type 1) กับเทสต์ตัวแรก" (contents, duplicate detection + hash, ChatGPT's 8-digit date / short record, header field table) | taught |
| Listing 2.7 (pytest for the file header) | p.46 | 2-3 · test with all fields (ellipsis filled by us), anatomy, red against starting point, green | taught |
| Listing 2.8 (ChatGPT generated tests) | p.47 | 2-3 · h3 "ให้ AI เขียนทั้งโค้ดและเทสต์ ได้ไหม" (risk of both wrong, prompt, pytest.raises, our run: whitespace test fails at 91 chars) + expander (invalid-type test passes on length) | taught |
| 2.4.4 Batch header record (type 5) | p.48 | 2-3 · h2 "batch header (type 5) และเทสต์แบบ BDD" (Copilot prompt, 181-char sample, autocomplete with sample data) | taught |
| Sidebar: What is behavior-driven development? | p.48-49 | 2-3 · same h2 (stakeholders, acceptance criteria, given/when/then; Gherkin named as our addition) | taught |
| Listing 2.9 (feature file) | p.49 | 2-3 · CodeBlock on one line | taught |
| Listing 2.10 (step definition) | p.49-50 | 2-3 · CodeBlock (book's Then step + our When step and fixture), decorator, {type_5}, fixture, our run passes | taught |
| 2.5 Entry detail record (type 6) | p.50 | 2-4 · h2 "entry detail (type 6): AI ที่ไม่รู้จักงานเรา" (SEC code, ChatGPT's three prompts, Copilot better, domain knowledge, our parsed values, transaction codes 22/27) | taught |
| 2.5.1 Addenda record (type 7) + Listings 2.11-2.13 | p.51-52 | 2-4 · h2 "addenda (type 7): ตำแหน่งที่คลาดไปหนึ่งตัว" (our separate addenda example, listing 2.11 + run table, camelCase/snake_case, 2.12 in prose, 2.13 shown) | taught |
| 2.5.2 Batch control record (type 8) + Listing 2.14 | p.52-53 | 2-4 · h2 "batch control (type 8) ..." (purpose, our values incl. entry hash, listing 2.14 lengths sum 94, overengineered, magic numbers, named constants) | taught |
| 2.5.3 File trailer record (type 9) | p.53 | 2-4 · h2 "file trailer (type 9) ..." (purpose, padding with 9s + our run) | taught |
| Listing 2.15 | p.53-54 | 2-4 · CodeBlock + missing reserved field (39 chars, checked) | taught |
| Listing 2.16 (BDD trailer) | p.54 | 2-4 · CodeBlock + our run (assert 10 == 1) + string table + why 10 fits + passes with 10 | taught |
| 2.5.4 Passed! | p.54 | 2-4 · h2 "ผ่านครบ" (split into functions first, red then green, our tally 7 failed 1 passed -> 8 passed) | taught |
| 2.6 The not-so-happy path | p.54-55 | 2-5 · h2 "ไฟล์ที่ต้องปฏิเสธ" (three levels, resubmit/reverse, ACH_Parser_v3, accumulate error strings, our check_file) | taught |
| 2.6.1 File rejection + Code challenge 1 | p.55-56 | 2-5 · h3 "ทั้งไฟล์: record ที่สั้นกว่า 94" (ftp trimming, retransmits, mergers, our run, where to keep bad records) | taught |
| 2.6.2 Batch rejection + Code challenge 2 | p.56 | 2-5 · h3 "ทั้ง batch: trace number ที่ไม่เรียง" (trace number parts, ascending not sequential, our run, where to verify, surgical vs shotgun) | taught |
| 2.6.3 Entry rejection + Code challenge 3 | p.57 | 2-5 · h3 "รายการเดียว: addenda flag ..." (flag, some SEC codes need addenda while ARC has none, two bad files run, our check does not test SEC-code rules, look-ahead, memory for big files) | taught |
| 2.7 Interpreting the code (intro) | p.57 | 2-5 · folded into the h2 below (the three topics) | brief: one-line section intro |
| 2.7.1 Where's my switch statement? + Listings 2.17-2.18 | p.57-58 | 2-5 · h2 "switch ของ Python อยู่ไหน" (if/elif, 2006 rejection, 3.10 match, listing 2.17 as printed + SyntaxError, why, fixed version + run, AI prefers if/dict, listing 2.18, dict downside) | taught |
| 2.7.2 Type hints | p.58-59 | 2-5 · h2 "type hint บอกสิ่งที่โค้ดไม่ได้บอก" (PEP 484, duck typing, freedom vs longevity, LISP joke, Callable line read piece by piece, mypy run catching two misuses, enterprise view) | taught |
| 2.7.3 Secure coding + Figures 2.5-2.6 | p.59-60 | 2-5 · h2 "โค้ดที่ปลอดภัย" (people err too, Fortify/Veracode/Snyk/CodeWhisperer, OWASP/SANS, CI/CD, PyCharm CVE warning and update, not run) | taught (figures: brief, IDE screenshots told in words, not run) |
| Summary | p.61 | 2-5 · expander "สรุปบทที่ 2 ในหกบรรทัด" | expander |
| Book's repo files (copilot_ach_parse_with_functions.py, test_parsing_file_header.py, test_batch_header.py, ACH_Parser_v3) | p.39-56 | 2-2, 2-3, 2-5 · named where used; replaced by our labelled reconstructions | skipped: not printed in the book and not available to us; our versions stand in |
| Licensing concerns "more on that later" (p.34) | p.34 | 2-1 · MIT term only | skipped: the book defers it to a later chapter |

Counts: taught 43 · brief 3 (opener, listing 2.5, 2.7 intro; figures 2.5-2.6 are brief inside the taught 2.7.3 row) · expander 1 · skipped 2 (49 rows incl. listing rows).

## Key points per section

### 2.1 (p.29-30)
- First story is a spike (enabler story) to learn Python and ACH: 2-1 "งานแรกของทีม".
- Mainframe system is highly coupled; KPIs (release cadence, defect backlog, escaped defects, customer satisfaction) show changes take longer: same h2.
- Team gets premium ChatGPT + Copilot, also tests free ChatGPT to save money: same h2.
- No proprietary code in ChatGPT (NDA); isolate, sanitize, generalize: same h2 + quiz q2.

### 2.2 (p.31)
- ACH lets 10,000+ US banks move money without pairwise deals: 2-1 "เงินเดือนเดินทางยังไง".
- PPD payroll: employer bank X -> operator (Fed / The Clearing House) sorts by routing number -> bank Y: same h2 + SVG.
- Nacha defines the format: same h2.

### 2.3 intro (p.32-34)
- Fixed-width ASCII, 94 characters, records with fixed-position fields; six types, headers with control records: 2-1 h2 "ไฟล์ที่ทุกบรรทัดยาว 94".
- Nesting of file, batches, entries, addenda: SVG.
- Sample file (ours) and reading one record by position; Python slicing vs Nacha numbering; amounts in cents: h3s + quiz q1, q3.
- Confluence flowchart: read, branch by type, loop: SVG.
- Existing packages are unmaintained forks under MIT; forking possible but risky: last h2 + quiz q4.

### 2.3.1-2.3.3 + sidebar (p.34-41)
- ChatGPT 3.5 misses types 5 and 8 and mislabels 6/7; our run shows data loss from a stale variable: 2-2 first h2 + quiz q1.
- ChatGPT 4 covers all six types; splitting into functions makes them testable (dict dispatch): 2-2 second h2 + quiz q2.
- AI output is a template; treat it as our own and test it: same h2.
- Copilot mis-routes types 1, 5, 8 and lacks 9; the ValueError surfaces it at once: 2-2 Copilot h2.
- Syntax errors show; missing business rules hide; chair analogy; TDD and its three questions; IDE and company tools: 2-2 "เชื่อได้ แต่ต้องตรวจ" + quiz q3.
- Formatters and linters reduce cognitive load; COBOL column history: h3 + quiz q4.

### 2.4-2.4.4 (p.41-50)
- Start with the smallest tests: read the file, count records (7): 2-3 first h2 + quiz q4.
- Format recap; no XSD; project skeleton; black; defensive coding: 2-3 second h2.
- File header fields; ChatGPT's 8-digit date and short record; test anatomy; red then green: 2-3 type 1 h2 + quiz q1.
- Generated tests can share the code's mistakes; write one side yourself; pytest.raises; whitespace test fails: h3 + quiz q2 + expander.
- Copilot's 181-char batch header sample; BDD with given/when/then; step definitions with parameters; fixtures: 2-3 last h2 + quiz q3.

### 2.5-2.5.4 (p.50-54)
- ChatGPT confuses type 6 with addenda even when told CCD; Copilot better; domain knowledge matters: 2-4 first h2.
- Copilot's addenda offsets are one off; snake_case; corrected offsets: 2-4 addenda h2 + quiz q1.
- Batch control totals validate a batch (entry hash); computed offsets are correct but overengineered; literal offsets preferred: 2-4 batch control h2 + quiz q2, q4.
- Trailer: counts for validation, padding with 9s, missing reserved field; BDD scenario's block count contradicts its string: 2-4 trailer h2 + quiz q3.
- Functions first made per-record tests possible; red then green: 2-4 "ผ่านครบ".

### 2.6 (p.54-57)
- Files, batches or entries can be rejected; collect errors as strings: 2-5 first h2 + quiz q1.
- Short records (ftp trimming etc.); where bad records go: h3 file.
- Trace numbers: ODFI + ascending 7 digits, not necessarily sequential; where to validate: h3 batch + quiz q2.
- Addenda flag must match; needs look-ahead; memory trade-off: h3 entry.

### 2.7 (p.57-60)
- match exists since 3.10; the book's listing is a SyntaxError (statement, not expression); AI tends to suggest if/dict: 2-5 switch h2 + quiz q3.
- Dict dispatch hides parameters; type hints (PEP 484) document it; checked by mypy, not at runtime: 2-5 type hint h2 + quiz q4.
- Scanners (Fortify, Veracode, Snyk, CodeWhisperer), OWASP/SANS, CI/CD and IDE CVE warnings: 2-5 secure coding h2.

### Summary (p.61)
- Restates the chapter; nothing new: 2-5 expander.
