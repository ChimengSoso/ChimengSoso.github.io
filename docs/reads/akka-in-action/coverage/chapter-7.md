# Coverage map · Akka in Action, 2nd ed. · Chapter 7 "Configuration"

Book pages p.126-137 (PDF pages 150-161; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-7-1` (opener, 7.1, 7.1.1-7.1.3, the "Preventing null properties" sidebar, 7.1.4 up to Figure 7.3), `chapter-7-2` (7.1.4 tail: choosing the file, 7.2, 7.3, 7.3.1, 7.4, 7.4.1, closing, Summary). The brief planned 7.1 / 7.2-7.4; I moved the end of 7.1.4 (load("myapp"), config.* properties) to 7-2 because 7.2 builds on load("myapp") and it balances the two episodes.
Code: the book has no runnable app in this chapter; all config files, ShowDefault/ShowSystem and the specs are ours, written from the snippets. Run on Akka 2.6.20 (Scala 2.13.16) and Pekko 1.7.1 (Scala 2.13.18), sbt 1.10.3, Java 22, Windows 11, 2026-12-03. 16 tests per engine, 15 pass; the one failing test is the book's own line in Listing 7.1 (fails on both, as taught). Run notes: `.reads-src/akka-in-action/ch07-run.md` (gitignored).
Status: filled 2026-12-03 by the writer; updated by the panel fixer 2026-12-03 (see fix-log). 18 rows: 15 taught, 1 brief, 2 expander, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050): 7, 7.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" | p.126 | 7-1 · opening paragraph (our "สมมุติ" hook) + h2 "ค่าตั้งอยู่นอกโค้ด" | taught (the opener's promise of logging and a deployment example is not in p.126-137: said so in the 7-1 expander) |
| NOTE: source code location (chapter07) | p.126 | 7-1 · expander "ผมแก้อะไรจากเล่ม" | expander |
| Typesafe Config intro (no dependencies, runtime flexibility, merging, multiple environments without exploding the bundle) | p.126-127 | 7-1 · h2 "ค่าตั้งอยู่นอกโค้ด" | taught |
| 7.1 Trying out Akka configuration; Figure 7.1; ConfigFactory.load() | p.127 | 7-1 · h2 "ค่าตั้งอยู่นอกโค้ด" (tree in prose) + own SVG in h2 "getConfig" (Figure 7.1 redrawn with the subtree) | taught |
| 7.1.1 Order (properties, json, conf; HOCON; application.conf example; readability, JDBC, DI remark; getInt/getString, lists) | p.127-128 | 7-1 · h2 "สามรูปแบบไฟล์ และใครชนะเมื่อชนกัน" + h3 "ใช้สามไฟล์พร้อมกันได้" (runs: ShowDefault, ordertest priority) (DI remark in the 7-1 expander "ผมแก้อะไรจากเล่ม เรื่องเล็กจากเล่ม") | taught (DI remark: expander, fixer 2026-12-03: it needs a term the series has not taught and adds nothing to getConfig) |
| 7.1.2 Subtrees (DBaseConnection, getConfig, relative names) | p.128-129 | 7-1 · h2 "ส่งให้แค่กิ่งเดียว: getConfig" (run) + own SVG | taught |
| 7.1.3 Substitutions (${hostname}, ${?HOST_NAME}, redefinition overrides, vanishing optional) | p.129-130 | 7-1 · h2 "ค่าที่ใช้ซ้ำ และค่าจากเครื่องที่รัน: substitution" (runs: plain, HOST_NAME=dbserver, nohost failure) | taught |
| 7.1.4 Using defaults (demo problem, copying the file is lazy, fallback, Figure 7.2, apps should run on defaults) | p.130 | 7-1 · h2 "ค่าตั้งซ้อนกันเป็นชั้น" + own SVG (Figures 7.2 and 7.3 merged) | taught |
| Sidebar: Preventing null properties | p.131 | 7-1 · h2 "ถามหา key ที่ไม่มี ได้ exception ทันที" (runs: Missing, WrongType) | taught (moved before 7.1.2, where the reader first calls getString) |
| reference.conf in JARs; multiple formats as fallbacks; system properties highest; Figure 7.3 priority; programmatic defaults announced | p.131 | 7-1 · h2 "ค่าตั้งซ้อนกันเป็นชั้น" (runs: akka.loglevel INFO from reference.conf, -D overrides) + own SVG; programmatic part points to 7-2 | taught |
| load("myapp"); system properties config.resource / config.file / config.url; Bash script instead of exploding JARs | p.131-132 | 7-2 · h2 "เลือกไฟล์เอง" (runs: load("myapp"), config.resource, config.file crash) | taught (config.url not run, said so) |
| 7.2 Akka configuration (ActorSystem default config, passing config, settings.config in every actor) | p.132-133 | 7-2 · h2 "ActorSystem อ่านจากที่เดียวกัน" (ShowSystem run on both + Pekko diff) | taught |
| 7.3 Multiple systems (several JVMs, system properties first, include) | p.133 | 7-2 · h2 "หลายระบบใช้ค่าร่วมกัน: include" (run) | taught |
| 7.3.1 Lifting with fallback (combined.conf, Figure 7.4, withFallback, description vs version) | p.133-135 | 7-2 · h2 "ยกกิ่งขึ้นมาไว้บนสุด: lifting" (run) + own SVG | taught |
| 7.4 Configuration in tests (application-test.conf, parseString, lift parseString over load(), Figure 7.5) | p.135 | 7-2 · h2 "ค่าตั้งตอนเทสต์" (runs: application-test.conf replaces, parseString + fallback, parseString alone) | taught (Figure 7.5 = 7.3, not redrawn; book slip: without application-test.conf the ActorTestKit does NOT fall back to application.conf, only reference.conf; run on both engines by the fixer, said in text and expander) |
| 7.4.1 Lifting in tests (test-kit constructor with Config, in-memory.conf, Listing 7.1, sbt chapter07/test) | p.135-136 | 7-2 · h2 "เปลี่ยนค่าเดียวในเทสต์: Listing 7.1" (book line fails on both, fixed line passes) + own SVG; full listing in an expander; sbt chapter07/test note in the expander | taught |
| Closing paragraph (three tools, not exhaustive) | p.136-137 | 7-2 · h2 "วิธีไหนซ้อน วิธีไหนแทนที่" (our run-backed table of every method) + one closing sentence | brief (the three tools are what both episodes taught; the itemised list was a close rendering, cut by the fixer) |
| Summary | p.137 | 7-2 · expander "บทสรุปของเล่ม" (one sentence mapping the four points to where each was taught) | expander |

## Key points per section (our words) and where they land

**Opener + 7.1-7.1.1** (7-1)
- Settings live outside the code in a tree, read by dotted path with typed getters → h2 ค่าตั้งอยู่นอกโค้ด + h2 สามรูปแบบไฟล์ (run: version 10).
- Three formats can coexist; on a clash conf > json > properties; quotes stay in .properties values → h3 ใช้สามไฟล์พร้อมกันได้ (run).

**Sidebar** (7-1)
- A missing key or wrong type throws at once, naming file and line; never null → h2 ถามหา key ที่ไม่มี (run).

**7.1.2** (7-1)
- Pass a class only its branch so it reads short names and is reusable → h2 getConfig + SVG (run).

**7.1.3** (7-1)
- `${name}` reuses a value; default line then `${?ENV}` overrides only if set; without the default line loading fails; substitution does not work inside quotes → h2 substitution (runs).

**7.1.4 up to Figure 7.3** (7-1)
- Override only the few values that differ; layers: system properties > application.conf > .json > .properties > reference.conf (every library's defaults) → h2 ค่าตั้งซ้อนกันเป็นชั้น + SVG (runs: INFO from reference.conf, -D 5 and viaprop).

**7.1.4 tail** (7-2)
- load("name"), config.resource, config.file replace application.conf instead of layering on it → h2 เลือกไฟล์เอง (runs incl. the crash).

**7.2** (7-2)
- ActorSystem loads the default config or takes yours; app and Akka settings share one Config; typed needs a guardian behavior first → h2 ActorSystem (run on both).

**7.3-7.3.1** (7-2)
- include shares a base file, each subsystem writes only its differences → h2 include (run).
- Lifting = getConfig(branch).withFallback(whole); missing keys fall through; Config is immutable → h2 lifting + SVG (run).

**7.4-7.4.1** (7-2)
- ActorTestKit prefers application-test.conf, which replaces application.conf; without it, only reference.conf (book says application.conf: slip) → h2 ค่าตั้งตอนเทสต์ (runs).
- Which methods layer on application.conf and which replace it → 7-2 h2 วิธีไหนซ้อน วิธีไหนแทนที่ (table).
- parseString(...).withFallback(load()) overrides a key and keeps defaults; parseString alone has no defaults → same h2 (run).
- A non-object value replaces a whole object: the book's `akka.eventsourced-entity = false` breaks the test; use the full path → h2 Listing 7.1 + SVG (both runs, both engines).

## Notes for a later review
- Book slips (all in the episodes' expanders or text): `${hostname}` inside quotes (p.129-130; HOCON does not substitute inside quotes; the quoted form was NOT run, every run used the unquoted form); Figure 7.1 `name` vs file `description`; `config` vs `configuration` variable (p.128); the "properties, json, conf" lookup order vs Figure 7.3 (consistent only as "later wins"); `ActorSystem("mySystem")` classic style (p.132); `MyAppl.name` (p.133); Listing 7.1 `akka.eventsourced-entity = false` (p.136, fails on both engines); Listing 7.1 single-case `message match` trimmed; `sbt chapter07/test` needs the author's multi-module build.
- Not run: `config.url`; the book's quoted `${hostname}` form; Pekko with an `akka.*` key left in the file (7-1 says so in the Pekko paragraph; the 7-2 quiz avoids it); what `log-config-on-start` actually prints (only checked the value is true); `context.system.settings.config` inside an actor (stated in 7-2, marked not run).
- Fixer run (2026-12-03): NoTestConfSpec without application-test.conf on Akka 2.6.20 and Pekko 1.7.1 → `hasVersion=false hasDatabase=false loglevel=INFO`. `akka.eventsourced-entity` is not in akka-actor 2.6.20's reference.conf (the book's own keys).
- Our additions (labelled in text): the opening "สมมุติ" scene in 7-1; ordertest, nohost, myapp, application-test files and their runs; the "Typesafe = Lightbend's former name, renamed 2016" gloss (general knowledge, not re-checked against a source in this run); term roots.
- Figures: four own SVGs (7-1: subtree tree, layer stack; 7-2: lifting layers, object-replaced panels). All drawn with content from x=20 to x=720 in a 740-wide viewBox (balanced by construction) and 46 units of empty space at the bottom. Not checked in a browser by the writer: the coordinator's centring/contrast/overlap pass is still needed (watch the 330-wide "connect = ..." box in 7-1 figure 1 for text overflow).
- Next chapter is 8 (clustering); 7-2 links to the book contents page because no chapter 8 episode exists yet.
