// ธีมประจำเล่มของหมวด /reads/
// เจ้าของจำบทความจาก "หน้าตา" (สีพื้น อารมณ์) มากกว่าเนื้อหา แต่ละเล่มจึงมีโทนของตัวเอง
//
// ใช้ยังไง:
//   - ReadBook.theme ใน src/data/reads.ts รับชื่อพรีเซ็ตข้างล่าง ('linen', 'blueprint', ...)
//     หรือออบเจกต์ ReadTheme ทั้งก้อนถ้าอยากได้โทนเฉพาะเล่ม
//   - ReadsTheme.astro แปลงธีมเป็นตัวแปร CSS --rd-* (และทับ --dl-* ของ vault) ให้หน้า hub กับหน้าตอน
//   - ไฟล์เนื้อหาใน src/content-reads/ ต้องใช้ var(--rd-…) เท่านั้น ห้ามใส่สีตายตัว
//     ไม่งั้นเล่มที่สว่างจะได้ตัวหนังสือสีขาวบนกระดาษครีม
//
// สีทุกช่องต้องเป็น #rrggbb เพราะ assertReadTheme() คำนวณ contrast ตอน build
// (ตัวหนังสือหลัก >= 7:1, ตัวรอง/สีเน้นที่เป็นตัวหนังสือ >= 4.5:1) ธีมที่อ่านยากจึง build ไม่ผ่าน

export type ReadScheme = 'light' | 'dark';
/** ฟอนต์หัวเรื่อง เลือกได้เฉพาะตระกูลที่ self-host ไว้แล้วใน src/styles/fonts.css */
export type ReadHeadingFont = 'sarabun' | 'chakra' | 'mono';
/** ลายพื้นหลังทำด้วย CSS gradient ล้วน ไม่มีไฟล์รูป */
export type ReadTexture = 'none' | 'paper' | 'blueprint' | 'dots';
/** หน้าตาของ h2: bar = แถบซ้ายตัวพิมพ์ใหญ่แบบ vault, quiet = หัวเรื่องนุ่มมีเส้นสั้นด้านบน, drafting = เลขกำกับแบบแบบแปลน */
export type ReadH2Style = 'bar' | 'quiet' | 'drafting';
/** กรอบการ์ดเนื้อหา: plain = การ์ดธรรมดา, sheet = กรอบสองชั้นแบบกระดาษเขียนแบบ */
export type ReadFrame = 'plain' | 'sheet';

export interface ReadTheme {
  /** ชื่อที่คนอ่าน (โชว์ในคอมเมนต์/เอกสาร) */
  label: string;
  scheme: ReadScheme;
  /** พื้นหลังของทั้งหน้า (นอกการ์ด) */
  bg: string;
  /** พื้นการ์ดเนื้อหา */
  surface: string;
  /** กล่องย่อยบนการ์ด: callout, การ์ด, กล่องต้นฉบับ, แบบทดสอบ */
  surface2: string;
  /** ช่องที่ลึก/สว่างกว่าอีกชั้น: ปุ่มตัวเลือก ช่องกรอกในภาพ */
  surface3: string;
  /** ตัวหนังสือหลัก */
  ink: string;
  /** หัวเรื่องและตัวหนังสือที่ต้องเด่นสุด */
  strong: string;
  /** ตัวหนังสือรอง (meta, คำอธิบายภาพ) */
  muted: string;
  /** สีหลักสำหรับพื้น/เส้น/แถบ */
  accent: string;
  /** ตัวหนังสือที่วางบนพื้น accent */
  accentInk: string;
  /** accent ในฐานะตัวหนังสือบน surface (ลิงก์ ป้าย) */
  accentText: string;
  /** สีของ <strong> */
  emph: string;
  line: string;
  lineStrong: string;
  good: string;
  bad: string;
  /** สีเน้นอันดับสอง (callout-note, ป้ายต้นฉบับ) */
  note: string;
  texture: ReadTexture;
  /** สีของลายพื้นเป็น "r g b" เช่น '120 84 40' */
  textureRgb: string;
  headingFont: ReadHeadingFont;
  headingWeight: 600 | 700;
  /** ขนาด h1 (rem) */
  h1Size: number;
  /** letter-spacing ของ h1 เช่น '-0.4px' */
  h1Tracking: string;
  h2Style: ReadH2Style;
  frame: ReadFrame;
  /** ความมนของการ์ด (px) */
  radius: number;
  /** box-shadow ของการ์ด */
  shadow: string;
}

export type ReadThemeName = 'vault' | 'linen' | 'blueprint' | 'ledger';

export const READ_THEMES: Record<ReadThemeName, ReadTheme> = {
  // ห้องนิรภัยเดิม เขียวมรกตบนกรมท่า (เผื่อเล่มที่อยากกลืนกับ /divine-lore/)
  vault: {
    label: 'ห้องนิรภัย',
    scheme: 'dark',
    bg: '#0d1220',
    surface: '#1c2536',
    surface2: '#141a29',
    surface3: '#0f1522',
    ink: '#e7ecf6',
    strong: '#ffffff',
    muted: '#9aa7bd',
    accent: '#2f9e5c',
    accentInk: '#04170b',
    accentText: '#4ade80',
    emph: '#4ade80',
    line: '#2a3350',
    lineStrong: '#5b6884',
    good: '#4ade80',
    bad: '#f08b8b',
    note: '#e0b400',
    texture: 'none',
    textureRgb: '0 0 0',
    headingFont: 'sarabun',
    headingWeight: 700,
    h1Size: 1.6,
    h1Tracking: '-0.2px',
    h2Style: 'bar',
    frame: 'plain',
    radius: 22,
    shadow: '0 20px 60px -12px rgba(0,0,0,0.6)',
  },
  // กระดาษครีม หมึกน้ำตาลเข้ม เน้นด้วยสีดินเผา อ่านสบายแบบหนังสือเล่ม
  linen: {
    label: 'ลินินกับดินเผา',
    scheme: 'light',
    bg: '#eadfcb',
    surface: '#fbf6ec',
    surface2: '#f4ecdd',
    surface3: '#fffdf8',
    ink: '#2b231d',
    strong: '#1c1612',
    muted: '#6a5a4c',
    accent: '#b4532f',
    accentInk: '#fffaf2',
    accentText: '#9a4021',
    emph: '#1c1612',
    line: '#e2d5bf',
    lineStrong: '#b9a68c',
    good: '#3d6a26',
    bad: '#a3311d',
    note: '#7d5d0e',
    texture: 'paper',
    textureRgb: '120 84 40',
    headingFont: 'sarabun',
    headingWeight: 700,
    h1Size: 2.05,
    h1Tracking: '-0.6px',
    h2Style: 'quiet',
    frame: 'plain',
    radius: 6,
    shadow: '0 1px 0 rgba(120,84,40,0.08), 0 24px 50px -28px rgba(90,58,24,0.45)',
  },
  // กระดาษเขียนแบบสีน้ำเงิน ตารางจาง ๆ เน้นด้วยเหลืองเตือนภัย
  blueprint: {
    label: 'พิมพ์เขียว',
    scheme: 'dark',
    bg: '#0b2545',
    surface: '#10325a',
    surface2: '#0d2a4d',
    surface3: '#0a2242',
    ink: '#e9f1fb',
    strong: '#ffffff',
    muted: '#a8c0dc',
    accent: '#ffb423',
    accentInk: '#1f1400',
    accentText: '#ffc451',
    emph: '#ffd27a',
    line: '#2b5486',
    lineStrong: '#4f7bb0',
    good: '#7fe3a6',
    bad: '#ffa194',
    note: '#8fd3ff',
    texture: 'blueprint',
    textureRgb: '150 195 255',
    headingFont: 'chakra',
    headingWeight: 700,
    h1Size: 1.85,
    h1Tracking: '0.2px',
    h2Style: 'drafting',
    frame: 'sheet',
    radius: 3,
    shadow: '0 30px 70px -30px rgba(0,8,24,0.85)',
  },
  // สมุดบัญชีเทาอมเขียว จุดกริดจาง เน้นด้วยน้ำเงินหมึกปากกา (ยังไม่มีเล่มใช้ ไว้เป็นตัวเลือก)
  ledger: {
    label: 'สมุดบัญชี',
    scheme: 'light',
    bg: '#dfe5e1',
    surface: '#f6f8f6',
    surface2: '#ecf0ed',
    surface3: '#ffffff',
    ink: '#1b2522',
    strong: '#0f1715',
    muted: '#55625d',
    accent: '#2c5d8a',
    accentInk: '#ffffff',
    accentText: '#24527d',
    emph: '#0f1715',
    line: '#ccd5d0',
    lineStrong: '#93a39c',
    good: '#2d6a3a',
    bad: '#a3322a',
    note: '#7a5410',
    texture: 'dots',
    textureRgb: '44 93 138',
    headingFont: 'mono',
    headingWeight: 700,
    h1Size: 1.75,
    h1Tracking: '-0.3px',
    h2Style: 'quiet',
    frame: 'plain',
    radius: 10,
    shadow: '0 18px 40px -26px rgba(20,40,34,0.45)',
  },
};

export function resolveReadTheme(t: ReadThemeName | ReadTheme): ReadTheme {
  return typeof t === 'string' ? READ_THEMES[t] : t;
}

export const HEADING_FAMILY: Record<ReadHeadingFont, string> = {
  sarabun: '"Sarabun", system-ui, sans-serif',
  chakra: '"Chakra Petch", "Sarabun", sans-serif',
  mono: '"JetBrains Mono", "Sarabun", monospace',
};

/** ลายพื้นเป็น background layers (ไม่รวมสีพื้น) alpha คูณด้วย strength (การ์ดใช้จางกว่าพื้นหน้า) */
export function readThemeTexture(theme: ReadTheme, strength = 1): string {
  const c = theme.textureRgb;
  const a = (x: number) => `rgb(${c} / ${(x * strength).toFixed(3)})`;
  switch (theme.texture) {
    case 'paper':
      // จุดหมึกสองขนาดซ้อนกันคนละจังหวะ กับเส้นใยแนวนอนบาง ๆ อ่านเป็นเนื้อกระดาษ ไม่ใช่ลายซ้ำ
      return [
        `radial-gradient(${a(0.07)} 0.6px, transparent 1.1px) 0 0 / 5px 5px`,
        `radial-gradient(${a(0.05)} 0.8px, transparent 1.5px) 2px 3px / 13px 11px`,
        `repeating-linear-gradient(0deg, ${a(0.025)} 0 1px, transparent 1px 3px)`,
      ].join(', ');
    case 'blueprint':
      // ตารางย่อยทุก 24px กับตารางหลักทุก 120px แบบกระดาษเขียนแบบ
      return [
        `linear-gradient(${a(0.16)} 1px, transparent 1px) -1px -1px / 120px 120px`,
        `linear-gradient(90deg, ${a(0.16)} 1px, transparent 1px) -1px -1px / 120px 120px`,
        `linear-gradient(${a(0.07)} 1px, transparent 1px) -1px -1px / 24px 24px`,
        `linear-gradient(90deg, ${a(0.07)} 1px, transparent 1px) -1px -1px / 24px 24px`,
      ].join(', ');
    case 'dots':
      return `radial-gradient(${a(0.18)} 1px, transparent 1.4px) 0 0 / 18px 18px`;
    case 'none':
      return 'none';
  }
}

/** ตัวแปร CSS ของธีม (เป็นรายการ declaration ไม่มี selector) */
export function readThemeVars(theme: ReadTheme): string {
  const v: [string, string][] = [
    ['--rd-bg', theme.bg],
    ['--rd-surface', theme.surface],
    ['--rd-surface-2', theme.surface2],
    ['--rd-surface-3', theme.surface3],
    ['--rd-ink', theme.ink],
    ['--rd-strong', theme.strong],
    ['--rd-muted', theme.muted],
    ['--rd-accent', theme.accent],
    ['--rd-accent-ink', theme.accentInk],
    ['--rd-accent-text', theme.accentText],
    ['--rd-accent-soft', `color-mix(in srgb, ${theme.accent} 13%, transparent)`],
    ['--rd-emph', theme.emph],
    ['--rd-line', theme.line],
    ['--rd-line-strong', theme.lineStrong],
    ['--rd-good', theme.good],
    ['--rd-good-soft', `color-mix(in srgb, ${theme.good} 16%, transparent)`],
    ['--rd-bad', theme.bad],
    ['--rd-bad-soft', `color-mix(in srgb, ${theme.bad} 14%, transparent)`],
    ['--rd-note', theme.note],
    ['--rd-note-soft', `color-mix(in srgb, ${theme.note} 11%, transparent)`],
    ['--rd-heading-font', HEADING_FAMILY[theme.headingFont]],
    ['--rd-heading-weight', String(theme.headingWeight)],
    ['--rd-h1-size', `${theme.h1Size}rem`],
    ['--rd-h1-tracking', theme.h1Tracking],
    ['--rd-radius', `${theme.radius}px`],
    ['--rd-shadow', theme.shadow],
    ['--rd-texture', readThemeTexture(theme)],
    ['--rd-texture-soft', readThemeTexture(theme, 0.55)],
    // vault tokens ชี้มาที่ธีม กฎเดิมใน DivineLoreLayout กับคอมโพเนนต์ที่อ่าน --dl-* จึงเปลี่ยนสีตามไปเอง
    ['--dl-bg', theme.bg],
    ['--dl-panel', theme.surface],
    ['--dl-border', theme.line],
    ['--dl-ink', theme.ink],
    ['--dl-muted', theme.muted],
    ['--dl-emerald', theme.accent],
    ['--dl-emerald-bright', theme.accentText],
    ['--dl-gold', theme.note],
    ['--dl-red', theme.bad],
    // ปุ่ม "ขยาย" ของ ZoomableDiagram ลอยบนภาพ ค่าเริ่มต้นเป็นพื้นมืด ซึ่งบนเล่มสว่างจะอ่านตัวหนังสือไม่ออก
    ['--dl-open-bg', `color-mix(in srgb, ${theme.surface} 90%, transparent)`],
    ['color-scheme', theme.scheme],
  ];
  return v.map(([k, val]) => `${k}:${val};`).join('');
}

/* ---------- ด่านตรวจ contrast ตอน build ---------- */
const HEX = /^#[0-9a-f]{6}$/i;
function luminance(hex: string): number {
  const ch = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = ch.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrastRatio(a: string, b: string): number {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

const COLOR_KEYS = [
  'bg', 'surface', 'surface2', 'surface3', 'ink', 'strong', 'muted', 'accent', 'accentInk',
  'accentText', 'emph', 'line', 'lineStrong', 'good', 'bad', 'note',
] as const;
type ColorKey = (typeof COLOR_KEYS)[number];

export function assertReadTheme(theme: ReadTheme, where: string): void {
  for (const k of COLOR_KEYS) {
    if (!HEX.test(theme[k])) throw new Error(`${where}: สี ${k} = "${theme[k]}" ต้องเป็น #rrggbb`);
  }
  if (!/^\d{1,3} \d{1,3} \d{1,3}$/.test(theme.textureRgb))
    throw new Error(`${where}: textureRgb = "${theme.textureRgb}" ต้องเป็น "r g b" เช่น "120 84 40"`);
  const checks: [ColorKey, ColorKey, string, number][] = [
    ['ink', 'surface', 'ตัวหนังสือหลักบนการ์ด', 7],
    ['ink', 'surface2', 'ตัวหนังสือหลักในกล่องย่อย', 7],
    ['strong', 'surface', 'หัวเรื่องบนการ์ด', 7],
    ['muted', 'surface', 'ตัวหนังสือรองบนการ์ด', 4.5],
    ['muted', 'surface2', 'ตัวหนังสือรองในกล่องย่อย', 4.5],
    ['muted', 'bg', 'ตัวหนังสือรองบนพื้นหน้า (footer)', 4.5],
    ['accentText', 'surface', 'สีเน้นบนการ์ด', 4.5],
    ['accentText', 'surface2', 'สีเน้นในกล่องย่อย', 4.5],
    ['accentInk', 'accent', 'ตัวหนังสือบนป้ายสีเน้น', 4.5],
    ['emph', 'surface', 'ตัวหนา', 4.5],
    ['good', 'surface2', 'ข้อความตอบถูก', 4.5],
    ['bad', 'surface2', 'ข้อความตอบผิด', 4.5],
    ['note', 'surface', 'สีเน้นรอง', 4.5],
  ];
  for (const [fg, bg, what, min] of checks) {
    const r = contrastRatio(theme[fg], theme[bg]);
    if (r < min)
      throw new Error(`${where}: ${what} (${fg} บน ${bg}) contrast ${r.toFixed(2)}:1 ต่ำกว่า ${min}:1`);
  }
}

for (const [name, t] of Object.entries(READ_THEMES)) assertReadTheme(t, `readsThemes.ts: พรีเซ็ต "${name}"`);
