# Coverage map · Prompt Engineering in Practice · Chapter 11 "Managing prompts in production"

Book pages p.191-218 (PDF pages 214-241; book page = PDF page - 23). The last chapter of the book. Titles and page ranges only, no book text.
Episodes: `chapter-11-1` (ตอนที่ 30: opener, 11.1), `chapter-11-2` (ตอนที่ 31: 11.2), `chapter-11-3` (ตอนที่ 32: 11.3), `chapter-11-4` (ตอนที่ 33: 11.4 + 11.5), `chapter-11-5` (ตอนที่ 34: 11.6, 11.6.11, 11.7, Summary, book close). About 7, 9, 10, 10 and 8 min. The planned 3-4 split became 5: every numbered section carries one to four worked examples, and 11.2 or 11.3 alone is close to 10 minutes.
No runs (coordinator, 2026-12-06): a process chapter with no runnable code; no prompt was sent to any model and no output is claimed. Our own examples open with "สมมุติ": the YAML file, the commit message and the record values (11-2), the alias version numbers (11-3), quiz scenarios. The book's tables are not reproduced: 11.1 told in prose + own figure; 11.2 drawn with the book's field names and our own values; 11.3 reduced to filled/empty; 11.4 drawn as a card with field names and kinds of answer (two values kept); 11.5 a five-item list with pass/fail (marks checked against the PDF page); 11.6 drawn as a timeline without names or notes; 11.7 only the three flagged rows (billing-escalation, search-rerank, onboarding-welcome) plus the other five summarised; 11.8 told in prose. No personal names or emails from the book's sample data (the book's made-up owners/approvers are left out).
Book quirk: the prose of 11.2.1-11.2.5 numbers the stages one lower than figure 11.1 (calls inline "stage 0"), and 11.2.8 says "stage 3 team" while describing a PMS; 11.5.1 says usage metadata is "available at stage 2 and above" in the shifted count. Episodes use figure 11.1's numbering (1-4) and say so in 11-2's tone line (fixer: the stage 0 remark was dropped from the page, it only confused readers); 11-4 places usage metadata at "ขั้น prompt store (ขั้น 3)".
Extraction note: table 11.5's pass/fail marks and table 11.7's column alignment were lost in the text extraction; the book check re-extracted PDF p.226 and p.235 with pdftotext -layout/-table. Confirmed: in 11.5 the two failing cases are the two-action-item and five-action-item notes (11-3 now lists all five with marks); in 11.7 the three flagged prompts are billing-escalation and search-rerank (governance + tests) and onboarding-welcome (deprecation) (11-4 names all three).
Status: filled 2026-12-06 by the writer. 58 rows: 51 taught, 7 brief, 0 expander-only, 0 skipped.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener: five bullet goals | p.191 | 11-1 · h2 "บทสุดท้าย" five-episode list mirrors them | brief |
| Opener: ch.5 templates + ch.10 security share one principle (prompts are artifacts) | p.191-192 | 11-1 · h2 "บทสุดท้าย" first paragraph (links ตอนที่ 13, 25-29) | taught |
| Opener: well-engineered prompt still fragile without owner, history, change process | p.192 | 11-1 · same h2 second paragraph | taught |
| Opener story: 3 prompts → 37 in six weeks across repos/docs/Slack; 3 a.m. alert; 4 h debug, 11 min fix | p.192 | 11-1 · hook (two paragraphs); quiz Q1 | taught |
| Opener: prompt behaves like production software (inputs, outputs, dependencies, failure modes) | p.192 | 11-1 · h2 "บทสุดท้าย" second paragraph | taught |
| Opener: management = decisions/processes/habits, not infra/telemetry | p.192 | 11-1 · same h2 third paragraph (telemetry link) | taught |
| Opener: section roadmap 11.1-11.6 | p.192 | 11-1 · five-episode list with links | brief |
| 11.1 Failure modes first: prompt sprawl (easy to create, hard to find) | p.192-193 | 11-1 · h2 "สามแบบที่ทีมพัง" (sprawl glossed); quiz Q2 | taught |
| 11.1 Version confusion (no history; debugging behaviour instead of diffing) | p.193 | 11-1 · same h2 (diff link) | taught |
| 11.1 Collaboration bottleneck (domain expert, compliance, writer blocked by repo) | p.193 | 11-1 · same h2 (compliance glossed) | taught |
| 11.1.1 Six pillars: decouple, govern, collaborate, maintain quality, trace, evaluate continuously; vocabulary not checklist | p.193-194 | 11-1 · h2 "หกเสา" list (decouple, governance, traceability glossed) + own six-box figure "(วาดเอง)" | taught |
| 11.1.2 Build vs buy: all six with files + review doc; 2/12 vs 20/300; tooling for current scale; named tools are examples | p.194 | 11-1 · h3 "ซื้อเครื่องมือ หรือทำเอง"; quiz Q3 | taught |
| 11.1.3 + Table 11.1 Support bot audit: four versions, no owner, production assumed; canonical version with metadata; others archived; single source of truth | p.194-195 | 11-1 · h2 "ตัวอย่าง: ตรวจบอตตอบลูกค้า" (canonical, single source of truth glossed) + own four-to-one figure "(วาดเอง)"; quiz Q4; link back to ตอนที่ 2 "ดูแล" | taught |
| 11.2 Maturity journey: four stages, stage 1 is a baseline, not mandatory; two lenses grow together | p.195 | 11-2 · h2 "สี่ขั้น มองผ่านสองมุม" | taught |
| Figure 11.1 Maturity journey (management/visibility per stage) | p.195 | 11-2 · SVG "(ปรับจากรูป 11.1)" | taught |
| 11.2.1 Stage 1 inline: hardcoded strings; right for prototypes; visibility zero; three signals to move | p.195-196 | 11-2 · h2 "ขั้น 1" (hardcode glossed) | taught |
| 11.2.2 Weekend hack that shipped: unanswerable questions; cost arrives later | p.196 | 11-2 · hook (three paragraphs); quiz Q1 | taught |
| 11.2.3 Stage 2 config files + version control: metadata in file, commits, PR review; captures what changed not behaviour; collaborator problem remains; when to move | p.196-197 | 11-2 · h2 "ขั้น 2" (YAML, metadata glossed; สมมุติ YAML file + commit message); quiz Q2 | taught |
| 11.2.4 Product manager problem: 3 days vs 45 min; access gap | p.197 | 11-2 · h3 "product manager ที่ต้องรอสามวัน"; quiz Q3 | taught |
| 11.2.5 Stage 3 prompt store: runtime fetch, schema fields, non-developers via UI, usage metadata as management info, team owns infra, when it pays | p.197-198 | 11-2 · h2 "ขั้น 3" (prompt store glossed; runtime link) | taught |
| 11.2.6 + Table 11.2 Stale prompt discovery: 8 months, approved, no note; minimal vs enriched record; no external monitoring | p.198 | 11-2 · h3 "prompt ที่ไม่มีใครรู้ว่ายังมีชีวิตอยู่ไหม" + own record figure (book's field names, our values) "(วาดเอง)" | taught |
| 11.2.7 Stage 4 PMS: surface not storage; NOTE (named tool is one example) | p.198 | 11-2 · h2 "ขั้น 4" first paragraph (PMS glossed) | taught |
| 11.2.7 Six PMS capabilities | p.199 | 11-2 · same h2, list one line each (environment glossed) | brief |
| Figure 11.2 Lifecycle pipeline with roles | p.199 | 11-2 · paragraph + SVG "(ปรับจากรูป 11.2)" | taught |
| 11.2.7 Multimodel prompt variants; design for it even with one model | p.199 | 11-2 · paragraph after figure 11.2 | taught |
| 11.2.8 + Table 11.3 Promotion without approval record: v8 no provenance; PMS makes bypass visible, does not enforce | p.199-200 | 11-2 · h3 "เวอร์ชันที่ขึ้นระบบโดยไม่มีใครอนุมัติ" (table reduced to มี/ว่าง; provenance glossed; audit log link); quiz Q4 | taught |
| 11.3 Lifecycle runs on top of the journey; any stage; Figure 11.3 seven phases with outputs and loops | p.200-201 | 11-3 · h2 "เจ็ดช่วง" (link to ตอนที่ 2's four phases) + SVG "(ปรับจากรูป 11.3)" | taught |
| 11.3.1 Draft: metadata, variable naming, parameters recorded, proven foundations, early cold feedback | p.200-202 | 11-3 · h2 "1 ร่าง" five-item list (stop sequence glossed; links temperature, edge case, few-shot, CoT) | taught |
| 11.3.2 + Table 11.4 Underspecified triage draft; documented draft = interface spec like a function signature | p.202 | 11-3 · hook + card SVG "(วาดเอง จากโครงของตาราง 11.4)" + paragraph (signature glossed); quiz Q1 | taught |
| 11.3.3 Test: manual, automated, diff views in review | p.202-203 | 11-3 · h2 "2 ทดสอบ" | taught |
| 11.3.3 NOTE: regression testing only; evaluation at scale out of scope | p.203 | 11-3 · same h2 NOTE paragraph | brief |
| 11.3.4 + Table 11.5 Invisible regression: thorough → concise, action items lost; 5 cases, 2 fail (the two action-item cases); 30-minute investment | p.203 | 11-3 · h3 "แก้คำเดียว action items หาย" (five cases listed with pass/fail); quiz Q5 | taught |
| 11.3.5 Approve: four reviewer checks; minimal / standard / structured; start with standard | p.204 | 11-3 · h2 "3 อนุมัติ" (list) | taught |
| 11.3.6 + WARNING Deploy: aliases, promotion = alias update, environment isolation, gradual rollout; never hardcode version id | p.204-205 | 11-3 · h2 "4 deploy" (alias glossed; canary, rollout links) + own alias figure "(วาดเอง เลขเวอร์ชันสมมุติ)"; quiz Q2, Q3 | taught |
| 11.3.7 Observe: four signals (version record, change frequency, test pass rate, retirement flag); passive, human decides | p.205 | 11-3 · h2 "5 เฝ้าดู" list | taught |
| 11.3.8 Improve: signals → next draft; full lifecycle for every change; bypass is top source of irrecoverable incidents; branch risky changes; A/B before full promotion | p.205-206 | 11-3 · h2 "6 ปรับปรุง" (A/B test glossed; latency, token links) | taught |
| 11.3.9 Retire: deprecate first, archive do not delete | p.206 | 11-3 · h2 "7 ปลดระวาง" (deprecate, archive glossed); quiz Q4 | taught |
| 11.4 Governance makes fast iteration safe | p.206 | 11-4 · h2 "กติกามีไว้ให้แก้เร็วได้อย่างปลอดภัย" | taught |
| 11.4.1 RBAC two levels; viewer/editor/approver/admin; starting point (two-person team, healthcare split) | p.206-207 | 11-4 · same h2 (RBAC glossed) + own roles figure "(วาดเอง)" + two paragraphs; quiz Q2 | taught |
| 11.4.2 Approval flow sequences; start with standard | p.207 | 11-4 · h3 "สามแบบของการอนุมัติ" (SME, PII glossed) | taught |
| 11.4.3 + Table 11.6 Tone drift incident: v1-3 approved, v4-6 self; drift from v4; friction moment for a second reader | p.207-208 | 11-4 · hook + h2 "น้ำเสียงที่ไหลไปทีละเวอร์ชัน" + own timeline figure "(วาดเอง จากตาราง 11.6)"; quiz Q1 | taught |
| 11.4.4 Audit trail for debugging (30 s); rollback: repoint alias, document reason, validate target version | p.208 | 11-4 · h2 "บันทึกทุกการเปลี่ยน" (audit trail glossed; ordered list); quiz Q3 | taught |
| 11.4.5 Inline collaboration: inline comments, side-by-side diff, changelog annotations | p.208-209 | 11-4 · same h2 last paragraph | brief |
| 11.5 Signals are a byproduct; most teams do not read them; not production telemetry | p.209 | 11-4 · h2 "สัญญาณที่บอกว่าควรดู prompt ตัวไหนก่อน" first paragraph | taught |
| 11.5.1 Signal inventory (four categories, eleven signals incl. editor count, change note quality, marginal cases, edit-to-call ratio) | p.209-211 | 11-4 · same h2: table (eight signals from figure 11.4) + list of the five text-only signals (editor count, change note quality, marginal case, coverage gaps, edit-to-call ratio; blast radius glossed) | taught |
| Figure 11.4 Prompt health signals and actions | p.210 | 11-4 · table "ปรับจากรูป 11.4" (stated in the paragraph before it) | taught |
| 11.5.2 + Figure 11.5 Improvement loop; interpretation matters; edge-case path | p.211 | 11-4 · h3 "สัญญาณชี้ว่าดูตรงไหน" + SVG "(ปรับจากรูป 11.5)"; quiz Q4 | taught |
| 11.5.3 + Table 11.7 Quarterly review: four questions, eight prompts, three flagged, under an hour | p.211-212 | 11-4 · h3 "รีวิวคลัง prompt ประจำไตรมาส" (four questions listed, three flagged rows named, other five summarised) | taught |
| 11.5.4 + Table 11.8 Test set that stopped growing: 11 cases, 18 months, 3 new categories, 2 of 3 fail on production | p.212-213 | 11-4 · h3 "ชุดทดสอบที่หยุดโตมา 18 เดือน"; quiz Q5 | taught |
| 11.6 Intro: ten anti-patterns with context/consequence/mitigation; names as shared vocabulary | p.213 | 11-5 · hook + h2 "สิบอาการ จัดเป็นสี่กลุ่ม" (anti-pattern glossed) + own four-group figure "(วาดเอง กลุ่มจัดเอง)" | taught |
| 11.6.1-11.6.3 Prompt sprawl, blind updates, metadata black hole (with each team story) | p.213-214 | 11-5 · h3 "กลุ่ม 1" (two short paragraphs each: what goes wrong, then fix + story) | taught |
| 11.6.4-11.6.6 Ship equals redeploy, git hotfix rollback, shadow edits | p.214-215 | 11-5 · hook (Friday story) + h3 "กลุ่ม 2" (shadow edit glossed; links to ตอนที่ 31 v8 and alias); quiz Q1, Q2 | taught |
| 11.6.7-11.6.8 Manual playground testing, observability as an afterthought | p.215 | 11-5 · h3 "กลุ่ม 3" (playground, observability glossed); quiz Q3 | taught |
| 11.6.9-11.6.10 Overoptimizing early, one prompt to rule them all (ch.4 composition) | p.215-216 | 11-5 · h3 "กลุ่ม 4" (rule-them-all glossed with LOTR origin; link ตอนที่ 12); quiz Q4 | taught |
| 11.6.11 Hands-on practice (six exercises) | p.216-217 | 11-5 · h2 "ลองทำเอง: โจทย์ท้ายบท" one paragraph naming the six topics in our words (fixer: the one-to-one list was too close to the book's list) | brief |
| 11.7 What you can do now; ch.2-9 vs ch.10-11; prompt is designed, maintained, retired; infra topics out of scope | p.217 | 11-5 · h2 "ปิดบท ปิดเล่ม" first two paragraphs (the "what you can do now" list is not repeated: the episodes already teach each item) | taught |
| Summary (six bullets) | p.218 | Not retold item by item: each bullet is the key point of one episode (30-34); the "discipline, not tooling" bullet is cited at the end of the anti-pattern section | brief |
| Book close (our addition) | n/a | 11-5 · last paragraph + own figure "สี่ช่วงในบทที่ 1 แตกเป็นเจ็ดช่วง" "(วาดเอง จับคู่เอง)", mapping stated as ours | taught |

## Key points per section (our words) and where they land

**Opener + 11.1** (11-1)
- A prompt with no owner, history or change process decays even if well written; the 37-prompt story → hook + first h2.
- "Management" here is habits the prompt writer controls, not infra → first h2.
- Sprawl, version confusion, collaboration bottleneck → second h2.
- Six pillars are words to find gaps → list + figure.
- Fit tooling to today's scale; files + version control are enough → h3.
- One canonical version with owner and metadata → audit example + figure.

**11.2** (11-2)
- Inline is right early; its cost arrives later → hook.
- Four stages, two lenses, not a ladder → first h2 + figure.
- Files give a record of what changed, not of behaviour; the PM's access gap → stage 2.
- A store gives runtime fetch, statuses and usage info; the team pays for the infra → stage 3 + record figure.
- A PMS adds the surface (roles, environments, diff, record); it shows bypasses but does not stop them → stage 4 + pipeline figure + v7/v8 table.

**11.3** (11-3)
- Documented metadata is the prompt's interface spec → hook + card figure.
- Seven phases with an output each, at any stage → first h2 + figure.
- Name variables, record parameters, get a cold read → draft.
- Automated cases protect every future version; the 30-minute test nobody wrote → test + example.
- Second reader by default (standard) → approve.
- App calls an alias; promotion and rollback move the alias → deploy + alias figure.
- Signals already exist; every improvement takes the full cycle; deprecate then archive → observe, improve, retire.

**11.4 + 11.5** (11-4)
- Dropping approval let small edits drift together → hook + timeline figure.
- Roles fit team size and risk → RBAC figure.
- Audit trail answers "what changed" fast; rollback = move alias, note why, test target → audit h2.
- Signals point where to look; judgement decides → signal table + loop figure.
- A regular review and a pre-edit coverage check catch problems early → two examples.

**11.6 + 11.6.11 + 11.7 + Summary** (11-5)
- Anti-patterns arise naturally; names give a shared vocabulary → hook + group figure.
- Ten patterns with fixes, mostly discipline not tools → four group h3s.
- Exercises → one paragraph of topics; a closing line gives the reader a first step.
- Design (ch.2-9) vs keep working (ch.10-11); infra outside the book → close.
- Look back: four phases grown into seven → close + figure.
