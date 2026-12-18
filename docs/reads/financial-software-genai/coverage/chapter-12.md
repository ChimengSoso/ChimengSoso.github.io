# Coverage map · Build Financial Software with Generative AI · Chapter 12 "Where to go from here"

Book pages p.393-403 (PDF pages 413-423; book page = PDF page - 20). The book's last chapter (only the index follows). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-12-1` (opener + 12.1-12.2.5, ตอนที่ 56), `chapter-12-2` (12.3-12.5 + Summary, ตอนที่ 57, closes the book). Planned 2, kept 2.
Runs: none. The chapter has no listings and no code; the coordinator decided no runner. Every "point back" cites the earlier episode's real run result (ตอนที่ 10, 22, 23, 36, 41, 46, 47, 55).
Own figures (all "(วาดเอง)"): system map with each ch12 idea pinned (grouped as figure 12.1), sync vs async upload with file statuses, two multitenant options, CI pipeline, three levels of configurable dashboards, a duplicate posting and its three-step reversal (numbers invented, "สมมุติ"), origination and return flow (adapted from the episode 4 figure), Positive Pay match (data invented), the whole book in three parts.
Ours, labelled in the text: file status names; "สมมุติ" bank B, gym debit with overdraft, Positive Pay list; two "ข้อนี้ของผม" remarks (try an ORM on the 6-vs-5 rows query of ตอนที่ 46; deleting a file vs keeping OFAC results as evidence); expander with Nacha return codes R01, R03, R08 (not in the book); return vs reversal distinction, why GitHub Actions cannot see local Docker, the DOP link to forms, the regrouping of the accounts list into before/during/after posting (all marked ผมเติม/ผมเข้าใจ/ผมจัด). The Oracle customer is the book's example (p.398).
Not redrawn: figures 12.2 and 12.3 (sample charts), told in words.
Status: filled 2026-12-18 by the writer. Reading time 9 / 9 min (after the panel fix).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: one PI from spikes to MVP and feedback; Python/FastAPI, Next.js/MUI, Postgres; only scratched the surface; project ready to expand | p.393 | 12-1 · opening paragraph + h2 "เมนูของงานถัดไป" | taught |
| Figure 12.1 Expanding our project (Finance, Backend, UI, Infrastructure around ACH) | p.394 | 12-1 · same h2 + own system map "(วาดเอง จัดกลุ่มตามรูป 12.1)" | taught |
| 12.1 Backend processing (intro): Python, FastAPI, Postgres touched but not in depth | p.394 | 12-1 · h2 "เมนูของงานถัดไป" (pieces named) | brief |
| 12.1.1 Asynchronous processing: upload waits for parse; time outs; repeated uploads; duplicate postings without a hash check | p.394 | 12-1 · h2 "ไฟล์ใหญ่: ตอบก่อน แล้วค่อยทำ" (ตอนที่ 22 duplicate rows) | taught |
| Ancillary processing (OFAC at load, posting to accounts, remote services) degrades UX | p.395 | 12-1 · same h2 (ตอนที่ 55) | taught |
| Respond once upload confirmed; process in steps; notify via dashboard, email, text; file status through stages | p.395 | 12-1 · same h2 + own figure (status names ours) | taught |
| 12.1.2 ORM frameworks: SQLAlchemy, Peewee; why the book used SQL; learning curve both ways; now try replacing some SQL | p.395 | 12-1 · h2 "ORM: ลองแทน SQL ที่เขียนเอง" (ตอนที่ 19; SQLAlchemy gloss) | taught |
| 12.1.3 APIs: REST ubiquitous; FastAPI and OpenAPI docs; WSO2 | p.395 | 12-1 · h2 "API ที่ยังขาด และ GraphQL" (ตอนที่ 16) | brief |
| Missing endpoints: add/update/delete companies, delete files and undo related (OFAC scans) | p.395 | 12-1 · same h2 (cascade ตอนที่ 23; our remark on stored scans) | taught |
| GraphQL: alongside or instead of REST; hands-on to form an opinion | p.395-396 | 12-1 · same h2 (ตอนที่ 14) | taught |
| 12.2 Infrastructure (intro): build, package, deploy; merges, reviews, vulnerability scans, standards | p.396 | 12-1 · h2 "Docker: ลองของใหม่โดยไม่ต้องติดตั้ง" first paragraph | brief |
| 12.2.1 Docker: relied on it; Atlassian images to evaluate in a sandbox; Postgres and WSO2 from images; official Golang, MongoDB, Debian; use and discard | p.396 | 12-1 · same h2 (ตอนที่ 10, 16; Testcontainers ตอนที่ 45 ours) | taught |
| 12.2.2 Multitenant: two FIs share a table; only Futuristic FinTech so far | p.396 | 12-1 · h2 "ธนาคารที่สองบน dashboard เดียวกัน" ("สมมุติ" bank B; multitenant from ตอนที่ 35) | taught |
| Option 1: separate containers per FI, own DNS names (bankA/bankB) | p.396 | 12-1 · same h2 list + own figure (DNS gloss) | taught |
| Option 2: tenant ID (ABA number) on the ACH file table; children inherit; review queries against cross-bank UUID access | p.396-397 | 12-1 · same h2 list + paragraph (ตอนที่ 47 UUID in URL) + own figure | taught |
| Single vs multiple databases; regulation may require isolation or own hardware; chance to explore architectures | p.397 | 12-1 · paragraph after the figure | taught |
| 12.2.3 CI/CD: containers fine, fresh DB by down/up; deploying from IDE/GitHub is manual | p.397 | 12-1 · h2 "CI/CD: เลิกขึ้นของด้วยมือ" (ตอนที่ 10) | taught |
| Automate: from IDE, local Jenkins, GitHub Actions (local Jenkins easier with local Docker) | p.397 | 12-1 · same h2 (Jenkins, GitHub Actions glosses; CI/CD from ตอนที่ 6) | taught |
| Build server also runs unit tests, vulnerability scans, more; found everywhere | p.397 | 12-1 · same h2 + own pipeline figure (ตอนที่ 8) | taught |
| 12.2.4 Testing: TDD and BDD; Locust not revisited; few Jest/Playwright UI tests | p.397 | 12-1 · h2 "เทสต์ที่ยังบาง" (ตอนที่ 17; ตอนที่ 41 Playwright timeout) | taught |
| Expand tests, review coverage, robust in CI/CD, learn from release pipelines | p.397 | 12-1 · same h2 | taught |
| 12.2.5 Database: not tied to Postgres; ORM abstraction helps swap; business vendor preference; flexibility as selling point (Oracle customer) | p.397-398 | 12-1 · h2 "ฐานข้อมูลก็เปลี่ยนได้" (the book's Oracle example) | taught |
| NoSQL MongoDB: start with bank_routing_numbers; not needed but a good exercise | p.398 | 12-1 · same h2 (ตอนที่ 36; NoSQL, MongoDB glosses) | taught |
| 12.3 User interface (intro): React/Next.js; other React frameworks, Angular, plain HTML/CSS/JS | p.398 | 12-2 · h2 "กราฟที่ดูข้ามเวลา และฟอร์มที่แก้ได้" first paragraph (ตอนที่ 24) | taught |
| 12.3.1 Charts: Recharts scatter, bar, pie; charts over time; Figures 12.2 (payroll by month) and 12.3 (returns by company) | p.398-399 | 12-2 · same h2 (ตอนที่ 28, 39; figures told in words, not redrawn) | taught |
| User-chosen chart types; interactivity (adjust data, navigate) | p.398 | 12-2 · same h2 | taught |
| Forms: company info shown but not editable; update, validation, other presentations; DataGrid; Data-Oriented Programming (Sharvit) | p.398 | 12-2 · same h2 (ตอนที่ 46; Sharvit gloss) | taught |
| 12.3.2 Configurable dashboards: three levels (prepackaged drag-in, user-picked fields and charts, user-written components via API) | p.400 | 12-2 · h2 "dashboard ที่ผู้ใช้จัดเอง: สามขั้น" (ตอนที่ 47) + own figure | taught |
| Marketplace like Jenkins/Atlassian; alerts to Teams, Slack, Discord (file loaded, exception, VIP) | p.400 | 12-2 · same h2 (marketplace gloss) | taught |
| 12.3.3 Mobile version: API separation enables channels; React Native, Dart, Swift, Kotlin | p.400 | 12-2 · h2 "มือถือ" (ตอนที่ 39, 55; React Native gloss) | taught |
| Companies create batches and enter transactions from a mobile app | p.400 | 12-2 · same h2 | taught |
| 12.4 Finance (intro): for those strong on the technical side | p.400 | 12-2 · h2 "บัญชีและลูกค้า" first paragraph | brief |
| 12.4.1 Accounts and customers: same DB or service; owners, secondary owners, authorized signers | p.400-401 | 12-2 · same h2 list (ตอนที่ 35 NSF needs accounts) | taught |
| Posting to accounts: NSF, wrong account, interest accruals, statements | p.401 | 12-2 · same h2 list | taught |
| Insufficient funds: overdraft protection, transfers, scheduled transfers, bill pay | p.401 | 12-2 · "สมมุติ" gym debit case + list (overdraft gloss) | taught |
| Returned or unposted items, handling varies | p.401 | 12-2 · same h2 list | brief |
| Monthly statements (mail, email, online) | p.401 | 12-2 · same h2 list | brief |
| Reversals with cascading undo of overdraft transfer and fees | p.401 | 12-2 · "สมมุติ" case + own figure (numbers invented) | taught |
| 12.4.2 ACH origination: definition; we only received; test file creation touched it; companies originate payroll or vendor payments; bank sends batches for them | p.401 | 12-2 · h2 "ส่งไฟล์ออกเอง และรายการที่ถูกตีกลับ" (ตอนที่ 32, 35, 44, 4; origination gloss) + own figure | taught |
| ACH returns: FI rejects (wrong account, NSF, stop payment); funds back, maybe a fee; a more complete system | p.401 | 12-2 · same h2 (return, stop payment glosses) + figure + expander R01/R03/R08 (ours, Nacha) | taught |
| 12.4.3 Positive Pay: fraud prevention born in checks; customers enter or upload expected items; match date, amount, account, name | p.402 | 12-2 · h2 "Positive Pay: เทียบกับรายการที่ลูกค้าแจ้งไว้" ("สมมุติ" list first) + own figure | taught |
| Non-matching items flagged and rejected; lower risk; commercial customers mostly, any customer in theory | p.402 | 12-2 · same h2 | taught |
| 12.4.4 Service charges: NSF/overdraft fee; fees for origination, IAT, stop payment, monthly maintenance; per transaction, returns, reversals | p.402 | 12-2 · h2 "ค่าธรรมเนียม" (ตอนที่ 50) | taught |
| 12.5 Final thoughts: thanks; goal to pique interest; curiosity separates good from great; agile real-world project | p.402-403 | 12-2 · h2 "ปิดเล่ม" (one short quote, p.402) | taught |
| Summary: rewriting in another language/framework teaches | p.403 | 12-2 · h2 "ปิดเล่ม" paragraph (one of three ideas) | brief |
| Summary: rewrites from resource constraints, legacy nonstandard language | p.403 | 12-2 · h2 "ปิดเล่ม" paragraph (one clause) | brief |
| Summary: established products have homegrown infrastructure | p.403 | 12-2 · h2 "ปิดเล่ม" paragraph (folded) | brief |
| Summary: know standard tools; replacing homegrown tools lowers learning curve | p.403 | 12-2 · h2 "ปิดเล่ม" paragraph (folded) | brief |
| Summary: ACH widely used, international, billions a year; simple processor is a base | p.403 | 12-2 · h2 "ปิดเล่ม" paragraph (31,000 million a year, p.390, as in ตอนที่ 55) | brief |
| (ours) Look back over the whole book: three parts, twelve chapters, ตอนที่ 1-57 | p.v (contents) | 12-2 · h2 "มองย้อนทั้งเล่ม" + own figure | taught |

## Key points per section and where they land

- Opener + figure 12.1: the book ends with a menu; the project is a base. -> 12-1 h2 "เมนูของงานถัดไป" + map.
- 12.1.1: answer first, process later, track file status; duplicates without a hash. -> 12-1 h2 "ไฟล์ใหญ่" + figure.
- 12.1.2: try an ORM now that SQL is familiar. -> 12-1 h2 "ORM".
- 12.1.3: missing CRUD and delete-with-undo; GraphQL for an informed opinion. -> 12-1 h2 "API ที่ยังขาด".
- 12.2.1: look for an image before installing anything. -> 12-1 h2 "Docker".
- 12.2.2: separate stacks vs tenant id on the file table; query checks; regulation. -> 12-1 h2 "ธนาคารที่สอง" + figure.
- 12.2.3: automate deploys with Jenkins or GitHub Actions; build server runs tests and scans. -> 12-1 h2 "CI/CD" + figure.
- 12.2.4: more tests, coverage, CI-robust. -> 12-1 h2 "เทสต์ที่ยังบาง".
- 12.2.5: database flexibility sells; MongoDB from one small table. -> 12-1 h2 "ฐานข้อมูลก็เปลี่ยนได้".
- 12.3.1: charts over time, user-chosen and interactive; editable forms. -> 12-2 first h2.
- 12.3.2: three levels up to user-written components. -> 12-2 h2 "สามขั้น" + figure.
- 12.3.3: other channels through the API; mobile batch entry. -> 12-2 h2 "มือถือ".
- 12.4.1: accounts pull in owners, NSF, statements and reversals. -> 12-2 h2 "บัญชีและลูกค้า" + figure.
- 12.4.2: originate for companies; handle returns. -> 12-2 h2 "ส่งไฟล์ออกเอง" + figure.
- 12.4.3: match incoming against an expected list. -> 12-2 h2 "Positive Pay" + figure.
- 12.4.4: fees on top of all of it. -> 12-2 h2 "ค่าธรรมเนียม".
- 12.5 + Summary: curiosity; rewrites and homegrown tools; ACH as a base. -> 12-2 h2 "ปิดเล่ม".
