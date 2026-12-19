// กฎ CSS ของธีมประจำเล่มในหมวด /reads/ เขียนไว้ที่เดียว ใช้สองที่:
//   - ReadsTheme.astro (หน้า hub กับหน้าตอนจริง) ขอบเขต = :root:has(.rd-theme) การ์ด = .panel ของ DivineLoreLayout
//   - หน้าตัวอย่าง /reads/themes/ ที่วางหลายธีมเรียงกันในหน้าเดียว ขอบเขต = .rd-sample ซึ่งเป็นการ์ดในตัว
// ถ้าเขียนแยกสองชุด รูปแบบ h2/กรอบใหม่ที่เพิ่มในหน้าหนึ่งจะลืมเพิ่มในอีกหน้าแน่นอน
//
// ตัวแปร --rd-* มาจาก readThemeVars() ใน src/data/readsThemes.ts ส่วนไฟล์นี้มีแค่กฎที่อ่านตัวแปรเหล่านั้น

export interface ReadThemeScope {
  /** selector ของตัวที่ถือ data-rd-h2 / data-rd-frame ต่อท้ายด้วย attribute ที่ส่งมา */
  at: (attr?: string) => string;
  /** selector ของการ์ดเนื้อหา */
  panel: (attr?: string) => string;
  /** ตัวที่ต้อง reset ตัวนับเลขหัวข้อ */
  counterHost: (attr?: string) => string;
  /** ทาสีพื้นทั้งหน้าด้วยหรือไม่ (หน้าตัวอย่างทาเองที่กล่องรอบการ์ด) */
  paintBody: boolean;
}

export const PAGE_SCOPE: ReadThemeScope = {
  at: (a = '') => `:root:has(.rd-theme${a})`,
  panel: (a = '') => `:root:has(.rd-theme${a}) .panel`,
  counterHost: (a = '') => `:root:has(.rd-theme${a}) .rd-theme`,
  paintBody: true,
};

export const SAMPLE_SCOPE: ReadThemeScope = {
  at: (a = '') => `.rd-sample${a}`,
  panel: (a = '') => `.rd-sample${a}`,
  counterHost: (a = '') => `.rd-sample${a}`,
  paintBody: false,
};

const h2 = (v: string) => `[data-rd-h2="${v}"]`;
const fr = (v: string) => `[data-rd-frame="${v}"]`;

export function readThemeCss(s: ReadThemeScope): string {
  const R = s.at();
  const P = s.panel();
  const rules: string[] = [];
  const add = (sel: string | string[], body: string) =>
    rules.push(`${Array.isArray(sel) ? sel.join(',') : sel}{${body}}`);

  if (s.paintBody) {
    add(`${R} body`, 'background:var(--rd-texture), var(--rd-bg);');
    add(`${R} ::selection`, 'background:color-mix(in srgb, var(--rd-accent) 32%, transparent);color:var(--rd-strong);');
  }

  /* การ์ดเนื้อหา */
  add(P, 'background:var(--rd-texture-soft), var(--rd-surface);border-color:var(--rd-line);border-radius:var(--rd-radius);box-shadow:var(--rd-shadow);');

  /* กรอบ sheet: เส้นนอกอีกชั้น กับมุมฉากสีเน้นสองมุม */
  add(s.panel(fr('sheet')), 'position:relative;box-shadow:0 0 0 6px var(--rd-bg), 0 0 0 7px var(--rd-line-strong), var(--rd-shadow);');
  add([`${s.panel(fr('sheet'))}::before`, `${s.panel(fr('sheet'))}::after`], 'content:"";position:absolute;width:16px;height:16px;pointer-events:none;');
  add(`${s.panel(fr('sheet'))}::before`, 'top:10px;left:10px;border-top:2px solid var(--rd-accent);border-left:2px solid var(--rd-accent);');
  add(`${s.panel(fr('sheet'))}::after`, 'right:10px;bottom:10px;border-right:2px solid var(--rd-accent);border-bottom:2px solid var(--rd-accent);');

  /* กรอบ tabs: แท็บสีห้าอันยื่นจากขอบขวา (สีผสมจาก token ไม่ใช่สีตายตัว) กับรูเจาะสมุดที่ขอบซ้าย */
  add(s.panel(fr('tabs')), 'position:relative;');
  add([`${s.panel(fr('tabs'))}::before`, `${s.panel(fr('tabs'))}::after`], 'content:"";position:absolute;pointer-events:none;');
  add(
    `${s.panel(fr('tabs'))}::before`,
    'top:3.25rem;right:-11px;width:11px;height:14rem;border-radius:0 5px 5px 0;' +
      'background:linear-gradient(180deg,' +
      ' var(--rd-accent) 0 17%, transparent 17% 21%,' +
      ' color-mix(in srgb, var(--rd-note) 42%, var(--rd-surface)) 21% 38%, transparent 38% 42%,' +
      ' color-mix(in srgb, var(--rd-bad) 34%, var(--rd-surface)) 42% 59%, transparent 59% 63%,' +
      ' color-mix(in srgb, #3c9ad0 38%, var(--rd-surface)) 63% 80%, transparent 80% 84%,' +
      ' color-mix(in srgb, #e8b830 42%, var(--rd-surface)) 84% 100%);',
  );
  add(
    `${s.panel(fr('tabs'))}::after`,
    'top:0;bottom:0;left:12px;width:14px;' +
      'background:radial-gradient(circle at 7px 7px, var(--rd-bg) 0 4.5px, color-mix(in srgb, var(--rd-strong) 22%, transparent) 4.5px 5.6px, transparent 6px) 0 1.6rem / 14px 4.2rem repeat-y;',
  );

  /* กรอบ rule: มุมฉาก ไม่มีเส้นรอบ แถบหนาสีเข้มด้านบนกับก้อนสีเน้นที่มุมขวา */
  add(s.panel(fr('rule')), 'position:relative;border:none;border-top:10px solid var(--rd-strong);');
  add(`${s.panel(fr('rule'))}::before`, 'content:"";position:absolute;top:-10px;right:0;width:72px;height:10px;background:var(--rd-accent);pointer-events:none;');

  /* กรอบ offset: แผ่นสีเน้นเหลื่อมอยู่ข้างหลัง กับเส้นขอบดำหนาแบบกระดาษตัดแปะ */
  add(s.panel(fr('offset')), 'border:2px solid var(--rd-strong);box-shadow:9px 9px 0 0 var(--rd-accent);');

  /* ป้าย หัวเรื่อง ตัวหนา */
  add(`${R} .tag`, 'background:var(--rd-accent);color:var(--rd-accent-ink);font-weight:700;');
  add(`${R} h1`, 'font-family:var(--rd-heading-font);font-weight:var(--rd-heading-weight);font-size:var(--rd-h1-size);letter-spacing:var(--rd-h1-tracking);line-height:1.3;color:var(--rd-strong);');
  add([`${R} h2`, `${R} h3`], 'font-family:var(--rd-heading-font);');
  add(`${R} h3`, 'color:var(--rd-strong);');

  /* h2 แบบ quiet: หัวเรื่องนุ่ม ไม่ตัวพิมพ์ใหญ่ มีขีดสีเน้นสั้น ๆ นำหน้า */
  add(`${s.at(h2('quiet'))} h2`, 'border-left:none;padding-left:0;text-transform:none;letter-spacing:-0.2px;font-size:1.3rem;line-height:1.45;color:var(--rd-strong);margin-top:2.75rem;');
  add(`${s.at(h2('quiet'))} h2::before`, 'content:"";display:block;width:2.25rem;height:3px;border-radius:2px;background:var(--rd-accent);margin-bottom:0.75rem;');

  /* h2 แบบ drafting: เลขกำกับในกรอบ กับเส้นประใต้หัวเรื่องแบบแบบแปลน */
  add(s.counterHost(h2('drafting')), 'counter-reset:rd-h2;');
  add(`${s.at(h2('drafting'))} h2`, 'counter-increment:rd-h2;display:flex;align-items:baseline;gap:0.7rem;border-left:none;padding:0 0 0.5rem;border-bottom:1px dashed var(--rd-line-strong);font-size:1.12rem;letter-spacing:1px;color:var(--rd-strong);');
  add(`${s.at(h2('drafting'))} h2::before`, 'content:counter(rd-h2, decimal-leading-zero);flex-shrink:0;font-family:"JetBrains Mono", monospace;font-size:0.7rem;font-weight:700;letter-spacing:0;color:var(--rd-accent-text);border:1px solid var(--rd-accent);border-radius:2px;padding:0 0.35rem;');

  /* h2 แบบ rule: หัวเรื่องตัวปกติ ตามด้วยเส้นบางยาวจนสุดบรรทัด แบบเส้นคั่นในหนังสือ */
  add(`${s.at(h2('rule'))} h2`, 'display:flex;align-items:center;gap:0.9rem;border-left:none;padding-left:0;text-transform:none;letter-spacing:0;font-size:1.22rem;line-height:1.45;color:var(--rd-strong);margin-top:2.6rem;');
  add(`${s.at(h2('rule'))} h2::after`, 'content:"";flex:1 1 2rem;min-width:2rem;height:1px;background:var(--rd-line-strong);');

  /* h2 แบบ block: เลขกำกับตัวโมโนเล็ก ๆ สีเน้น กับเส้นหนาสีเข้มเต็มความกว้างด้านบน แบบตารางสวิส */
  add(s.counterHost(h2('block')), 'counter-reset:rd-h2;');
  add(`${s.at(h2('block'))} h2`, 'counter-increment:rd-h2;border-left:none;padding:0.55rem 0 0;border-top:4px solid var(--rd-strong);text-transform:none;letter-spacing:-0.3px;font-size:1.35rem;line-height:1.35;color:var(--rd-strong);margin-top:2.6rem;');
  add(`${s.at(h2('block'))} h2::before`, 'content:counter(rd-h2, decimal-leading-zero);display:block;font-family:"JetBrains Mono", monospace;font-size:0.7rem;font-weight:700;letter-spacing:1.5px;color:var(--rd-accent-text);margin-bottom:0.2rem;');

  /* h2 แบบ prompt: ขึ้นต้นด้วย $ กับเคอร์เซอร์กะพริบท้ายบรรทัด แบบบรรทัดคำสั่ง */
  add(`${s.at(h2('prompt'))} h2`, 'border-left:none;padding-left:0;text-transform:none;letter-spacing:0;font-size:1.08rem;color:var(--rd-strong);margin-top:2.4rem;');
  add(`${s.at(h2('prompt'))} h2::before`, 'content:"$ ";color:var(--rd-accent-text);');
  add(`${s.at(h2('prompt'))} h2::after`, 'content:"";display:inline-block;width:0.55em;height:1.05em;margin-left:0.3em;vertical-align:-0.15em;background:var(--rd-accent);animation:rd-blink 1.1s steps(1) infinite;');
  rules.push('@keyframes rd-blink{50%{opacity:0;}}');
  rules.push(`@media (prefers-reduced-motion: reduce){${s.at(h2('prompt'))} h2::after{animation:none;}}`);

  /* เนื้อความ */
  add(`${R} strong`, 'color:var(--rd-emph);');
  add([`${R} p a`, `${R} li a`, `${R} .callout a`], 'text-decoration-color:color-mix(in srgb, var(--rd-accent-text) 45%, transparent);');
  add([`${R} p a:hover`, `${R} li a:hover`, `${R} .callout a:hover`], 'color:var(--rd-strong);');
  add([`${R} .card`, `${R} .expander`, `${R} .mathblock`], 'background:var(--rd-surface-2);');
  add(`${R} code`, 'background:var(--rd-surface-2);color:var(--rd-accent-text);');
  add(`${R} .pull`, 'color:var(--rd-strong);border-left-color:var(--rd-accent);');

  add(`${R} .callout-tip`, 'background:var(--rd-accent-soft);border-color:var(--rd-accent);');
  add(`${R} .callout-tip .callout-label`, 'color:var(--rd-accent-text);');
  add(`${R} .callout-warn`, 'background:var(--rd-bad-soft);border-color:var(--rd-bad);');
  add(`${R} .callout-warn .callout-label`, 'color:var(--rd-bad);');
  add(`${R} .callout-note`, 'background:var(--rd-note-soft);border-color:var(--rd-note);');
  add(`${R} .callout-note .callout-label`, 'color:var(--rd-note);');

  add(`${R} figure.photo figcaption .photo-credit`, 'color:var(--rd-muted);');
  add(`${P} h2.part-head`, 'background:var(--rd-accent-soft);');

  if (s.paintBody) {
    add(`${R} .site-footer-copyright a`, 'text-decoration-color:color-mix(in srgb, var(--rd-accent-text) 45%, transparent);');
    add(`${R} .site-footer-copyright a:hover`, 'color:var(--rd-strong);');
  }

  add([`${R} .dgm-scroll`, `${R} figure.tbl`], 'scrollbar-color:var(--rd-line-strong) transparent;');
  add([`${R} .dgm-scroll::-webkit-scrollbar-track`, `${R} figure.tbl::-webkit-scrollbar-track`], 'background:transparent;');
  add([`${R} .dgm-scroll::-webkit-scrollbar-thumb`, `${R} figure.tbl::-webkit-scrollbar-thumb`], 'background:var(--rd-line-strong);border-color:transparent;background-clip:padding-box;');

  return rules.join('\n');
}
