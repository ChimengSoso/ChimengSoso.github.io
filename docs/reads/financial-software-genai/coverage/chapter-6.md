# Coverage map · Build Financial Software with Generative AI · Chapter 6 "Taking the next step with Next.js"

Book pages p.163-193 (PDF pages 183-213; book page = PDF page - 20). Titles and page ranges only, no book text; key points are our own one-line paraphrases.
Episodes: `chapter-6-1` (opener + 6.1-6.3, ตอนที่ 24), `chapter-6-2` (6.4, ตอนที่ 25), `chapter-6-3` (6.5, ตอนที่ 26), `chapter-6-4` (6.6, ตอนที่ 27), `chapter-6-5` (6.7-6.8 + Summary, ตอนที่ 28).
Runs: SCRATCH fin6/run-notes/run.md (runner, 2026-12-10): Windows 11, Node 22.17.1, Next.js 16.5.0 (webpack mode), React 19, MUI 9.6.0 (book 5.x, not pinned), recharts 3.11.3 (book 2.x), jest 30 + Testing Library, Playwright on installed Edge, WireMock 3.13.2 (`wiremock/wiremock:latest`, book `latest-alpine`), `node:alpine`; compose project `fin6`, loopback ports 22081 / 22300 / 22400. Writer run: stringToColor on the three company names + WCAG contrast vs #f5f5f5 (SCRATCH fin6/writer-runs/).
Not run: Postman (curl instead), drag-and-drop upload (the book defers it), listing 6.14 on screen, listing 6.39 palette, the two heavier WireMock refresh methods, a real backend behind the dashboard (chapter 7); no prompt sent to any AI service (the chapter has none).
Reconstructions (said in each episode): the MUI dashboard shell (TopMenuBar, SideBarNav from the shape of 6.7-6.9), AppShell (our answer to the navigation challenge), hardcoded rows except the first, two of three files in ach_files_response.json, batch data except Foodyum's two batches, the `return` of 6.35 (from 6.36), the jest config, the Playwright flow.
Book text issues told plainly: 6.18 ENTRYPOINT does not parse as printed (line wrap without `\`); 6.23 JSON vs 6.25 interface field names differ (`$NaN`, empty filename); 6.33 `params.id` fails on Next 16 (Promise); 6.16 German test expects no euro sign in our text copy (may be our PDF extraction); 6.31 Link has no href (not keyboard reachable); 6.37 TooltipProps type changed in recharts 3; 6.30 body file name wrapped/unclear; 6.17 printed with double braces (we used single, not tried double).
Environment findings: WireMock 3.13.2 stub responses carry no CORS header, browser blocks the call, fixed with `--enable-stub-cors`; unknown file id gives 500 (FileNotFoundException), not 404; new mapping on disk needs the admin reset (404 then 200); first jest test fails once the AppBar title is also an h1 (fixed with `component="div"`); NEXT_PUBLIC_ value baked at build; dashboard image 1.12 GB.
Status: filled 2026-12-10 by the writer. Reading time 8 / 5 / 7 / 5 / 7 min.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener (last spike: dashboard UI; Next.js on React; UI swappable because API-driven; stubbed fields reveal what the APIs must return) | p.163 | 6-1 · opening + h2 "หน้าจอเป็นแค่อีกตัวที่เรียก API" | taught |
| 6.1 Getting started with Next.js: full-stack React framework; HTML, CSS, DOM prerequisites | p.164 | 6-1 · same h2 | taught |
| React key concepts: components, state, hooks | p.164 | 6-1 · same h2 (list with glossed terms) | taught |
| Why Next.js: React site recommends it (or Remix); file routing, CSR/SSR, async data fetching, styling methods, image/font/script optimization | p.164 | 6-1 · same h2 | taught |
| Node.js, npx, `create-next-app@latest`, `npm run dev`, localhost:3000 | p.164-165 | 6-1 · h3 "ตั้งโปรเจกต์จากแม่แบบ" | taught |
| MUI dashboard template (MUI 5.x); business design standards vs template | p.165 | 6-1 · same h3 | taught |
| TypeScript: superset, explicit types, long-lived FinTech code; Essential TypeScript 5 / tutorial pointer | p.165 | 6-1 · same h3 (book pointer not repeated) | brief |
| Listing 6.1 dependencies (MUI icons/material, emotion, recharts, axios); chosen because seen in FinTech, good docs | p.165 | 6-1 · same h3 + our MUI 9 note | taught |
| 6.2 Creating an upload page: Next.js tutorial pointer; file-based routing; Listing 6.2 app/uploads/page.tsx; TSX vs JSX | p.166 | 6-1 · h2 "สร้างหน้าใหม่ด้วยโฟลเดอร์" | taught |
| Drag-and-drop deferred; Listing 6.3 placeholder (Typography h1) | p.166 | 6-1 · same h2 | taught |
| 6.2.1 Testing our upload page: Jest; Listing 6.4 deps; `npm init jest@latest`; Listing 6.5 `__tests__` layout | p.166-167 | 6-1 · h2 "เทสต์หน้าจอด้วย Jest" (our hand-written config) | taught |
| Listing 6.6 test (describe/it, getByRole heading level 1, regex) | p.167 | 6-1 · same h2 + our run | taught |
| Like pytest; getByRole uses ARIA roles; accessibility-first | p.168 | 6-1 · same h2 | taught |
| IDE or `npm run test`; describe/it keep output readable; Figure 6.1 | p.168 | 6-1 · same h2 (our `--verbose` note) | taught |
| Navigation lost on /uploads (bridge to 6.3) | p.168 | 6-1 · h2 "แยกแถบเมนูออกเป็น component" | taught |
| Our run: test fails once nav added (two h1), fixed with `component="div"` | (run) | 6-1 · h3 "เทสต์ที่ล้มเพราะ h1 มีสองตัว" | taught (ours) |
| 6.3 Refactoring our navigation: poke around unfamiliar code; AppBar and Drawer in Dashboard.tsx | p.168 | 6-1 · h2 "แยกแถบเมนูออกเป็น component" | taught |
| Listing 6.7 TopMenuBar (props interface, state copied by useEffect, toggleDrawer on click) | p.168-169 | 6-1 · same h2 | taught |
| Listing 6.8 SideBarNav (same shape) | p.169 | 6-1 · same h2 (one sentence) | brief |
| Listing 6.9 Dashboard.tsx owns open + toggleDrawer | p.170 | 6-1 · same h2 + screenshot with pointers | taught |
| Duplication of open/toggleDrawer; sidebar "Navigation component challenge" | p.170 | 6-1 · h3 "โจทย์ท้ายหัวข้อ" + our AppShell + own figure | taught |
| 6.4 Converting recent orders to recent ACH uploads: short cycles, hardcoded first then mock; Listing 6.10 createData | p.170-171 | 6-2 · h2 "เริ่มจากข้อมูลตายตัวก่อน" | taught |
| Listing 6.11 fields for loaded files (date, name, credit, debit); types not a worry yet | p.171 | 6-2 · same h2 | taught |
| Edge cases: trailing zero, > $999 separator; stakeholders decide display; Listing 6.12 | p.171 | 6-2 · same h2 | taught |
| Formatted vs unformatted amounts from the API; locale separators; control of UI and backend; L10n; SEPA/BECS | p.171-172 | 6-2 · h3 "ให้ API ส่งตัวเลขดิบ แล้วหน้าจอจัดเอง" | taught |
| Listing 6.13 table with map and key; Figure 6.2 problems | p.172-173 | 6-2 · h2 "ตัวเลขดิบบนหน้าจอ" + screenshot (before/after) | taught |
| Listing 6.14 toFixed(2) + "$" | p.173 | 6-2 · h2 "ฟังก์ชันเดียวที่จัดรูปแบบเงิน" (not run, said) | taught |
| One function for consistency, no locale lock, findable; Intl.NumberFormat also units; Listing 6.15 | p.173 | 6-2 · same h2 | taught |
| Listing 6.16 Jest tests (five) incl. German/EUR with   | p.174 | 6-2 · h2 "เทสต์ที่บอกว่าฟังก์ชันทำอะไรจริง" (our run: German fails, euro sign) | taught |
| Listing 6.17 replace cells; Figure 6.3 | p.174-175 | 6-2 · same h2 (double-brace note) | taught |
| Starting from an existing component is easier | p.175 | 6-2 · last paragraph | brief |
| 6.5 Mocking our ACH uploads data: hardcoded only good for mockups; mock API call as intermediate step; uses (edge cases, bad data) | p.175 | 6-3 · opening + h2 "API ปลอมที่ตอบเหมือนของจริง" | taught |
| Why: parallel teams, time to market, third-party API under contract negotiation; WireMock returns predefined responses, errors | p.175-176 | 6-3 · same h2 | taught |
| 6.5.1 Adding WireMock to Docker; Listing 6.18 Dockerfile (flags) | p.176 | 6-3 · h2 "WireMock ใน Docker" (our parse error, tag SUBST) | taught |
| Volumes (host first); mappings and __files; no rebuild; VOLUME in Dockerfile vs compose (build vs runtime); COPY to ship to team; Listing 6.19 | p.176 | 6-3 · same h2 | taught |
| Listing 6.20 /__admin/ empty mappings | p.177 | 6-3 · same h2 (last paragraph) | taught |
| 6.5.2 Setting up mappings; YAGNI; Listing 6.21 hello_world stub | p.177 | 6-3 · h2 "stub ตัวแรก และการสั่งโหลดใหม่" | taught |
| No response until POST /__admin/mappings/reset; Postman samples; Listing 6.22 admin output with id/uuid | p.177-178 | 6-3 · same h2 (our 404/200/200 run) | taught |
| ach_files_response.json in __files (reuse, simpler mappings); Listing 6.23 | p.178 | 6-3 · h2 "เนื้อคำตอบแยกไว้ใน __files" | taught |
| Listing 6.24 mapping with bodyFileName | p.179 | 6-3 · same h2 | taught |
| Three refresh methods, least to most impact | p.179 | 6-3 · same h2 (only the first tried, said) | taught |
| Figure 6.4 Postman view | p.179-180 | 6-3 · same h2 (curl output instead) | brief |
| 6.5.3 Accessing endpoints with axios; Listing 6.25 interface + useState | p.179-180 | 6-3 · h2 "หน้าจอเรียกด้วย axios" | taught |
| Listing 6.26 useEffect + axios.get, then/catch, [] runs once | p.180-181 | 6-3 · same h2 | taught |
| Offload API calls to an api folder (later) | p.181 | 6-3 · same h2 | brief |
| Hardcoded URL; Listing 6.27 .env.local NEXT_PUBLIC_API_URL; Listing 6.28 `?? ''` | p.181 | 6-3 · same h2 + own figure (browser -> WireMock vs real API) | taught |
| Our run: CORS blocks the browser; `--enable-stub-cors` | (run) | 6-3 · h3 "เบราว์เซอร์ไม่ยอมให้อ่านคำตอบ" | taught (ours) |
| Our run: field names 6.23 vs 6.25 -> empty filename, $NaN; `any` hides it | (run) | 6-3 · h3 "ตารางมีวันที่ แต่ชื่อไฟล์ว่างและเงินเป็น $NaN" + screenshot | taught (ours) |
| 6.6 Expanding the UI with an ACH batch view: click file name -> batches; scatterplot + accordion; fraud/risk, historical patterns; Figure 6.5 | p.181-182 | 6-4 · h2 "หน้าที่สองของ dashboard: batch ในไฟล์" + screenshot with pointers | taught |
| 6.6.1 WireMock data: batches grouped by company; Listing 6.29 | p.182-183 | 6-4 · h2 "mapping เดียวตอบได้ทุกไฟล์" | taught |
| /api/v1/files/{fileId}/batches; avoid one mapping per id; urlPathTemplate + {{request.path.fileId}}; Listing 6.30 | p.183 | 6-4 · same h2 | taught |
| Figure 6.6 sequence; nothing stored, canned responses | p.184 | 6-4 · own figure "(ปรับจากรูป 6.6)" + text | taught |
| Our run: unknown id -> 500; file name wrap ambiguity | (run) | 6-4 · same h2 | taught (ours) |
| 6.6.2 File name becomes a link; Listing 6.31 route.push | p.184 | 6-4 · h2 "ชื่อไฟล์กลายเป็นลิงก์" | taught |
| Folder [id] dynamic parameter; Listing 6.32; example URLs | p.184-185 | 6-4 · same h2 | taught |
| Our run: Link without href (Playwright, keyboard) | (run) | 6-4 · same h2 | taught (ours) |
| Our run: Tab skips an `<a>` without href, accessibility tree shows it as text (Playwright on Edge, small HTML page, fixer run i1) | (run) | 6-4 · same h2 | taught (ours) |
| Ours: NEXT_PUBLIC_ values ship to every visitor, never put a secret there | (ours) | 6-3 h2 "หน้าจอเรียกด้วย axios"; 6-5 h2 "dashboard ขึ้น Docker" | brief (ours) |
| Ours: file total (listing 6.23) vs batch sample (listing 6.29) and our extra batches do not add up; sums stated | (ours) | 6-4 opening tone note | brief (ours) |
| 6.6.3 Displaying batch details: Listing 6.33 interfaces, params.id, useEffect axios | p.185-186 | 6-4 · h2 "หน้ารายละเอียด: params ต้องแกะก่อนใช้" (our Next 16 failure + fix) | taught |
| Accordion via nested map, formatCurrency, View Batch link | p.186 | 6-4 · h3 "แผงของแต่ละบริษัท" | taught |
| Dynamic layouts by hand; DataGrid in other components | p.186 | 6-4 · same h3 | taught |
| 6.7 Creating a ScatterPlot component: items vs total; Listing 6.34 folder | p.186-187 | 6-5 · h2 "กราฟจุดของ batch" | taught |
| 6.7.1 Scatterplot component: correlation; spot big batches; trends; colors/tooltips/ticks to explore | p.187 | 6-5 · same h2 | taught |
| Props interface; batches passed in, no API calls (repeated calls); Readonly is compile-time only; totalCreditAndDebits | p.187 | 6-5 · same h2 | taught |
| Listing 6.35 (render omitted in the book) and Listing 6.36 render (Legend, grid, axes, CurrencyTick, custom Tooltip, Scatter per company) | p.187-189 | 6-5 · same h2 (our return, recharts 3 notes) | taught |
| 6.7.2 Custom tooltip: MUI Paper, formatCurrency; Listing 6.37 | p.189 | 6-5 · h2 "tooltip กับ tick ที่ทำเอง" (our tsc error, payload[1]) | taught |
| 6.7.3 Custom ticks: currency ticks instead of a unit label; Readonly + Partial; Listing 6.38 | p.189-190 | 6-5 · same h2 + screenshot with pointers | taught |
| Customization kept in the back pocket for business requests | p.190 | 6-5 · same h2 | brief |
| 6.7.4 Colors: unknown number of companies; top 10 option; Listing 6.39 COLORS with modulo, repeats | p.190-191 | 6-5 · h2 "สีของแต่ละบริษัท" | taught |
| Listing 6.40 stringToColor; trade-offs (many companies, same name always gets the same colour from the hash; the book's sentence on whether colours stay consistent or change daily is ambiguous and the episode says so; lose control, collisions) | p.191 | 6-5 · same h2 (our colour + contrast run) | taught |
| Display choices influence interpretation: red/green, 3D bars, cherry-picked timeframes; Everyday Data Visualization pointer | p.191-192 | 6-5 · same h2 (list + pointer) | taught |
| 6.8 Deploying the dashboard in Docker: chapter 7 does APIs; NEXT_PUBLIC_API_URL via args; localhost:8081 not wiremock:8080 because browser; Listing 6.41 | p.192 | 6-5 · h2 "dashboard ขึ้น Docker" + own figure | taught |
| Listing 6.42 Dockerfile (ARG default, ENV, npm install/build/start); `docker-compose down; up --build`; localhost:4000 | p.192-193 | 6-5 · same h2 (our run, build-time baking) | taught |
| Summary | p.193 | 6-5 · expander "สรุปบทที่ 6 แบบของผม" | expander |

## Key points per section (our words) and where they land

### Opener + 6.1-6.3 (p.163-170)
- The screen only talks to APIs, so its tech is swappable; building it shows what the APIs must return: 6-1 first h2.
- React = components + state + hooks; Next.js adds routing, CSR/SSR, build: 6-1 first h2.
- Template + TypeScript for long-lived FinTech code: 6-1 h3 "ตั้งโปรเจกต์จากแม่แบบ".
- A folder makes a page: 6-1 second h2.
- Jest + getByRole tests the page as assistive tech sees it; our double-h1 failure: 6-1 third h2 + h3.
- Split AppBar/Drawer into components; parent owns state; wrap both to stop duplication: 6-1 fourth h2 + figures.

### 6.4 (p.170-175)
- Hardcoded data first, chosen to hit edge cases: 6-2 first h2.
- Raw numbers show the problems: 6-2 second h2 + screenshot.
- API sends unformatted numbers; the screen formats per locale: 6-2 h3.
- One formatCurrency over Intl.NumberFormat: 6-2 third h2.
- Tests show real behaviour (German test, euro sign): 6-2 fourth h2.

### 6.5 (p.175-181)
- Mock server lets the UI call real URLs early (parallel teams, third-party APIs, error cases): 6-3 first h2.
- WireMock in Docker with volumes; our parse fix: 6-3 second h2.
- Stubs load at start; reload via admin reset: 6-3 third h2.
- Response bodies in __files, mapping points with bodyFileName: 6-3 fourth h2.
- axios in useEffect once; URL from NEXT_PUBLIC_API_URL; the browser makes the call: 6-3 fifth h2 + figure.
- CORS and the $NaN field mismatch: 6-3 sixth h2.

### 6.6 (p.181-186)
- Batch view by company as a base for risk/fraud checks: 6-4 first h2 + screenshot.
- One templated mapping answers every file id; unknown id gives 500: 6-4 second h2 + figure.
- File name link with route.push; [id] folder; no href: 6-4 third h2.
- params is a Promise on Next 16; accordion built by map; DataGrid later: 6-4 fourth h2 + h3.

### 6.7-6.8 + Summary (p.186-193)
- Scatterplot of count vs total, data passed in as Readonly props: 6-5 first h2.
- Custom tooltip and currency ticks reuse formatCurrency: 6-5 second h2 + screenshot.
- Color choices: fixed palette repeats, hashed colors stable but uncontrolled; viz can mislead: 6-5 third h2.
- NEXT_PUBLIC_API_URL baked at build, must be the browser's address: 6-5 fourth h2 + figure; Summary in expander.
