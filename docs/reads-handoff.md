# /reads/ · สถานะงานล่าสุด (ไว้ resume)

> session ใหม่: อ่านไฟล์นี้ก่อน แล้วค่อยอ่าน `docs/reads-plan.md` (ข้อ 8.5 คือสิ่งที่สร้างแล้ว)
> อัปเดตล่าสุด 2026-11-28 · branch `develop` · commit ลง develop แล้ว 2026-11-28 (commit ครั้งต่อไปต้องรอเจ้าของสั่ง)

## วิธีทำงานที่เจ้าของสั่ง
- งานจริงให้ subagent ทำทั้งหมด session หลักแค่ประสานงาน (กัน context เต็ม) subagent รายงานกลับไม่เกิน ~30 บรรทัด
- ตัวหนังสือในบท `/reads/` ต้อง**น้อยและกระชับ** แต่อ่านเข้าใจง่าย (เจ้าของบอกว่า demo รอบแรกตัวหนังสือเยอะไป)
- **ถ้าเจ้าของสั่งงานผ่าน Remote Control** เจ้าของจะเปิด localhost ไม่ได้ ให้ถ่ายภาพหน้าจอเป็นไฟล์ PNG แล้วส่งด้วย `SendUserFile` ใช้ Edge แบบ headless:
  `"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --hide-scrollbars --window-size=1280,2400 --screenshot=<path>.png <url>`
  (เพิ่ม `--window-size=390,2400` ถ้าอยากได้ภาพมือถือ) เก็บภาพไว้ใน scratchpad ห้ามเก็บใน repo ส่งเฉพาะส่วนที่เปลี่ยน ไม่ต้องส่งทุกหน้า

## ทำเสร็จแล้ว
- โครง `/reads/` ทั้งหมด หนังสือ demo 2 เล่ม (`quiet-engine` 1/18, `tiny-bridges` 2/5) คลิป ffmpeg 4 คลิปใน `public/reads-video/` (gitignored) ผ่าน check/lint/build และ build แบบ CI แล้ว
- ข้อเท็จจริงจริงในเนื้อหา 4 จุด ตรวจกับแหล่งแล้วถูกทั้งหมด
- ✅ `privacy.astro` เพิ่มเรื่องวิดีโอ YouTube (รูปปกจาก `i.ytimg.com`, ตัวเล่น `youtube-nocookie.com` โหลดเมื่อกดเล่น) ทั้ง TH/EN วันที่ 28 พฤศจิกายน 2026
- ✅ `CLAUDE.md` มีหัวข้อ "Adding a reads episode (`/reads/`)" ต่อจากหัวข้อ `/cp/` แล้ว และ `docs/reads-plan.md` ข้อ 3, 4, 9 ตรงกับของที่สร้างจริงแล้ว

## กำลังทำ / ทำต่อตามลำดับ
1. ✅ **ระบบ theme ต่อเล่ม เสร็จแล้ว** (`readsThemes.ts` preset `linen`/`blueprint`/`ledger`/`vault`, `ReadsTheme.astro`, ส่งภาพให้เจ้าของแล้ว) ค้างเล็กน้อย: `theme-color` meta ยังเป็นสีของ vault, ป้าย `01` ที่หัวข้อ "สารบัญ" ใน hub เดิม เป้าหมาย: `src/data/readsThemes.ts` + field `theme` ใน `ReadBook`, quiet-engine = โทนสว่างกระดาษครีม, tiny-bridges = โทน blueprint น้ำเงินเข้มมีเส้นตารางและสีเน้นเหลือง, การ์ดบนชั้นหนังสือเป็นสีของแต่ละเล่ม, สีที่เขียนตายตัวในไฟล์เนื้อหาเปลี่ยนเป็น `var(--rd-…)`
   - ตอน resume: เช็กว่ามี `src/data/readsThemes.ts` และ `npm run check` + `npm run build` ผ่านไหม ถ้าครึ่ง ๆ กลาง ๆ ให้ subagent ตัวใหม่ทำต่อจากของที่มีอยู่
   - ใช้ได้แค่ฟอนต์ที่มีใน `src/styles/fonts.css` ห้ามเพิ่ม dependency
2. ✅ **เขียนใหม่ให้สั้นลงเสร็จแล้ว** (เหลือ 3,063 / 4,028 / 3,442 ตัวอักษร) แผนเดิมของขั้นนี้: **เขียน 3 บทใหม่ให้สั้นลงราวครึ่งหนึ่ง** ใช้ subagent หนึ่งตัวต่อบท แต่ละตัวแตะเฉพาะไฟล์ของบทตัวเองใน `src/content-reads/` เก็บ diagram, quiz และเกมไว้ ใช้ token สี และแก้ `readingMinutes` ใน `reads.ts` หลังทุกบทเสร็จ (ให้ตัวเดียวแก้ไฟล์นี้)
3. ✅ **ตรวจเสร็จแล้ว (2026-11-28)**: check/lint/build และ build แบบ CI ผ่าน (CI ไม่มีหน้า `/reads/<เล่ม>/`) ทั้ง 3 บทไม่มี scroll แนวนอนที่ 1366/375px ไม่มี error ใน console ทั้ง quiz และเกม 3 รอบทำงาน readingMinutes เป็น 3/4/4 แล้ว **แก้บั๊กวิดีโอแล้ว**: ถ้าเข้าหน้าผ่าน ClientRouter ตัว `<video>` ถูก parse ใน DOMParser (ไม่มี browsing context) จึงได้ error code 4 กับ currentSrc ว่าง แล้วไม่โหลดใหม่เอง ตอนนี้ `EpisodeVideo.astro` สั่ง `v.load()` ใน `astro:page-load` แล้ว ทดสอบใน Edge headless ผ่าน CDP ทั้งการกด play และการคลิกจริง และตอนสลับไปมาระหว่างสองบท (ภาพหน้าจออยู่ใน scratchpad `shots2/`) รายละเอียดเดิมของขั้นนี้:
   check/lint/build, build แบบ CI, เบราว์เซอร์ที่ความกว้าง desktop และ 375px (เช็ก `innerWidth` > 0 ก่อนเสมอ)
   - **เช็กเพิ่ม**: วิดีโอเล่นได้ไหมหลังเปลี่ยนหน้าแบบ ClientRouter โดยไม่ refresh (เจ้าของเจอใน Edge ว่าต้อง refresh ก่อนถึงจะเล่น)
   - เช็ก contrast และดูว่า theme ไม่ค้างเมื่อกลับไปหน้า `/divine-lore/`
   - ถ่ายภาพ shelf + หน้าแรกของแต่ละเล่ม ส่งให้เจ้าของ
4. **ยังค้าง**: ยังไม่ได้เช็ก contrast ในเบราว์เซอร์และไม่ได้เช็กว่าธีมหลุดเมื่อกลับไปหน้า `/divine-lore/` (build ตรวจ contrast ให้แล้ว) · tiny-bridges ตอน 2 ไม่มี diagram เลย (มีแค่ตาราง) · ถ้าใช้ `--window-size=390` กับ Edge headless ภาพมือถือจะถูกตัดขวา ให้ใช้ CDP `Emulation.setDeviceMetricsOverride` แทน (สคริปต์ `mshot.mjs` ใน scratchpad) · ของที่ค้างมาก่อนหน้านี้: diagram ของ quiet-engine ใหญ่ไปนิด (1.37x), คอลัมน์ที่ 375px แคบ (262px)

5. ✅ **ธีมเพิ่ม 8 แบบ (2026-11-28)** ถอดจากสกิล frontend-slides: `paper-ink`, `swiss`, `notebook`, `cobalt`, `zine`, `botanical`, `terminal`, `signal` (รวมเป็น 12) หลักการอยู่ใน `docs/reads-plan.md` ข้อ 8.6 หน้าตัวอย่างทุกธีม `http://localhost:4321/reads/themes/` (เฉพาะในเครื่อง CI ไม่สร้าง) ยังไม่มีเล่มไหนใช้ธีมใหม่ ยังไม่ commit
   ฟอนต์หัวเรื่องจริงต่อแล้ว: Trirong (`paper-ink`, `signal`), Taviraj (`botanical`), Kanit 800 (`swiss`), Mitr 600 (`zine`) ผ่าน `src/styles/readsFonts.css` ยังไม่ commit

## ไฟล์หลัก
`src/data/reads.ts` · `src/lib/readsContent.ts` · `src/layouts/ReadsLayout.astro` · `src/components/EpisodeVideo.astro` · `src/components/Quiz.astro` · `src/pages/reads/**` · `src/content-reads/**` · `src/pages/og/reads/[...slug].png.ts` · `docs/reads-episode-template.astro.txt`
