// หมวดอ่านหนังสือ /reads/: เข้าได้ทางเดียวคือประตูในหน้า /divine-lore/ (แบบเดียวกับ /cp/)
// ไม่อยู่ใน sitemap และทุกหน้าเป็น noindex ผ่าน DivineLoreLayout
//
// โครงไฟล์ (ดู docs/reads-plan.md):
//   - ข้อมูลเล่มกับตอนทั้งหมดอยู่ที่ไฟล์นี้ไฟล์เดียว
//   - เนื้อหาของตอนอยู่ที่ src/content-reads/<เล่ม>/<ตอน>.astro (ไม่มี layout ไม่มีหัวเรื่อง)
//   - หน้าเว็บสร้างจาก route แบบไดนามิกสองไฟล์เท่านั้น
//       src/pages/reads/[book]/index.astro      สารบัญของเล่ม
//       src/pages/reads/[book]/[episode].astro  หน้าตอน (ห่อเนื้อหาด้วย ReadsLayout ให้เอง)
//     getStaticPaths ของสองไฟล์นี้อ่านจาก visibleReadBooks / visibleReadEpisodes
//     จึงเป็นจุดเดียวที่ตัดสินว่าหน้าไหนถูกสร้าง ไม่ต้องมีไฟล์หน้าแยกต่อเล่มหรือต่อตอน

import { assertReadTheme, resolveReadTheme, type ReadTheme, type ReadThemeName } from './readsThemes';

export type ReadKind = 'book' | 'paper' | 'slides';
export type ReadLicense = 'open' | 'copyrighted';

export interface ReadBook {
  /** kebab-case = slug ของเล่ม (/reads/<id>/) */
  id: string;
  kind: ReadKind;
  /** กำหนดกติกาการเขียน (docs/reads-plan.md ข้อ 6) */
  license: ReadLicense;
  /** ชื่อไทยของเรา */
  title: string;
  /** ชื่อต้นฉบับ */
  originalTitle: string;
  author: string;
  year?: number;
  desc: string;
  /**
   * โทนของเล่ม: ชื่อพรีเซ็ตใน src/data/readsThemes.ts หรือออบเจกต์ ReadTheme ทั้งก้อน
   * ทุกเล่มต้องมี เพราะเจ้าของจำเล่มจากหน้าตา ชั้นหนังสือก็ใช้สีนี้ทำปกด้วย
   */
  theme: ReadThemeName | ReadTheme;
  /**
   * หมวดบนชั้นหนังสือ (คีย์ใน READ_SHELVES) กับลำดับอ่านในหมวดนั้น เริ่มที่ 1
   * เล่มที่ไม่มี shelf ไปอยู่ชั้นตามชนิด (หนังสือ / เปเปอร์ / สไลด์) แบบเดิม
   */
  shelf?: ReadShelfId;
  shelfOrder?: number;
  /** เล่มตัวอย่างไว้ทดสอบโครง ไม่ขึ้นเว็บจริง (ถูกตัดทิ้งตอน build บน CI) */
  demo?: boolean;
}

/**
 * หมวดบนชั้นหนังสือ เรียงตามลำดับในอาร์เรย์นี้ ทุกเล่มต้องมีหมวด และป้าย (tag) เป็นชื่อเรื่องสั้น ๆ ทุกหมวด
 * ไม่ใช้ตัวอักษร Lane บนหน้าเว็บ ตัวอักษรนั้นใช้จัดคิวเขียนใน reads-video/BOOK-QUEUE.md เท่านั้น
 * (A = use-llm, B = inside-llm, C = ai-at-work, E = craft, N = people)
 */
export type ReadShelfId = 'use-llm' | 'inside-llm' | 'ai-at-work' | 'systems' | 'craft' | 'people';
export const READ_SHELVES: { id: ReadShelfId; tag: string; title: string; blurb: string }[] = [
  { id: 'use-llm', tag: 'ใช้ AI', title: 'ใช้ LLM ให้เป็นงาน', blurb: 'เริ่มจากเขียน prompt ให้ได้ผลแน่นอน แล้วต่อยอดเป็น agent ที่เรียกเครื่องมือเองได้' },
  { id: 'inside-llm', tag: 'ข้างใน AI', title: 'LLM จากข้างใน', blurb: 'เข้าใจก่อนว่า LLM คิดยังไง แล้วค่อยลงมือเขียนโมเดลเองทีละชิ้น' },
  { id: 'ai-at-work', tag: 'AI กับงาน', title: 'AI ในงานซอฟต์แวร์จริง', blurb: 'เอา AI มาช่วยสร้างระบบงานจริงตั้งแต่ต้นจนจบ' },
  { id: 'systems', tag: 'ระบบ', title: 'ระบบและสถาปัตยกรรม', blurb: 'เล่มสายระบบกระจายที่ไม่เกี่ยวกับ AI จากไมโครเซอร์วิส ไปแอคเตอร์ แล้วไปบิตคอยน์' },
  { id: 'craft', tag: 'เขียนโค้ด', title: 'ฝีมือคนเขียนโค้ด', blurb: 'เริ่มจากสมองเราอ่านโค้ดยังไง แล้วไปต่อที่ออกแบบโค้ดยังไงให้คนอื่นอ่านและแก้ง่าย' },
  { id: 'people', tag: 'คนและทีม', title: 'ทำงานกับคนและทีม', blurb: 'สำหรับคนสายเทคที่เริ่มต้องดูแลคนอื่น ไม่ใช่ดูแลแค่โค้ด' },
];

export interface ReadVideo {
  /** path เทียบกับ public/ เช่น 'reads-video/<เล่ม>/<ตอน>-1.mp4' (gitignore ไว้ ห้าม commit) */
  local?: string;
  /** YouTube แบบ Unlisted ต้องมีทุกคลิปก่อน build ขึ้น master */
  youtubeId?: string;
  /** ชื่อคลิป ถ้าตอนนั้นมีหลายคลิป */
  title?: string;
  /** true = เจ้าของยังไม่ได้ตรวจเสียงและภาพของคลิปนี้ หน้าตอนจะขึ้นหมายเหตุใต้วิดีโอ เอาออกเมื่อตรวจผ่าน */
  unchecked?: boolean;
}

export interface ReadEpisode {
  bookId: string;
  /** path แบบไดเรกทอรีเทียบกับ /reads/<เล่ม>/ เช่น 'chapter-3/' */
  href: string;
  /** บทในต้นฉบับที่ตอนนี้ครอบคลุม เช่น [3] หรือ [4, 5] */
  chapters: number[];
  /** ภาคผนวกในต้นฉบับ เช่น 'A' (ตอนของภาคผนวกมี chapters ว่าง) */
  appendix?: string;
  title: string;
  desc: string;
  videos: ReadVideo[];
  dateISO?: string;
  readingMinutes?: number;
  /** ใส่สารบัญทั้งเล่มไว้ตั้งแต่แรก ตอนที่ยังไม่เขียนเป็น soon */
  soon?: boolean;
  /** อ่านได้เฉพาะในเครื่อง ไม่ขึ้นเว็บตอน build บน CI */
  draft?: boolean;
}

/**
 * ศัพท์หนึ่งคำที่แตะแล้วกางคำอธิบาย (คอมโพเนนต์ ReadsTerm)
 * ตอนนี้แต่ละไฟล์ตอนเก็บเป็นออบเจกต์ TERMS ก้อนเดียวใน frontmatter โดยมี key ตายตัวต่อคำ
 * วันหน้าจะย้ายไปไฟล์ข้อมูลต่อเล่มเพื่อทำอภิธานศัพท์ทั้งเล่ม key จึงห้ามเปลี่ยนเล่น ๆ
 * ทุกช่องเป็นสตริง HTML แบบ inline (ใช้ <i> กับคำอังกฤษได้ ห้ามใส่ block อย่าง <p>)
 */
export interface ReadTerm {
  /** คำตามต้นฉบับ เช่น 'Deploy' เป็นหัวกล่อง */
  term: string;
  /** คำอ่านภาษาไทย เช่น 'ดีพลอย' */
  say: string;
  /** ความหมายสั้น ๆ */
  meaning: string;
  /** รากศัพท์หรือที่มาของคำ (ถ้าเล่าได้) */
  root?: string;
  /** ข้อมูลเสริมที่ไม่ใช่รากศัพท์ เช่นตัวย่อ หรือบทที่เล่มลงลึก */
  note?: string;
}

/** props ที่ route หน้าตอนส่งให้ไฟล์เนื้อหาใน src/content-reads/ ทุกไฟล์ */
export interface ReadsContentProps {
  book: ReadBook;
  episode: ReadEpisode;
}

/**
 * build บน GitHub Actions คือ build ที่จะขึ้นเว็บจริง
 * ที่นั่นเล่ม demo กับตอน draft หายไปทั้งหมด และทุกคลิปต้องมี youtubeId
 * ในเครื่อง (ทั้ง dev และ npm run build) ไม่ตัดอะไรทิ้ง คลิปที่ไม่มี youtubeId ใช้ไฟล์ local
 */
export const IS_CI = process.env.GITHUB_ACTIONS === 'true';

export const readBooks: ReadBook[] = [
  {
    id: 'bootstrapping-microservices',
    kind: 'book',
    shelf: 'systems',
    shelfOrder: 1,
    license: 'copyrighted',
    theme: 'terminal',
    title: 'ปั้นไมโครเซอร์วิสตั้งแต่ศูนย์',
    originalTitle: 'Bootstrapping Microservices, Second Edition (Manning)',
    author: 'Ashley Davis',
    year: 2024,
    desc: 'อ่านคู่กับเล่มของ Ashley Davis ทีละบท ตั้งแต่เขียนเซอร์วิสตัวแรกด้วย Node.js ไปจนถึงขึ้น Kubernetes บนคลาวด์แบบ deploy อัตโนมัติ ผ่านแอปดูวิดีโอชื่อ FlixTube',
  },
  {
    id: 'akka-in-action',
    kind: 'book',
    shelf: 'systems',
    shelfOrder: 2,
    license: 'copyrighted',
    theme: 'blueprint',
    title: 'Akka ภาคสนาม',
    originalTitle: 'Akka in Action, Second Edition (Manning)',
    author: 'Francisco Lopez-Sancho Abraham',
    year: 2023,
    desc: 'อ่านคู่กับเล่ม Akka in Action ทีละบท ตั้งแต่แนวคิดแอคเตอร์ที่คุยกันด้วยข้อความ ไปจนถึงคลัสเตอร์ sharding persistence และ stream บน JVM',
  },
  {
    id: 'grokking-bitcoin',
    kind: 'book',
    shelf: 'systems',
    shelfOrder: 3,
    license: 'open',
    theme: 'ledger',
    title: 'บิตคอยน์จากศูนย์',
    originalTitle: 'Grokking Bitcoin (Manning)',
    author: 'Kalle Rosenbaum',
    year: 2019,
    desc: 'อ่านคู่กับเล่ม Grokking Bitcoin ทีละบท เริ่มจากสมุดบัญชีคุกกี้ในออฟฟิศ แล้วค่อย ๆ แก้ปัญหาทีละข้อจนกลายเป็นบิตคอยน์ทั้งระบบ ทั้ง hash ลายเซ็น ธุรกรรม บล็อกเชน และการขุด',
  },
  {
    id: 'financial-software-genai',
    kind: 'book',
    shelf: 'ai-at-work',
    shelfOrder: 1,
    license: 'copyrighted',
    theme: 'cobalt',
    title: 'ซอฟต์แวร์การเงินคู่กับ AI',
    originalTitle: 'Build Financial Software with Generative AI (From Scratch) (Manning)',
    author: 'Christopher Kardell, Mark Brouwer',
    year: 2025,
    desc: 'อ่านคู่กับเล่มนี้ทีละบท สร้าง dashboard รับไฟล์โอนเงิน ACH ตั้งแต่ตัวแกะไฟล์ด้วย Python ไปจนถึง API ฐานข้อมูล และหน้าเว็บ Next.js โดยใช้ ChatGPT กับ Copilot เป็นผู้ช่วยตลอดทาง',
  },
  {
    id: 'prompt-engineering-in-practice',
    kind: 'book',
    shelf: 'use-llm',
    shelfOrder: 1,
    license: 'copyrighted',
    theme: 'notebook',
    title: 'เขียน prompt อย่างวิศวกร',
    originalTitle: 'Prompt Engineering in Practice (Manning)',
    author: 'Richard Davies, Rafael Fischer',
    year: 2027,
    desc: 'อ่านคู่กับเล่มนี้ทีละบท มอง prompt เป็นงานออกแบบที่มีโครง มีภาษา มีแพตเทิร์นและเทมเพลต ไปจนถึงเทคนิคขั้นสูง ความปลอดภัย และการดูแล prompt ในระบบจริง',
  },
  {
    id: 'peopleware',
    kind: 'book',
    shelf: 'people',
    shelfOrder: 2,
    license: 'copyrighted',
    // ธีมเฉพาะเล่ม: ออฟฟิศตอนเย็น คนเริ่มทยอยกลับ ม่วงเทาอ่อนกับสีมัลเบอร์รี
    theme: {
      label: 'ออฟฟิศยามเย็น',
      mood: 'นุ่ม ใจเย็น เหมือนนั่งคุยกันหลังเลิกงาน',
      bestFor: 'เรื่องคน ทีม และที่ทำงาน',
      scheme: 'light',
      bg: '#dcd5e4',
      surface: '#fcfafd',
      surface2: '#f1ecf5',
      surface3: '#ffffff',
      ink: '#2a2431',
      strong: '#1b1522',
      muted: '#5e5369',
      accent: '#8a2c5e',
      accentInk: '#fff7fb',
      accentText: '#86295a',
      emph: '#1b1522',
      line: '#ddd3e4',
      lineStrong: '#a898b5',
      good: '#2b663f',
      bad: '#a1302a',
      note: '#1f5f70',
      texture: 'dots',
      textureRgb: '110 84 130',
      headingFont: 'mitr',
      headingWeight: 600,
      h1Size: 1.95,
      h1Tracking: '-0.2px',
      h2Style: 'quiet',
      frame: 'plain',
      radius: 14,
      shadow: '0 1px 0 rgba(90,60,110,0.08), 0 24px 50px -28px rgba(70,40,90,0.42)',
    },
    title: 'งานซอฟต์แวร์คือเรื่องของคน',
    originalTitle: 'Peopleware: Productive Projects and Teams, 3rd Edition (Addison-Wesley)',
    author: 'Tom DeMarco, Timothy Lister',
    year: 2013,
    desc: 'อ่านคู่กับเล่มนี้ทีละบท ทำไมโปรเจกต์ล่มทั้งที่เทคนิคไม่ยาก ที่ทำงานแบบไหนทำให้คิดงานได้ และทีมที่เข้าขากันเกิดขึ้นได้ยังไง',
  },
  {
    id: 'how-llms-work',
    kind: 'book',
    shelf: 'inside-llm',
    shelfOrder: 1,
    license: 'copyrighted',
    theme: 'signal',
    title: 'LLM ทำงานยังไง',
    originalTitle: 'How Large Language Models Work (Manning)',
    author: 'Edward Raff, Drew Farris, Stella Biderman',
    year: 2025,
    desc: 'อ่านคู่กับเล่มนี้ทีละบท เข้าใจ LLM จากข้างใน ตั้งแต่ token transformer การเรียนรู้ ไปจนถึงข้อจำกัด ความเข้าใจผิด และจริยธรรมของการใช้งาน',
  },
  {
    id: 'build-ai-agent',
    kind: 'book',
    shelf: 'use-llm',
    shelfOrder: 2,
    license: 'copyrighted',
    theme: 'zine',
    title: 'สร้าง AI agent ตั้งแต่ศูนย์',
    originalTitle: 'Build an AI Agent (From Scratch) (Manning)',
    author: 'Jungjun Hur, Younghee Song',
    year: 2026,
    desc: 'อ่านคู่กับเล่มนี้ทีละบท สร้าง agent ด้วย Python เอง ตั้งแต่เรียก LLM ใส่ tool วนแบบ ReAct ไปจนถึง RAG ความจำ การวางแผน การรันโค้ด หลาย agent และการวัดผล',
  },
  {
    id: 'build-llm-from-scratch',
    kind: 'book',
    shelf: 'inside-llm',
    shelfOrder: 2,
    license: 'copyrighted',
    theme: 'swiss',
    title: 'สร้าง LLM ตั้งแต่ศูนย์',
    originalTitle: 'Build a Large Language Model (From Scratch) (Manning)',
    author: 'Sebastian Raschka',
    year: 2025,
    desc: 'อ่านคู่กับเล่มนี้ทีละบท เขียน LLM แบบ GPT เองด้วย PyTorch ตั้งแต่ตัดข้อความเป็น token กลไก attention ประกอบโมเดล pretrain ไปจนถึง fine-tune ให้จำแนกข้อความและทำตามคำสั่ง',
  },
  {
    id: 'philosophy-of-software-design',
    kind: 'book',
    shelf: 'craft',
    shelfOrder: 2,
    license: 'copyrighted',
    theme: 'botanical',
    title: 'ปรัชญาการออกแบบซอฟต์แวร์',
    originalTitle: 'A Philosophy of Software Design, 2nd Edition (Yaknyam Press)',
    author: 'John Ousterhout',
    year: 2021,
    desc: 'อ่านคู่กับเล่มนี้ทีละบท ความซับซ้อนมาจากไหน แล้วออกแบบโมดูล interface การจัดการ error คอมเมนต์ และชื่อยังไงให้ระบบยังแก้ง่ายในวันที่มันโตขึ้น',
  },
  {
    id: 'managers-path',
    kind: 'book',
    shelf: 'people',
    shelfOrder: 1,
    license: 'copyrighted',
    theme: 'linen',
    title: 'เส้นทางของคนนำทีมสายเทค',
    originalTitle: "The Manager's Path (O'Reilly)",
    author: 'Camille Fournier',
    year: 2017,
    desc: 'อ่านคู่กับเล่มนี้ทีละบท เส้นทางสายบริหารของวิศวกร ตั้งแต่เป็นลูกทีม เป็นพี่เลี้ยง เป็น tech lead ดูแลคน ดูแลทีม หลายทีม หัวหน้าของหัวหน้า จนถึงผู้บริหารระดับสูงและการสร้างวัฒนธรรม',
  },
  {
    id: 'programmers-brain',
    kind: 'book',
    shelf: 'craft',
    shelfOrder: 1,
    license: 'copyrighted',
    theme: 'paper-ink',
    title: 'สมองของคนเขียนโค้ด',
    originalTitle: "The Programmer's Brain (Manning)",
    author: 'Felienne Hermans',
    year: 2021,
    desc: 'อ่านคู่กับเล่มนี้ทีละบท สมองทำอะไรอยู่ตอนเราอ่าน จำ คิด และเขียนโค้ด แล้วใช้ความรู้นั้นอ่านโค้ดให้ไวขึ้น จำ syntax ให้อยู่ ตั้งชื่อให้ดี และรับคนใหม่เข้าทีม',
  },
];

const BUILD_AI_AGENT_CHAPTERS: [string, string][] = [
  ['AI agent คืออะไร', 'agent ต่างจาก workflow ยังไง งานแบบไหนต้องใช้ agent และ context engineering'],
  ['สมองของ agent: LLM', 'เลือก LLM เรียก API ผ่าน LiteLLM เขียน system prompt และลองวัดด้วย GAIA'],
  ['ให้ agent ลงมือด้วย tool', 'tool calling ทำงานยังไง สร้าง tool ค้นเว็บ และแปลงเป็นนิยามที่ LLM เข้าใจ'],
  ['agent แบบ ReAct ตัวแรก', 'วนคิด ลงมือ ดูผล จนได้ agent ตัวแรกที่ใช้งานได้'],
  ['คลังความรู้ด้วย RAG', 'ให้ agent ค้นเอกสารของเราก่อนตอบ'],
  ['ความจำของ agent', 'จำบทสนทนาและสิ่งที่เรียนรู้ข้ามรอบ'],
  ['วางแผนและทบทวนตัวเอง', 'แตกงานซับซ้อนเป็นขั้น แล้วให้ agent ตรวจงานตัวเอง'],
  ['ให้ agent รันโค้ด', 'agent ที่เขียนและรันโค้ดเองอย่างปลอดภัย'],
  ['หลาย agent ทำงานร่วมกัน', 'แบ่งงานและประสานหลาย agent'],
  ['วัดผล agent', 'ประเมินว่า agent ทำงานได้ดีแค่ไหน'],
];

const BUILD_LLM_FROM_SCRATCH_CHAPTERS: [string, string][] = [
  ['ทำความเข้าใจ LLM', 'LLM คืออะไร ใช้ทำอะไร สร้างขึ้นมายังไง และภาพรวมสามขั้นของเล่ม'],
  ['เตรียมข้อมูลข้อความ', 'ตัดข้อความเป็น token, BPE, หน้าต่างเลื่อน และ embedding'],
  ['เขียนกลไก attention', 'self-attention, causal mask และ multi-head attention ด้วย PyTorch'],
  ['สร้างโมเดล GPT', 'ประกอบ transformer block จนได้ GPT ที่สร้างข้อความได้'],
  ['pretrain บนข้อความที่ไม่มีป้ายกำกับ', 'วัด loss วนเทรน กลยุทธ์ถอดรหัส และโหลด weight ของ GPT-2'],
  ['fine-tune เพื่อจำแนกข้อความ', 'ปรับโมเดลให้แยกข้อความสแปม'],
  ['fine-tune ให้ทำตามคำสั่ง', 'ปรับโมเดลให้ตอบตามคำสั่งแบบผู้ช่วย'],
];

const SOFTWARE_DESIGN_PHILOSOPHY_CHAPTERS: [string, string][] = [
  ['ทุกเรื่องคือความซับซ้อน', 'ทำไมคนเขียนโปรแกรมติดเพดานที่ความเข้าใจ และสองทางที่ใช้สู้กับความซับซ้อน'],
  ['ความซับซ้อนคืออะไร', 'อาการสามแบบ สาเหตุสองอย่าง และทำไมมันค่อย ๆ พอกขึ้นทีละนิด'],
  ['โค้ดที่รันได้ยังไม่พอ', 'เขียนแบบเอาให้เสร็จกับเขียนแบบลงทุน ต่างกันยังไงเมื่อเวลาผ่านไป'],
  ['โมดูลควรลึก', 'interface เล็กที่ซ่อนงานเยอะไว้ข้างใน และปัญหาของคลาสตื้น'],
  ['ซ่อนข้อมูล และข้อมูลที่รั่ว', 'ความรู้ชุดเดียวไม่ควรไปโผล่ในหลายโมดูล'],
  ['โมดูลที่ใช้ได้ทั่วไปลึกกว่า', 'ทำ interface ให้กว้างกว่างานตรงหน้านิดหนึ่ง แล้วโค้ดเฉพาะงานไปอยู่ตรงไหน'],
  ['คนละชั้น คนละมุมมอง', 'ชั้นที่แค่ส่งต่องานกำลังบอกอะไรเรา'],
  ['ดึงความซับซ้อนลงข้างล่าง', 'ให้คนเขียนโมดูลลำบากแทนคนใช้'],
  ['รวมกันหรือแยกกันดี', 'เมื่อไหร่ควรรวมโค้ดสองส่วน เมื่อไหร่ควรแยก และความเห็นที่ต่างจาก Clean Code'],
  ['ออกแบบให้ error ไม่ต้องเกิด', 'ลดจำนวนจุดที่ต้องจัดการ exception'],
  ['ออกแบบสองรอบ', 'คิดทางเลือกที่ต่างกันจริง ๆ ก่อนเลือก'],
  ['ทำไมต้องเขียนคอมเมนต์', 'ข้ออ้างสี่ข้อที่ใช้เลี่ยงการเขียนคอมเมนต์'],
  ['คอมเมนต์บอกสิ่งที่โค้ดไม่บอก', 'คอมเมนต์ของ interface ของข้างใน และของเรื่องที่ข้ามโมดูล'],
  ['ตั้งชื่อ', 'ชื่อที่แม่นและใช้คงเส้นคงวา'],
  ['เขียนคอมเมนต์ก่อน', 'ใช้คอมเมนต์เป็นเครื่องมือออกแบบ'],
  ['แก้โค้ดที่มีอยู่แล้ว', 'แก้แล้วให้ดีไซน์ดีขึ้น และดูแลคอมเมนต์ให้ตรงกับโค้ด'],
  ['ความคงเส้นคงวา', 'ทำเรื่องเหมือนกันด้วยวิธีเดียวกัน'],
  ['โค้ดควรอ่านแล้วเข้าใจทันที', 'อะไรทำให้โค้ดอ่านง่าย และอะไรทำให้อ่านยาก'],
  ['เทรนด์ในวงการซอฟต์แวร์', 'มอง OOP, agile, unit test, TDD และ design pattern ผ่านเรื่องความซับซ้อน'],
  ['ออกแบบเพื่อความเร็ว', 'ทำให้เร็วโดยไม่เสียดีไซน์'],
  ['ตัดสินว่าอะไรสำคัญ', 'แยกสิ่งที่สำคัญออกมาแล้วทำให้เห็นชัด'],
  ['บทส่งท้าย', 'ทบทวนทั้งเล่ม'],
];

const MANAGERS_PATH_CHAPTERS: [string, string][] = [
  ['Management 101', 'หัวหน้าที่ดีทำอะไรให้เรา และเราควรทำตัวยังไงเมื่อเป็นคนถูกดูแล'],
  ['การเป็นพี่เลี้ยง', 'งานดูแลคนชิ้นแรกของวิศวกร: ดูแลเด็กฝึกงาน คนใหม่ และคนที่มาขอคำปรึกษา'],
  ['Tech lead', 'tech lead ทำอะไร แบ่งเวลาระหว่างเขียนโค้ดกับดูแลทีมยังไง และพาโปรเจกต์ไปถึงปลายทาง'],
  ['ดูแลคนในทีม', 'เริ่มความสัมพันธ์กับลูกทีม คุยตัวต่อตัว ให้ feedback และรับมือกับสถานการณ์ยาก'],
  ['ดูแลทั้งทีม', 'ทีมที่ทำงานไม่เวิร์ก การตัดสินใจ และการดูแลทีมให้ส่งงานได้'],
  ['ดูแลหลายทีม', 'แบ่งเวลา จัดลำดับงาน และตัดสินใจเรื่องเทคนิคเมื่อดูแลหลายทีม'],
  ['หัวหน้าของหัวหน้า', 'จ้าง ดูแล และวัดผลผู้จัดการที่อยู่ใต้เรา'],
  ['ผู้บริหารระดับสูง', 'งานของ VP และ CTO การตั้งทิศทาง และการอยู่ในทีมผู้บริหาร'],
  ['สร้างวัฒนธรรม', 'วางคุณค่า ขั้นตอน และโครงสร้างที่ทำให้ทีมโตไปในทางที่ต้องการ'],
  ['บทส่งท้าย', 'ทบทวนเส้นทางทั้งเล่ม และการดูแลตัวเองในฐานะผู้นำ'],
];

const PROGRAMMERS_BRAIN_CHAPTERS: [string, string][] = [
  ['งงโค้ดเพราะอะไร', 'ความงงสามแบบ กับความจำสามส่วนที่ทำงานตอนอ่านโค้ด'],
  ['อ่านโค้ดให้ไว', 'ทำไมจำโค้ดได้ทีละนิด และการจับเป็นก้อนช่วยยังไง'],
  ['จำ syntax ให้อยู่', 'แฟลชการ์ด การทวนแบบเว้นระยะ และการดึงความจำออกมาใช้'],
  ['อ่านโค้ดที่ซับซ้อน', 'ภาระของสมองตอนอ่านโค้ดยาก กับเครื่องมือช่วยจำบนกระดาษ'],
  ['เข้าใจโค้ดให้ลึกขึ้น', 'บทบาทของตัวแปร และวิธีอ่านหนังสือที่เอามาใช้กับโค้ดได้'],
  ['แก้โจทย์โปรแกรมให้เก่งขึ้น', 'แบบจำลองในหัว และเครื่องสมมุติที่ใช้คิดแทนคอมพิวเตอร์'],
  ['ความเข้าใจผิด: บั๊กในความคิด', 'ความรู้เก่าช่วยหรือถ่วงตอนเรียนภาษาใหม่'],
  ['ตั้งชื่อให้ดีขึ้น', 'ชื่อมีผลกับสมองและบั๊กยังไง และขั้นตอนเลือกชื่อ'],
  ['เลี่ยงโค้ดแย่และภาระสมอง', 'code smell กับชื่อที่หลอกคนอ่าน'],
  ['แก้ปัญหาซับซ้อนให้เก่งขึ้น', 'ความจำที่ใช้แก้ปัญหา การทำจนเป็นอัตโนมัติ และการเรียนจากตัวอย่างที่เฉลยแล้ว'],
  ['ตอนลงมือเขียนโค้ด', 'งานห้าแบบตอนเขียนโปรแกรม และผลของการโดนขัดจังหวะ'],
  ['ออกแบบระบบใหญ่ให้คนใช้ง่าย', 'สิบสามด้านที่บอกว่าโค้ดเรียกร้องอะไรจากคนใช้ และการได้อย่างเสียอย่าง'],
  ['รับคนใหม่เข้าทีม', 'คนเก่งกับมือใหม่คิดต่างกันยังไง และวิธีพาคนใหม่เข้าโค้ด'],
];

const FINANCIAL_SOFTWARE_GENAI_CHAPTERS: [string, string][] = [
  ['FinTech กับ generative AI', 'โปรเจกต์ ACH dashboard ของบริษัท FinTech สมมุติ การทำงานแบบ SAFe และลองใช้ ChatGPT กับ Copilot ช่วยเขียนโค้ดครั้งแรก'],
  ['แกะไฟล์จ่ายเงิน', 'ไฟล์ ACH มีโครงสร้างยังไง ให้ AI ช่วยเขียนตัวแกะไฟล์ด้วย Python แล้วตรวจด้วยเทสต์ทีละ record'],
  ['เริ่มต้นกับ Docker', 'รัน API กับฐานข้อมูล Postgres เป็นคอนเทนเนอร์ด้วย docker-compose ความปลอดภัยของคอนเทนเนอร์ และ health check'],
  ['API ท่อเชื่อมระหว่างชิ้นส่วน', 'ออกแบบ API ก่อนลงมือ เขียนด้วย FastAPI ทำเอกสาร เทสต์ด้วย Postman และยิงโหลดด้วย Locust'],
  ['เก็บไฟล์ ACH', 'ออกแบบตารางใน Postgres เก็บทุก record ของไฟล์ ACH อัปโหลดไฟล์ และใช้ Pydantic'],
  ['ก้าวต่อไปกับ Next.js', 'สร้างหน้า dashboard ด้วย Next.js หน้าอัปโหลด ข้อมูลจำลอง หน้า batch และกราฟ scatter plot'],
  ['MVP ตัวแรก', 'ประกอบ API ของไฟล์และ batch เข้ากับหน้าเว็บ จนได้ minimum viable product'],
  ['Exceptions', 'ไฟล์ที่ผิดพลาดและคำเตือน แก้ตัวแกะไฟล์ API และหน้าเว็บให้เห็นปัญหา'],
  ['ค้นหาและตรวจย้อนหลัง', 'ค้นหารายการ ACH และเก็บ audit log ของการใช้งานผ่าน middleware'],
  ['ข้อมูลบริษัท', 'หน้า dashboard ของบริษัทลูกค้า batch ล่าสุด ไฟล์ที่รอรับ และวงเงิน'],
  ['ACH ข้ามประเทศและการตรวจ OFAC', 'รายการ IAT ตั้งแต่สร้างจนแกะไฟล์ และการสแกนรายชื่อของ OFAC'],
  ['ไปต่อจากนี้', 'งานหลังบ้าน โครงสร้างพื้นฐาน หน้าเว็บ และเรื่องการเงินที่ยังไปต่อได้'],
];

const PROMPT_ENGINEERING_IN_PRACTICE_CHAPTERS: [string, string][] = [
  ['prompt คือพิมพ์เขียว', 'จากการพิมพ์ถามเล่น ๆ สู่ prompt ที่ออกแบบได้ วงจรชีวิตของ prompt และสามมุมที่ใช้วินิจฉัยเมื่อคำตอบเพี้ยน'],
  ['โครงของ prompt', 'คำสั่ง ข้อจำกัด บริบท พารามิเตอร์ รูปแบบผลลัพธ์ และตัวคั่น แล้วประกอบเข้าด้วยกัน'],
  ['ภาษาของ prompt', 'เขียนให้แม่น ตรง และสั้น ด้วยตัวอย่างงานวิศวกรรมจริง'],
  ['แพตเทิร์น', 'รูปแบบ prompt ที่ใช้ซ้ำได้กับปัญหาที่เจอบ่อย'],
  ['เทมเพลต', 'ทำ prompt ให้ใช้ซ้ำได้ด้วยเทมเพลต'],
  ['ประเภทของ prompt', 'prompt แบบต่าง ๆ และควรใช้แบบไหนเมื่อไร'],
  ['prompt ที่อิงบริบท', 'ใส่บริบทให้โมเดลอย่างได้ผล'],
  ['การสุ่มตัวอย่างคำตอบ', 'ปรับการสุ่มของโมเดลและเลือกคำตอบจากหลายรอบ'],
  ['แพตเทิร์นขั้นสูง', 'เทคนิค prompt ขั้นสูงสำหรับงานที่ซับซ้อน'],
  ['ความปลอดภัย', 'prompt injection และวิธีป้องกัน'],
  ['ดูแล prompt ในโปรดักชัน', 'ทดสอบ วัดผล และจัดการเวอร์ชันของ prompt ในระบบจริง'],
];

const PEOPLEWARE_CHAPTERS: [string, string][] = [
  ['โปรเจกต์ที่ล่มเพราะเรื่องคน', 'งานเทคนิคไม่ยาก ทำไมยังไปไม่ถึงฝั่ง'],
  ['คุมทีม dev แบบคุมสายผลิตไม่ได้', 'วิธีที่ได้ผลกับโรงงาน ทำไมใช้กับงานคิดแล้วพัง'],
  ['ทำ OT แล้วได้งานเพิ่มจริงไหม', 'ชั่วโมงที่เพิ่มมา ใครเป็นคนจ่าย'],
  ['ลดคุณภาพเพื่อให้ทันส่ง', 'ประหยัดได้จริงไหม และใครควรตั้งมาตรฐาน'],
  ['ไม่บีบเดดไลน์แล้วคนจะอู้ไหม', 'กฎของพาร์กินสันใช้กับทีมซอฟต์แวร์ได้แค่ไหน'],
  ['เครื่องมือวิเศษที่สัญญาว่าเร็วขึ้นเท่าตัว', 'เชื่อได้แค่ไหน และหัวหน้าควรทำอะไรแทน'],
  ['ใครเป็นคนออกแบบที่ทำงานของเรา', 'แล้วเขาคิดถึงอะไรเป็นหลัก'],
  ['ทำไมคนมาทำงานนอกเวลา', 'อะไรทำให้คนเขียนโปรแกรมสองคนเร็วต่างกัน'],
  ['ที่ทำงานราคาถูกแพงกว่าที่คิด', 'ค่าเช่าที่ประหยัดได้ เทียบกับงานที่หายไป'],
  ['นั่งโต๊ะทั้งวันแต่งานไม่เสร็จ', 'เวลาที่ตัวอยู่ กับเวลาที่หัวได้คิด'],
  ['โทรศัพท์กับการขัดจังหวะ', 'ข้อความแบบไหนควรได้สิทธิ์ขัดคนที่กำลังคิด'],
  ['ขอประตูคืน', 'ขอความเงียบยังไง เมื่อคำตอบคือใส่หูฟังสิ'],
  ['ออกแบบที่ทำงานทีละก้าว', 'ใครควรเป็นคนออกแบบ และที่คิดงานดี ๆ มีอะไรบ้าง'],
  ['ทำไมทีมชอบรับคนเหมือนตัวเอง', 'ความเหมือนกันที่ทีมจ่ายแพงกว่าที่คิด'],
  ['เป็นผู้นำโดยไม่มีตำแหน่ง', 'นำเพื่อช่วยให้งานเดิน ไม่ใช่เพื่อรีดงาน'],
  ['สัมภาษณ์ยังไงให้เห็นฝีมือ', 'คุยหนึ่งชั่วโมงบอกอะไรได้บ้าง'],
  ['ทีมที่คนไม่เหมือนกัน', 'พื้นเพ วัย และสัญญาจ้างต่างกัน ต้องตกลงอะไรกันให้ชัด'],
  ['คนต่างรุ่นในทีมเดียวกัน', 'เทคโนโลยีและสมาธิในสายตาคนแต่ละวัย'],
  ['ลาออกหนึ่งคนเสียเท่าไร', 'ต้นทุนที่มองไม่เห็น และเหตุผลที่คนอยู่นาน'],
  ['เงินที่ลงกับคนหายไปไหน', 'ค่าใช้จ่ายหรือการลงทุน'],
  ['ทีมที่เข้าขากัน', 'ทำไมคนกลุ่มหนึ่งถึงได้มากกว่าผลบวกของแต่ละคน'],
  ['ทีมที่กลายเป็นตำนาน', 'ตัวอย่างของทีมที่ภูมิใจในงานของตัวเอง'],
  ['วิธีทำลายทีมโดยไม่ตั้งใจ', 'สั่งให้ทีมเกิดไม่ได้ แต่ทำให้พังได้ง่ายมาก'],
  ['โปสเตอร์กับ OT ทำอะไรกับทีม', 'ของที่ดูไม่มีพิษภัย แต่ทีมจำได้นาน'],
  ['แข่งกันเองในทีมดีไหม', 'การแข่งขันเล็ก ๆ กับการสอนงานกัน'],
  ['ให้ทีมใหม่ได้สำเร็จด้วยกัน', 'ความสำเร็จเล็ก ๆ ที่ทำให้คนเริ่มเป็นทีม'],
  ['ไว้ใจทีมให้จริง', 'ไว้ใจแบบที่ตัวเองก็มีอะไรจะเสีย'],
  ['ส่วนผสมที่ทำให้ทีมเกิด', 'รักษาทีมที่ลงตัวแล้วไว้ยังไง'],
  ['คู่มือที่บอกทุกขั้นตอน', 'ทำไมกฎละเอียดทำให้คนเก่งทำงานแย่ลง'],
  ['ความเสี่ยงที่ไม่มีใครกล้าเขียน', 'ทุกคนรู้ แต่ไม่อยู่ในรายการ'],
  ['ประชุมแบบไหนคืองาน แบบไหนคือพิธี', 'แยกให้ออก แล้วทำอะไรกับแต่ละแบบ'],
  ['บาปที่หัวหน้าทำโดยไม่รู้ตัว', 'เวลาของทีมรั่วตรงไหน ในเมื่อไม่มีใครว่าง'],
  ['อ่านข้อความทั้งวันแต่ยังคุยไม่ตรงกัน', 'ข้อความที่ช่วยประสานงาน กับข้อความที่แค่กินเวลา'],
  ['ทำให้การเปลี่ยนแปลงเกิดได้', 'ทำไมคนต้านของที่ดีกว่า และช่วงที่แย่ลงก่อนดีขึ้น'],
  ['องค์กรเรียนรู้ได้จริงไหม', 'ทำไมบริษัทอายุหลายสิบปียังพลาดเรื่องเดิม'],
  ['ที่ทำงานที่คนไม่อยากจากไป', 'ชุมชนในที่ทำงานเกิดจากอะไร'],
  ['ความวุ่นที่ทีมต้องการ', 'งานที่เป็นระเบียบหมดจดขาดอะไรไป'],
  ['คนที่ไม่ต้องมีใครสั่ง', 'ปล่อยให้คนบางคนเลือกงานเอง'],
  ['คนเดียวเปลี่ยนที่ทำงานได้ไหม', 'ปิดเล่ม แล้วเริ่มจากเรื่องเดียว'],
];

const HOW_LLMS_WORK_CHAPTERS: [string, string][] = [
  ['ภาพใหญ่: LLM คืออะไร', 'generative AI อยู่ตรงไหน คนกับเครื่องแทนภาษาต่างกันยังไง และทำไม LLM ถึงเก่ง'],
  ['tokenizer: LLM มองโลกยังไง', 'ข้อความกลายเป็น token ยังไง และทำไม token ทำให้ LLM อ่อนเรื่องเกมคำ เลข และบางภาษา'],
  ['transformer: จากอินพุตเป็นเอาต์พุต', 'ชั้น embedding transformer และ unembedding กับการแลกระหว่างความคิดสร้างสรรค์และการตอบตรงเรื่อง'],
  ['LLM เรียนรู้ยังไง', 'loss function กับ gradient descent การเลียนแบบข้อความของคน และงานแปลกใหม่ที่ LLM ทำไม่ได้'],
  ['คุมพฤติกรรมของ LLM', 'วิธีจำกัดและปรับพฤติกรรมของโมเดล'],
  ['ไกลกว่าภาษา', 'LLM กับข้อมูลชนิดอื่นนอกจากภาษา'],
  ['ความเข้าใจผิดและข้อจำกัด', 'สิ่งที่คนมักเข้าใจผิดเกี่ยวกับ LLM ข้อจำกัด และความสามารถที่โผล่ขึ้นมาเอง'],
  ['ออกแบบระบบด้วย LLM', 'เมื่อไรควรใช้ LLM และออกแบบระบบรอบมันยังไง'],
  ['จริยธรรม', 'ประเด็นจริยธรรมของการสร้างและใช้ LLM'],
];

const GROKKING_BITCOIN_CHAPTERS: [string, string][] = [
  ['รู้จักบิตคอยน์', 'บิตคอยน์คืออะไร ภาพรวมสี่ขั้น ปัญหาของเงินทุกวันนี้ และใช้บิตคอยน์ทำอะไรได้บ้าง'],
  ['hash และลายเซ็นดิจิทัล', 'ลายนิ้วมือของข้อมูล กับการเซ็นชื่อที่ปลอมไม่ได้ ผ่านสมุดบัญชีคุกกี้ในออฟฟิศ'],
  ['แอดเดรส', 'เลิกใช้ชื่อคน หันมาใช้แอดเดรสที่ได้จากกุญแจสาธารณะ'],
  ['วอลเล็ต', 'เก็บและสำรองกุญแจยังไงให้ไม่หาย'],
  ['ธุรกรรม', 'ธุรกรรมคืออะไร เงินไหลจาก output ไป input ยังไง'],
  ['บล็อกเชน', 'มัดธุรกรรมเป็นบล็อกต่อกันเป็นสาย ใครแก้ย้อนหลังก็เห็น'],
  ['proof of work', 'ทำให้การสร้างบล็อกต้องลงแรง และตกลงกันได้ว่าสายไหนคือของจริง'],
  ['เครือข่ายแบบ peer-to-peer', 'ไม่มีศูนย์กลาง เครื่องทุกเครื่องคุยกันเองและส่งต่อข้อมูล'],
  ['ทวนธุรกรรมอีกรอบ', 'สคริปต์ multisig และ timelock ในธุรกรรม'],
  ['segregated witness', 'แยกลายเซ็นออกจากธุรกรรมเพื่อแก้ปัญหาเก่า'],
  ['การอัปเกรดบิตคอยน์', 'เปลี่ยนกติกาของระบบที่ไม่มีเจ้าของได้ยังไง soft fork กับ hard fork'],
];

const BOOTSTRAPPING_MICROSERVICES_CHAPTERS: [string, string][] = [
  ['ทำไมต้องไมโครเซอร์วิส', 'ไมโครเซอร์วิสคืออะไร โมโนลิธพังตรงไหน แลกกับอะไรบ้าง และแอป FlixTube ที่จะสร้างกันทั้งเล่มหน้าตาเป็นยังไง'],
  ['ไมโครเซอร์วิสตัวแรก', 'ตั้งเครื่องให้พร้อม แล้วเขียนเซิร์ฟเวอร์ HTTP ด้วย Node.js กับ Express ที่สตรีมวิดีโอได้จริง'],
  ['ห่อแล้วส่ง: Docker', 'คอนเทนเนอร์กับอิมเมจต่างกันยังไง เขียน Dockerfile แล้วส่งอิมเมจขึ้น registry ส่วนตัว'],
  ['จัดการข้อมูล', 'รันหลายเซอร์วิสพร้อมกันด้วย Docker Compose เก็บไฟล์วิดีโอบนคลาวด์ และเพิ่มฐานข้อมูล MongoDB'],
  ['ให้เซอร์วิสคุยกัน', 'ส่งข้อความตรงด้วย HTTP กับส่งอ้อมผ่านคิวของ RabbitMQ ต่างกันตรงไหน ใช้แบบไหนเมื่อไร'],
  ['ทางไปโปรดักชัน', 'รู้จัก Kubernetes ลองบนเครื่องตัวเองก่อน แล้วค่อยขึ้นคลัสเตอร์จริงบน Azure'],
  ['โครงสร้างพื้นฐานเป็นโค้ด', 'สร้าง registry กับคลัสเตอร์ด้วย Terraform แทนการคลิกในหน้าเว็บ'],
  ['deploy อัตโนมัติ', 'ใช้ GitHub Actions รันเทสต์และส่งเซอร์วิสขึ้นคลัสเตอร์ทุกครั้งที่ push โค้ด'],
  ['เทสต์อัตโนมัติ', 'unit test กับ Jest, integration test กับฐานข้อมูลจริง และ end-to-end test กับ Playwright'],
  ['ส่ง FlixTube ขึ้นเว็บ', 'ประกอบทุกชิ้นเป็นแอปเต็ม เจาะดู gateway การสตรีมและการอัปโหลด แล้ว deploy ทั้งระบบ'],
  ['ไมโครเซอร์วิสที่แข็งแรง', 'log การเฝ้าดู health check การดีบัก และวิธีให้ระบบรอดเมื่อบางส่วนพัง'],
  ['เส้นทางสู่การขยาย', 'ขยายทั้งทีมและระบบ deploy แบบไม่ล่ม ความปลอดภัยพื้นฐาน และการแยกโมโนลิธเดิมออกเป็นเซอร์วิส'],
];

const AKKA_IN_ACTION_CHAPTERS: [string, string][] = [
  ['รู้จัก Akka', 'ทำไมการขยายระบบแบบเดิมถึงซับซ้อนขึ้นทุกรอบ และแอคเตอร์ที่คุยกันด้วยข้อความช่วยให้เขียนครั้งเดียวแล้วขยายได้ทั้งขึ้นและออกยังไง'],
  ['ลงมือรันแอคเตอร์ตัวแรก', 'สร้างแอคเตอร์กระเป๋าเงิน ส่งข้อความหา เก็บสถานะด้วยตัวแปรและด้วยพฤติกรรม แล้วตั้งเวลาส่งข้อความ'],
  ['แอคเตอร์ตัวเดียวไม่ใช่แอคเตอร์', 'ให้หลายแอคเตอร์คุยกันไปมา ถามแล้วรอคำตอบด้วย ask'],
  ['เทสต์แอคเตอร์', 'เทสต์แบบ sync กับแบบ async ด้วย Akka test kit'],
  ['ทนต่อความล้มเหลว', 'วงจรชีวิตของแอคเตอร์ สัญญาณ กลยุทธ์ supervision และการเฝ้าดูแอคเตอร์ตัวอื่น'],
  ['หากันเจอและแจกงาน', 'receptionist ไว้หาแอคเตอร์ที่ไม่ใช่ลูกของเรา กับ router ที่กระจายงาน'],
  ['การตั้งค่า', 'ตั้งค่า Akka และแอปของเราด้วย Typesafe Config รวมถึงหลายระบบและตอนเทสต์'],
  ['คลัสเตอร์', 'รวมหลายเครื่องเป็นคลัสเตอร์เดียว และวงจรชีวิตของโหนดในคลัสเตอร์'],
  ['Sharding และ persistence', 'กระจายแอคเตอร์ไปทั่วคลัสเตอร์ และเก็บสถานะให้รอดด้วย event sourcing'],
  ['Stream, persistence query และ projection', 'อ่านประวัติเหตุการณ์ของแอคเตอร์กลับมาเป็น stream แล้วทำเป็นมุมมองใหม่'],
  ['ประตูสู่แอคเตอร์', 'เปิดให้ข้างนอกเรียกแอคเตอร์ผ่าน HTTP และ gRPC'],
  ['ตัวอย่างจริง: บ้านพนัน Akka', 'ประกอบทุกอย่างเป็นแอปรับพนันกีฬา มีแอคเตอร์เดิมพัน ตลาด และกระเป๋าเงิน'],
  ['คลัสเตอร์ ภาคสอง', 'ตั้งคลัสเตอร์โดยไม่ต้องรู้ IP ล่วงหน้า แล้ว deploy ขึ้น Kubernetes'],
  ['ต่อกับระบบอื่นด้วย Alpakka', 'เชื่อมแอคเตอร์กับ Kafka และไฟล์'],
  ['บ้านพนัน Akka ภาคสอง', 'เติม endpoint และ projection จากฐานข้อมูลไปฐานข้อมูลและ Kafka'],
  ['Akka Streams ภาคสอง', 'ลงลึก stream ซึ่งเป็นฐานของหลายโมดูลใน Akka'],
];

function chapterEpisodes(bookId: string, rows: [string, string][]): ReadEpisode[] {
  return rows.map(([title, desc], i) => ({
    bookId,
    href: `chapter-${i + 1}/`,
    chapters: [i + 1],
    title,
    desc,
    videos: [],
    soon: true,
  }));
}

/**
 * แตกบทเดียวของต้นฉบับเป็นหลายตอน: แทน 'chapter-N/' ด้วย 'chapter-N-1/', 'chapter-N-2/', ...
 * ทุกตอนย่อยยังชี้ chapters: [N] และเริ่มเป็น soon จนกว่าจะเรียก written()
 * บทที่ยังไม่แตกคง href 'chapter-N/' ไว้ พอแตกเมื่อไรก็ใช้ชื่อแบบนี้ ลำดับในสารบัญจึงไม่เพี้ยน
 */
function splitChapter(list: ReadEpisode[], chapter: number, parts: [string, string][]): void {
  const href = `chapter-${chapter}/`;
  const i = list.findIndex((e) => e.href === href);
  if (i === -1) throw new Error(`reads.ts: ไม่มีตอน "${href}" ให้แตก`);
  const base = list[i];
  list.splice(
    i,
    1,
    ...parts.map(([title, desc], k) => ({ ...base, href: `chapter-${chapter}-${k + 1}/`, title, desc })),
  );
}

/**
 * แทรกภาคผนวกของต้นฉบับเป็นหลายตอน ต่อจากตอนสุดท้ายของบทที่ afterChapter
 * href เป็น 'appendix-a-1/', 'appendix-a-2/', ... และเริ่มเป็น soon จนกว่าจะเรียก written()
 */
function addAppendix(list: ReadEpisode[], letter: string, afterChapter: number, parts: [string, string][]): void {
  const last = list.map((e) => e.chapters.includes(afterChapter)).lastIndexOf(true);
  if (last === -1) throw new Error(`reads.ts: ไม่มีบทที่ ${afterChapter} ให้แทรกภาคผนวก ${letter} ต่อท้าย`);
  const { bookId } = list[last];
  list.splice(
    last + 1,
    0,
    ...parts.map(([title, desc], k) => ({
      bookId,
      href: `appendix-${letter.toLowerCase()}-${k + 1}/`,
      chapters: [],
      appendix: letter,
      title,
      desc,
      videos: [],
      soon: true,
    })),
  );
}

/** ทับค่าของตอนที่เขียนแล้วลงบนสารบัญที่สร้างไว้ */
function written(list: ReadEpisode[], href: string, patch: Partial<ReadEpisode>): void {
  const i = list.findIndex((e) => e.href === href);
  if (i === -1) throw new Error(`reads.ts: ไม่มีตอน "${href}" ให้เติมข้อมูล`);
  list[i] = { ...list[i], soon: false, ...patch };
}

const grokkingBitcoin = chapterEpisodes('grokking-bitcoin', GROKKING_BITCOIN_CHAPTERS);
// บทที่ 1 (Section 1.1-1.7) แตกสามตอน: 1.1-1.2 Bitcoin คืออะไรกับภาพใหญ่สี่ขั้น, 1.3-1.4 ปัญหาของเงินกับทางของ Bitcoin, 1.5-1.7 ใช้ทำอะไร ไม่ควรใช้ตอนไหน และเหรียญอื่น
splitChapter(grokkingBitcoin, 1, [
  [
    'บิตคอยน์คืออะไร: ตามเงิน 1 BTC จาก Alice ถึง Bob',
    'เงินสดดิจิทัลที่ไม่มีใครเป็นเจ้าของ ใครอยู่ในระบบนิเวศบ้าง และการจ่ายหนึ่งครั้งเดินผ่านสี่ขั้น: ธุรกรรม เครือข่าย บล็อกเชน และวอลเล็ต',
  ],
  [
    'เงินทุกวันนี้มีปัญหาอะไร และบิตคอยน์ตอบยังไง',
    'คนไม่มีบัญชีถูกกันออก เงินถูกอายัดได้ เงินเฟ้อ และค่าโอนข้ามประเทศ กับคำตอบสามข้อ: กระจายศูนย์ จำนวนจำกัด 21 ล้าน และไร้พรมแดน',
  ],
  [
    'ใช้บิตคอยน์ทำอะไร และตอนไหนที่ยังไม่ควรใช้',
    'ออม ส่งเงินข้ามประเทศ ซื้อของ เก็งกำไร โอนกรรมสิทธิ์ ราคามาจากไหน ข้อจำกัดเรื่องเงินจิ๋วกับเวลารอ และทำไมเหรียญใหม่ถึงแจ้งเกิดยาก',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz) หาร 1050
written(grokkingBitcoin, 'chapter-1-1/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-1-1-1.mp4', youtubeId: 'vRUcluOuBDs', unchecked: true }] });
written(grokkingBitcoin, 'chapter-1-2/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-1-2-1.mp4', youtubeId: 'HiC-SehVgJM', unchecked: true }] });
written(grokkingBitcoin, 'chapter-1-3/', { dateISO: '2026-12-03', readingMinutes: 10, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-1-3-1.mp4', youtubeId: 'ZrEregDufXw', unchecked: true }] });
// บทที่ 2 (Section 2.1-2.6) แตกสี่ตอน: 2.1-2.2.2 ตารางคุกกี้กับ hash, 2.2.3-2.2.7 คุณสมบัติของ hash, 2.3-2.3.4 ลายเซ็นกับคู่กุญแจ, 2.3.5-2.6 เซ็น ตรวจ และเก็บกุญแจ
splitChapter(grokkingBitcoin, 2, [
  [
    'ตารางเหรียญคุกกี้ของ Lisa กับ hash ลายนิ้วมือของข้อมูล',
    'ระบบเงินในออฟฟิศที่จะค่อย ๆ กลายเป็นบิตคอยน์ เงินใหม่มาจากไหน แล้ว hash คืออะไร ใช้จับไฟล์ที่ถูกแก้ยังไง และลองทำ hash ของเล่นด้วยการบวกไบต์',
  ],
  [
    'hash ที่ดีต้องมีอะไร และ "ยาก" แค่ไหน',
    'สี่คุณสมบัติของ cryptographic hash, collision กับ pre-image ต่างกันยังไง, ทำไมต้องลองสุ่มนานกว่าอายุเอกภพ และทำไม SHA-1 กับ MD5 ถึงถูกเลิกเชื่อ',
  ],
  [
    'ลายเซ็นดิจิทัลกับคู่กุญแจ',
    'Mallory แอบอ้างเป็น Anne ลายเซ็นมาแก้ยังไง เซ็นและตรวจมีสามช่วง John สร้าง private key กับ public key และคู่กุญแจล็อกได้สองทิศ',
  ],
  [
    'เซ็น ตรวจ และเก็บ private key ไม่ให้โดนขโมย',
    'ลายเซ็นคือ hash ที่เข้ารหัสด้วย private key Lisa ตรวจยังไง Mallory ขโมยเงิน John ไปได้ยังไง และเลือกวิธีเก็บกุญแจระหว่างปลอดภัยกับสะดวก',
  ],
]);
written(grokkingBitcoin, 'chapter-2-1/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-2-1-1.mp4', youtubeId: '3NgkF0V05ws', unchecked: true }] });
written(grokkingBitcoin, 'chapter-2-2/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-2-2-1.mp4', youtubeId: 'waP7rcpS33M', unchecked: true }] });
written(grokkingBitcoin, 'chapter-2-3/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-2-3-1.mp4', youtubeId: '97XVVcgOHtU', unchecked: true }] });
written(grokkingBitcoin, 'chapter-2-4/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-2-4-1.mp4', youtubeId: 'biDPm5Ci-4Q', unchecked: true }] });
// บทที่ 3 (Section 3.1-3.8) แตกสี่ตอน: 3.1-3.2.1 เปลี่ยนชื่อเป็น public key, 3.3-3.3.2 PKH, 3.4-3.4.2 พิมพ์ผิดกับ base58check, ถอดรหัสถึง 3.8 checksum ความเป็นส่วนตัวและสรุป
splitChapter(grokkingBitcoin, 3, [
  [
    'ตารางที่ใครก็เปิดดูได้: เปลี่ยนชื่อเป็น public key',
    'บริษัทประกันได้สำเนาตารางไปแล้วเห็นว่าใครกินคุกกี้เท่าไร Lisa จึงเขียน public key แทนชื่อ และ Faiza รับเงินต้อนรับโดยไม่ต้องลงทะเบียนกับใคร',
  ],
  [
    'ย่อ public key ด้วย hash สองชั้น: PKH',
    'public key ยาว 33 ไบต์ ย่อเหลือ 20 ด้วย SHA256 ต่อ RIPEMD160 การจ่ายเงินเปลี่ยนตรงไหน ทำไมต้องสองตัว และทำไมความเป็นส่วนตัวไม่ได้ดีขึ้น',
  ],
  [
    'พิมพ์ผิดตัวเดียวเงินหาย: แอดเดรสกับ base58check',
    'John พิมพ์ PKH ของร้านผิดตัวเดียว เงินถูกเผาทิ้ง แอดเดรสเติมเลขรุ่นกับ checksum แล้วเขียนด้วยตัวอักษร 58 ตัวที่ตัดตัวหน้าตาคล้ายกันออก',
  ],
  [
    'checksum จับคำผิด และแอดเดรสใหม่ทุกครั้ง',
    'แปลงแอดเดรสกลับแล้วเทียบ checksum พลาดได้แค่ 1 ใน 4,300 ล้าน Acme ยังสืบเจอ John จากยอด 10 CT ทางแก้คือแอดเดรสใหม่ทุกการรับเงิน และ release 3.0',
  ],
]);
written(grokkingBitcoin, 'chapter-3-1/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-3-1-1.mp4', youtubeId: 'Lp_7XFZUw_8', unchecked: true }] });
written(grokkingBitcoin, 'chapter-3-2/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-3-2-1.mp4', youtubeId: 'wPFxnVS_wb8', unchecked: true }] });
written(grokkingBitcoin, 'chapter-3-3/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/grokking-bitcoin/chapter-3-3-1.mp4', youtubeId: 'knhqkXBU1DU', unchecked: true }] });
written(grokkingBitcoin, 'chapter-3-4/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
// บทที่ 4 (Section 4.1-4.11) แตกหกตอน: 4.1 แอปวอลเล็ต, 4.2 สำรองด้วยรหัสผ่าน, 4.3-4.4 HD wallet กับ xprv, 4.5 mnemonic sentence, 4.6-4.7 xpub กับ hardened, 4.8-4.11 คณิตของ public key และสรุป
splitChapter(grokkingBitcoin, 4, [
  [
    'แอปวอลเล็ต: สแกน QR แล้วจ่ายให้เอง',
    'หกงานที่วอลเล็ตทำแทนคนใช้ John จ่ายค่าคุกกี้ด้วยการสแกน payment URI วอลเล็ตเลือกกุญแจที่มีเงินพอแล้วเซ็นให้ และทำไมยอดเงินยังไม่เปลี่ยนจนกว่ารายการจะขึ้นตาราง',
  ],
  [
    'สำรองกุญแจด้วยรหัสผ่าน: entropy กับปัญหาที่ตามมา',
    'ส่งกุญแจเข้าอีเมลเสี่ยงยังไง ล็อกไฟล์ด้วยรหัสผ่านแล้ววัดความแข็งเป็นบิต ทำไม j0Hn4321 เดาได้ในวันเดียว และปัญหาสี่ข้อที่ยังเหลือ',
  ],
  [
    'HD wallet: ต้นไม้กุญแจจาก seed เดียว',
    'สร้างกุญแจทุกดอกจากเลขสุ่มก้อนเดียว จัดเป็นต้นไม้ m/1/0 xprv คือ private key กับ chain code สร้าง master ด้วย HMAC-SHA512 และสร้างลูกด้วยการบวก',
  ],
  [
    'จด seed เป็นคำ 12 คำ: mnemonic sentence',
    'seed ฐานสิบหกยังพิมพ์ผิดง่าย จึงแปลงเป็นคำจากรายการ 2,048 คำพร้อม checksum แล้วแปลงกลับเป็น seed ด้วยการ hash 2,048 รอบ และ Rita กู้วอลเล็ตหลังมือถือจมทะเล',
  ],
  [
    'xpub บนเว็บ และ hardened key กันท่าลบของ Mallory',
    'ร้านวาง xpub บนเว็บเพื่อสร้างแอดเดรสโดยไม่มี private key การบวกแบบ public key Mallory ลบย้อนจากกุญแจ 10 CT จนได้ทั้งบัญชี และ hardened derivation กันได้แค่ไหน',
  ],
  [
    'คณิตของ public key และสรุปบทวอลเล็ต',
    'public key คือจุดบนเส้นโค้ง y² = x³ + 7 บวกจุด คูณสอง ทำไมย้อนกลับไม่ได้ ทำไม xpub ใช้ได้ ทำไม public key ยาว 33 ไบต์ และ release 4.0',
  ],
]);
written(grokkingBitcoin, 'chapter-4-1/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-4-2/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-4-3/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-4-4/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-4-5/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-4-6/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
// บทที่ 5 (Section 5.1-5.11) แตกห้าตอน: 5.1-5.2.1 สร้างธุรกรรม, 5.2.2-5.2.4 ยืนยันกับตรวจ, 5.3-5.4 Script, 5.5 multisig กับ p2sh, 5.6-5.11 coinbase สิ่งที่ยังต้องไว้ใจ Lisa และสรุป
splitChapter(grokkingBitcoin, 5, [
  [
    'ธุรกรรม: John จ่ายค่าคุกกี้ด้วย input กับ output',
    'ทำไม Lisa ขโมยเงินได้ในระบบเดิม ธุรกรรมชี้เงินก้อนเก่าด้วย txid จ่ายเงินทอนกลับตัวเอง เซ็นทีละ input จากฉบับที่ล้างลายเซ็น และทำไมต้องแนบ public key',
  ],
  [
    'UTXO set และใครก็ตรวจซ้ำได้',
    'Lisa จับการใช้เงินซ้ำด้วยสมุดเงินที่ยังไม่ถูกใช้ ใครก็สร้างสมุดเดียวกันได้ Lisa แก้ธุรกรรมแล้วลายเซ็นพัง public key โผล่ตอนใช้เงิน อย่าใช้แอดเดรสซ้ำ และนับยอดกับนับเหรียญต่างกันยังไง',
  ],
  [
    'Script: โปรแกรมเล็ก ๆ ในธุรกรรม',
    'pubkey script ใน output กับ signature script ใน input ต่อกันเป็นโปรแกรม รัน stack ทีละบรรทัดจนได้ OK จ่ายเข้า hash ของ Hello! และชื่อแปลก ๆ ที่ตกทอดจากยุคแรก',
  ],
  [
    'multisig 2 ใน 3 และ p2sh แอดเดรสที่ขึ้นต้นด้วย 3',
    'เงินกองการกุศลที่ไม่ฝากไว้กับคนเดียว OP_CHECKMULTISIG กับตัวหลอก จ่ายเข้า hash ของโปรแกรม ซอฟต์แวร์เก่ากับใหม่เห็นต่างกันยังไง และทำไมเลขรุ่น 05 ให้แอดเดรสขึ้นต้นด้วย 3',
  ],
  [
    'coinbase, Lisa ลบธุรกรรม และสรุปบทธุรกรรม',
    'version, sequence number, lock time เงินใหม่เกิดจาก coinbase เท่านั้น transaction graph ย้ายจากรุ่น 4.0 ยังไง Lisa ยังกั๊กและลบธุรกรรมได้ และ release 5.0',
  ],
]);
written(grokkingBitcoin, 'chapter-5-1/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-5-2/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-5-3/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-5-4/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(grokkingBitcoin, 'chapter-5-5/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
// บทที่ 6 (Section 6.1-6.9) แตกเจ็ดตอน: 6.1-6.2 บล็อกกับหัวบล็อก, 6.2.1 Lisa สร้างบล็อก, 6.2.2-6.2.3 ลบแล้วโดนจับ, 6.3-6.3.1 วอลเล็ตแบบเบากับ bloom filter, ช่วงยากของ 6.3.1 กับ 6.4, 6.5 merkle tree, 6.6-6.9 ความปลอดภัยและสรุป
splitChapter(grokkingBitcoin, 6, [
  [
    'บล็อกเชน: Lisa ลบธุรกรรมแล้วไม่มีใครพิสูจน์ได้',
    'Lisa กินคุกกี้แล้วลบธุรกรรมจนกลายเป็นคำต่อคำ ทางแก้คือบล็อกที่ต่อกันเป็นสาย ความสูงกับ chain tip และหัวบล็อกสี่ช่อง: prev ID, merkle root, เวลา และลายเซ็นของ Lisa',
  ],
  [
    'Lisa สร้างบล็อก: template เซ็น แล้ววางในโฟลเดอร์กลาง',
    'ประกอบ block template รางวัลบล็อกละ 50 CT ลายเซ็นรับรองอะไรบ้าง จุดอ่อนสองข้อของการเซ็นด้วยกุญแจ และกติกาข้อเดียวเรื่องลำดับธุรกรรมในบล็อก',
  ],
  [
    'ลบธุรกรรมในบล็อกแล้วโดนจับ และทำไมต้องเป็นสายบล็อก',
    'ร้านตรวจบล็อกห้าข้อ Lisa ทำบล็อก 21 ฉบับใหม่แล้วลายเซ็นสองอันมัดตัวเธอ แก้บล็อกหนึ่งต้องเซ็นใหม่ทุกบล็อกหลังจากนั้น และทำไมไม่เซ็นทุกธุรกรรมเป็นก้อนเดียว',
  ],
  [
    'วอลเล็ตแบบเบากับ bloom filter',
    'full node กับวอลเล็ตบนมือถือที่ไม่อยากโหลดทุกบล็อก John ขอธุรกรรมของตัวเองโดยไม่บอกแอดเดรส สร้างตัวกรอง 8 บิต และ false positive ที่ตั้งใจให้เกิด',
  ],
  [
    'bloom filter ลงลึก: ทดสอบอะไร ใหญ่แค่ไหน และปัญหาของมัน',
    'ทำไมธุรกรรมที่จ่ายออกก็ต้องส่งมา ของสี่กลุ่มที่ถูกทดสอบ คิดเลขว่าตัวกรองควรยาวเท่าไร ความเป็นส่วนตัวที่รั่ว การโจมตีแบบ DoS และ BIP157/158',
  ],
  [
    'merkle tree: พิสูจน์ว่าธุรกรรมอยู่ในบล็อก',
    'Lisa สร้าง merkle root ด้วยการ hash ทีละคู่ full node ส่ง hash แค่สามค่าเพื่อพิสูจน์ Tx2 partial merkle tree ที่ใช้ flag กับลำดับ depth first และทำไม proof แทบไม่โตเมื่อบล็อกใหญ่ขึ้น',
  ],
  [
    'วอลเล็ตแบบเบาแลกกับอะไร และสรุปบทบล็อกเชน',
    'สิ่งที่วอลเล็ตแบบเบาตรวจเองไม่ได้ ร้านกับ Lisa ร่วมกันหลอก John ต่อ full node หลายตัวหรือรันเอง Lisa ยังเซ็นเซอร์ได้ และ release 6.0',
  ],
]);
written(grokkingBitcoin, 'chapter-6-1/', { dateISO: '2026-12-03', readingMinutes: 3, videos: [] });
written(grokkingBitcoin, 'chapter-6-2/', { dateISO: '2026-12-03', readingMinutes: 3, videos: [] });
written(grokkingBitcoin, 'chapter-6-3/', { dateISO: '2026-12-03', readingMinutes: 3, videos: [] });
written(grokkingBitcoin, 'chapter-6-4/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-6-5/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-6-6/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-6-7/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });

// บทที่ 7 (Section 7.1-7.10) แตกหกตอน: 7.1 โคลน Lisa กับเลขนำโชค, 7.2-7.3.1 proof of work กับ nonce, 7.3.2-7.4 ข้อดี chain ที่แข็งแรงที่สุด และ hashrate, 7.5 ปรับความยาก, 7.6 double spend, 7.7-7.10 ค่าธรรมเนียมและสรุป
splitChapter(grokkingBitcoin, 7, [
  [
    'โคลน Lisa: หลายคนสร้างบล็อก แล้วใครได้สร้างก่อน',
    'Lisa เซ็นเซอร์ธุรกรรมค่าคุกกี้ได้ ทางแก้คือให้ Tom กับ Qi สร้างบล็อกด้วย บล็อกชนกัน การจับเลขนำโชค chain แยกสองทางแล้วจบยังไง และทำไมเลขนำโชคยังโกงได้',
  ],
  [
    'proof of work: บังคับให้เลขนำโชคซื่อสัตย์',
    'แทนลายเซ็นในหัวบล็อกด้วย proof of work block ID ต้องไม่เกิน target และ Qi ลองเปลี่ยน nonce เป็นร้อยล้านครั้งจนเจอค่าที่ผ่าน',
  ],
  [
    'บล็อกตรวจได้ในตัว chain ที่แข็งแรงที่สุด และนักขุดย้ายออกบ้าน',
    'ไม่ต้องพึ่ง public key จากบอร์ดอีก เทียบกับเลขนำโชค difficulty กับ chain ที่แข็งแรงที่สุด nonce หมดทำยังไง hashrate และปัญหาเมื่อบล็อกออกเร็วเกิน',
  ],
  [
    'ปรับความยากทุก 2,016 บล็อก',
    'สูตรคิด target ใหม่จากเวลาที่ใช้จริง กติกาเวลาในหัวบล็อกที่กันคนโกงเวลา และทำไม chain ที่ยาวที่สุดอาจไม่ใช่ chain ที่แข็งแรงที่สุด',
  ],
  [
    'นักขุดทำร้ายระบบได้แค่ไหน: double spend กับการรอ confirmation',
    'Lisa ขุด branch ลับเพื่อเอาเงินค่าคุกกี้คืน ร้านขอหกการยืนยันตอนขายร้าน ตารางโอกาสไล่ทัน Tom กับ Lisa ร่วมมือกันเกินครึ่ง และทางลดการกระจุกตัวของนักขุด',
  ],
  [
    'ค่าธรรมเนียมธุรกรรม และสรุปบท proof of work',
    'บล็อกใหญ่แพ้การแข่ง John จ่ายค่าธรรมเนียมให้นักขุด คิดเป็นต่อไบต์ ขนาดบล็อกจำกัดจนเกิดตลาดค่าธรรมเนียม เมื่อ subsidy เหลือศูนย์ และ release 7.0',
  ],
]);
written(grokkingBitcoin, 'chapter-7-1/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(grokkingBitcoin, 'chapter-7-2/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-7-3/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-7-4/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-7-5/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(grokkingBitcoin, 'chapter-7-6/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
// บทที่ 8 (Section 8.1-8.11) แตกห้าตอน: 8.1-8.3 เลิกโฟลเดอร์กลาง, 8.4-8.4.3 ส่งธุรกรรม, 8.4.4-8.5.1 ส่งบล็อกและบอกวอลเล็ต, 8.6-8.7.2 node ใหม่เริ่มและหาเพื่อน, 8.7.3-8.11 sync รัน node เองและสรุป
splitChapter(grokkingBitcoin, 8, [
  [
    'ทิ้งโฟลเดอร์กลาง: เครือข่ายแบบ peer-to-peer',
    'Luke ผู้ดูแลโฟลเดอร์กลางเซ็นเซอร์บล็อกได้และส่งบล็อกช้า ทางแก้คือให้ node คุยกันเองแบบปากต่อปาก แล้วดูว่าสอง node ต่อสายกันด้วย TCP ยังไง',
  ],
  [
    'ธุรกรรมของ John เดินทางในเครือข่าย',
    'ภาษากลางของ node ข้อความ inv getdata และ tx ธุรกรรมกระจายต่อจาก Tom ไปทั้งเครือข่าย และวอลเล็ตแบบเบาของร้านรู้ตัวว่ามีเงินกำลังเข้า',
  ],
  [
    'บล็อกของ Rashid และวอลเล็ตได้ confirmation',
    'ส่งบล็อกด้วย headers วอลเล็ตแบบเบาขอ merkleblock ตรวจว่าธุรกรรมอยู่ในบล็อก confirmation เพิ่มขึ้นทีละบล็อก และลาเหรียญคุกกี้',
  ],
  [
    'node ใหม่ของ Selma: ตรวจโปรแกรมและหาเพื่อน',
    'สี่ขั้นของการเริ่ม node ตรวจลายเซ็นของ Bitcoin Core หา peer แรกจากสามแหล่ง handshake และขอที่อยู่ peer เพิ่ม',
  ],
  [
    'sync บล็อกเชน รัน node เอง และสรุปบท',
    'โหลด header ก่อนแล้วโหลดบล็อกจากหลาย peer พร้อมกัน ข้ามการตรวจลายเซ็นบล็อกเก่า ขั้นตอนติดตั้ง Bitcoin Core ตามเล่ม และ release สุดท้ายของเหรียญคุกกี้',
  ],
]);
written(grokkingBitcoin, 'chapter-8-1/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-8-2/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-8-3/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-8-4/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(grokkingBitcoin, 'chapter-8-5/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });

splitChapter(grokkingBitcoin, 9, [
  [
    'ธุรกรรมที่ล็อกเวลาไว้: มรดกของลูกสาว',
    'ธุรกรรมที่เซ็นแล้วแต่ยังลงบล็อกไม่ได้จนถึงวันที่กำหนด sequence number เปิดใช้ lock time ยังไง และนับเวลาเป็นวันที่หรือเป็นความสูงของบล็อก',
  ],
  [
    'ล็อกแบบนับต่อจากเงินก้อนเดิม และล็อกที่ output',
    'อ่าน sequence number เป็นล็อก 30 วันหรือ 1,000 บล็อก แล้วย้ายล็อกไปไว้ใน pubkey script ด้วย OP_CHECKLOCKTIMEVERIFY และ OP_CHECKSEQUENCEVERIFY',
  ],
  [
    'atomic swap: John แลก bitcoin กับ namecoin ของ Fadime',
    'คนแปลกหน้าสองคนแลกเหรียญข้ามบล็อกเชนโดยไม่มีคนกลาง ด้วยความลับ S กับล็อก 48 และ 24 ชั่วโมง และดูว่าถ้ามีคนไม่ทำตามจะเกิดอะไร',
  ],
  [
    'เก็บข้อมูลในบล็อกเชน: OP_RETURN และ token รถของ Ampere',
    'ข้อความไว้อาลัยที่ซ่อนใน PKH ปลอมทำให้ UTXO set บวม OP_RETURN แก้ยังไง แล้วใช้มันสร้าง token ติดตามเจ้าของรถจนสตาร์ตรถด้วยลายเซ็น',
  ],
  [
    'ธุรกรรมค้าง ค่าธรรมเนียม และ SIGHASH',
    'first-seen policy ทำไมการส่งธุรกรรมแทนถึงไม่ผ่าน opt-in RBF กับ child pays for parent ช่วยยังไง ลายเซ็นเลือกครอบส่วนไหนของธุรกรรมได้ และทวนทั้งบท',
  ],
]);
written(grokkingBitcoin, 'chapter-9-1/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-9-2/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-9-3/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-9-4/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-9-5/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });

splitChapter(grokkingBitcoin, 10, [
  [
    'transaction malleability: มรดกที่พังเพราะ txid เปลี่ยน',
    'Qi ดัด Tx2 ระหว่างทางจน txid เปลี่ยน มรดกใน Tx3 จึงใช้ไม่ได้ตลอดไป ดัดได้สามแบบ BIP66 ปิดได้แบบเดียว ส่วน relay policy ทำได้แค่ทำให้ยากขึ้น',
  ],
  [
    'ตรวจลายเซ็นช้าแบบกำลังสอง และเปลืองข้อมูล',
    'ทำไม input เพิ่มสองเท่าแล้วเวลาตรวจลายเซ็นเพิ่มสี่เท่า จน 1,024 input ใช้เวลาเกินสี่นาที และทำไม lightweight wallet ต้องโหลดลายเซ็นที่ตัวเองตรวจไม่ได้',
  ],
  [
    'อัปเกรด Script ด้วย OP_NOP และ soft fork',
    'OP_CHECKLOCKTIMEVERIFY ถูกเพิ่มเข้ามาโดยยืมไบต์ของ OP_NOP2 node เก่ากับ node ใหม่ยังเห็นตรงกันได้ยังไง OP_DROP มีไว้ทำไม และทำไมวิธีนี้ไปได้อีกไม่ไกล',
  ],
  [
    'segwit: ย้ายลายเซ็นออกจากธุรกรรม',
    'witness คืออะไร แอดเดรส bc1q ถอดเป็น version กับ witness program ยังไง จ่ายค่าเครื่องทำป๊อปคอร์นด้วย p2wpkh และ node ใหม่กับ node เก่าตรวจธุรกรรมนี้ต่างกันยังไง',
  ],
  [
    'witness commitment และ p2wsh',
    'บล็อกผูกตัวเองกับ witness ทุกอันผ่าน output OP_RETURN ใน coinbase แล้วกองการกุศลของ John, Ellen และ Faiza รับและจ่ายเงินแบบ pay-to-witness-script-hash',
  ],
  [
    'hash แบบใหม่ ประหยัดข้อมูล อัปเกรดง่าย และใช้กับวอลเล็ตเก่า',
    'intermediate hash ทำให้เวลาตรวจโตแบบเส้นตรง ลายเซ็นผูกกับจำนวนเงินจนหลอกวอลเล็ตออฟไลน์ไม่ได้ version byte เปิดทางอัปเกรด และ Nina จ่ายเข้าวอลเล็ต segwit ผ่านแอดเดรส p2sh',
  ],
  [
    'ขีดจำกัดของบล็อก block weight และทวนทั้งบท',
    'ทำไมบล็อกจำกัดที่ 1,000,000 ไบต์และ 20,000 signature operation segwit ขยายทั้งสองอย่างโดยไม่ต้อง hard fork ด้วยการนับ witness แบบลดราคา แล้วทวนทั้งบท',
  ],
]);
written(grokkingBitcoin, 'chapter-10-1/', { dateISO: '2026-12-03', readingMinutes: 3, videos: [] });
written(grokkingBitcoin, 'chapter-10-2/', { dateISO: '2026-12-03', readingMinutes: 3, videos: [] });
written(grokkingBitcoin, 'chapter-10-3/', { dateISO: '2026-12-03', readingMinutes: 3, videos: [] });
written(grokkingBitcoin, 'chapter-10-4/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-10-5/', { dateISO: '2026-12-03', readingMinutes: 3, videos: [] });
written(grokkingBitcoin, 'chapter-10-6/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-10-7/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });

// บทที่ 11 (Section 11.1-11.6) แตกห้าตอน: 11.1-11.1.1 fork คืออะไร, 11.1.2-11.1.4 hard fork กับ soft fork, 11.2-11.3.2 replay และการอัปเกรดยุคแรก, 11.3.3-11.3.5 BIP9 กับ segwit, 11.3.6-11.6 user-activated soft fork และปิดเล่ม
splitChapter(grokkingBitcoin, 11, [
  [
    'fork คืออะไร: ร้านมังสวิรัติกับ compact blocks',
    'ในเล่มนี้ fork แปลว่าเปลี่ยน consensus rule ร้านมังสวิรัติที่เปลี่ยนเมนูช่วยแยก soft fork กับ hard fork และทำไมข้อความ kill ไม่มีใครใช้ แต่ compact blocks ทุกคนอยากได้',
  ],
  [
    'hard fork กับ soft fork: ฝั่งไหนเสี่ยงโดนลบ',
    'ขยายบล็อกเป็น 8,000,000 WU แล้วบล็อกเชนแยก ใครชนะขึ้นกับ hashrate reorg ลบ branch ทั้งสายได้ยังไง Bitcoin Cash กันไว้ยังไง และทำไม soft fork เสี่ยงอีกฝั่ง',
  ],
  [
    'จ่ายซ้ำสองเชน และการอัปเกรดยุคแรก',
    'หลังบล็อกเชนแยก ธุรกรรมเดียวถูกเล่นซ้ำบนอีกเชนได้ replay protection กันยังไง แล้ว p2sh กับ BIP34 ให้นักขุดส่งสัญญาณผ่าน coinbase และ block version จนเปิดใช้ได้โดยไม่แยก',
  ],
  [
    'BIP9 และเส้นทางวุ่น ๆ ของ segwit',
    'block version 29 บิตส่งสัญญาณได้หลายเรื่องพร้อมกัน ห้าสถานะของ BIP9 csv ผ่านฉลุย แต่ segwit ค้างที่ 30% จน BIP148, segwit2x และ BIP91 เข้ามาเกี่ยว และบทเรียนว่า 5% ของ hashrate ขวางได้',
  ],
  [
    'user-activated soft fork: ผู้ใช้คือคนตั้งกติกา',
    'ผู้ใช้ 99% ไม่รับบล็อกใหญ่ นักขุดที่ดื้อได้รางวัลที่ไม่มีใครรับ จนต้องย้ายมาฝั่งผู้ใช้ ทวนทั้งบท และปิดเล่มว่าตารางคุกกี้ของ Lisa กลายเป็นอะไร',
  ],
]);
written(grokkingBitcoin, 'chapter-11-1/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(grokkingBitcoin, 'chapter-11-2/', { dateISO: '2026-12-03', readingMinutes: 3, videos: [] });
written(grokkingBitcoin, 'chapter-11-3/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-11-4/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [] });
written(grokkingBitcoin, 'chapter-11-5/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });

const bootstrappingMicroservices = chapterEpisodes('bootstrapping-microservices', BOOTSTRAPPING_MICROSERVICES_CHAPTERS);
// บทที่ 1 ยาวราว 17 นาที จึงแตกเป็นสองตอนที่หัวข้อ 1.9 (ไฟล์ chapter-1-1.astro, chapter-1-2.astro)
splitChapter(bootstrappingMicroservices, 1, [
  [
    'ทำไมต้องไมโครเซอร์วิส: คืออะไร ได้อะไร',
    'ไมโครเซอร์วิสคืออะไร ทำไมโมโนลิธที่โตแล้วถึงทำให้ทีมกลัวการ deploy และแยกเป็นชิ้นเล็กแล้วได้อะไรกลับมา',
  ],
  [
    'ทำไมต้องไมโครเซอร์วิส: ราคา เครื่องมือ และ FlixTube',
    'ไมโครเซอร์วิสต้องแลกกับอะไร เครื่องมือห้าตัวของเล่ม หลักการแบ่งเซอร์วิสให้ขนาดพอดี และแอป FlixTube ที่จะสร้างกันทั้งเล่ม',
  ],
]);
// ทั้งสองตอนยังเป็นร่าง: อ่านได้ในเครื่อง CI จึงตัดทิ้ง (1.1 มีวิดีโอในเครื่องแล้ว ยังไม่ขึ้น YouTube)
written(bootstrappingMicroservices, 'chapter-1-1/', {
  dateISO: '2026-11-28',
  readingMinutes: 10,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-1-1.mp4' }],
});
written(bootstrappingMicroservices, 'chapter-1-2/', {
  dateISO: '2026-11-28',
  readingMinutes: 7,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-1-2.mp4' }],
});

// บทที่ 2 แตกสามตอน: 2.1 p.26-36, 2.2 p.37-47, 2.3 p.47-56
splitChapter(bootstrappingMicroservices, 2, [
  [
    'ไมโครเซอร์วิสตัวแรก: เขียนทีละนิด ให้รันได้ตลอด',
    'เขียนรวดเดียวแล้วพัง จะหาบั๊กตรงไหน วิธีทำงานเป็นรอบเล็ก ๆ ที่เล่มใช้ทั้งเล่ม เหตุผลที่เลือก Node.js และเครื่องมือที่ต้องมี',
  ],
  [
    'ไมโครเซอร์วิสตัวแรก: จาก Hello ถึงเล่นวิดีโอ',
    'สร้างโปรเจกต์ Node.js ลง Express เปิดเซิร์ฟเวอร์ HTTP แล้วเติมทีละรอบจนวิดีโอเล่นในเบราว์เซอร์',
  ],
  [
    'ไมโครเซอร์วิสตัวแรก: ตั้งค่า เตรียมขึ้นจริง และ live reload',
    'รับค่าจาก environment variable แยกการรันตอนพัฒนากับ production และให้เซอร์วิสเริ่มใหม่เองเมื่อแก้โค้ด',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ
written(bootstrappingMicroservices, 'chapter-2-1/', {
  dateISO: '2026-11-30',
  readingMinutes: 11,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-2-1-1.mp4' }],
});
written(bootstrappingMicroservices, 'chapter-2-2/', {
  dateISO: '2026-11-30',
  readingMinutes: 10,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-2-2-1.mp4' }],
});
written(bootstrappingMicroservices, 'chapter-2-3/', {
  dateISO: '2026-12-01',
  readingMinutes: 8,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-2-3-1.mp4' }],
});

// บทที่ 3 แตกสี่ตอน: 3.1 p.57-64 (แนวคิด), 3.2 p.58, 64-69 (Dockerfile และ build), 3.3 p.69-73 (run, logs, exec, stop), 3.4 p.73-88 (ส่งขึ้น registry)
splitChapter(bootstrappingMicroservices, 3, [
  [
    'ห่อแล้วส่ง: คอนเทนเนอร์ อิมเมจ และ Docker',
    'คอนเทนเนอร์ต่างจากเครื่องเสมือนตรงไหน อิมเมจคืออะไรและทำไมแก้ไม่ได้ Docker ทำงานอะไรให้ และลงให้พร้อมใช้ยังไง',
  ],
  [
    'ห่อแล้วส่ง: เขียน Dockerfile แล้วห่อเป็นอิมเมจ',
    'เขียน Dockerfile ให้เซอร์วิสสตรีมวิดีโอทีละบรรทัด ห่อเป็นอิมเมจด้วย docker build แล้วอ่านชื่อเต็มกับขนาดของอิมเมจที่ได้',
  ],
  [
    'ห่อแล้วส่ง: รันอิมเมจเป็นคอนเทนเนอร์',
    'บูตอิมเมจด้วย docker run เปิด port ส่งค่า PORT ดู log เข้าไปดูข้างในด้วย docker exec แล้วหยุดและลบคอนเทนเนอร์',
  ],
  [
    'ห่อแล้วส่ง: ส่งอิมเมจขึ้น registry ส่วนตัว',
    'สร้าง registry ส่วนตัว login ติดชื่อด้วย docker tag ส่งขึ้นด้วย docker push แล้วลบของในเครื่องทิ้งเพื่อดึงกลับมารันจาก registry',
  ],
]);
// ร่าง 3.1 มีวิดีโอแล้ว ตอนที่เหลือยังไม่มี
written(bootstrappingMicroservices, 'chapter-3-1/', {
  dateISO: '2026-12-02',
  readingMinutes: 10,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-3-1.mp4', youtubeId: '0iaorjFpjgs' }],
});
written(bootstrappingMicroservices, 'chapter-3-2/', {
  dateISO: '2026-12-02',
  readingMinutes: 8,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-3-2.mp4', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-3-3/', {
  dateISO: '2026-12-02',
  readingMinutes: 7,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-3-3.mp4', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-3-4/', {
  dateISO: '2026-12-02',
  readingMinutes: 9,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-3-4.mp4', unchecked: true }],
});

// บทที่ 4 แตกสี่ตอน: 4.1 p.89-101 (Docker Compose), 4.2 p.101-117 (ที่เก็บไฟล์, ยังไม่ได้รัน), 4.3 p.117-124 (MongoDB), 4.4 p.124-128 (production, หนึ่งเซอร์วิสหนึ่งฐานข้อมูล, ทบทวน)
splitChapter(bootstrappingMicroservices, 4, [
  [
    'จัดการข้อมูล: รันหลายเซอร์วิสด้วย Docker Compose',
    'จดค่าทุกอย่างลงไฟล์ Compose ไฟล์เดียว บูตทั้งแอปด้วย up --build ดูด้วย ps แล้วเก็บกวาดด้วย down และทำไมใช้แค่ตอนพัฒนา',
  ],
  [
    'จัดการข้อมูล: เก็บวิดีโอบนคลาวด์ด้วยเซอร์วิสตัวที่สอง',
    'เปิดที่เก็บไฟล์บน Azure Storage เขียนเซอร์วิส video-storage ให้ video-streaming ส่งต่อคำขอ และทำไมไม่เก็บไฟล์ไว้ในคลัสเตอร์',
  ],
  [
    'จัดการข้อมูล: เพิ่มฐานข้อมูล MongoDB',
    'บูต MongoDB ด้วย Compose ให้ video-streaming หาวิดีโอด้วย id ใส่ข้อมูลทดสอบ แล้วลองดูว่าอะไรพังบ้างเมื่อรันจริง',
  ],
  [
    'จัดการข้อมูล: หนึ่งเซอร์วิส หนึ่งฐานข้อมูล',
    'ฐานข้อมูลบน production ควรอยู่ที่ไหน ทำไมแต่ละเซอร์วิสต้องมีฐานข้อมูลของตัวเอง และทบทวนคำสั่ง Compose ทั้งบท',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ (4.2-4.3 รันส่วนเก็บไฟล์กับ Azurite แทน Azure Storage แล้ว 2026-12-03)
written(bootstrappingMicroservices, 'chapter-4-1/', {
  dateISO: '2026-12-02',
  readingMinutes: 10,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-4-1.mp4', youtubeId: 'BMk7fsRQ6xk', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-4-2/', {
  dateISO: '2026-12-02',
  readingMinutes: 11,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-4-2.mp4', youtubeId: 'ShbsKl__db4', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-4-3/', {
  dateISO: '2026-12-02',
  readingMinutes: 9,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-4-3.mp4', youtubeId: 'GhjhRPydHvM', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-4-4/', {
  dateISO: '2026-12-02',
  readingMinutes: 5,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-4-4.mp4', youtubeId: 'jRmF_SFu-J4', unchecked: true }],
});

// บทที่ 5 แตกห้าตอน: 5.1 p.129-143 (live reload ทั้งแอป), 5.2 p.143-151 (ส่งตรงกับส่งอ้อม, HTTP POST), 5.3 p.151-158 (ตั้ง RabbitMQ), 5.4 p.158-164 (คิวกับ exchange), 5.5 p.164-168 (เลือกแบบ, ทบทวน)
splitChapter(bootstrappingMicroservices, 5, [
  [
    'ให้เซอร์วิสคุยกัน: live reload ทั้งแอป',
    'ทำไม live reload หายไปตอนย้ายเข้า Docker แยก Dockerfile ตอนพัฒนากับตอนขึ้นจริง แชร์โค้ดเข้าคอนเทนเนอร์ แล้วลองแก้และลองทำพังขณะแอปรันอยู่',
  ],
  [
    'ให้เซอร์วิสคุยกัน: ส่งตรงด้วย HTTP',
    'ส่งตรงกับส่งอ้อมต่างกันยังไง ส่งข้อความ viewed ด้วย HTTP POST ไปหาเซอร์วิส history และดูว่าข้อความหายไปไหนเมื่อผู้รับไม่อยู่',
  ],
  [
    'ให้เซอร์วิสคุยกัน: ตั้งตัวกลางด้วย RabbitMQ',
    'ทำไมเลือก RabbitMQ ส่งเข้าคิวกับดึงออกจากคิวต่างจาก HTTP ตรงไหน เปิดเซิร์ฟเวอร์กับ dashboard แล้วให้เซอร์วิสรอจน RabbitMQ พร้อม',
  ],
  [
    'ให้เซอร์วิสคุยกัน: คิวผู้รับเดียว กับ exchange ที่กระจายถึงทุกคน',
    'รับและส่งข้อความผ่านคิว ดูข้อความรอในคิวตอนผู้รับหยุด แล้วกระจายข้อความเดียวให้หลายเซอร์วิสด้วย exchange แบบ fanout',
  ],
  [
    'ให้เซอร์วิสคุยกัน: เลือกแบบให้ตรงงาน',
    'แอปที่ไม่มีผู้คุมกลางทำงานได้ยังไง เมื่อไรควรส่งตรง เมื่อไรควรส่งอ้อม และทบทวนทั้งบทก่อนขึ้น production',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ (รันด้วย video-storage ตัวแทน เพราะไม่มีอิมเมจ Azurite ดู ch05-run.md)
written(bootstrappingMicroservices, 'chapter-5-1/', {
  dateISO: '2026-12-02',
  readingMinutes: 10,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-5-1.mp4', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-5-2/', {
  dateISO: '2026-12-02',
  readingMinutes: 8,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-5-2.mp4', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-5-3/', {
  dateISO: '2026-12-02',
  readingMinutes: 7,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-5-3.mp4', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-5-4/', {
  dateISO: '2026-12-02',
  readingMinutes: 8,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-5-4.mp4', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-5-5/', {
  dateISO: '2026-12-02',
  readingMinutes: 5,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-5-5.mp4', youtubeId: 'HfqjccR5tGw', unchecked: true }],
});

// บทที่ 6 แตกห้าตอน: 6.1 p.169-176 (ทำไม Kubernetes, โหนด พ็อด Deployment Service), 6.2 p.176-184 (Kubernetes ในเครื่อง, deploy.yaml, context), 6.3 p.184-187 (apply, ทดสอบ, ลบ, ทำไมไม่ใช้ตอนพัฒนา), 6.4 p.187-193 (คลัสเตอร์บนอาชัวร์, อาชัวร์ CLI), 6.5 p.193-202 (registry, ขึ้นจริง, ทบทวน)
splitChapter(bootstrappingMicroservices, 6, [
  [
    'ทางสู่ production: ทำไม Kubernetes และศัพท์สี่คำ',
    'ทำไมควรขึ้น production ตั้งแต่แอปยังเล็ก ทำไมเลือก Kubernetes และโหนด พ็อด Deployment กับ Service คืออะไร',
  ],
  [
    'ทางสู่ production: เปิด Kubernetes ในเครื่องแล้วเขียน deploy.yaml',
    'เปิด Kubernetes ใน Docker Desktop เช็ก kubectl build อิมเมจโดยไม่ต้องใช้ registry อ่าน deploy.yaml ทีละท่อน และต่อ kubectl ให้ถูกคลัสเตอร์',
  ],
  [
    'ทางสู่ production: deploy ทดสอบ แล้วลบ',
    'ส่งไฟล์ให้คลัสเตอร์ด้วย kubectl apply ดูพ็อด Deployment กับ Service เปิดวิดีโอ ลบทิ้ง และทำไม Davis ไม่ใช้ Kubernetes ในเครื่องตอนพัฒนา',
  ],
  [
    'ทางสู่ production: เช่าคลัสเตอร์บนอาชัวร์',
    'คลิกสร้างคลัสเตอร์ AKS ในหน้าเว็บอาชัวร์ ลงและ login อาชัวร์ CLI เลือก subscription แล้วต่อ kubectl เข้าคลัสเตอร์บนคลาวด์',
  ],
  [
    'ทางสู่ production: ขึ้นคลัสเตอร์จริงผ่าน registry',
    'push อิมเมจขึ้น registry ผูก registry กับคลัสเตอร์ ไฟล์ deploy ฉบับขึ้นจริงต่างตรงไหน หาที่อยู่ IP แล้วเก็บกวาดให้ไม่เสียเงิน',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ ยังไม่ได้รัน Kubernetes และอาชัวร์ เล่าตามเล่ม เช็กกับเอกสารทางการ (ดู ch06-web-check.md)
written(bootstrappingMicroservices, 'chapter-6-1/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-6-1.mp4', youtubeId: 'jEDcwytywvA', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-6-2/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-6-2.mp4', youtubeId: '-KdkLXr3AuU', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-6-3/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-6-3.mp4', youtubeId: 'aIYC10H_A9I', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-6-4/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-6-4.mp4', youtubeId: 'BfNjCAb4xJ0', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-6-5/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-6-5.mp4', youtubeId: 'sPtx8L-IFEU', unchecked: true }] });

// บทที่ 7 แตกห้าตอน: 7.1 p.203-209 (โค้ดแทนการคลิก, เลือกรุ่น Kubernetes, HCL กับ provider, ลง Terraform), 7.2 p.210-215 (resource group, ล็อกรุ่น provider, init, apply), 7.3 p.215-219 (state, destroy), 7.4 p.220-225 (registry, output, ค่า sensitive, ตัวแปร), 7.5 p.225-231 (คลัสเตอร์, AcrPull, ลอง deploy, ทบทวน)
splitChapter(bootstrappingMicroservices, 7, [
  [
    'โครงสร้างพื้นฐานเป็นโค้ด: Terraform คืออะไร',
    'ทำไมเขียนโค้ดสร้างของบนคลาวด์แทนการคลิก เลือกรุ่น Kubernetes ที่อาชัวร์ยังมี ภาษา HCL กับ provider และหน้าตาโปรเจกต์ Terraform',
  ],
  [
    'โครงสร้างพื้นฐานเป็นโค้ด: resource group ในสามบรรทัด',
    'เขียนไฟล์ .tf แรก ล็อกรุ่นของ provider ให้ terraform init โหลดของ แล้วอ่านแผนของ terraform apply ก่อนพิมพ์ yes',
  ],
  [
    'โครงสร้างพื้นฐานเป็นโค้ด: state และการลบแล้วสร้างใหม่',
    'เปิดดู terraform.tfstate ทำไม Terraform ต้องจดเองว่าสร้างอะไรไว้ แล้วลองลบทั้งหมดด้วย destroy และสร้างกลับด้วย apply',
  ],
  [
    'โครงสร้างพื้นฐานเป็นโค้ด: registry ค่าลับ และตัวแปร',
    'สร้าง registry ด้วยโค้ด ให้ Terraform เรียงลำดับเอง ดูว่ารหัสผ่านที่ซ่อนด้วย sensitive ยังไปโผล่ที่ไหน และย้ายค่าซ้ำไปเป็นตัวแปร',
  ],
  [
    'โครงสร้างพื้นฐานเป็นโค้ด: คลัสเตอร์จากโค้ด แล้วลองขึ้น',
    'สร้างคลัสเตอร์ AKS กับสิทธิ์ดึงอิมเมจด้วย Terraform ลอง deploy เซอร์วิสหนึ่งตัว ลบทั้งหมดเมื่อเลิกใช้ และทบทวนคำสั่ง',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ ยังไม่ได้รัน Terraform และอาชัวร์ เล่าตามเล่ม เช็กกับเอกสารทางการ (ดู ch07-web-check.md)
written(bootstrappingMicroservices, 'chapter-7-1/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-7-1.mp4', youtubeId: 'c11K6v-8NWc', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-7-2/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-7-2.mp4', youtubeId: 'gavoZnP75QE', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-7-3/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-7-3.mp4', youtubeId: '414UezciuXM', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-7-4/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-7-4.mp4', youtubeId: 'LlvJY03a9Ic', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-7-5/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-7-5.mp4', youtubeId: 'bYuOg_C4W0Q', unchecked: true }] });

// บทที่ 8 แตกสี่ตอน: 8.1 p.232-239 (repo สามตัว, fork, CI, CD, delivery กับ deployment, ทำไมต้องอัตโนมัติ), 8.2 p.239-247 (GitHub Actions, workflow/job/step/runner, example-1), 8.3 p.247-255 (CI ของ example-2, envsubst, สคริปต์ build/push/deploy), 8.4 p.255-265 (workflow ที่ deploy, kubeconfig, secrets, github.sha, เมื่อล้ม, ทบทวน)
splitChapter(bootstrappingMicroservices, 8, [
  [
    'deploy อัตโนมัติ: CI, CD และทำไมต้องทำ',
    'fork โค้ดสาม repo ของบท CI เตือนตั้งแต่โค้ดเพิ่งพัง CD คือ CI ที่ deploy ต่อให้ delivery กับ deployment ต่างกันตรงไหน และทำไมไมโครเซอร์วิสขาดการ deploy อัตโนมัติไม่ได้',
  ],
  [
    'deploy อัตโนมัติ: workflow แรกบน GitHub Actions',
    'workflow, job, step และ runner คืออะไร อ่าน hello-world.yaml ทีละท่อน push แล้วไปดูผลที่แท็บ Actions กดรันเองด้วยปุ่ม และทำไมสคริปต์ต้องมีสิทธิ์ executable ใน Git',
  ],
  [
    'deploy อัตโนมัติ: รันเทสต์ทุก push และสคริปต์ deploy',
    'CI สองคำสั่ง npm ci กับ npm test เว้นช่องใน deploy.yaml ให้ envsubst เติม แล้วลองสคริปต์ build, push และ deploy บนเครื่องตัวเองก่อนให้เครื่องทำ',
  ],
  [
    'deploy อัตโนมัติ: ให้ GitHub Actions ขึ้น Kubernetes เอง',
    'workflow ที่ deploy ส่งไฟล์ kubeconfig ผ่าน Base64 เก็บรหัสผ่านใน GitHub secrets ใช้ github.sha เป็นเลขรุ่น หาสาเหตุเมื่อรอบแรกล้ม และทำไมไม่ควร deploy จาก main ตรง ๆ',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ ยังไม่ได้รัน GitHub Actions อาชัวร์ และ Kubernetes เล่าตามเล่ม เช็กกับเอกสารทางการ (ดู ch08-web-check.md)
written(bootstrappingMicroservices, 'chapter-8-1/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-8-1.mp4', youtubeId: 'fABBQyvQ5OI', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-8-2/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-8-2.mp4', youtubeId: 'akqrsrSe2us', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-8-3/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-8-3.mp4', youtubeId: '7GLa0FTPUXY', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-8-4/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-8-4.mp4', unchecked: true }] });

// บทที่ 9 แตกหกตอน (เขียนล่วงหน้าก่อนบทที่ 6-8): 9.1 p.266-270 (ทำไม สามระดับ พีระมิด), 9.2 p.270-280 (Jest), 9.3 p.280-286 (unit test), 9.4 p.286-292 (integration test), 9.5 p.292-297 (end-to-end: Playwright กับ fixture API), 9.6 p.297-305 (เขียนและรัน end-to-end, pipeline, ทบทวน)
splitChapter(bootstrappingMicroservices, 9, [
  [
    'เทสต์อัตโนมัติ: ทำไม และมีกี่แบบ',
    'เมื่อไรการทดสอบด้วยมือเริ่มไม่พอ unit test, integration test และ end-to-end test ต่างกันยังไง และพีระมิดบอกว่าควรมีแต่ละแบบเท่าไร',
  ],
  [
    'เทสต์อัตโนมัติ: เทสต์แรกกับ Jest',
    'ตั้ง Jest เขียนเทสต์แรก ทำให้พังเองเพื่ออ่านผล ให้เทสต์รันใหม่เองทุกครั้งที่แก้ เรียกผ่าน npm test และใช้ mock แทนสิ่งที่โค้ดพึ่ง',
  ],
  [
    'เทสต์อัตโนมัติ: unit test ของเซอร์วิส',
    'เทสต์ route ของเซอร์วิส metadata โดยไม่มีเซิร์ฟเวอร์และฐานข้อมูลจริง ด้วย jest.fn กับ jest.doMock และปรับโค้ดให้เทสต์ได้',
  ],
  [
    'เทสต์อัตโนมัติ: integration test กับฐานข้อมูลจริง',
    'เปิดเซอร์วิสจริงกับ MongoDB จริง โหลด database fixture ยิง HTTP ด้วย Axios และเจอว่า listing ในเล่มขาด port',
  ],
  [
    'เทสต์อัตโนมัติ: เตรียม end-to-end test',
    'ทำไมต้องเทสต์จากหน้าเว็บ ทำไมเลือก Playwright ติดตั้งยังไง และโหลดข้อมูลทดสอบผ่าน REST API อีกตัวที่ห้ามขึ้น production',
  ],
  [
    'เทสต์อัตโนมัติ: รัน end-to-end test และเข้า pipeline',
    'เขียนเทสต์ที่เปิดหน้าแรกของ FlixTube รันแล้วทำหน้าเว็บพังดู ควรมีเทสต์แต่ละแบบเท่าไร และ npm test ไปเป็นด่านก่อน deploy ยังไง',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ (โค้ดพิมพ์ตาม listing ส่วนที่เล่มไม่พิมพ์เขียนเอง ดู ch09-run.md)
written(bootstrappingMicroservices, 'chapter-9-1/', {
  dateISO: '2026-12-03',
  readingMinutes: 7,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-9-1.mp4', youtubeId: '8Ie3DoxaiOA', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-9-2/', {
  dateISO: '2026-12-03',
  readingMinutes: 8,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-9-2.mp4', youtubeId: 'eKomwL9d-2g', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-9-3/', {
  dateISO: '2026-12-03',
  readingMinutes: 6,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-9-3.mp4', youtubeId: 'qjH0dRhHU3c', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-9-4/', {
  dateISO: '2026-12-03',
  readingMinutes: 6,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-9-4.mp4', youtubeId: 'GuZ3fGnsi60', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-9-5/', {
  dateISO: '2026-12-03',
  readingMinutes: 6,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-9-5.mp4', youtubeId: 'lWqEaEhL6H0', unchecked: true }],
});
written(bootstrappingMicroservices, 'chapter-9-6/', {
  dateISO: '2026-12-03',
  readingMinutes: 7,
  videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-9-6.mp4', unchecked: true }],
});

// บทที่ 10 แตกห้าตอน: 10.1 p.306-312 (ไม่มีเครื่องมือใหม่, เซอร์วิสทั้งเจ็ด, monorepo), 10.2 p.312-317 (เปิดเซอร์วิสเดี่ยวและทั้งแอป, Jest, Playwright), 10.3 p.317-323 (fixture, mock-storage, gateway), 10.4 p.324-332 (หน้าเว็บ, เส้นทางสตรีมและอัปโหลด), 10.5 p.332-343 (Kubernetes บนเครื่อง, ขึ้นจริงด้วยมือ, pipeline แยกตามเซอร์วิส, อนาคต)
splitChapter(bootstrappingMicroservices, 10, [
  [
    'ส่ง FlixTube ขึ้นจริง: ทั้งแอปหน้าตาเป็นยังไง',
    'บทนี้ไม่มีเครื่องมือใหม่ เซอร์วิสทั้งเจ็ดของ FlixTube ทำอะไร เซอร์วิสทุกตัวจัดไฟล์เหมือนกัน และทำไมทั้งหมดอยู่ใน monorepo เดียวแต่ยัง deploy แยกกันได้',
  ],
  [
    'ส่ง FlixTube ขึ้นจริง: รันและเทสต์ทั้งแอปบนเครื่อง',
    'เปิดเซอร์วิสตัวเดียวแล้วเจอว่าขาดอะไร เปิดทั้งแอปด้วย Docker Compose คำสั่งเดียว รัน Jest กับ Playwright และทำไม npm test คำเดียวเรียกคนละเครื่องมือ',
  ],
  [
    'ส่ง FlixTube ขึ้นจริง: fixture, mock-storage และ gateway',
    'fixture ใช้ได้มากกว่าเทสต์ เปลี่ยน azure-storage ทั้งตัวเป็น mock-storage ให้แอปอยู่บนเครื่องเดียว และ gateway ประตูเดียวของแอปกับแบบแผน backends for frontends',
  ],
  [
    'ส่ง FlixTube ขึ้นจริง: หน้าเว็บ ดูวิดีโอ และอัปโหลด',
    'หน้าเว็บแบบ MPA ประกอบที่ gateway ด้วย Handlebars ตามวิดีโอจากคลาวด์ผ่านสามเซอร์วิสถึงจอ และตามไฟล์ที่อัปโหลดย้อนทางกลับไปถึงคลาวด์',
  ],
  [
    'ส่ง FlixTube ขึ้นจริง: จาก Kubernetes บนเครื่องถึง pipeline',
    'ซ้อม deploy บน Kubernetes ในเครื่อง ขึ้นคลัสเตอร์บนอาชัวร์ด้วยมือ แล้วให้ GitHub Actions deploy ทีละเซอร์วิสด้วย paths ใน monorepo และ FlixTube จะโตไปทางไหน',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ ยังไม่ได้รันโค้ดของบทนี้ (Compose, Jest, Playwright, Kubernetes, อาชัวร์, GitHub Actions) เล่าตามเล่ม เช็กกับเอกสารทางการ (ดู ch10-web-check.md)
written(bootstrappingMicroservices, 'chapter-10-1/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-10-1.mp4', youtubeId: 'rbsjEK0J2W4', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-10-2/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-10-2.mp4', youtubeId: 'gAX8B0PXlws', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-10-3/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-10-3.mp4', youtubeId: '8yGYSEi7a70', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-10-4/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-10-4.mp4', youtubeId: 'Be4-P921kFI', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-10-5/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-10-5.mp4', youtubeId: 'trrNFlc2ueU', unchecked: true }] });

// บทที่ 11 แตกห้าตอน: 11.1 p.344-352 (เซอร์วิสที่แข็งแรง, log ตอนพัฒนา, error ที่ไม่ได้คาด, log ของ Compose), 11.2 p.352-358 (kubectl logs, Stern, dashboard, รวม log, เครื่องมือองค์กร, observability), 11.3 p.358-361 (readiness กับ liveness probe), 11.4 p.361-370 (หาบั๊กเจ็ดขั้น, หาบั๊กบน production), 11.5 p.370-380 (ตั้งรับ, ปกป้องข้อมูล, replica, กั้นความเสียหาย, timeout, retry, job queue, circuit breaker)
splitChapter(bootstrappingMicroservices, 11, [
  [
    'เซอร์วิสที่แข็งแรง: log และ error ที่ไม่ได้คาด',
    'เซอร์วิสที่แข็งแรงต้องมีอะไร ควร log อะไรและไม่ควร log อะไร error ที่ไม่มีใครจับควรให้ล้มแล้วเริ่มใหม่หรือเดินต่อ และเก็บ log ของทั้งแอปลงไฟล์ด้วย tee',
  ],
  [
    'เซอร์วิสที่แข็งแรง: ดู log บนคลัสเตอร์ และ observability',
    'ดึง log ของพ็อดด้วย kubectl กับ Stern dashboard ที่วันนี้ถูกเก็บเข้ากรุ ชุดเครื่องมือเฝ้าดูระดับองค์กร และ trace ที่บอกว่าเซอร์วิสไหนเป็นต้นเหตุ',
  ],
  [
    'เซอร์วิสที่แข็งแรง: readiness กับ liveness probe',
    'ให้ Kubernetes ถามเซอร์วิสว่าพร้อมหรือยังและยังดีอยู่ไหม probe สองแบบให้ผลต่างกันยังไง และทำไมเอกสารวันนี้เตือนไม่ให้ผูก liveness กับ RabbitMQ',
  ],
  [
    'เซอร์วิสที่แข็งแรง: หาบั๊กเจ็ดขั้น และหาบน production',
    'triage เก็บหลักฐาน ให้ลูกค้าใช้ได้ก่อน ทำให้เกิดซ้ำ บีบวงด้วยการผ่าครึ่ง แล้วไล่ปัญหาบนคลัสเตอร์ด้วย logs --previous, describe, exec และ port-forward',
  ],
  [
    'เซอร์วิสที่แข็งแรง: ทนทานและฟื้นตัวได้',
    'โค้ดและเทสต์แบบตั้งรับ ปกป้องข้อมูลต้นทาง สามสำเนาด้วย replicas กั้นความเสียหายที่ gateway timeout retry job queue และ circuit breaker',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ ยังไม่ได้รันโค้ดของบทนี้ (Compose, Kubernetes, Axios, retry) เล่าตามเล่ม เช็กกับเอกสารทางการ (ดู ch11-web-check.md)
written(bootstrappingMicroservices, 'chapter-11-1/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-11-1.mp4', youtubeId: 'XeGhokyFKE0', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-11-2/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-11-2.mp4', youtubeId: '0vnQDyLGmNc', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-11-3/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-11-3.mp4', youtubeId: '-DhpZeQFmus', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-11-4/', { dateISO: '2026-12-03', readingMinutes: 10, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-11-4.mp4', youtubeId: 'tIDsaA9fzN8', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-11-5/', { dateISO: '2026-12-03', readingMinutes: 10, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-11-5.mp4', unchecked: true }] });

// บทที่ 12 แตกหกตอน (ตอนสุดท้ายของเล่ม): 12.1 p.381-389 (หลายทีม, repo แยก, meta-repo), 12.2 p.389-394 (หลาย environment, branch ละชุด, repo config), 12.3 p.394-403 (ขยายคลัสเตอร์ เซอร์วิส ฐานข้อมูล, อย่ารีบขยาย), 12.4 p.403-410 (rolling update, blue-green, ความปลอดภัยพื้นฐาน), 12.5 p.410-416 (แยกโมโนลิธ, สเปกตรัม, แบบผสม), 12.6 p.417-421 (งบน้อย, ปิดเล่ม)
splitChapter(bootstrappingMicroservices, 12, [
  [
    'เส้นทางสู่การขยาย: หลายทีม หลาย repo และ meta-repo',
    'สูตร repo เดียวทีมเดียวติดขัดตรงไหนเมื่อทีมโต แบ่งทีมตามเซอร์วิส อยู่กับ monorepo จนเจ็บจริงค่อยแยก repo แล้วรวมกลับด้วย meta-repo',
  ],
  [
    'เส้นทางสู่การขยาย: development, test, production',
    'กั้นโค้ดที่ยังไม่พร้อมด้วยสามชุด ใช้ Terraform ชุดเดียวสร้างทุกชุดด้วยตัวแปร environment ให้ branch ละชุดเป็นตัวสั่ง deploy และเมื่อไรควรแยก config ของทั้งแอปไว้อีก repo',
  ],
  [
    'เส้นทางสู่การขยาย: ขยายคลัสเตอร์ เซอร์วิส และฐานข้อมูล',
    'เครื่องใหญ่ขึ้นหรือเครื่องมากขึ้น เพิ่มสำเนาเซอร์วิส ให้ขยายเองอัตโนมัติ (พร้อมสิ่งที่เอกสารวันนี้เปลี่ยนไป) ขยายฐานข้อมูล และทำไมไม่ควรรีบขยาย',
  ],
  [
    'เส้นทางสู่การขยาย: เปลี่ยนแบบไม่ล่ม และความปลอดภัยพื้นฐาน',
    'ประตูก่อนถึง production, rolling update ที่เปลี่ยนทีละสำเนา, blue-green ที่สลับด้วย DNS, ไว้ใจกันภายในหรือ zero trust และค่าลับเก็บที่ไหน',
  ],
  [
    'เส้นทางสู่การขยาย: แยกโมโนลิธ และไม่ต้องไปให้สุดทาง',
    'แยกโมโนลิธเดิมทีละชิ้นโดยแอปยังใช้ได้ตลอด เตรียมอะไรก่อน แยกตรงไหนก่อน แล้วทำไม Davis บอกว่าไม่มีโมโนลิธปะทะไมโครเซอร์วิส และเลือกแบบผสมเป็นทางตั้งต้น',
  ],
  [
    'เส้นทางสู่การขยาย: งบน้อยก็เริ่มได้ และปิดเล่ม',
    'ทางลัดทั้งเล่มสำหรับทีมเล็กงบน้อยในตารางเดียว มองย้อนเส้นทางจากเซอร์วิสตัวเดียวถึง Kubernetes บนคลาวด์ หนังสืออ่านต่อ และทั้งบทในตารางเดียว',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ ยังไม่ได้รันส่วนที่มีโค้ดของบทนี้ (Terraform, GitHub Actions, Kubernetes, git filter-branch, meta) เล่าตามเล่ม เช็กกับเอกสารทางการ (ดู ch12-web-check.md)
written(bootstrappingMicroservices, 'chapter-12-1/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-12-1.mp4', youtubeId: 'sUhzWXOyOsA', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-12-2/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-12-2.mp4', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-12-3/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-12-3.mp4', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-12-4/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-12-4.mp4', youtubeId: 'OAiOONI9Tck', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-12-5/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-12-5.mp4', youtubeId: 'k8xXhF5A2iw', unchecked: true }] });
written(bootstrappingMicroservices, 'chapter-12-6/', { dateISO: '2026-12-03', readingMinutes: 4, videos: [{ local: 'reads-video/bootstrapping-microservices/chapter-12-6.mp4', youtubeId: 'nC-n2ZiedZw', unchecked: true }] });

const akkaInAction = chapterEpisodes('akka-in-action', AKKA_IN_ACTION_CHAPTERS);
// บทที่ 1 (p.1-26) แตกห้าตอน: 1.1-1.3 ปัญหาและโจทย์, 1.4 ทางเดิม, 1.5 ทางของ Akka, 1.6 สี่อย่างที่แอคเตอร์ทำได้, 1.7 ข้างในของ Akka + โค้ดที่รันจริง
// (แยกตามเกณฑ์ไม่เกินราวสิบนาทีต่อตอน)
splitChapter(akkaInAction, 1, [
  [
    'ข้าวฟรีหมดแล้ว: ทำไมโลกต้องมีแอคเตอร์',
    'ยุคที่รอ CPU เร็วขึ้นจบไปแล้ว ขยายขึ้นกับขยายออกต่างกันยังไง ทำไม thread กับ RPC ถึงไม่พอ แอคเตอร์หน้าตาเป็นยังไง และแอปแชตที่บทนี้ใช้เป็นโจทย์',
  ],
  [
    'แอปแชตแบบเดิม ขยายทีไรรื้อทุกที',
    'สร้างแอปแชตด้วยวิธีที่คุ้นมือ ย้ายทุกอย่างลงฐานข้อมูล ถามซ้ำเพื่อแจ้งเตือน เรียกบริการข้างนอกแล้วค้าง จนแอปเดียวมีวิธีเขียนโปรแกรมสี่แบบ',
  ],
  [
    'แอปแชตเดิม เขียนใหม่ด้วยแอคเตอร์',
    'แก้โจทย์เดิมด้วยแอคเตอร์: เก็บเหตุการณ์ลง journal แบ่งบทสนทนาเป็น shard ส่งเหตุการณ์ไปหาแทนการถามซ้ำ และให้ส่วนที่พังไม่ลากส่วนอื่นลงไปด้วย',
  ],
  [
    'แอคเตอร์ทำได้สี่อย่าง',
    'concurrency กับ parallelism ต่างกันยังไง ทำไมต้องไม่รอกัน และสี่อย่างที่แอคเตอร์ทำได้: ส่ง สร้าง สลับพฤติกรรม และดูแลลูก',
  ],
  [
    'ข้างในของ Akka: จาก ActorSystem ถึง dispatcher',
    'ActorSystem, ActorRef, mailbox, dispatcher และการส่งข้อความข้ามเครื่องโดยโค้ดไม่เปลี่ยน ปิดท้ายด้วยแอปแชตจิ๋วที่รันจริง',
  ],
]);
// ร่าง วิดีโอยังไม่มีใครตรวจ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz) หาร 1050
written(akkaInAction, 'chapter-1-1/', { dateISO: '2026-12-02', readingMinutes: 9, videos: [{ local: 'reads-video/akka-in-action/chapter-1-1.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-1-2/', { dateISO: '2026-12-02', readingMinutes: 7, videos: [{ local: 'reads-video/akka-in-action/chapter-1-2.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-1-3/', { dateISO: '2026-12-02', readingMinutes: 7, videos: [{ local: 'reads-video/akka-in-action/chapter-1-3.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-1-4/', { dateISO: '2026-12-02', readingMinutes: 7, videos: [{ local: 'reads-video/akka-in-action/chapter-1-4.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-1-5/', { dateISO: '2026-12-02', readingMinutes: 5, videos: [{ local: 'reads-video/akka-in-action/chapter-1-5.mp4', unchecked: true }] });

// บทที่ 2 (p.27-43) แตกสามตอน: 2.1-2.2 แอคเตอร์ตัวแรก, 2.3 สถานะเป็นค่า, 2.4-2.5 สถานะเป็นพฤติกรรม ตั้งเวลา และสรุปบท
// โค้ดทุกตอนรันจริงบน Akka 2.6.20 และ Pekko 1.7.1
splitChapter(akkaInAction, 2, [
  [
    'เขียนแอคเตอร์ตัวแรก: กระเป๋าที่พิมพ์ยอดได้',
    'ประกาศ protocol สร้าง ActorSystem ส่งข้อความด้วย ! รับด้วย Behaviors.receive ปิดระบบให้เรียบร้อย แล้วรันจริงด้วย sbt พร้อมดูว่าคอมไพเลอร์จับข้อความผิดชนิดยังไง',
  ],
  [
    'กระเป๋าที่จำยอดได้: ส่งยอดต่อไปกับพฤติกรรมถัดไป',
    'โพรโทคอลแบบ sealed trait ส่งยอดใหม่ไปกับพฤติกรรมถัดไปแทนการแก้ตัวแปร หยุดแอคเตอร์ด้วย Behaviors.stopped และข้อความที่ตกไปที่ deadLetters',
  ],
  [
    'กระเป๋าเปิดปิดได้และตั้งเวลาเปิดเอง',
    'เก็บสถานะด้วยพฤติกรรมหลายแบบจนเป็น state machine ข้อความ private ของแอคเตอร์ และตั้งเวลาส่งข้อความหาตัวเองด้วย Behaviors.withTimers',
  ],
]);
// ร่าง วิดีโอยังไม่มีใครตรวจ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz) หาร 1050
written(akkaInAction, 'chapter-2-1/', { dateISO: '2026-12-02', readingMinutes: 8, videos: [{ local: 'reads-video/akka-in-action/chapter-2-1.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-2-2/', { dateISO: '2026-12-02', readingMinutes: 5, videos: [{ local: 'reads-video/akka-in-action/chapter-2-2.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-2-3/', { dateISO: '2026-12-02', readingMinutes: 6, videos: [{ local: 'reads-video/akka-in-action/chapter-2-3.mp4', unchecked: true }] });

// บทที่ 3 (p.44-64) แตกสี่ตอน: 3.1-3.1.2 ต้นไม้กับ spawn, 3.1.3-3.1.8 adapter, 3.2-3.2.5 ask, 3.2.6-3.3 signature ของ ask กับ currying
splitChapter(akkaInAction, 3, [
  [
    'แอคเตอร์สร้างแอคเตอร์: ต้นไม้พ่อแม่ลูก',
    'ทำไมแอคเตอร์ตัวเดียวไม่พอ แอคเตอร์เรียงเป็นต้นไม้พ่อแม่ลูกยังไง แล้วสร้างลูกด้วย context.spawn ใน Behaviors.setup ผ่านแอปแยกคำของเล่มที่รันจริง',
  ],
  [
    'ตอบกลับคนละภาษา: message adapter',
    'worker ตอบกลับด้วย protocol ของตัวเอง manager จึงต้องมี adapter คอยห่อคำตอบใหม่ รู้จัก replyTo กับ protocol ที่มีทั้ง Command และ Response แล้วรันทั้งบน Akka และ Pekko',
  ],
  [
    'ถามแล้วรอ: ask, timeout และ dead letters',
    'ส่งข้อความแล้วรอคำตอบภายในเวลาที่ตั้งไว้ด้วย ask ได้ Success หรือ Failure คำตอบที่มาช้าไปตกที่ dead letters เพราะอะไร และ implicit ของ Scala ทำงานยังไงตรงนี้',
  ],
  [
    'ถามพร้อมแนบของ: อ่าน ask ให้ออก',
    'อยากส่งข้อมูลไปกับคำถาม แต่ Akka เติมให้แค่ replyTo อ่านสองช่องสำคัญใน signature ของ ask ดูว่า Worker.Parse กลายเป็นฟังก์ชันได้ยังไง แล้วใช้ currying แก้ปัญหา',
  ],
]);
written(akkaInAction, 'chapter-3-1/', { dateISO: '2026-12-02', readingMinutes: 5, videos: [{ local: 'reads-video/akka-in-action/chapter-3-1.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-3-2/', { dateISO: '2026-12-02', readingMinutes: 5, videos: [{ local: 'reads-video/akka-in-action/chapter-3-2.mp4' }] });
written(akkaInAction, 'chapter-3-3/', { dateISO: '2026-12-02', readingMinutes: 7, videos: [{ local: 'reads-video/akka-in-action/chapter-3-3.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-3-4/', { dateISO: '2026-12-02', readingMinutes: 5, videos: [{ local: 'reads-video/akka-in-action/chapter-3-4.mp4', unchecked: true }] });

// บทที่ 4 (p.65-81) แตกสามตอน: เปิดบท-4.2 เทสต์แบบ sync, 4.3-4.3.2 เทสต์แบบ async กับ probe/monitor/fishing, 4.3.3-Summary log
// โค้ดทุกตอนรันจริงบน Akka 2.6.20 และ Pekko 1.7.1 (ฝั่ง Pekko ใช้ Scala 2.13.18 เพราะชุดเทสต์บังคับ)
splitChapter(akkaInAction, 4, [
  [
    'เทสต์แอคเตอร์ในโลกจำลอง: BehaviorTestKit',
    'เทสต์แอคเตอร์ยากตรงไหน ชุดเครื่องมือแบบ sync กับ async ต่างกันยังไง แล้วใช้ BehaviorTestKit ตรวจ effect ข้อความที่ส่งต่อ และ log ของแอคเตอร์ตัวเดียว รันจริงทั้งบน Akka และ Pekko',
  ],
  [
    'เทสต์ใน ActorSystem ตัวจริง: probe, monitor และการตกปลา',
    'ย้ายไปเทสต์ใน ActorSystem จริงด้วย ActorTestKit ใช้ TestProbe รับข้อความ ห่อแอคเตอร์ด้วย monitor ให้ probe เห็นทุกข้อความ แล้วตกปลาหา Resume จาก counter ที่หยุดหนึ่งวินาที',
  ],
  [
    'เทสต์ log และปิดเสียง log ตอนเทสต์ผ่าน',
    'ดัก log ระหว่างรันด้วย LoggingTestKit จับข้อความที่ตกไปที่ dead letters ด้วย regex แล้วตั้ง logback ให้เงียบตอนเทสต์ผ่านและเท log ออกมาเมื่อเทสต์ตก',
  ],
]);
written(akkaInAction, 'chapter-4-1/', { dateISO: '2026-12-02', readingMinutes: 8, videos: [{ local: 'reads-video/akka-in-action/chapter-4-1.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-4-2/', { dateISO: '2026-12-02', readingMinutes: 6, videos: [{ local: 'reads-video/akka-in-action/chapter-4-2.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-4-3/', { dateISO: '2026-12-02', readingMinutes: 6, videos: [{ local: 'reads-video/akka-in-action/chapter-4-3.mp4', unchecked: true }] });

// บทที่ 5 (p.82-107) แตกห้าตอน: เปิดบท-5.1.2 ทำไมต้องปล่อยให้พัง, 5.2-5.3.3 สัญญาณกับสามกลยุทธ์, 5.3.3-5.3.4 backoff กับการผสมกลยุทธ์, 5.4 watching, 5.5-Summary ออกแบบแอป log
// โค้ดทุกตอนรันจริงบน Akka 2.6.20 และ Pekko 1.7.1 (5.1 มีแต่ pseudocode)
splitChapter(akkaInAction, 5, [
  [
    'ปล่อยให้พัง: ทำไม try/catch ถึงกู้ระบบไม่ได้',
    'ระบบที่ไม่เคยพังไม่มีจริง แปดอย่างที่อยากได้เมื่อมีของพัง ทำไม object กับ exception ธรรมดาทำไม่ได้ และแอคเตอร์ที่ถูกห่อด้วย supervisor แก้โจทย์เดียวกันยังไง',
  ],
  [
    'resume, stop, restart: สามทางเมื่อแอคเตอร์ล้ม',
    'สัญญาณ PostStop กับ PreRestart ห่อแอคเตอร์ด้วย Behaviors.supervise แล้วลองทั้งสามกลยุทธ์กับข้อความชุดเดียวกัน ดูว่าสถานะ ข้อความที่ทำให้ล้ม และลูกของมันไปจบที่ไหน',
  ],
  [
    'restart แบบเว้นระยะ และผสมหลายกลยุทธ์',
    'restartWithBackoff ที่รอนานขึ้นเป็นสองเท่าทุกครั้งที่ล้ม ตัวสุ่มที่กันไม่ให้ทุกตัวกลับมาพร้อมกัน แล้วซ้อน supervise หลายชั้นให้ exception แต่ละชนิดได้กลยุทธ์ของตัวเอง',
  ],
  [
    'เฝ้าดูแอคเตอร์ตัวอื่น: Terminated กับ ChildFailed',
    'context.watch แอคเตอร์ตัวไหนก็ได้ แยก Terminated กับ ChildFailed ให้ถูกลำดับ เทสต์ด้วย LoggingTestKit และ DeathPactException เมื่อเฝ้าแล้วไม่รับสัญญาณ',
  ],
  [
    'กลับไปที่แอป log: วางแอคเตอร์ให้ทนพัง',
    'เทียบสองแบบการวางแอคเตอร์ของแอปประมวลผล log ร่างแบบที่ดีกว่าเป็นโค้ดที่รันได้ ดูว่าแต่ละความผิดพลาดถูกรับมือยังไง แล้วปิดบทด้วยบทสรุปของเล่ม',
  ],
]);
written(akkaInAction, 'chapter-5-1/', { dateISO: '2026-12-02', readingMinutes: 10, videos: [{ local: 'reads-video/akka-in-action/chapter-5-1.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-5-2/', { dateISO: '2026-12-02', readingMinutes: 8, videos: [{ local: 'reads-video/akka-in-action/chapter-5-2.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-5-3/', { dateISO: '2026-12-02', readingMinutes: 5, videos: [{ local: 'reads-video/akka-in-action/chapter-5-3.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-5-4/', { dateISO: '2026-12-02', readingMinutes: 4, videos: [{ local: 'reads-video/akka-in-action/chapter-5-4.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-5-5/', { dateISO: '2026-12-02', readingMinutes: 6, videos: [{ local: 'reads-video/akka-in-action/chapter-5-5.mp4', unchecked: true }] });

// บทที่ 6 (p.108-125) แตกสามตอน: เปิดบท-6.2 receptionist กับเหตุผลของ router, 6.3-6.3.3 pool กับ group, 6.3.4-Summary consistent hashing กับ router ที่เป็นแอคเตอร์ธรรมดา
// โค้ดทุกตอนรันจริงบน Akka 2.6.20 และ Pekko 1.7.1 (ฝั่ง Pekko ใช้ Scala 2.13.18 เพราะชุดเทสต์บังคับ)
splitChapter(akkaInAction, 6, [
  [
    'หาแอคเตอร์ที่ไม่ได้สร้างเอง: receptionist',
    'ลงชื่อกับ ServiceKey สมัครรับรายชื่อผ่าน adapter ถามครั้งเดียวด้วย Find ถอนชื่อเมื่อออก แล้วดูสามเหตุผลที่ระบบต้องมี router คอยแจกข้อความ',
  ],
  [
    'แจกงานด้วย router สำเร็จรูป: pool กับ group',
    'pool สร้าง routee เอง group หาผ่าน receptionist ลอง round-robin, random และ broadcast ดูว่า routee ที่พังทำให้ pool หายไปยังไง และข้อความที่ส่งตอนยังไม่มีใครลงชื่อไปไหน',
  ],
  [
    'ส่งของคู่กันไปที่เดียว: consistent hashing และ router ที่เขียนเอง',
    'สองครึ่งของงานเดียวกันต้องไปเจอกันที่ aggregator ตัวเดียว consistent hashing กับ virtual node ทำได้ยังไง แล้วเขียน router ตามเนื้อหาและตามสถานะด้วยแอคเตอร์ธรรมดา',
  ],
]);
written(akkaInAction, 'chapter-6-1/', { dateISO: '2026-12-02', readingMinutes: 7, videos: [{ local: 'reads-video/akka-in-action/chapter-6-1.mp4', unchecked: true }] });
written(akkaInAction, 'chapter-6-2/', { dateISO: '2026-12-02', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-6-3/', { dateISO: '2026-12-02', readingMinutes: 8, videos: [] });

// บทที่ 7 (p.126-137) แตกสองตอน: เปิดบท-7.1.4 ถึงรูป 7.3 (ไฟล์ HOCON กิ่ง แทนค่า ชั้น fallback), ท้าย 7.1.4-Summary (เลือกไฟล์ ActorSystem include lifting เทสต์)
// โค้ดทุกตอนรันจริงบน Akka 2.6.20 และ Pekko 1.7.1 บรรทัดหนึ่งของ Listing 7.1 ไม่ผ่านทั้งสองฝั่ง (ดู ch07-run.md)
splitChapter(akkaInAction, 7, [
  [
    'ค่าตั้งอยู่นอกโค้ด: Typesafe Config',
    'ไฟล์สามรูปแบบที่ชนกันแล้วใครชนะ ถาม key ที่ไม่มีแล้วได้อะไร ส่งให้แค่กิ่งเดียว แทนค่าจาก environment variable และค่าตั้งที่ซ้อนกันเป็นชั้นจนถึง reference.conf',
  ],
  [
    'เลือกไฟล์ รวมไฟล์ และค่าตั้งตอนเทสต์',
    'เลือกไฟล์เองแล้วไฟล์เดิมหายไปไหน ส่ง config ให้ ActorSystem รวมไฟล์ด้วย include ยกกิ่งขึ้นมาทับด้วย lifting และบรรทัดใน Listing 7.1 ที่ทับทั้งกิ่งจนเทสต์ไม่ผ่าน',
  ],
]);
written(akkaInAction, 'chapter-7-1/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-7-2/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });

// บทที่ 8 (p.138-170) แตกห้าตอน: เปิดบท-8.2.3 ตั้งคลัสเตอร์, รูป 8.7-8.2.6 วงจรชีวิตของโหนด, 8.3-8.3.1 HTTP กับ subscriptions, 8.4 แอปนับคำ, 8.5-Summary โหนดตาย serialization เทสต์
// รันจริงหลาย JVM บนเครื่องเดียวทั้ง Akka 2.6.20 และ Pekko 1.7.1 (พอร์ต 28xxx) ดู ch08-run.md
splitChapter(akkaInAction, 8, [
  [
    'รวมหลาย JVM เป็นคลัสเตอร์: seed node',
    'คลัสเตอร์คือ ActorSystem ชื่อเดียวกันหลายตัว seed ตัวแรกตั้งคลัสเตอร์ยังไง ค่าตั้งสามส่วนที่ทำให้เป็นโหนด และโหนดใหม่ขอเข้าแล้วกลายเป็น Up',
  ],
  [
    'ออก หาย และถูกสั่งลง: วงจรชีวิตของโหนด',
    'Leave แบบบอกลา โหนดที่ถูกฆ่ากลายเป็น unreachable สั่ง Down แล้วถูกกักตัว gossip กับการเลือก leader และ failure detector ที่ใช้ระดับความสงสัย',
  ],
  [
    'ดูและสั่งคลัสเตอร์ผ่าน HTTP และรับข่าวสมาชิก',
    'Akka Management Cluster HTTP ถามสถานะเป็น JSON สั่ง leave และ down เมื่อเปิดให้เขียน แล้วให้แอคเตอร์สมัครรับเหตุการณ์ของคลัสเตอร์',
  ],
  [
    'นับคำบนคลัสเตอร์: master, worker และ role',
    'master บน director แจกข้อความให้ worker บน aggregator ผ่าน group router รอ aggregator ครบด้วย min-nr-of-members แล้วงานที่ไม่ได้คำตอบกลับเข้า lag',
  ],
  [
    'ฆ่าโหนดทิ้งแล้วงานไม่หาย, serialization และเทสต์',
    'ฆ่า aggregator ทั้งหมดแล้วดู lag โตและหาย โหนดใหม่เข้ามาแบบ WeaklyUp ข้อความข้าม JVM ต้องแปลงเป็นไบต์ และเทสต์ logic โดยไม่ต้องมีคลัสเตอร์',
  ],
]);
written(akkaInAction, 'chapter-8-1/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [] });
written(akkaInAction, 'chapter-8-2/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-8-3/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-8-4/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-8-5/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });

// บทที่ 9 (p.171-191) แตกสี่ตอน: เปิดบท-9.1.3 entity shard region coordinator, 9.1.4-9.1.6 ย้าย shard พัก จำ, 9.2-9.2.3 persistence, 9.3-Summary ล้ม ฟื้น snapshot tag schema ตัวอย่างประกอบ
// รันจริงบน Akka 2.6.20 และ Pekko 1.7.1 ด้วย journal ในหน่วยความจำของ test kit (ไม่ได้รัน Postgres ของเล่ม) ดู ch09-run.md
splitChapter(akkaInAction, 9, [
  [
    'Sharding: ส่งข้อความหาแอคเตอร์ด้วย id',
    'entity อยู่ใน shard ที่คิดจากแฮชของ id shard region ส่งต่อข้อความ shard coordinator รู้ว่า shard อยู่ไหน และตู้คอนเทนเนอร์ที่ถูกสร้างเองเมื่อข้อความแรกมาถึง',
  ],
  [
    'ย้าย shard พักตู้ และจำตู้ไว้',
    'โหนดที่สองเข้ามาแล้ว shard ย้ายทีละไม่กี่ก้อน ตู้ที่ย้ายกลับมาว่าง ควรมีกี่ shard passivation หยุดตู้ที่ว่าง และ remember entities ที่ปลุกตู้ได้แต่ไม่คืนของ',
  ],
  [
    'Persistence: เก็บสถานะเป็นประวัติเหตุการณ์',
    'command ผ่านการตรวจแล้วเป็น event ใน journal เล่นซ้ำตอนฟื้น command handler กับ event handler side effect อยู่ตรงไหน persistent entity บนคลัสเตอร์ และ effect ที่มีให้ใช้',
  ],
  [
    'ล้ม ฟื้น snapshot tag และ event รุ่นเก่า',
    'persist ล้มแล้วรีสตาร์ตแบบถอยรอ สัญญาณตอนฟื้นเสร็จ snapshot ที่ย่นเวลาฟื้น tag ให้คนอ่าน journal อ่าน event เก่าด้วยคลาสใหม่ และตัวอย่างที่ประกอบทุกอย่างเข้าด้วยกัน',
  ],
]);
written(akkaInAction, 'chapter-9-1/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-9-2/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-9-3/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-9-4/', { dateISO: '2026-12-03', readingMinutes: 9, videos: [] });

// บทที่ 10 (p.192-216) แตกสี่ตอน: เปิดบท-10.1.8 Akka Streams, 10.2-10.2.1 Persistence Query, 10.3-10.3.3 + 10.4 โหนดเดียว projection, ท้าย 10.3.3-10.3.6 + 10.4 โหนดที่สอง + Summary ShardedDaemonProcess
// รันจริงบน Akka 2.6.20 และ Pekko 1.7.1 กับ Postgres ใน Docker (akka-persistence-jdbc 5.0.4 / akka-projection 1.2.5, pekko-persistence-jdbc 1.4.0 / pekko-projection 1.1.0) ดู ch10-run.md
splitChapter(akkaInAction, 10, [
  [
    'Akka Streams: source, flow, sink และ backpressure',
    'ปลายทางช้าแล้วต้นทางรอ แยก stream เป็น Source Flow Sink แบบที่ยังไม่รันกับการรันแต่ละครั้ง materialized value และ stream ไม่รู้จบที่สั่งหยุดได้ พร้อมเลขสุ่มที่ไม่สุ่มใน Listing 10.2',
  ],
  [
    'Persistence Query: อ่าน journal เป็น stream',
    'ค่าตั้ง JDBC ให้อ่าน journal ใน Postgres ถามรายชื่อ entity คำสั่ง current ที่ถามแล้วจบ อ่านตามป้ายด้วย offset ที่จริงคือเลข ordering และเหตุผลที่ควรอ่าน journal ไปสร้างที่เก็บแยก',
  ],
  [
    'Projection: สร้างตารางนับของจาก journal',
    'ฝั่งอ่านกับฝั่งเขียน handler และ repository ที่ upsert หนึ่ง projection ต่อหนึ่งป้าย ค่าตั้งสามอย่างที่เล่มไม่บอก และปิดแล้วเปิดใหม่โดยไม่นับของซ้ำ',
  ],
  [
    'ShardedDaemonProcess: กระจาย projection ไปทั้งคลัสเตอร์',
    'ต่างจาก sharding ตรงไหน LoggerBehavior สามตัวที่ย้ายช้าเกินนาทีเพราะไม่มีข้อความหยุด ห่อ projection ด้วย ProjectionBehavior main ของแอป และโหนดที่สองรับ projection ไป',
  ],
]);
written(akkaInAction, 'chapter-10-1/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-10-2/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-10-3/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-10-4/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });

// บทที่ 11 (p.217-237) แตกสามตอน: เปิดบท-11.1.4 เซิร์ฟเวอร์ route directive, 11.1.5-11.1.6 marshalling และ port HTTP ของตู้, 11.2-Summary gRPC
// รันจริงบน Akka 2.6.20 + akka-http 10.2.9 + sbt-akka-grpc 2.1.6 และ Pekko 1.7.1 + pekko-http 1.1.0 + pekko-grpc 1.1.1 ด้วย curl และ grpcurl ดู ch11-run.md
splitChapter(akkaInAction, 11, [
  [
    'Akka HTTP: route, directive และเมื่อ route พัง',
    'port คือเซิร์ฟเวอร์ให้ข้างนอกเข้าหาแอคเตอร์ /ping ที่ตอบ pong request ที่ถูกปฏิเสธจนได้ 405 และ 404 ลืม ~ แล้วกิ่งหายเงียบ path ซ้อนในเล่มที่ไม่เคยตอบ และ ExceptionHandler',
  ],
  [
    'Marshalling และตู้คอนเทนเนอร์ที่เรียกผ่าน HTTP',
    'แปลง case class เป็น JSON ด้วย formatter ของ spray-json ดึง query parameter แล้ว tell ตู้ ask ตู้แล้วตอบเป็น JSON และค่าตั้งคลัสเตอร์ที่ listing ไม่ได้พิมพ์',
  ],
  [
    'Akka gRPC: ไฟล์ .proto, HTTP/2 และตู้ที่เรียกผ่าน gRPC',
    'Protocol Buffers กับ HTTP/2 การเรียกสี่แบบ ไฟล์ที่ plugin สร้างจริง สวิตช์ HTTP/2 ที่ต้องเปิดเองฝั่ง Akka reflection กับ grpcurl และแปลงชนิดของแอคเตอร์เป็นชนิดของ .proto',
  ],
]);
written(akkaInAction, 'chapter-11-1/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-11-2/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(akkaInAction, 'chapter-11-3/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [] });

// บทที่ 12 (p.238-263) แตกสี่ตอน: เปิดบท-12.1.2 wallet และ market, 12.1.3 ครึ่งแรก protocol สถานะ การเปิด bet, 12.1.3 ครึ่งหลัง เช็กราคา เช็กเงิน ตัดสินผล, 12.2-Summary port ของ market
// รันจริงบน Akka 2.6.20 + sbt-akka-grpc 2.1.6 และ Pekko 1.7.1 + pekko-grpc 1.1.1 ด้วย journal ในหน่วยความจำของ persistence test kit และ grpcurl ดู ch12-run.md
splitChapter(akkaInAction, 12, [
  [
    'แอปรับพนัน: wallet และ market',
    'สามแอคเตอร์ของแอปรับพนันผลบอล wallet ที่กันเงินได้เมื่อเงินพอและไม่มี race condition market ที่ตอบตามสถานะแบบ finite state machine และสิ่งที่โค้ดยอมให้ทำแต่เล่มไม่ได้พูดถึง',
  ],
  [
    'bet: คำสั่ง สถานะ และการเปิด',
    'ทำไมทุก bet ได้ Accepted ทันที คำสั่ง public กับข้อความ private สองช่อง Option ที่จำว่าใครตอบแล้ว การเปิดที่ตั้งเวลา เก็บ event แล้วค่อยถาม และ event ที่พกสถานะไปทั้งก้อน',
  ],
  [
    'bet: เช็กราคา เช็กเงิน และตัดสินผล',
    'ask ไป market ภายใน 3 วินาที tell ไป wallet ผ่าน adapter ห้า bet ที่ล้มต่างกันและเงินที่รั่ว ตัวตั้งเวลาที่ไม่มีใครยกเลิก การตัดสินผลที่จ่ายแค่เงินเดิมพัน และ entity ที่หยุดหลังเก็บ Opened',
  ],
  [
    'port ของ market ผ่าน gRPC',
    'ไฟล์ .proto ของ market กับ stream ของ Update service ที่แปลงชนิดไปมา ask ข้างนอกกับข้างในแอคเตอร์ เซิร์ฟเวอร์และ main ของแอป และเรียกจริงด้วย client กับ grpcurl',
  ],
]);
written(akkaInAction, 'chapter-12-1/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-12-2/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-12-3/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-12-4/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });

// บทที่ 13 (p.264-283) แตกสี่ตอน: เปิดบท-13.1.2 Bootstrap บนเครื่องเดียว, 13.2-13.2.5 Kubernetes (ยังไม่ได้รัน รอเครื่อง GPU), 13.3-13.3.2 Split Brain Resolver, 13.4-Summary cluster singleton
// รันจริงหลาย JVM บนเครื่องเดียวทั้ง Akka 2.6.20 + akka-management 1.1.4 และ Pekko 1.7.1 + pekko-management 1.2.1 (พอร์ต 33xxx) ดู ch13-run.md
splitChapter(akkaInAction, 13, [
  [
    'Cluster Bootstrap: โหนดหากันเองแทน seed node',
    'dependency ที่ต้องเติมไม่ให้ Akka ล้มตอนเริ่ม ค่าตั้งที่บอกว่าโหนดอยู่ไหนแทนรายชื่อ seed โหนดแรกที่รอจนเห็นครบสอง แล้วที่อยู่ต่ำสุดตั้งคลัสเตอร์',
  ],
  [
    'ตั้งคลัสเตอร์บน Kubernetes',
    'แพ็กแอปเป็น Docker image ให้ Bootstrap หา pod จากป้ายผ่าน Kubernetes API ลำดับของชื่อที่ใช้หา probe ที่ถามว่ายังอยู่และพร้อมรับงาน และสิทธิ์อ่านรายชื่อ pod',
  ],
  [
    'Split Brain Resolver: ฝั่งไหนอยู่ ฝั่งไหนปิด',
    'โหนดที่ตายยังเป็น Up แต่มีป้าย unreachable entity ซ้ำสองฝั่งเมื่อคลัสเตอร์ขาด SBR ที่รอให้ภาพนิ่ง 20 วินาที สี่กติกาให้เลือก กรณีสองฝั่งเท่ากันที่ผลรันไม่ตรงกับเล่ม และโหนดที่ถูก Down แล้วกลับมา',
  ],
  [
    'Cluster singleton: แอคเตอร์ตัวเดียวทั้งคลัสเตอร์',
    'singleton ใช้ทำอะไรและแลกกับอะไร สร้างด้วย ClusterSingleton กับ SingletonActor ฆ่าโหนดที่มันอยู่แล้วดูช่วงที่หายไป สถานะที่ไม่ตามมา และโหนดที่เก่าที่สุดคือโหนดที่เข้าคลัสเตอร์ก่อน',
  ],
]);
written(akkaInAction, 'chapter-13-1/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-13-2/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [] });
written(akkaInAction, 'chapter-13-3/', { dateISO: '2026-12-03', readingMinutes: 9, videos: [] });
written(akkaInAction, 'chapter-13-4/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });

// บทที่ 14 (p.284-305) แตกห้าตอน: เปิดบท-14.1.2 plainSource กับศัพท์ของ Kafka, 14.1.3-14.1.4 auto-commit กับ committable source, 14.2 เขียนลง Kafka, 14.3 effectively-once, 14.4-Summary CSV
// รันจริงกับ Kafka 3.7.0 เครื่องเดียวใน Docker บน Akka 2.6.20 + akka-stream-kafka 3.0.1 + alpakka-csv 4.0.0 และ Pekko 1.7.1 + pekko-connectors 1.1.0 (ฝั่ง Akka จากสามรอบที่รันไม่ครบ) ดู ch14-run.md
splitChapter(akkaInAction, 14, [
  [
    'Alpakka Kafka: อ่าน topic ด้วย plainSource',
    'connector ของ Alpakka ค่าตั้งของผู้อ่าน อ่านแล้วปิดแล้วเปิดใหม่จน record สองตัวหายเพราะไม่มีใคร commit offset กับตำแหน่งที่ commit การแบ่ง partition ใน consumer group และเมื่อ consumer หายไป',
  ],
  [
    'auto-commit และ committable source: จำว่าอ่านถึงไหน',
    'auto-commit ที่จำเองทุก 5 วินาทีแต่ commit ก่อนงานเสร็จ committable source ที่ commit หลังทำเสร็จเป็นชุด DrainingControl ที่รอของค้างก่อนปิด และการปิด stream ที่รอ 30 วินาทีทุกครั้ง',
  ],
  [
    'เขียนลง Kafka: plainSink และ committableSink',
    'ProducerRecord ที่บอก topic เอง ซองกับ passThrough ข้างใน plainSink และ committableSink ที่เขียนก่อนแล้วค่อย commit จึงไม่หายแต่ซ้ำได้',
  ],
  [
    'Effectively-once ด้วย transaction ของ Kafka',
    'ทำไมไม่มี exactly-once จริง สามชิ้นที่เปลี่ยนจากแบบ committable isolation.level ที่เล่มใส่ผิดที่ สองตัวที่ใช้ transactional ID เดียวกันจนตัวเก่าโดนกัน และการตัดตัวซ้ำที่ปลายทาง',
  ],
  [
    'Alpakka CSV: อ่าน กรอง แล้วเขียนไฟล์',
    'ByteString กับ lineScanner การรอ Future ในเทสต์ เรียกช่องด้วยชื่อคอลัมน์ อ่านไฟล์ กรองตามอายุ แล้วเขียนกลับเป็นไฟล์ที่จบบรรทัดด้วย CRLF',
  ],
]);
written(akkaInAction, 'chapter-14-1/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-14-2/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-14-3/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(akkaInAction, 'chapter-14-4/', { dateISO: '2026-12-03', readingMinutes: 6, videos: [] });
written(akkaInAction, 'chapter-14-5/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });

// บทที่ 15 (p.306-324) แตกสามตอน: เปิดบท-15.1.1 projection ลงฐานข้อมูลกับ gRPC, 15.1.2-15.1.3 projection ลง Kafka กับ Main, 15.2-Summary ค่าตั้งสองชุดกับการ deploy (15.3.2 Kubernetes ยังไม่ได้รัน รอเครื่อง GPU)
// รันจริงกับ Postgres 18.6 และ Kafka 3.7.0 ใน Docker บน Akka 2.6.20 + akka-projection 1.2.5 + akka-stream-kafka 3.0.1 และ Pekko 1.7.1 + pekko-projection 1.1.0 + pekko-connectors-kafka 1.1.0 ดู ch15-run.md
splitChapter(akkaInAction, 15, [
  [
    'projection ลงฐานข้อมูล: ต้องจ่ายคืนเท่าไรต่อผล',
    'ภาพรวมของสอง projection ตารางที่ผูก bet กับ wallet และ market journal 27 แถวที่กลายเป็นสี่แถว offset ที่จด event ที่ทิ้งไปด้วย การเปิดใหม่ที่อ่านต่อ และ gRPC ที่ตอบยอด 204, 100, 60',
  ],
  [
    'projection ลง Kafka และ Main ของแอป',
    'SendProducer ที่ต้องปิดผ่าน CoordinatedShutdown สิบสองช่วงของการปิด event ที่บอกว่าทิ้งแต่ก็ส่งเข้า topic ลำดับที่พึ่งได้แค่ใน market เดียว หนึ่ง projection ต่อหนึ่งป้าย และ Main ที่เปิดครั้งแรกแล้วปิดตัวเอง',
  ],
  [
    'ค่าตั้งสองชุด และการ deploy',
    'local.conf กับ application.conf ต่างกันตรงไหน seed node บนเครื่องเดียวกับ Bootstrap บน Kubernetes management ที่ฟังทั้งเครือข่าย รันบนเครื่องเรา และขั้นตอนขึ้น Kubernetes ด้วย Strimzi กับพอร์ต 2552 ที่ไม่ตรงกับ 25520',
  ],
]);
written(akkaInAction, 'chapter-15-1/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-15-2/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });
written(akkaInAction, 'chapter-15-3/', { dateISO: '2026-12-03', readingMinutes: 7, videos: [] });

// บทที่ 16 (p.325-349 บทสุดท้ายของเล่ม) แตกสี่ตอน: เปิดบท-16.1.2 map, mapAsync, mapAsyncUnordered, 16.1.2 ช่วงบริการภายนอก HTTP กับฐานข้อมูล + 16.2 แอคเตอร์, 16.3-16.3.3 exception, 16.3.4 + 16.4 + Summary RestartSource กับ Source.queue
// รันจริงบน Akka 2.6.20 + akka-http 10.2.9 + sbt-akka-grpc 2.1.6 และ Pekko 1.7.1 + pekko-http 1.1.0 + pekko-grpc 1.1.1 ไม่ใช้ Docker (H2 แทน Postgres) ดู ch16-run.md
splitChapter(akkaInAction, 16, [
  [
    'map, mapAsync และ mapAsyncUnordered',
    'สามชั้นของ Akka Streams งานกินซีพียูที่ map ทำทีละชิ้น 12.8 วินาทีกับ mapAsync ที่เหลือ 2.8 ห้าพันคำขอใน 5.4 วินาทีเมื่องานไปรอที่อื่น และชิ้นช้าที่ทำให้ mapAsync รอทั้งแถวแต่ mapAsyncUnordered ไม่รอ',
  ],
  [
    'เรียก HTTP ฐานข้อมูล และแอคเตอร์จากกลาง stream',
    'max-open-requests 32 ที่ทำให้ stream ล้มใน 27 มิลลิวินาที throttle ที่กันได้แค่ตอนบริการตอบเร็ว ถามฐานข้อมูลด้วย ScalikeJDBC กับ connection pool และ ActorFlow.ask ที่ถามแอคเตอร์นับเลขมีเพดาน',
  ],
  [
    'เมื่อ stream เจอ exception',
    'log ขั้นที่เสี่ยง recover ที่ส่งได้ชิ้นสุดท้ายแล้วปิด decider ที่ทิ้งชิ้นที่พังเงียบ ๆ และตำแหน่งที่ต้องแปะ ความผิดพลาดที่เป็นข้อมูล และ divertTo ที่แยกของเสียไปอีก Sink',
  ],
  [
    'RestartSource และ Source.queue',
    'บริการ gRPC แบบ server streaming ที่ดับกลางทางแล้ว stream ต่อเองด้วย backoff 1, 2, 3 วินาที client.follow() ที่ไม่ใช่ Source และ queue ที่เติมของเข้า stream ทีหลังกับ dropHead และ dropNew',
  ],
]);
written(akkaInAction, 'chapter-16-1/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [] });
written(akkaInAction, 'chapter-16-2/', { dateISO: '2026-12-03', readingMinutes: 8, videos: [] });
written(akkaInAction, 'chapter-16-3/', { dateISO: '2026-12-03', readingMinutes: 5, videos: [] });
written(akkaInAction, 'chapter-16-4/', { dateISO: '2026-12-03', readingMinutes: 9, videos: [] });

const financialSoftwareGenai = chapterEpisodes('financial-software-genai', FINANCIAL_SOFTWARE_GENAI_CHAPTERS);
// FIN-CHAPTERS (writers add splitChapter/written lines for their chapter here, in chapter order)
// บทที่ 1 แตกสามตอน: 1.1 = ต้นบทถึง 1.4.1 p.3-13 (โปรเจกต์ ACH, SAFe, dashboard, เครื่องมือ), 1.2 = 1.5-1.5.3 p.13-21 (เป็ดยาง, Check 21, บั๊ก), 1.3 = 1.5.4-1.5.7 p.21-28 (กราฟ D3, ข้อมูลรั่ว, ข้อมูลเก่า)
splitChapter(financialSoftwareGenai, 1, [
  [
    'FinTech กับโปรเจกต์ ACH dashboard',
    'เล่มนี้พาสร้างอะไร ACH คือระบบโอนเงินแบบไหนและสำคัญแค่ไหน ทีมวางแผนแบบ SAFe ยังไง และหน้าจอเก่ามีปัญหาอะไรจนต้องทำใหม่ด้วย Python, PostgreSQL, Next.js และ Docker',
  ],
  [
    'generative AI: เป็ดยางที่ตอบกลับได้',
    'ให้ ChatGPT ช่วยขยายโปรแกรมแรกทีละคำขอ แล้วให้ช่วยหาบั๊กของฟังก์ชันเก็บรายการล่าสุด ซึ่งเรารันจริงทั้งก่อนและหลังแก้ พร้อมเทสต์',
  ],
  [
    'ใช้ AI อย่างระวัง: กราฟ ข้อมูลลูกค้า และข้อมูลที่เก่า',
    'ทำกราฟแท่ง D3 ในสามคำขอ โค้ดที่ AI เขียนเราต้องเป็นเจ้าของ ข้อมูลแบบไหนห้ามพิมพ์ลงไป และเมื่อข้อมูลของโมเดลตามไม่ทัน',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz) หาร 1050
written(financialSoftwareGenai, 'chapter-1-1/', { dateISO: '2026-12-04', readingMinutes: 9, videos: [{ local: 'reads-video/financial-software-genai/chapter-1-1-1.mp4', unchecked: true }] });
written(financialSoftwareGenai, 'chapter-1-2/', { dateISO: '2026-12-04', readingMinutes: 7, videos: [{ local: 'reads-video/financial-software-genai/chapter-1-2-1.mp4', unchecked: true }] });
written(financialSoftwareGenai, 'chapter-1-3/', { dateISO: '2026-12-04', readingMinutes: 8, videos: [{ local: 'reads-video/financial-software-genai/chapter-1-3-1.mp4', unchecked: true }] });
// บทที่ 2 แตกห้าตอน: 2.1 = 2.1-2.3 ต้น p.29-34 (spike, เส้นทางเงิน, ไฟล์ 94 ตัว), 2.2 = 2.3.1-2.3.3 p.34-41 (ตัวแกะจาก ChatGPT/Copilot), 2.3 = 2.4-2.4.4 p.41-50 (เทสต์ type 1, 5, BDD),
// 2.4 = 2.5-2.5.4 p.50-54 (type 6, 7, 8, 9), 2.5 = 2.6-2.7.3 + Summary p.54-62 (ไฟล์เสีย, match, type hint, ความปลอดภัย)
// รันจริงบน Windows 11, Python 3.13.9, pytest 9.2.0, pytest-bdd 9.0.1, mypy 2.4.1 ไฟล์ตัวอย่างและตัวแกะฉบับเต็มเป็นของเราประกอบเอง ดู ch02-run.md
splitChapter(financialSoftwareGenai, 2, [
  [
    'ไฟล์ ACH: บรรทัดละ 94 ตัวอักษร',
    'งาน spike แรกของทีม เงินเดือนเดินทางจากนายจ้างถึงบัญชีเราผ่านใคร record หกชนิดซ้อนกันยังไง และอ่านหนึ่งบรรทัดของไฟล์ตัวอย่างออกทีละ field',
  ],
  [
    'ChatGPT กับ Copilot เขียนตัวแกะไฟล์',
    'ตัวแกะจาก ChatGPT 3.5 ที่รันจบแต่ข้อมูลหาย ChatGPT 4 ที่แยกฟังก์ชันให้ Copilot ที่ส่ง record ผิดฟังก์ชันจนล้มที่ type 9 และทำไมต้องเชื่อแต่ตรวจ',
  ],
  [
    'เทสต์ทีละ record: นับบรรทัด หัวไฟล์ และ BDD',
    'นับ record ได้ 7 โครงโปรเจกต์ เทสต์ file header ที่ล้มก่อนแล้วผ่าน เทสต์ที่ ChatGPT เขียนให้แล้วล้มเอง และ batch header แบบ given/when/then',
  ],
  [
    'entry, addenda, batch control และท้ายไฟล์',
    'ChatGPT ที่เรียก type 6 ว่า addenda offset ของ Copilot ที่คลาดไปหนึ่งตัว entry hash ที่ใช้ตรวจ batch และฉากทดสอบในเล่มที่ block count ควรเป็น 10 ไม่ใช่ 1',
  ],
  [
    'ไฟล์ที่ต้องปฏิเสธ match และ type hint',
    'จับบรรทัดสั้น trace number ที่ไม่เรียง และ addenda flag ที่ไม่ตรง listing match ในเล่มที่เป็น SyntaxError mypy ที่จับฟังก์ชันผิดชนิด และเครื่องมือสแกนช่องโหว่',
  ],
]);
written(financialSoftwareGenai, 'chapter-2-1/', { dateISO: '2026-12-04', readingMinutes: 6, videos: [{ local: 'reads-video/financial-software-genai/chapter-2-1-1.mp4', unchecked: true }] });
written(financialSoftwareGenai, 'chapter-2-2/', { dateISO: '2026-12-04', readingMinutes: 6, videos: [{ local: 'reads-video/financial-software-genai/chapter-2-2-1.mp4', unchecked: true }] });
written(financialSoftwareGenai, 'chapter-2-3/', { dateISO: '2026-12-04', readingMinutes: 7, videos: [{ local: 'reads-video/financial-software-genai/chapter-2-3-1.mp4', unchecked: true }] });
written(financialSoftwareGenai, 'chapter-2-4/', { dateISO: '2026-12-04', readingMinutes: 5, videos: [{ local: 'reads-video/financial-software-genai/chapter-2-4-1.mp4', unchecked: true }] });
written(financialSoftwareGenai, 'chapter-2-5/', { dateISO: '2026-12-04', readingMinutes: 7, videos: [{ local: 'reads-video/financial-software-genai/chapter-2-5-1.mp4', unchecked: true }] });
// บทที่ 3 แตกห้าตอน: 3.1 = ต้นบทถึง 3.2.1 p.65-71 (เริ่มตรงไหน, compose, CloudBeaver), 3.2 = 3.2.2-3.2.4 p.72-77 (postgres, Dockerfile, nginx, พอร์ต),
// 3.3 = 3.3-3.4.1 p.77-83 (ต่อฐานข้อมูล, error, CORS), 3.4 = 3.5-3.6.3 p.83-89 (ความปลอดภัย, ขนาด image, layer), 3.5 = 3.7-3.8 + Summary p.89-93 (env_file, health check)
// รันจริงบน Windows 11, Docker Engine 29.6.2, Docker Compose v5.3.1 พอร์ตเลื่อนเป็นช่วง 18000 Dockerfile สคริปต์ SQL และ endpoint เป็นของเราประกอบตามที่เล่มบรรยาย
splitChapter(financialSoftwareGenai, 3, [
  [
    'Docker Compose กับ container แรก',
    'งานหลายชิ้นจะเริ่มตรงไหน ไฟล์ compose ที่ ChatGPT ให้มาสี่ service แล้วถอยมาเปิด CloudBeaver ตัวเดียว พอร์ตที่จับคู่และพอร์ตที่ถูกจองไปแล้ว',
  ],
  [
    'ฐานข้อมูล API และหน้าเว็บ',
    'PostgreSQL ที่มีข้อมูลหนึ่งแถวตั้งแต่เกิดตามหลัก YAGNI สี่คำสั่ง build up stop down Dockerfile ตัวแรกของ API tag latest และ nginx บนพอร์ต 3000:80',
  ],
  [
    'ต่อสายทุก container และ CORS',
    'API อ่านตารางผ่านเครือข่ายของ compose ด้วยชื่อ service, error ที่ต่อไม่ติดรวมถึงชื่อผู้ใช้ที่เล่มเขียนไม่ตรงกันเอง และหน้าเว็บที่โดน CORS เพราะเบราว์เซอร์บล็อก',
  ],
  [
    'container ที่ปลอดภัยขึ้นและ image ที่เล็กลง',
    'สแกนช่องโหว่ --read-only และ no-new-privileges ลองรันจริง dangling image และขนาด image ที่ alpine กลับใหญ่กว่า slim เพราะเครื่องมือคอมไพล์ กับลำดับ layer ที่ทำให้ build เร็ว',
  ],
  [
    'ย้ายรหัสผ่านไป env_file และ health check',
    'ค่าที่ฝังอยู่ในโค้ด env_file ที่สอง container ใช้ร่วมกัน ทำไมไม่ใส่ค่าเริ่มต้น และ HEALTHCHECK ด้วย pg_isready ที่ทำให้ docker ps ขึ้น (healthy)',
  ],
]);
written(financialSoftwareGenai, 'chapter-3-1/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/financial-software-genai/chapter-3-1-1.mp4', unchecked: true }] });
written(financialSoftwareGenai, 'chapter-3-2/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/financial-software-genai/chapter-3-2-1.mp4', unchecked: true }] });
written(financialSoftwareGenai, 'chapter-3-3/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [] });
written(financialSoftwareGenai, 'chapter-3-4/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [] });
written(financialSoftwareGenai, 'chapter-3-5/', { dateISO: '2026-12-06', readingMinutes: 5, videos: [] });
// บทที่ 4 แตกห้าตอน: 4.1 = ต้นบทถึง 4.2 p.94-97 (API คือสัญญา, ห้า endpoint), 4.2 = 4.3-4.3.3 p.97-104 (FastAPI, เทสต์, BDD, POST 201),
// 4.3 = 4.4-4.6.5 p.104-114 (Docker, Swagger, Redoc, WSO2), 4.4 = 4.7-4.8 p.114-120 (Postman, Locust), 4.5 = 4.9-Summary p.121-126 (/api/v1, Pydantic, ตรวจข้อมูล)
// รันจริงบน Windows 11, Python 3.13.9, FastAPI 0.165.2, Pydantic 2.14.4, Locust 2.48.0, Docker Compose v5.3.1 Postman ไม่ได้ลง (ใช้ Python + httpx แทน) WSO2 4.7.0 เปิดขึ้นแต่ไม่ได้ล็อกอิน
splitChapter(financialSoftwareGenai, 4, [
  [
    'API คือสัญญา',
    'คำขอเดียวกันในแบบ REST, SOAP และ GraphQL ทำไมเปลี่ยนชื่อ endpoint แล้วแอปของคนอื่นพัง หกเรื่องที่ต้องคิดก่อนเขียน และห้า endpoint ของไฟล์ ACH กับลำดับการเรียก',
  ],
  [
    'FastAPI ตัวแรกกับเทสต์ที่ต้องเชื่อได้',
    'endpoint ที่ตอบค่าตายตัว เทสต์ที่ผ่านเพราะ 307 ที่ไม่มีใครเห็น พีระมิดเทสต์ pattern ของ BDD ในเล่มที่จับคำผิดจนเทสต์ล้ม และ POST ที่ได้ 405 แล้ว 200 แล้ว 201',
  ],
  [
    'Docker เอกสารที่สร้างจากโค้ด และ API manager',
    'API ใน Docker หน้า Swagger UI กับ Redoc ที่ได้มาฟรี WSO2 4.7.0 ที่เปิดขึ้นแต่ยังไม่ล็อกอิน เอกสารรุ่น 3.1.0 ที่ถูกปฏิเสธ และประตูบานเดียวที่ต้องมี key',
  ],
  [
    'Postman กับ Locust',
    'เช็กแบบ Postman ที่เปราะเมื่อลำดับเปลี่ยน (ลองด้วย Python แทน) load test ด้วย Locust ที่เจอ 405 กับ 307 จากขีดท้ายที่อยู่ listing ที่ได้ NameError และ assert ที่ต้องคาด 201',
  ],
  [
    '/api/v1, Pydantic และการตรวจข้อมูล',
    'prefix ที่ย้ายทุก endpoint ด้วยบรรทัดเดียว model AchFile ที่ทำ container ล้มด้วย ModuleNotFoundError pattern ที่ตอบ 400 พร้อมรายละเอียด และ 500 เมื่อไม่มี handler',
  ],
]);
written(financialSoftwareGenai, 'chapter-4-1/', { dateISO: '2026-12-06', readingMinutes: 4, videos: [] });
written(financialSoftwareGenai, 'chapter-4-2/', { dateISO: '2026-12-06', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-4-3/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [] });
written(financialSoftwareGenai, 'chapter-4-4/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [] });
written(financialSoftwareGenai, 'chapter-4-5/', { dateISO: '2026-12-06', readingMinutes: 5, videos: [] });
// บทที่ 5 แตกห้าตอน: 5.1 = ต้นบทถึง 5.1 p.127-132 (flat file, key, แบบร่างแรก, ORM), 5.2 = 5.2-5.2.1 p.132-138 (ELT, ach_files, localhost, fixture),
// 5.3 = 5.3-5.5 p.138-147 (CHAR/VARCHAR, file header, exception, ล้างทุกตาราง), 5.4 = 5.6-5.8 p.147-156 (อัปโหลด, foreign key, MD5, Pydantic), 5.5 = 5.9-Summary p.156-162 (ตารางดิบแยกชนิด, view)
// รันจริงบน Windows 11, Python 3.12.2, FastAPI 0.165.2, Pydantic 2.14.4, psycopg 3.3.9 กับ PostgreSQL 19.0 ใน Docker ไฟล์ตัวอย่าง 7 บรรทัดของเรา (เล่ม 41) ตารางดิบหกตัวกับ view ช่วงกลางเป็นของเราประกอบจากรูป 5.6
splitChapter(financialSoftwareGenai, 5, [
  [
    'ออกแบบฐานข้อมูลให้ไฟล์ ACH',
    'ทำไม flat file ค้นยาก NUMERIC(12,2) กับ orphan record, primary key, foreign key และ ON DELETE CASCADE แบบร่างตารางแรกจากรูป 5.1 และจะเขียน SQL เองหรือใช้ ORM',
  ],
  [
    'เก็บทุกบรรทัดลงตารางก่อนแกะ',
    'ELT กับ ETL ตาราง ach_files ตัวแรก ชื่อ postgres ที่หาไม่เจอจากนอก Docker localhost ที่ช้า 15 วินาที with ที่ปิดให้เอง และเทสต์ที่ได้ 7, 14, 21 จนต้องมี fixture',
  ],
  [
    'file header ลงตาราง และ exception',
    'ตารางที่ ChatGPT ร่างด้วย CHAR ซึ่งคืนช่องว่างเกินให้ Python, dictionary ก้อนเดียวที่ใช้ทั้ง INSERT และเทสต์ บทเรียนกับ Copilot ตาราง exception และคำสั่งล้างทุกตาราง',
  ],
  [
    'อัปโหลดไฟล์ และ foreign key ตัวแรก',
    'endpoint ที่ตอบ 201 ก่อนแกะ UploadFile กับ 422, listing ที่รันไม่ผ่าน MD5 ที่ไม่กันไฟล์ซ้ำ SQL injection จาก f-string, error สองรอบของเทสต์เก่า และ Pydantic ที่คืน id เป็น None',
  ],
  [
    'ตารางดิบแยกตามชนิด record และ view',
    'แบบร่างแรกที่ลบ batch แล้วบรรทัดดิบค้าง สี่ทางเลือก ตารางดิบที่โยงกันตามชั้นของไฟล์ view ที่ต่อไฟล์กลับครบ 7 บรรทัด ABC ที่ไม่ได้บังคับ และล้างตารางก่อนเทสต์',
  ],
]);
written(financialSoftwareGenai, 'chapter-5-1/', { dateISO: '2026-12-07', readingMinutes: 4, videos: [] });
written(financialSoftwareGenai, 'chapter-5-2/', { dateISO: '2026-12-07', readingMinutes: 6, videos: [] });
written(financialSoftwareGenai, 'chapter-5-3/', { dateISO: '2026-12-07', readingMinutes: 7, videos: [] });
written(financialSoftwareGenai, 'chapter-5-4/', { dateISO: '2026-12-07', readingMinutes: 7, videos: [] });
written(financialSoftwareGenai, 'chapter-5-5/', { dateISO: '2026-12-07', readingMinutes: 7, videos: [] });
// บทที่ 6 แตกห้าตอน: 6.1 = ต้นบทถึง 6.3 p.163-170 (Next.js, React, หน้า /uploads, Jest, getByRole, แถบเมนู), 6.2 = 6.4 p.170-175 (ตารางไฟล์, formatCurrency),
// 6.3 = 6.5 p.175-181 (WireMock, mapping, reset, axios, NEXT_PUBLIC_API_URL, CORS, $NaN), 6.4 = 6.6 p.181-186 (templating, [id], params ที่เป็น Promise), 6.5 = 6.7-Summary p.186-193 (scatterplot, tooltip, tick, สี, Docker)
// รันจริงบน Windows 11, Node 22, Next.js 16.5, React 19, MUI 9.6 (เล่ม 5), recharts 3.11 (เล่ม 2), WireMock 3.13.2 ใน Docker แม่แบบ dashboard กับ AppShell และข้อมูล batch ส่วนใหญ่เป็นของเรา
splitChapter(financialSoftwareGenai, 6, [
  [
    'หน้าจอแรกด้วย Next.js',
    'ทำไมหน้าจอเปลี่ยนเทคโนโลยีได้เพราะคุยผ่าน API, component state hook, หน้า /uploads จากโฟลเดอร์, เทสต์ Jest ที่หาด้วยบทบาทแล้วจับ h1 ซ้ำได้จริง และแยกแถบเมนูออกเป็น component',
  ],
  [
    'ตารางไฟล์ล่าสุด และ formatCurrency',
    'ตารางรายการสั่งซื้อที่กลายเป็นตารางไฟล์ ACH ตัวเลข 1866.9 กับ 1250000 ที่อ่านยาก ทำไม API ควรส่งตัวเลขดิบ ฟังก์ชันเดียวที่ห่อ Intl.NumberFormat และเทสต์ภาษาเยอรมันที่ตก',
  ],
  [
    'API ปลอมด้วย WireMock',
    'ทำหน้าจอก่อน API จริงเสร็จ WireMock ใน Docker ที่ build ไม่ผ่านเพราะตัดบรรทัด mapping ที่ต้อง reset, axios กับ NEXT_PUBLIC_API_URL, CORS ที่บล็อกเบราว์เซอร์ และ $NaN จากชื่อช่องที่ไม่ตรง',
  ],
  [
    'หน้า batch ของไฟล์',
    'mapping เดียวตอบได้ทุกไฟล์ด้วย templating, id ที่ไม่มีได้ 500, ชื่อไฟล์ที่เป็นลิงก์แต่ไม่มี href, โฟลเดอร์ [id] และ params ที่ Next.js 16 ส่งมาเป็น Promise',
  ],
  [
    'กราฟจุด สี และขึ้น Docker',
    'scatterplot ที่รับข้อมูลเป็น Readonly, tooltip กับ tick ที่ทำเอง, recharts 3 ที่เปลี่ยนชนิด, สีจากชื่อบริษัทที่คอนทราสต์ต่ำ และ URL ที่ฝังตอน build ซึ่งต้องเป็นที่อยู่ที่เบราว์เซอร์เห็น',
  ],
]);
written(financialSoftwareGenai, 'chapter-6-1/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [] });
written(financialSoftwareGenai, 'chapter-6-2/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [] });
written(financialSoftwareGenai, 'chapter-6-3/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [] });
written(financialSoftwareGenai, 'chapter-6-4/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-6-5/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [] });
// บทที่ 7 แตกหกตอน: 7.1 = ต้นบทถึง listing 7.4 p.194-199 (MVP, ชิ้นส่วน, NaN, NUMERIC, Decimal), 7.2 = listing 7.5 ถึง 7.3.1 p.199-207 (schema, query, แปลงชื่อ, BDD),
// 7.3 = 7.4-7.4.2 p.207-215 (TDD 404, AchBatchesResponse, pylint plugin, จัดกลุ่ม batch), 7.4 = 7.4.3-7.6 p.215-224 (อัปโหลด, Docker, CORS, แยกแพ็กเกจ, ตัวสร้างไฟล์),
// 7.5 = 7.7-7.8 p.224-231 (NextAuth, token, TLS ผ่าน nginx), 7.6 = 7.9-Summary p.231-236 (Playwright, ปิด MVP, แก้ปัญหา)
// รันจริงบน Windows 11, Python 3.13.9, FastAPI 0.166.0, PostgreSQL + nginx 1.31.10 ใน Docker, Next.js 16.5.0 + next-auth 5 beta, Playwright (Python) บน Edge
splitChapter(financialSoftwareGenai, 7, [
  [
    'MVP และ NaN ตัวแรกบนของจริง',
    'MVP คือของเล็กที่สุดที่ยังเรียนรู้จากลูกค้าได้ ต่อหน้าจอกับ API จริงครั้งแรกได้ $NaN และยอดเงินที่ย้ายจากข้อความเป็น NUMERIC แล้วกลายเป็น 100 เท่า',
  ],
  [
    'API ที่ส่งยอดเงิน และเทสต์ BDD',
    'แยก schema ของ API ออกจากฐานข้อมูล query สามชั้นไปหา type 9 ชั้นแปลงชื่อระหว่าง API กับหน้าจอ และฉากทดสอบที่ฝ่ายธุรกิจอ่านออก',
  ],
  [
    'endpoint batch แบบ TDD',
    'จาก 404 ไปข้อความตายตัวแล้วข้อมูลจริง ฐานข้อมูลเป็นแหล่งความจริง pylint plugin และโค้ดจัดกลุ่ม batch ที่ใช้ช่องซึ่ง API ไม่ได้ส่ง',
  ],
  [
    'อัปโหลด ขึ้น Docker และไฟล์ ACH ที่สร้างเอง',
    'ฟังก์ชันอัปโหลดเดียวสำหรับสองทาง CORS ใน Docker แพ็กเกจที่ใช้ตอนพัฒนา และตัวสร้างไฟล์ที่ยอดเงินถูกแต่ block count กับ entry hash เขียนตายตัว',
  ],
  [
    'หน้า login, token และ TLS',
    'NextAuth ที่ล็อก /uploads token ที่ API ตรวจแต่หน้าเว็บก็อ่านได้ ใบรับรองที่เบราว์เซอร์ไม่เชื่อ และ header Host ที่ทำให้ login พังหลัง nginx',
  ],
  [
    'Playwright และปัญหาที่เจอตอนประกอบ MVP',
    'เทสต์จากมุมผู้ใช้ด้วย get_by_role กล่องที่ visible แล้วแต่ยังจาง และ error ของ CORS ที่ต้นเหตุคือ 500 จาก Pydantic',
  ],
]);
written(financialSoftwareGenai, 'chapter-7-1/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-7-2/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [] });
written(financialSoftwareGenai, 'chapter-7-3/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-7-4/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [] });
written(financialSoftwareGenai, 'chapter-7-5/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [] });
written(financialSoftwareGenai, 'chapter-7-6/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [] });
// บทที่ 8 แตกห้าตอน: 8.1 = ต้นบทถึง 8.3.4 p.239-247 (คำขอหลัง MVP, Gantt, error/exception/warning, ไฟล์ผิดสามระดับ, เก็บกวาดไวยากรณ์),
// 8.2 = 8.4-8.5.3 p.247-256 (ENUM กับตารางรหัส, truncate, ทางแก้, TDD, ทางเดินในตัวแกะ, Pydantic), 8.3 = 8.6-8.6.1 p.256-263 (LEFT JOIN, API, exclude_none, ลำดับ route, บรรทัดต้นเหตุ),
// 8.4 = 8.7-8.7.2 p.263-269 (หน้า Exceptions, valueGetter, ไอคอนเตือน), 8.5 = 8.8-Summary p.269-280 (component, สถิติ batch, Application, Grid)
// รันจริงบน Windows 11, Python 3.13.9, FastAPI 0.166.0, Pydantic 2.14.4, PostgreSQL ใน Docker, Next.js 16.5.0, MUI 9.6 + MUI X DataGrid 9.19, Jest 30
splitChapter(financialSoftwareGenai, 8, [
  [
    'ปัญหาสามระดับ และไฟล์ที่ผิดโดยตั้งใจ',
    'ผู้ใช้ MVP ขอเห็น exception บนหน้าจอ error กับ warning ต่างกันตรงไหน เมื่อไรต้องหยุดไฟล์ จุดผิดระดับไฟล์ batch และ entry และไฟล์ผิด 12 ไฟล์จากตัวสร้างแบบ BDD',
  ],
  [
    'ตัวแกะที่จดปัญหาลงฐานข้อมูล',
    'ตารางรหัสกับระดับความร้ายแรง ตัวล้างตารางที่ต้องเว้นบางตาราง ทางแก้คู่กับรหัส เทสต์ที่ล้ม 11 ตัว และช่องที่ Pydantic ฟ้องแต่ไม่มีรหัสจนไฟล์ผิดดูสะอาด',
  ],
  [
    'API ของ exception',
    'ไฟล์ที่หายจากรายการเพราะ INNER JOIN, ทำไมเทสต์ทั้งรหัสและข้อความ, ช่องที่เป็น None, 422 จากลำดับ route และบรรทัดต้นเหตุที่แยกเป็นอีก endpoint',
  ],
  [
    'หน้า Exceptions และไอคอนเตือน',
    'DataGrid ที่วันที่กลายเป็น Invalid Date บน MUI X รุ่นใหม่ ปุ่มดูบรรทัดต้นเหตุ และ has_exceptions ที่ติดไอคอนแดงหน้ารายการไฟล์',
  ],
  [
    'สถิติ batch และหน้าจอที่ยืดตามจอ',
    'component เดียวใช้สองหน้า กล่องสถิติที่สลับรหัส 22 กับ 27 จนเทสต์ของเล่มเองตก คอลัมน์ Application และ Grid ของ MUI 9 ที่ใช้ size แทน xs',
  ],
]);
written(financialSoftwareGenai, 'chapter-8-1/', { dateISO: '2026-12-11', readingMinutes: 8, videos: [] });
written(financialSoftwareGenai, 'chapter-8-2/', { dateISO: '2026-12-11', readingMinutes: 7, videos: [] });
written(financialSoftwareGenai, 'chapter-8-3/', { dateISO: '2026-12-11', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-8-4/', { dateISO: '2026-12-11', readingMinutes: 4, videos: [] });
written(financialSoftwareGenai, 'chapter-8-5/', { dateISO: '2026-12-11', readingMinutes: 6, videos: [] });
// บทที่ 9 แตกสี่ตอน: 9.1 = ต้นบทถึง 9.2.2 p.281-291 (Gantt, ฉาก Sally Saver, GET กับ log, regex สองตัว, ILIKE),
// 9.2 = 9.2.3-9.2.4 p.291-296 (หน้าค้นหา, getRowId, ลิงก์ batch, Playwright กับปุ่มที่ไม่มี id),
// 9.3 = 9.3-9.4 p.297-303 (ตาราง audit_log, เทสต์ AnyUrl, middleware, decorator, ตัวจดที่ทำให้คำขอพัง), 9.4 = 9.5-Summary p.303-310 (หน้า Audit Log, /32, modal, router)
// รันจริงบน Windows 11, Python 3.13, FastAPI 0.166.0, Pydantic 2.14.4, PostgreSQL ใน Docker, Next.js 16.5.0, MUI X DataGrid 9.19, Playwright บน Edge
splitChapter(financialSoftwareGenai, 9, [
  [
    'ค้นรายการ ACH: ฉากทดสอบและ API ค้นหา',
    'ลูกค้าโทรมาถามว่าเงินไปไหน ฉาก BDD ของ Sally Saver ที่ได้ 100.00 แทน 1.00, GET ที่ทิ้งคำค้นไว้ใน log, regex สองตัวที่แยกยอดเงินกับชื่อ และ ILIKE ที่ค้น Sally เฉย ๆ ไม่เจอ',
  ],
  [
    'หน้าค้นหา และเทสต์ Playwright',
    'interface, component และหน้า, getRowId เมื่อผลไม่มีช่อง id, ลิงก์ batch ที่ได้ 404 และเทสต์ Playwright ที่รอปุ่ม #searchbtn ซึ่งไม่มี id จนหมดเวลา',
  ],
  [
    'audit log และ middleware',
    'ตาราง audit_log ที่ขาดคอลัมน์ที่โค้ดของเล่มเองใช้ เทสต์ที่ AnyUrl ไม่รับ URL ครึ่งเดียว middleware ที่จดทุกคำขอ และตัวจดที่ทำให้เทสต์สิบตัวล้มกับคำค้นยาวได้ 500',
  ],
  [
    'หน้า Audit Log และ /32 ท้าย IP',
    'ตาราง audit บน DataGrid, ชื่อช่องที่ตรงกับ API, CIDR และ /32 ที่เพิ่งโผล่ตอนออกจาก API, กล่องรายละเอียดของแถว และ router ของ audit',
  ],
]);
written(financialSoftwareGenai, 'chapter-9-1/', { dateISO: '2026-12-12', readingMinutes: 9, videos: [] });
written(financialSoftwareGenai, 'chapter-9-2/', { dateISO: '2026-12-12', readingMinutes: 6, videos: [] });
written(financialSoftwareGenai, 'chapter-9-3/', { dateISO: '2026-12-12', readingMinutes: 7, videos: [] });
written(financialSoftwareGenai, 'chapter-9-4/', { dateISO: '2026-12-12', readingMinutes: 7, videos: [] });
// บทที่ 10 แตกหกตอน: 10.1 = ต้นบทถึง 10.2.2 p.311-319 (ลูกค้าบริษัท, blocker, ตารางบริษัท ENUM ที่อยู่ เบอร์, ข้อมูลปลอม, listing 10.8 ที่รันไม่ผ่าน),
// 10.2 = 10.2.3-10.2.4 p.319-326 (Testcontainers, ชื่อตารางที่ไม่ตรงกัน, API รายชื่อ, regex ของโลโก้, หน้ารายการ), 10.3 = 10.3-10.4 p.326-333 (หน้า dashboard,
// ไฟล์ ACH ของบริษัท, ชื่อยาวเกิน 16, แถวที่เป็นผลคูณ, JSON_AGG), 10.4 = 10.5 p.333-337 (batch ล่าสุดเป็นการค้นหา, ชื่อที่ตกทาง UUID, LPAD),
// 10.5 = 10.6 p.337-344 (ไฟล์ที่รอรับ, file_loaded, วันหยุดที่เขียนผิดช่อง), 10.6 = 10.7-Summary p.344-354 (วงเงิน, ตรวจที่ batch control, ยอดที่ไม่ใช่รายวัน, modal ของ exception)
// รันจริงบน Windows 11, Python 3.13, FastAPI 0.166.0, Pydantic 2.14.4, psycopg 3.3.10, testcontainers 4.15.0, PostgreSQL ใน Docker, Next.js 16.5.0, MUI X DataGrid 9.19
splitChapter(financialSoftwareGenai, 10, [
  [
    'ข้อมูลบริษัท: ตารางและบริษัทปลอม',
    'ลูกค้าบริษัทอยากเห็นอะไรมากกว่าคนทั่วไป ตารางบริษัทกับเลขภาษีหลายชนิด ach_company_id สิบหลัก UNIQUE ที่ไม่กันเบอร์ซ้ำ และสคริปต์ใส่บริษัทของเล่มที่รันไม่ผ่านสามจุด',
  ],
  [
    'Testcontainers และหน้ารายการบริษัท',
    'เทสต์ที่เปิดฐานข้อมูลของตัวเอง ชื่อตารางที่ไม่ตรงกันในเล่ม API รายชื่อบริษัท โลโก้เสียรูปเดียวที่ทำให้ทั้งรายการพัง และ DataGrid ที่คลิกได้ทั้งแถว',
  ],
  [
    'dashboard ของบริษัท และแถวที่เป็นผลคูณ',
    'หน้า dashboard สี่กล่อง ไฟล์ ACH ของบริษัทที่ชื่อยาวเกินช่อง 16 ตัว สอง LEFT JOIN ที่ได้ 6 แถวไม่ใช่ 5 และ JSON_AGG ที่ให้ฐานข้อมูลรวมเป็น array',
  ],
  [
    'batch ล่าสุดของบริษัท',
    'endpoint ค้นหาห้าทาง ชื่อที่มีจุดหรือเลข 0 ตกไปทาง UUID จนได้ 500 COALESCE ชื่อของบริษัทที่ไม่ใช่ลูกค้า และ join ข้อความกับตัวเลขที่ต้องเติมศูนย์',
  ],
  [
    'ไฟล์ที่รอรับ',
    'ตารางรอบของไฟล์ file_loaded ที่ดูแค่วันเดียวกัน อัปโหลดชื่อเดิมสองครั้งได้สองแถว และการเลื่อนวันหยุดไปวันจันทร์ที่เขียนลงผิดช่อง',
  ],
  [
    'วงเงินของบริษัท และ exception ที่บอกชื่อบริษัท',
    'เพดานเดบิตเครดิต ตรวจที่ batch control จนได้ exception ทุก batch ยอดต่อวันที่ไม่มีวันที่ใน query สีแดงเขียว และ modal ที่บอกบริษัทกับทางแก้',
  ],
]);
written(financialSoftwareGenai, 'chapter-10-1/', { dateISO: '2026-12-12', readingMinutes: 6, videos: [] });
written(financialSoftwareGenai, 'chapter-10-2/', { dateISO: '2026-12-12', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-10-3/', { dateISO: '2026-12-12', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-10-4/', { dateISO: '2026-12-12', readingMinutes: 4, videos: [] });
written(financialSoftwareGenai, 'chapter-10-5/', { dateISO: '2026-12-12', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-10-6/', { dateISO: '2026-12-12', readingMinutes: 7, videos: [] });
// บทที่ 11 แตกหกตอน: 11.1 = ต้นบทถึง 11.3 p.355-361 (sprint สุดท้าย, batch ของขวัญ 1 ดอลลาร์, addenda 710-716, batch header 104 ตัว),
// 11.2 = 11.3.1-11.4 p.361-367 (เก้าตาราง, ชื่อตาราง, ตัวคั่นในช่องกว้างคงที่, เทสต์ 712 ที่ล้มสองรอบ), 11.3 = 11.5 p.367-375 (regression test, batch_type,
// CCD ที่ถูกปฏิเสธ, addenda ผิดลำดับ), 11.4 = 11.6-11.7.1 p.375-379 (batch IAT บนหน้าไฟล์, LPAD ของเลขบัญชี, OFAC กับรายชื่อปลอม),
// 11.5 = 11.7.2 p.379-383 (fuzzystrmatch, Levenshtein, Daitch-Mokotoff, ตัวพิมพ์ใหญ่), 11.6 = 11.8-Summary p.383-392 (API, หน้า OFAC, สามเรื่องที่ยังใช้จริงไม่ได้)
// รันจริงบน Windows 11, Python 3.13, FastAPI 0.166.0, Pydantic 2.14.4, psycopg 3.3.10, PostgreSQL 19 ใน Docker (fuzzystrmatch 1.2), Next.js 16.5.0, MUI X DataGrid
splitChapter(financialSoftwareGenai, 11, [
  [
    'IAT: ของขวัญหนึ่งดอลลาร์ข้ามประเทศ',
    'ธนาคารที่เคยรับแต่รายการในประเทศ batch IAT ทีละบรรทัด FF3 กับ USDUSD addenda บังคับเจ็ดบรรทัดเพราะกติกา 94 ตัว และ batch header ตามเล่มที่ยาว 104 ตัว',
  ],
  [
    'ตารางของ IAT และตัวแกะบรรทัด 712',
    'เก้าตารางที่ไม่แตะชั้นที่ยังไม่แกะ ชื่อตารางที่เล่มเองใช้ปนกัน ช่องกว้างคงที่ที่มีตัวคั่นซ้อน เทสต์ 712 ที่ล้มสองรอบ และ Literal ที่ไม่ได้ตรวจอะไร',
  ],
  [
    'ต่อ IAT เข้ากับการโหลดไฟล์',
    'regression test ของ PPD ก่อนแก้ตัวแกะ เทสต์ที่ refactor เป็น query เดียว batch_type ที่ปฏิเสธไฟล์ CCD 66 แถว และ addenda สลับคู่เดียวที่ได้ exception สามแถว',
  ],
  [
    'IAT บน dashboard และรายชื่อ OFAC',
    'batch ที่ไม่มีชื่อบริษัท LEFT JOIN สองตาราง header เลขบัญชีที่ LPAD โชว์สี่ตัวแรก SDN list กฎหมายที่ต่อรองไม่ได้ และรายชื่อปลอมที่เล่นมุกทุกชื่อ',
  ],
  [
    'สแกนชื่อด้วย Levenshtein และเสียง',
    'fuzzystrmatch CTE ที่เก็บชื่อแล้วเทียบทุกคู่ คะแนนจากจำนวนตัวที่ต้องแก้ รหัสเสียง Daitch-Mokotoff และ CASH STEELER ที่ได้ 18.2 แต่รอดเพราะเสียง',
  ],
  [
    'API และหน้า OFAC',
    'เทสต์ที่ต้องได้สามแถว endpoint ที่คืน list ว่างก่อน DataGrid ที่มีลิงก์และเครื่องหมายถูก หน้าจอมือถือ และสามเรื่องที่ทำให้ยังใช้จริงไม่ได้',
  ],
]);
written(financialSoftwareGenai, 'chapter-11-1/', { dateISO: '2026-12-18', readingMinutes: 4, videos: [] });
written(financialSoftwareGenai, 'chapter-11-2/', { dateISO: '2026-12-18', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-11-3/', { dateISO: '2026-12-18', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-11-4/', { dateISO: '2026-12-18', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-11-5/', { dateISO: '2026-12-18', readingMinutes: 5, videos: [] });
written(financialSoftwareGenai, 'chapter-11-6/', { dateISO: '2026-12-18', readingMinutes: 6, videos: [] });
// บทที่ 12 (p.393-403 บทสุดท้ายของเล่ม) แตกสองตอน (ตอนสุดท้ายของเล่ม): 12.1 = ต้นบทถึง 12.2.5 p.393-398 (แผนที่ระบบ, asynchronous กับสถานะของไฟล์, ORM, API ที่ขาด, GraphQL,
// Docker, multitenant สองทาง, CI/CD, เทสต์, เปลี่ยนฐานข้อมูล), 12.2 = 12.3-Summary p.398-403 (กราฟข้ามเวลา, ฟอร์ม, dashboard สามขั้น, มือถือ, บัญชี, origination กับ return, Positive Pay, ค่าธรรมเนียม, ปิดเล่ม)
// บทนี้ไม่มีโค้ด ไม่ได้รันอะไรเพิ่ม ตัวเลขที่ชี้กลับเป็นผลที่รันไว้ในตอนก่อน ภาพทั้งหมดวาดเอง
splitChapter(financialSoftwareGenai, 12, [
  [
    'ไปต่อจากนี้: หลังบ้านกับโครงสร้างพื้นฐาน',
    'ไฟล์ใหญ่ที่ทำให้ผู้ใช้กดซ้ำจนเงินลงบัญชีสองรอบ ตอบก่อนแล้วทำเบื้องหลังพร้อมสถานะของไฟล์ ORM กับ API ที่ยังขาด ธนาคารที่สองบน dashboard เดียวกัน CI/CD และเทสต์ที่ยังบาง',
  ],
  [
    'ไปต่อจากนี้: หน้าจอ เรื่องเงิน และปิดเล่ม',
    'กราฟที่ดูข้ามเวลา dashboard ที่ผู้ใช้จัดเองสามขั้น บัญชีที่ลงซ้ำแล้วต้องย้อนสามขั้น ส่งไฟล์ออกกับรายการที่ถูกตีกลับ Positive Pay และแผนที่ทั้งเล่มจากตอนที่ 1 ถึง 57',
  ],
]);
written(financialSoftwareGenai, 'chapter-12-1/', { dateISO: '2026-12-18', readingMinutes: 9, videos: [] });
written(financialSoftwareGenai, 'chapter-12-2/', { dateISO: '2026-12-18', readingMinutes: 9, videos: [] });

const promptEngineeringInPractice = chapterEpisodes('prompt-engineering-in-practice', PROMPT_ENGINEERING_IN_PRACTICE_CHAPTERS);
// PE-CHAPTERS (writers add splitChapter/written lines for their chapter here, in chapter order)
// บทที่ 1 (p.3-18) แตกสองตอน: เปิดบท + 1.1-1.3 prompt คือ interface และทำไมต้องเป็นงานวิศวกรรม, 1.4-1.6 + แผนที่เล่ม ชิ้นส่วน วงจรชีวิต และสามมุมวินิจฉัย
splitChapter(promptEngineeringInPractice, 1, [
  [
    'prompt คือ interface ที่ต้องออกแบบ',
    'ticket หมื่นใบต่อวันกับความพลาด 1% ชิ้นส่วนห้าอย่างของ prompt สรุป PR แบบพิมพ์เล่นเทียบกับแบบออกแบบ นิยามของ prompt engineering และ prompt debt',
  ],
  [
    'prompt พังแบบไล่หาสาเหตุได้: วงจรชีวิตและสามมุมวินิจฉัย',
    'prompt สรุป incident ที่ถอดทีละชิ้น งานจัดระดับบั๊กของ Priya ผ่านสี่ช่วง ออกแบบ ทดสอบ ปรับแก้ ดูแล สามคำถามเมื่อ prompt พัง และแผนที่ของทั้งเล่ม',
  ],
]);
// ร่าง วิดีโอยังไม่มีใครตรวจ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz) หาร 1050
written(promptEngineeringInPractice, 'chapter-1-1/', { dateISO: '2026-12-04', readingMinutes: 9, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-1-1.mp4', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-1-2/', { dateISO: '2026-12-04', readingMinutes: 9, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-1-2.mp4', youtubeId: 'LisdgrTairw', unchecked: true }] });
// บทที่ 2 (p.21-42) แตกสามตอน: เปิดบท + 2.1-2.3 หกชิ้นส่วน คำสั่งและข้อจำกัด, 2.4-2.5 บริบทและพารามิเตอร์ขาเข้า, 2.6-2.8 รูปแบบคำตอบ ตัวคั่น และการประกอบ
splitChapter(promptEngineeringInPractice, 2, [
  [
    'หกชิ้นส่วนของ prompt: เริ่มจากคำสั่งกับข้อจำกัด',
    'prompt ที่มีป้ายกำกับครบหกชิ้น คำสั่งที่บอกงาน คนอ่าน และขอบเขต ผ่านตัวอย่างรีวิวโค้ดที่มีช่องโหว่ SQL injection และข้อจำกัดที่ตรวจได้ด้วยการนับ',
  ],
  [
    'บริบทกับพารามิเตอร์ขาเข้า: เบื้องหลังของงาน และช่องสำหรับของที่เปลี่ยน',
    'บริบทสองประโยคที่กลายเป็นแกนของสรุป ADR เทมเพลตวิเคราะห์ error log ที่ใช้ซ้ำได้ทุกเหตุ ปีกกาเดี่ยวกับปีกกาคู่ และ release note ที่ได้ไม่ครบ',
  ],
  [
    'รูปแบบคำตอบ ตัวคั่น และการประกอบทั้งหกชิ้น',
    'checklist ที่หน้าตาคงที่ ตัวคั่นแบบ backtick กับแท็ก XML ตอนที่ runbook มี backtick อยู่แล้ว prompt injection และสรุป GO หรือ NO-GO ที่ความยาวไม่ผ่านข้อจำกัด',
  ],
]);
written(promptEngineeringInPractice, 'chapter-2-1/', { dateISO: '2026-12-04', readingMinutes: 9, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-2-1.mp4', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-2-2/', { dateISO: '2026-12-04', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-2-2.mp4', youtubeId: 'xpPUafz7S8s', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-2-3/', { dateISO: '2026-12-04', readingMinutes: 9, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-2-3.mp4', youtubeId: 'pgZpSF9FpIk', unchecked: true }] });
// บทที่ 3 (p.43-59) แตกสามตอน: เปิดบท + 3.1 ความแม่น, 3.2 ความตรง, 3.3-3.4 ความกระชับ ตัวเก็บงาน และแบบฝึกหัด
splitChapter(promptEngineeringInPractice, 3, [
  [
    'ถ้อยคำของ prompt: เริ่มที่ความแม่น',
    'สามอาการที่ชี้ไปสามตัวปรับ แผนผัง CI/CD สองเวอร์ชันที่ต่างกันแค่ถ้อยคำ ประกาศย้าย Auth API ที่บอกครบทุกข้อเท็จจริง และตารางว่าเมื่อไรควรแม่นสูงหรือต่ำ',
  ],
  [
    'ความตรง: สั่งตรง ๆ หรือพูดอ้อม ๆ',
    'ประโยคขอเกลือ การเปลี่ยน API ที่ได้บทวิเคราะห์เมื่อถามอ้อม และได้คำตัดสินว่ายังไม่พร้อมปล่อยเมื่อสั่งตรง กับเทสต์ flaky ใน CI',
  ],
  [
    'ความกระชับ และการเก็บงานถ้อยคำ',
    'สรุปเหตุขัดข้องจากบันทึกเวรด้วยคำสั่งหกสิบกว่าคำเทียบกับบรรทัดเดียว ค่า token ที่ทบกัน บอกสิ่งที่ต้องการแทนข้อห้าม น้ำเสียง และคำถามเทียบกับประโยคบอกเล่า',
  ],
]);
written(promptEngineeringInPractice, 'chapter-3-1/', { dateISO: '2026-12-04', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-3-1.mp4', youtubeId: '8-2G8LBef14', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-3-2/', { dateISO: '2026-12-04', readingMinutes: 5, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-3-2.mp4', youtubeId: 'K2-g3iF4BUc', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-3-3/', { dateISO: '2026-12-04', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-3-3.mp4', youtubeId: 'LpKlajUcqUQ', unchecked: true }] });
// บทที่ 4 (p.60-82) แตกสี่ตอนตามกลุ่มของเล่ม: เปิดบท + 4.1-4.3 แพตเทิร์นคืออะไร role assignment และ delimiter, 4.4-4.5 template และ repetition, 4.6-4.7 self-reflection และ inversion, 4.8-4.9 + แบบฝึกหัด refinement และ comment-driven generation
splitChapter(promptEngineeringInPractice, 4, [
  [
    'แพตเทิร์นของ prompt: เริ่มที่ role assignment กับ delimiter',
    'แปดแพตเทิร์นในสามกลุ่ม คำอธิบาย PR ที่ได้หัวข้อ How to Review เพิ่มเมื่อใส่บทบาท บทบาทที่ดีมีอาชีพ สายงาน และผลงานที่วัดได้ และเทมเพลตหาต้นเหตุ connection pool เต็มจากสามแหล่งที่แยกด้วยตัวคั่น',
  ],
  [
    'template กับ repetition: คุมหน้าตาคำตอบ และวาง prompt ซ้ำสองรอบ',
    'สรุป postmortem ห้าช่องที่เทียบกันง่าย แต่ต้นเหตุไม่ตรงกันเมื่อไม่ได้ใส่ข้อมูลจริง ผลวิจัย 47 จาก 70 กรณี การเลือกวิธีเขียน log สี่แบบ และ prompt ยาวแค่ไหนถึงยังคุ้มที่จะวางซ้ำ',
  ],
  [
    'self-reflection กับ inversion: ให้โมเดลวิจารณ์งาน และถามกลับ',
    'แผนรับวิศวกรใหม่หกสัปดาห์ที่การวิจารณ์ตัวเองหาเจอสามเรื่องที่ขาด การพลิกจากสั่งงานเป็นส่งงานไปให้ถาม และสามคำถามจากสามบทบาทต่อแผนแยก Rails monolith เป็นห้าเซอร์วิส',
  ],
  [
    'refinement กับ comment-driven generation: แก้ตามคำวิจารณ์ และรวมคอมเมนต์ในรอบเดียว',
    'สองทางจากคำตอบแรกไปถึงฉบับปรับปรุง เอกสาร POST /orders ที่ผ่านสามรอบ RFC เรื่อง rate limit กับคอมเมนต์ที่ผูกกับข้อความ และงานที่ต่อหลายแพตเทิร์นเข้าด้วยกัน',
  ],
]);
written(promptEngineeringInPractice, 'chapter-4-1/', { dateISO: '2026-12-06', readingMinutes: 10, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-4-1.mp4', youtubeId: '2edY0zDXvEo', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-4-2/', { dateISO: '2026-12-06', readingMinutes: 10, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-4-2.mp4', youtubeId: 'tcg8g30Pd8w', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-4-3/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-4-3.mp4', youtubeId: '6lfNcy6QDWs', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-4-4/', { dateISO: '2026-12-06', readingMinutes: 10, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-4-4.mp4', youtubeId: 'YRQi9qfmNNQ', unchecked: true }] });
// บทที่ 5 (p.83-95) แตกสองตอน: เปิดบท + 5.1-5.2 prompt template คืออะไร และเทมเพลตแปลง ticket เป็นแผน, 5.3 + แบบฝึกหัด เทมเพลตสองขั้นสำหรับแผน refactor
splitChapter(promptEngineeringInPractice, 5, [
  [
    'prompt template: prompt ตัวเดียวที่ใช้ซ้ำได้ทุก ticket',
    'แกนที่คงที่ (คำสั่ง ข้อจำกัด รูปแบบคำตอบ) กับพารามิเตอร์ที่เปลี่ยนทุกครั้ง เส้นทางห้าขั้นที่จบด้วยการตรวจผล สามชั้นที่ประกอบเป็นเทมเพลต และแผนนโยบายหมุนเวียน API key ในเล่มที่ได้จำนวนหัวข้อตรงทุกข้อ',
  ],
  [
    'เทมเพลตสองขั้น: ให้โมเดลถามก่อน แล้วค่อยวางแผน refactor',
    'โมดูลออกบิลอายุเจ็ดปีกับตาราง billing_events ที่งาน analytics อ่านอยู่ คำถามสามข้อจาก inversion คำตอบของทีมที่กลายเป็นแผนผ่าน refinement แผนที่ให้มาเกินช่อง และห้าโจทย์ลองทำเอง',
  ],
]);
written(promptEngineeringInPractice, 'chapter-5-1/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-5-1.mp4', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-5-2/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-5-2.mp4', unchecked: true }] });
// บทที่ 6 (p.96-120) แตกสามตอน: เปิดบท + 6.1 ข้อความสามชนิดของโมเดลแบบแชต, 6.2-6.3 system prompt กับ user prompt และตัวอย่าง Linear กับ Harvest, 6.4 + แบบฝึกหัด คำถามข้อเดียวที่ใช้แยก prompt
splitChapter(promptEngineeringInPractice, 6, [
  [
    'system, user, assistant: ข้อความสามชนิดของโมเดลแบบแชต',
    'prompt ก้อนเดียวที่ต้องก๊อปปี้ทุกครั้ง จากเขียนต่อประโยคมาเป็นรายการข้อความ ผู้ช่วยแก้ API ที่ตอบเรื่อง 401 ได้โดยไม่ต้องเล่าซ้ำ ช่องตัวแปรที่อยู่ฝั่ง user และ system ที่คงที่จนแคชได้',
  ],
  [
    'system prompt กับ user prompt: อะไรคงที่ อะไรเปลี่ยน',
    'system prompt คือใบบรรยายงานของโมเดล คำว่า "หรือ" ที่บอกให้แยก หกชิ้นส่วนไปอยู่ฝั่งไหน issue ใน Linear ที่มาตรฐานอยู่ที่เดียว user prompt สามแบบ และรายงานประจำวันสำหรับ Harvest',
  ],
  [
    'แยก prompt ด้วยคำถามข้อเดียว และเมื่อไรไม่ต้องแยก',
    'ผ่า prompt รีวิวแผน rollout ทีละขั้น ข้อตัดสินเร็ว อีเมลขอโทษไม่กี่ฉบับกับหลายพันฉบับต่อวัน ความผิดพลาดสี่แบบ และหกโจทย์ลองทำเอง',
  ],
]);
written(promptEngineeringInPractice, 'chapter-6-1/', { dateISO: '2026-12-06', readingMinutes: 5, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-6-1.mp4', youtubeId: 'M6_f_zSDSoo', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-6-2/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-6-2.mp4', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-6-3/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-6-3.mp4', unchecked: true }] });
// บทที่ 7 (p.121-134) แตกสองตอน: เปิด Part 3 + เปิดบท + 7.1-7.2 + ต้น 7.3 in-context learning zero-shot และเมื่อไรควรเพิ่มตัวอย่าง, 7.3.1-7.3.5 ตัวอย่าง CI หน้าตาและการเลือกตัวอย่าง แบบต่อยอด และโจทย์
splitChapter(promptEngineeringInPractice, 7, [
  [
    'in-context learning กับ zero-shot: เริ่มจากไม่มีตัวอย่าง',
    'สามบทของ Part 3 รีวิวแอปที่ได้ Negative ทั้งแบบมีและไม่มีตัวอย่าง ทำไมจบคำขอแล้วตัวอย่างก็หายไป ต่างจาก fine-tuning ตรงไหน ทางเดินจาก zero-shot ไป few-shot และป้าย alert ที่ทีมตั้งเอง',
  ],
  [
    'few-shot: ตัวอย่างสองตัวที่เลือกอย่างตั้งใจ',
    'ข้อความส่งต่องานเมื่อ CI ล้มที่ได้สี่ช่องของทีม ตัวอย่างที่หน้าตาไม่ตรงกันจนคำตอบมีย่อหน้าแถม endpoint รีเซ็ต MFA ที่ได้ Public เพราะตัวอย่างแคบ แบบต่อยอดสามแบบ และสี่โจทย์ลองทำเอง',
  ],
]);
written(promptEngineeringInPractice, 'chapter-7-1/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-7-1.mp4', youtubeId: 'yOuzFMRAbEI', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-7-2/', { dateISO: '2026-12-06', readingMinutes: 10, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-7-2.mp4', unchecked: true }] });
// บทที่ 8 (p.135-147) แตกสองตอน: เปิดบท + 8.1-8.3 ทำไมต้องถามหลายครั้ง temperature จำนวนครั้ง mean และ mode, 8.4-8.6 self-consistency best-of-N เมื่อไรคุ้ม และโจทย์
splitChapter(promptEngineeringInPractice, 8, [
  [
    'ถามหลายครั้งแล้วรวมผล: ค่าเฉลี่ยกับเสียงข้างมาก',
    'runbook เดียวกันได้ 6 ครั้งหนึ่ง 8 อีกครั้ง temperature ที่พอดี ถามกี่ครั้งในแชตแยก ค่าเฉลี่ย 7.0 ที่ช่วงห่างของคะแนนบอกอะไรเพิ่ม และ alert ที่โหวตได้ P1 สามต่อหนึ่ง',
  ],
  [
    'self-consistency กับ best-of-N: เทียบย่อหน้าและเลือกฉบับที่ดีที่สุด',
    'ร่าง root cause สามฉบับที่ตรงกันเรื่องจุดชนวนแต่มองสาเหตุต่างกัน prompt ผู้ตรวจที่เทียบร่าง รายงานผู้บริหารที่ตั้งเกณฑ์ก่อนอ่าน เมื่อไรคุ้มที่จะถามหลายครั้ง และห้าโจทย์ลองทำเอง',
  ],
]);
written(promptEngineeringInPractice, 'chapter-8-1/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-8-1.mp4', youtubeId: 'rhZvNOoFot4', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-8-2/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-8-2.mp4', unchecked: true }] });
// บทที่ 9 (p.148-164) แตกสามตอน: เปิดบท + 9.1 chain of thought, 9.2 meta prompting, 9.3 ReAct + รูป 9.1 + โจทย์ + สรุปบท
splitChapter(promptEngineeringInPractice, 9, [
  [
    'chain of thought: ให้โมเดลเขียนขั้นคิดให้ตรวจได้',
    'canary ที่ error rate เพิ่งเกินเกณฑ์ ถามตรง ๆ ได้ NO-GO แต่ไม่เห็นขั้นคิด สั่งให้คิดทีละสัญญาณ ใส่ตัวอย่างวิธีชั่งของทีม เมื่อไรไม่ต้องสั่งเพราะโมเดลคิดเองอยู่แล้ว และเมื่อไรถามตรง ๆ ก็พอ',
  ],
  [
    'meta prompting: ให้ prompt ช่วยเขียน prompt',
    'คำบรรยายงานที่กว้างได้เทมเพลตกว้าง meta prompt ที่มีกฎหกข้อ เทมเพลตประเมินความเสี่ยงของ pull request ที่ได้ในรอบเดียว PR #847 ที่ได้ High เพราะทางเสี่ยงสุดไม่มี integration test และเมื่อไรควรเขียนเทมเพลตเอง',
  ],
  [
    'ReAct: คิด ลงมือหา แล้วคิดใหม่',
    'dashboard ค้างหกชั่วโมงครึ่งที่ alert ไม่บอกว่าพังขั้นไหน วง Thought Action Observation system prompt ที่มีเงื่อนไขหยุด สามรอบจนเจอ null ใน user_segment ReAct หรือ CoT เลือกแพตเทิร์นจากรูป 9.1 และห้าโจทย์ลองทำเอง',
  ],
]);
written(promptEngineeringInPractice, 'chapter-9-1/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-9-1.mp4', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-9-2/', { dateISO: '2026-12-06', readingMinutes: 5, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-9-2.mp4', youtubeId: '3oauU6NnaMM', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-9-3/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-9-3.mp4', youtubeId: 'uB_tZvhfkoc', unchecked: true }] });
// บทที่ 10 (เปิด Part 4 + p.165-190) แตกห้าตอน: เปิด Part 4 + เปิดบท + 10.1 ทำไม prompt โดนเจาะได้, 10.2 prompt injection, 10.3 jailbreaking กับคำสั่งที่ขัดกัน,
// 10.4 ห้าวิธี hardening + รูป 10.2, 10.5 เพดานของการป้องกันด้วย prompt + โจทย์ + ปิดบท
splitChapter(promptEngineeringInPractice, 10, [
  [
    'ทำไม prompt ทุกตัวถึงโดนเจาะได้',
    'แชตบอตที่เผยข้อมูลลูกค้าเพราะข้อความประโยคเดียว โมเดลที่อ่านคำสั่งกับข้อความผู้ใช้เป็นสายเดียว trusted กับ untrusted input และบอตสรุปเหตุขัดข้องที่ทำตามบรรทัดปลอมจนเติมตัวคั่นกับการบอกสถานะ',
  ],
  [
    'prompt injection: คำสั่งที่มากับข้อความผู้ใช้และเอกสาร',
    'แชตบอตร้านค้าที่ส่งออกรายชื่อลูกค้าเพราะข้อห้ามคลุมแค่กรณีเดียว ฉบับที่มีขอบเขต กฎ และประโยคสำรอง คำสั่งปลอมที่ซ่อนระหว่างหน้า 4 กับ 5 ของรายงาน และการขีดเขตให้เอกสาร',
  ],
  [
    'jailbreaking กับคำสั่งที่ขัดกันเอง',
    'CodeBot ที่ชวนผู้ช่วยรีวิวโค้ดให้ทิ้งข้อจำกัด ให้สมมุติ สวมบท ไต่ระดับ เขียนแบบ closed-world บอต HR ที่ข้อช่วยเหลือชนะข้อห้ามเมื่อหัวหน้าอ้างว่าด่วน และทำไม "ช่วยเหลือดีแต่ปลอดภัย" ยังไม่ใช่ข้อจำกัด',
  ],
  [
    'ห้าวิธีทำ prompt ให้แข็งแรง',
    'บอตแจ้ง deploy ที่เติมตัวคั่น การบอกสถานะ ขอบเขต ประโยคสำรอง และส่งเท่าที่จำเป็นทีละขั้น แต่ละวิธีกันอะไร ลองยิงก่อนปล่อย และบอตคัดแยก ticket ที่เหลือคำตอบแค่สองบรรทัดจนไม่มีที่ให้รั่ว',
  ],
  [
    'เพดานของการป้องกันด้วย prompt',
    'ทำไม prompt ลดโอกาสได้แต่รับประกันไม่ได้ สามสถานการณ์ที่เขียน prompt ใหม่ไม่ช่วย ผู้ช่วยคู่มือวิศวกรรมที่ครบห้าวิธีแต่ค่อย ๆ หลุดในบทสนทนายาว งานระดับระบบ และห้าโจทย์ลองทำเอง',
  ],
]);
written(promptEngineeringInPractice, 'chapter-10-1/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-10-1.mp4', youtubeId: 'ZsxzEVYnmxg', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-10-2/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-10-2.mp4', youtubeId: 'LmhZs7R8xa4', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-10-3/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-10-3.mp4', youtubeId: 'NyDFU3tySbw', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-10-4/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-10-4.mp4', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-10-5/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-10-5.mp4', unchecked: true }] });
// บทที่ 11 (p.191-218) แตกห้าตอน: เปิดบท + 11.1 ทำไมต้องจัดการ prompt และหกเสา, 11.2 สี่ขั้นของการจัดการ, 11.3 เจ็ดช่วงของวงจรชีวิต,
// 11.4-11.5 governance กับสัญญาณที่ใช้เลือกว่าจะแก้ตัวไหน, 11.6 สิบ anti-pattern + โจทย์ + 11.7 + ปิดเล่ม
splitChapter(promptEngineeringInPractice, 11, [
  [
    'ทำไม prompt ต้องมีคนดูแล',
    'prompt สามตัวที่กลายเป็น 37 ตัวในหกสัปดาห์ ไล่บั๊ก 4 ชั่วโมงแต่แก้ 11 นาที สามแบบที่ทีมพัง หกเสาของการจัดการ และ prompt ทักทายสี่ฉบับที่ไม่มีเจ้าของ',
  ],
  [
    'สี่ขั้นของการจัดการ prompt',
    'เครื่องมือสุดสัปดาห์ที่ไม่มีใครเล่าประวัติ prompt ได้ จากฝังในโค้ด ไฟล์ใน version control prompt store จนถึง PMS งานปรับน้ำเสียง 45 นาทีที่กินสามวัน และเวอร์ชัน 8 ที่ไม่มีใครอนุมัติ',
  ],
  [
    'เจ็ดช่วงของชีวิต prompt',
    'ร่างที่เพื่อนเอาไปทดสอบต่อไม่ได้ ร่าง ทดสอบ อนุมัติ deploy เฝ้าดู ปรับปรุง ปลดระวาง action items ที่หายเพราะแก้คำเดียว และแอปที่เรียกผ่านป้ายแทนเลขเวอร์ชัน',
  ],
  [
    'ใครแก้อะไรได้ และสัญญาณว่าควรแก้ตัวไหน',
    'บอตที่น้ำเสียงไหลตั้งแต่เลิกให้คนที่สองอนุมัติ สี่บทบาท สามแบบของการอนุมัติ ถอยกลับในไม่กี่วินาที สัญญาณสี่กลุ่ม รีวิวประจำไตรมาส และชุดทดสอบที่หยุดโตมา 18 เดือน',
  ],
  [
    'สิบอาการที่ทีมเจอบ่อย และปิดเล่ม',
    'คำที่ผิดคำเดียวแต่ค้างทั้งสุดสัปดาห์ สิบ anti-pattern ในสี่กลุ่มพร้อมทางแก้ โจทย์ลองทำเอง และมองย้อนจากวงจรสี่ช่วงในบทที่ 1 มาถึงเจ็ดช่วงในบทสุดท้าย',
  ],
]);
written(promptEngineeringInPractice, 'chapter-11-1/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-11-1.mp4', youtubeId: '_q8cKPhC_SE', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-11-2/', { dateISO: '2026-12-06', readingMinutes: 9, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-11-2.mp4', youtubeId: 'TRlW6S0iTPY', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-11-3/', { dateISO: '2026-12-06', readingMinutes: 10, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-11-3.mp4', youtubeId: 'LbksRu_UzdQ', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-11-4/', { dateISO: '2026-12-06', readingMinutes: 10, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-11-4.mp4', youtubeId: 'evVF4dRy1yE', unchecked: true }] });
written(promptEngineeringInPractice, 'chapter-11-5/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/prompt-engineering-in-practice/chapter-11-5.mp4', youtubeId: 'tBpV4lTTh4A', unchecked: true }] });

/**
 * ต้นฉบับสองบทเล่าจบในตอนเดียว: ถอดแถวของบท `from` ออก แล้วให้ตอนสุดท้ายของบท `into` รับเลขบทนั้นไปด้วย
 * เรียกหลัง splitChapter() ของบท `into`
 */
function mergeChapterInto(list: ReadEpisode[], into: number, from: number): void {
  const i = list.findIndex((e) => e.href === `chapter-${from}/`);
  const last = list.map((e) => e.chapters.includes(into)).lastIndexOf(true);
  if (i === -1 || last === -1) throw new Error(`reads.ts: รวมบทที่ ${from} เข้ากับบทที่ ${into} ไม่ได้`);
  list[last] = { ...list[last], chapters: [...list[last].chapters, from] };
  list.splice(i, 1);
}

const peopleware = chapterEpisodes('peopleware', PEOPLEWARE_CHAPTERS);
// PW-CHAPTERS (writers add splitChapter/written lines for their chapter here, in chapter order)
// บทที่ 1 (p.3-5) พร้อมคำนำและช่วงเปิดภาคที่ 1: เวลาของหัวหน้าไปอยู่กับเทคนิค ตัวเลขโปรเจกต์ที่ล่ม High-Tech Illusion และชื่อที่ดีกว่าคำว่าการเมือง
splitChapter(peopleware, 1, [
  [
    'งานเทคนิคไม่ยาก ทำไมโปรเจกต์ยังล่ม',
    'ปฏิทินหนึ่งสัปดาห์ของหัวหน้าทีม คนสองคนที่เลิกตอบกัน ตัวเลขจากกว่า 500 โปรเจกต์ และทำไมคำว่าการเมืองทำให้เราเลิกคิด',
  ],
]);
// ยังไม่มีวิดีโอ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz ไม่รวมภาพ) หาร 1050
written(peopleware, 'chapter-1-1/', { dateISO: '2026-12-23', readingMinutes: 8, videos: [] });
// บทที่ 2 (p.7-11) แตกสองตอน: คุมคนแบบสายผลิต (ความผิดพลาด แรงกดดัน คนแทนกันได้), เวลาที่ใช้คิดและคนที่ทำให้ทีมเข้ากัน
splitChapter(peopleware, 2, [
  [
    'ทักษะตรงทุกช่อง แต่งานช้าลง',
    'คนที่ตารางบอกว่าแทนกันได้ กฎอนุมัติที่ทำให้คนเลิกลอง ทางตันที่ควรเล่าให้กันฟัง และคำว่าสู้ ๆ ที่ทำให้คนปิดคอมกลับบ้าน',
  ],
  [
    'ทุกคนทำงานเต็มร้อย แล้วใครคิด',
    'รายงานที่เสร็จตรงเวลาแต่ไม่มีใครเปิด เวลาคิดที่มีแค่ราว 5% ทำไมยิ่งรีบยิ่งต้องนั่งคุยกัน และคนที่ปิดงานได้ศูนย์ชิ้นแต่ทำให้สองทีมเข้าใจตรงกัน',
  ],
]);
written(peopleware, 'chapter-2-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
written(peopleware, 'chapter-2-2/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 3 (p.13-18): OT กับ undertime คนที่หยุดทำงานไม่ได้ และสูตรที่นับคนลาออก
splitChapter(peopleware, 3, [
  [
    'ทำ OT แล้วได้งานเพิ่มจริงไหม',
    'สอง sprint ที่รวมกันแล้วเท่าเดิม คนขยันที่สุดที่ยื่นใบลาออก ผลได้หารต้นทุนเมื่อนับค่าหาคนแทน และตัวหาร 40 ที่ทำให้ตัวเลขดูดี',
  ],
]);
written(peopleware, 'chapter-3-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 4 (p.19-23): สิทธิ์หยุดการปล่อยงาน มาตรฐานของคนทำกับของตลาด และคุณภาพที่ฟรี
splitChapter(peopleware, 4, [
  [
    'ใครกดปุ่ม "ยังไม่ปล่อย" ได้',
    'ที่นั่ง 7A ที่ขายให้คนสองคน เดดไลน์ที่ลดคุณภาพโดยไม่มีใครพูด คุณภาพเป็นของฟรีได้ยังไง และทำไมคนทำถึงโกรธ',
  ],
]);
written(peopleware, 'chapter-4-1/', { dateISO: '2026-12-23', readingMinutes: 8, videos: [] });
// บทที่ 5 (p.25-29): กฎของพาร์กินสันกับข้อมูล 103 โปรเจกต์ (Table 5-3)
splitChapter(peopleware, 5, [
  [
    'ไม่บีบเดดไลน์แล้วคนจะอู้ไหม',
    'ทายห้าแท่งจาก 103 โปรเจกต์ คนหนึ่งตัดสามสิบอีกคนบวกไว้ก่อน สามคำถามเมื่องานไม่เดิน และงานจุกจิกที่ขยายจนเต็มวัน',
  ],
]);
written(peopleware, 'chapter-5-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 6 (p.31-34): คำสัญญาของเครื่องมือ คิวงานที่ยาว และหน้าที่ของหัวหน้า จบภาคที่ 1
splitChapter(peopleware, 6, [
  [
    'เครื่องมือที่สัญญาว่าทีมเร็วขึ้นสองเท่า',
    'คิดเลขก่อนซื้อ ทำไมเขียนโค้ดเหลือศูนย์ก็ยังเร็วขึ้นแค่ 1.43 เท่า คิวงานที่ควรปฏิเสธ และหนึ่งอย่างที่หัวหน้ายกออกให้ทีมได้',
  ],
]);
written(peopleware, 'chapter-6-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 7 (หน้าเปิด Part II กับบทที่ 7 p.35-40) ตอนเดียว: ผังที่นั่งที่ไม่พูดถึงงาน กับบันทึกหนึ่งวันของทีม
splitChapter(peopleware, 7, [
  [
    'ใครเป็นคนออกแบบที่ทำงานของเรา',
    'ผังที่นั่งใหม่สวยทุกอย่าง แต่ไม่มีบรรทัดไหนบอกว่าแต่ละทีมทำงานกันยังไง ลองจดหนึ่งวันธรรมดาแล้ววางทับผัง และเปลี่ยน "ขอที่เงียบ" เป็นคำขอที่ตอบได้',
  ],
]);
written(peopleware, 'chapter-7-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 8 (p.41-48) แตกสองตอน: ทำไมงานเสร็จนอกเวลากับสิ่งที่ไม่ได้อธิบายความเร็ว, ที่ทำงานของคนที่ทำได้ดีกับคนบริษัทเดียวกัน
splitChapter(peopleware, 8, [
  [
    'ทำไมคนมาทำงานนอกเวลา',
    'งานของทีมไปเสร็จตอนเจ็ดโมงเช้ากับสามทุ่ม จ้างคนเก๋ากว่าหรือเปลี่ยนภาษาจะช่วยไหม ผลการแข่งเขียนโปรแกรมที่ให้ทุกคนนั่งทำที่โต๊ะตัวเอง และเรื่องที่ทุกคนรู้แต่ไม่มีใครตัดสิน',
  ],
  [
    'คนบริษัทเดียวกัน ผลงานมักใกล้กัน',
    'คนที่ลาออกสามคนพูดตรงกันว่าไม่มีเวลาคิด กลุ่มที่ทำได้ดีที่สุดนั่งทำงานอยู่ที่แบบไหน ห้องดีทำให้คนเก่งหรือคนเก่งเลือกห้องดี และทำไมหัวหน้าควรสนใจทั้งสองกรณี',
  ],
]);
written(peopleware, 'chapter-8-1/', { dateISO: '2026-12-23', readingMinutes: 8, videos: [] });
written(peopleware, 'chapter-8-2/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 9 (p.49-55) แตกสองตอน บวก Intermezzo (p.57-60) บทคั่นที่ไม่มีเลขบท เก็บเป็น 9-3
splitChapter(peopleware, 9, [
  [
    'ที่ทำงานราคาถูกแพงกว่าที่คิด',
    'ประหยัดค่าเช่าได้เดือนละแสนหก แต่เสียเวลาแค่วันละ 16 นาทีต่อคนก็ขาดทุน วิธีคิดจุดคุ้มทุนของตัวเอง ขั้นต่ำที่ IBM ไปเฝ้าดูมาจริง และวิธีตรวจคำอ้างที่บอกว่าเปิดโล่งแล้วดีขึ้น',
  ],
  [
    'เสียงดังอยู่ในบั๊ก หรืออยู่แค่ในใจ',
    'บั๊กเก้าในสิบสองตัวเขียนในสองสัปดาห์ที่ข้างโต๊ะเสียงดัง สรุปได้แค่ไหน ห้องประชุมที่จองไว้คนเดียวบอกอะไร และทำไมนั่งได้ครบทุกคนยังไม่พอ',
  ],
  [
    'Intermezzo: วัดผลงานตัวเองยังไงไม่ให้ทีมกลัว',
    'บทคั่นระหว่างบทที่ 9 กับ 10 ตารางจัดอันดับที่พังในสามวัน ให้คนทำงานเลือกตัววัดเอง กฎของกิลบ์ และทำไมหัวหน้าควรเห็นแค่ค่าเฉลี่ยที่ไม่มีชื่อ',
  ],
]);
written(peopleware, 'chapter-9-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
written(peopleware, 'chapter-9-2/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
written(peopleware, 'chapter-9-3/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 10 (p.61-66) แตกสองตอน: ช่องว่างระหว่างนัดกับ flow, ค่า E และการนับชั่วโมงที่ไม่ถูกตัด
splitChapter(peopleware, 10, [
  [
    'นั่งโต๊ะทั้งวัน ทำไมงานไม่เสร็จ',
    'ประชุมแค่สองนัดแต่งานไม่ขยับ ลองเรียงช่องว่างของวันจากยาวไปสั้น เวลาไต่กลับที่ไม่มีใครเห็น ภาวะที่เรียกว่า flow และทำไมหัวหน้ามองไม่เห็นปัญหานี้',
  ],
  [
    'เพิ่มคน หรือแก้ห้องก่อน',
    'คนใหม่ในห้องเดิมให้เวลาคิดเพิ่มสัปดาห์ละกี่ชั่วโมง ค่า E ที่คิดได้เองในหนึ่งสัปดาห์ เลขเท่าไรถึงเรียกว่าดี และทำไมแผ่นนี้ต้องไม่ไปถึงฝ่ายบุคคล',
  ],
]);
written(peopleware, 'chapter-10-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
written(peopleware, 'chapter-10-2/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 11 (p.67-71) ตอนเดียว: โทรศัพท์และอีเมลของเล่ม เทียบกับแชตของทีม และเวรรับเรื่อง
splitChapter(peopleware, 11, [
  [
    'ข้อความแบบไหนควรได้ขัดคนที่กำลังคิด',
    '214 ข้อความในหนึ่งสัปดาห์ มีกี่ข้อความที่รอสองชั่วโมงไม่ได้ สองคำถามก่อนกดส่ง ทำไมปิดเสียงอย่างเดียวไม่พอ และทำไมคนอยู่เวรไม่ควรถืองานยาก',
  ],
]);
written(peopleware, 'chapter-11-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 12 (p.73-77) ตอนเดียว: หูฟังหรือห้อง รวมโต๊ะเป็นทีม และการพูดเรื่องที่ทำงานซ้ำ ๆ
splitChapter(peopleware, 12, [
  [
    'บ่นเรื่องเสียง ได้หูฟังมาแทน',
    'ลองใส่จริงสองวันแล้วนับดูว่าหูฟังแก้อะไรและเหลืออะไร ของที่หายไปโดยไม่มีช่องให้กรอก ขอรวมโต๊ะเป็นทีมแทนห้องส่วนตัว และโพลหนึ่งข้อที่ทำให้คนเริ่มพูด',
  ],
]);
written(peopleware, 'chapter-12-1/', { dateISO: '2026-12-23', readingMinutes: 8, videos: [] });
// บทที่ 13 (p.79-89) แตกสองตอน: ใครควรออกแบบและ meta-plan ของ Alexander, สี่แพตเทิร์นของผู้เขียน จบภาคที่ 2
splitChapter(peopleware, 13, [
  [
    'ใครควรเป็นคนวาดผังโต๊ะของเรา',
    'คำขอเรื่องที่นั่งแบบไหนมักผ่าน แบบที่วาดครบทุกอย่างแต่พังก่อนเที่ยง กติกาสามข้อที่ใช้แทนแบบทั้งแผ่น และทำไมออฟฟิศควรโตเหมือนโค้ด',
  ],
  [
    'มีมุมว่างกับเงินก้อนเดียว วางอะไรก่อน',
    'เริ่มวางจากที่นั่งที่ต้องเงียบที่สุดแล้วไล่ออกมา เงิน 96,000 บาทไปอยู่ตรงไหน ทำไมบางมุมทุกคนได้แสง และตัวเลขสิบวันแรกในมุมใหม่',
  ],
]);
written(peopleware, 'chapter-13-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
written(peopleware, 'chapter-13-2/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 14 (หน้าเปิดภาคที่ 3 กับบทที่ 14 p.91-97): บรรทัด "เข้ากับทีม" ในใบให้คะแนน แรงดึงเข้าหาค่ากลาง และ entropy ขององค์กร
splitChapter(peopleware, 14, [
  [
    '"ไม่ค่อยเข้ากับทีม" แปลว่าอะไร',
    'ผู้สมัครที่ทำงานได้ดีที่สุดตกเพราะบรรทัดเดียว ห้าคนให้ความหมายไม่ตรงกันเลย อะไรที่หัวหน้าสอนได้และสอนไม่ได้ และทำไมทีมถึงเหมือนกันขึ้นเรื่อย ๆ โดยไม่มีใครตั้งใจ',
  ],
]);
written(peopleware, 'chapter-14-1/', { dateISO: '2026-12-23', readingMinutes: 8, videos: [] });
// บทที่ 15 (p.99-102): นำด้วยตำแหน่งกับนำด้วยการช่วยให้คนอื่นทำได้ และสิ่งที่ขวางของใหม่
splitChapter(peopleware, 15, [
  [
    'ไม่มีตำแหน่ง แล้วนำใครได้ไหม',
    'คำสั่งของหัวหน้าทำให้คนกดรันเทสต์ซ้ำมากขึ้น แต่เทสเตอร์คนหนึ่งทำให้มันเกือบหายไป เธอเริ่มจากงานของทีมอื่น ใครต้องเสียอะไรบ้าง และทำไมไม่มีใครอนุมัติของใหม่ได้จริง',
  ],
]);
written(peopleware, 'chapter-15-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 16 (p.103-107): ตัวอย่างงาน การเล่างานต่อหน้าทีม และแบบทดสอบความถนัด
splitChapter(peopleware, 16, [
  [
    'สัมภาษณ์ยังไงให้เห็นฝีมือ',
    'โน้ตสัมภาษณ์ชมหกบรรทัด แต่โค้ดชุดแรกไม่มีใครอ่านรู้เรื่อง วางแผนสองชั่วโมงใหม่ ขอดูของจริง ให้เล่างานสิบห้านาทีต่อหน้าคนที่จะนั่งข้างกัน และแบบทดสอบบอกอะไรไม่ได้',
  ],
]);
written(peopleware, 'chapter-16-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 17 กับ 18 (p.109-115) เล่ารวมตอนเดียว: คนต่างพื้นเพ ต่างวัย ต่างสัญญา และกติกาที่ต้องพูดออกมา
splitChapter(peopleware, 17, [
  [
    'ทีมที่คนไม่เหมือนกัน ต้องตกลงอะไรให้ชัด',
    'คำถามด่วนที่ค้างสี่ชั่วโมงทั้งที่ไม่มีใครอู้ สามสิบนาทีที่ทำให้วันพังกับไม่พัง สิ่งที่ทีมได้จากคนต่างที่มา และหนึ่งไตรมาสรับหน้าใหม่ได้กี่คน',
  ],
]);
mergeChapterInto(peopleware, 17, 18);
written(peopleware, 'chapter-17-1/', { dateISO: '2026-12-23', readingMinutes: 8, videos: [] });
// บทที่ 19 (p.117-123) แตกสองตอน: ราคาและสาเหตุของการลาออก, ที่ที่คนอยู่นานกับการย้ายที่ทำงาน
splitChapter(peopleware, 19, [
  [
    'ลาออกหนึ่งคนเสียเท่าไร',
    'คนในทีมที่เราไม่เคยเอ่ยชื่อยื่นใบลา ตารางที่มีสองบรรทัดเป็นตัวเลขกับหนึ่งบรรทัดเป็นเครื่องหมายคำถาม ตำแหน่งที่คิดจะใช้รั้งคน และทำไมการลาออกหนึ่งครั้งเรียกครั้งถัดไป',
  ],
  [
    'เงินเดือนเท่ากัน ทำไมทีมนี้อยู่กันหกปี',
    'ปฏิทินเดือนแรกของสองทีมที่คนอยู่นานไม่เท่ากัน การสอนงานใหม่ให้คนเดิม และข้อเสนอออฟฟิศฟรีที่ดูคุ้มจนกว่าจะถามว่าที่บ้านมีใครย้ายตามไม่ได้',
  ],
]);
written(peopleware, 'chapter-19-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
written(peopleware, 'chapter-19-2/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 20 (p.125-130) จบภาคที่ 3: ค่าใช้จ่ายกับการลงทุน เส้นโค้งของคนรับงานต่อ และการลดคน
splitChapter(peopleware, 20, [
  [
    'เงินที่ลงกับคนหายไปไหน',
    'หลักสูตรที่บัญชีบอกว่าหมดค่าไปแล้วยังทำงานทุกเย็น เส้นโค้งตอนงานเปลี่ยนมือที่ตกต่ำกว่าศูนย์ และบัญชีสองกองที่ควรนับพร้อมกันก่อนลดคน',
  ],
]);
written(peopleware, 'chapter-20-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 21 (หน้าเปิดภาคที่ 4 กับบทที่ 21 p.131-137) ครึ่งหลังเล่ารวมกับบทที่ 22 (p.139-141): เป้าของบริษัทกับเป้าของกลุ่ม และสัญญาณของทีมที่เข้าขากัน
splitChapter(peopleware, 21, [
  [
    'ทุกคนทำดี แต่ต่อกันไม่ติด',
    'งานเสร็จทุกใบแต่สามคนเขียนเวลาปิดเปลี่ยนตั๋วไว้คนละแบบ เป้าของบริษัทที่ไม่มีใครเอ่ยถึง กับเลขตัวเดียวบนกระดานที่ทั้งทีมมาดูทุกเช้า',
  ],
  [
    'ทีมเข้าขากันดูจากอะไร',
    'หัวหน้าทีมข้าง ๆ บอกว่าทีมนี้จับกลุ่มกัน ลองแยกข้อความในห้องแชตสองห้องออกเป็นกอง ถามว่าเขากลัวอะไร และทำไมแจกสติกเกอร์แล้วทีมไม่เกิด',
  ],
]);
mergeChapterInto(peopleware, 21, 22);
written(peopleware, 'chapter-21-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
written(peopleware, 'chapter-21-2/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 23 (p.143-149) แตกสองตอน: สัญญาณสี่ข้อที่บอกทีมว่าไม่ไว้ใจหรือไม่เอาจริง, การจัดคนสามแบบที่ทำให้ทีมไม่เกิด
splitChapter(peopleware, 23, [
  [
    'สี่อย่างที่ฟังดูดี แต่ทำให้ทีมหยุดคิดเอง',
    'คำว่า "ขอถามก่อน" เพิ่มจากสัปดาห์ละ 3 เป็น 19 ครั้ง ไล่กลับไปเจอมาตรการสี่ข้อที่มีเหตุผลทุกข้อ แล้วลองถามกลับด้านว่าถ้าอยากให้ทีมพังต้องทำอะไร',
  ],
  [
    'คนหนึ่งคนอยู่ได้กี่ทีม',
    'ปฏิทินของคนที่มีสามกลุ่ม กลุ่มที่ค่อย ๆ หายไปทีละคนโดยไม่มีใครสั่ง และหนึ่งสัปดาห์ที่ต้องนั่งแยกกัน ซึ่งประชุมครบทุกนัดแต่มีบางอย่างหายไป',
  ],
]);
written(peopleware, 'chapter-23-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
written(peopleware, 'chapter-23-2/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 24 (p.151-154): ป้ายคำขวัญกับโอทีที่ลากยาว
splitChapter(peopleware, 24, [
  [
    'ป้ายคำคมกับ OT ทำอะไรกับทีม',
    'กติกาที่ทีมเขียนเองกับสติกเกอร์ที่บริษัทแจกอยู่บนผนังเดียวกัน กระดาษหกใบที่บอกว่าใครให้วันเสาร์ได้เท่าไร และทำไมหัวหน้ายังขอ OT ทั้งที่รู้ว่าไม่ช่วย',
  ],
]);
written(peopleware, 'chapter-24-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 25 (p.155-158): การแข่งกันในทีมกับการสอนกันเอง
splitChapter(peopleware, 25, [
  [
    'รางวัลคนเก่งที่ทำให้ห้องเงียบ',
    'ประกาศให้ดาวทีมละหนึ่งดวง คำถามในห้องแชตหายไปเกือบหมด แผนที่ว่าใครสอนใครในหนึ่งเดือน และแก้แบบประเมินที่เรายกเลิกเองไม่ได้ยังไง',
  ],
]);
written(peopleware, 'chapter-25-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 26 (p.159-160) รวมสองหัวข้อของบทที่ 28 (p.168-169): ความสำเร็จแรกของทีม งานที่ได้จบ และงานที่ดีจริง
splitChapter(peopleware, 26, [
  [
    'ทีมใหม่ควรเริ่มจากอะไร',
    'ปุ่มเล็ก ๆ ที่ไม่มีใครสั่งให้ทำในสัปดาห์แรก แผนเจ็ดเดือนที่ตัดใหม่ให้ทุกเดือนมีของให้เดินไปดู และทำไมคำว่าพอใช้ได้ถึงน่ากลัว',
  ],
]);
written(peopleware, 'chapter-26-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 27 (p.161-166) แตกสองตอน: หัวหน้าที่ไม่ตั้งการ์ดกับลูกทีม, เสียงของทีมเรื่องงาน คน และใครนำตอนไหน
splitChapter(peopleware, 27, [
  [
    'ลาพักห้าวันแล้วไม่ต้องรับโทรศัพท์',
    'รายการ 14 ข้อที่ให้โทรหาก่อน เปลี่ยนเป็นกระดาษสามบรรทัด วันที่ทีมพลาดตอนหัวหน้าไม่อยู่ จุดเขียวในแชตบอกอะไรไม่ได้ และสามวันเงียบ ๆ หลังช่องขายตั๋ว',
  ],
  [
    'ใครควรเป็นคนบอกว่าต้องทำอะไร',
    'กระดาษ 20 ใบที่คนเขียนชื่อเพื่อนมากกว่าชื่องาน การรับคนที่ทั้งทีมมีเสียง เหตุขัดข้อง 38 นาทีที่คนอายุงานน้อยที่สุดเป็นคนนำ และงานที่แอบทำวันศุกร์',
  ],
]);
written(peopleware, 'chapter-27-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
written(peopleware, 'chapter-27-2/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 28 (p.167-172) จบภาคที่ 4: รักษาทีมที่เข้าขากันแล้ว และหัวหน้ายืนตรงไหน
splitChapter(peopleware, 28, [
  [
    'ทีมดีแล้ว อย่าเพิ่งไปแก้',
    'เช้าวันหลังปล่อยงาน มีคำขอสามข้อที่ฟังมีเหตุผลทุกข้อ ให้หัวหน้านำประชุม ขอยืมคน และเลิกใช้รูปนกฮูก ข้อไหนควรรับและข้อไหนควรคุยต่อ',
  ],
]);
written(peopleware, 'chapter-28-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 29 (หน้าเปิดภาคที่ 5 กับบทที่ 29 p.173-181) แตกสองตอน: คู่มือกลางกับคนที่คิดเป็น, ทำเหมือนกันได้โดยไม่ต้องสั่ง
splitChapter(peopleware, 29, [
  [
    'ทำตามคู่มือครบทุกข้อ แล้วงานก็พัง',
    'คู่มือปล่อยงาน 46 ข้อที่ไม่มีใครบอกได้ว่า 26 ข้อมีไว้ทำไม เลขชานชาลาที่ปล่อยออกไปทั้งที่รู้ว่าผิด และกระดาษแผ่นเดียวที่ช่วยคน 37 คนขึ้นรถทัน',
  ],
  [
    'ทำให้ทุกทีมทำเหมือนกัน โดยไม่ต้องสั่ง',
    'ข้อความผิดพลาดสามแบบทำให้เสียเวลา 25 นาทีตอนระบบล่ม หกสัปดาห์ที่ห้าทีมมาใช้แบบเดียวกันเอง และของใหม่ที่ดูดีแค่เดือนแรก',
  ],
]);
written(peopleware, 'chapter-29-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
written(peopleware, 'chapter-29-2/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 30 (p.183-186): ความเสี่ยงที่ทีมเราเองจะทำไม่ทัน
splitChapter(peopleware, 30, [
  [
    'ความเสี่ยงที่ไม่มีใครกล้าเขียนลงรายการ',
    'รายการความเสี่ยง 11 บรรทัดที่เป็นเรื่องของคนอื่นหมด ทางถอยที่ต้องซื้อก่อนวันส่งงานหนึ่งเดือน และงานท้าทายที่แค่วันแน่น',
  ],
]);
written(peopleware, 'chapter-30-1/', { dateISO: '2026-12-23', readingMinutes: 5, videos: [] });
// บทที่ 31 (p.187-191): ประชุมทำงานกับพิธี และบทสนทนาที่ไม่มีวาระ
splitChapter(peopleware, 31, [
  [
    'ประชุมนี้จบเมื่อไร',
    'เติมคำว่าจบเมื่อท้ายทุกนัดในปฏิทิน แล้วเขียนไม่ออกหกในเก้านัด ภาพว่าใครคุยกับใครในหนึ่งชั่วโมงของคนสิบสี่คน และขนมปังบ่ายวันศุกร์',
  ],
]);
written(peopleware, 'chapter-31-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 32 (p.193-197): เวลาที่ถูกหั่น คนที่มาก่อนงาน และรายงานสถานะ
splitChapter(peopleware, 32, [
  [
    'ปิดการ์ดได้ 14 ใบ แต่งานใหญ่ไม่ขยับ',
    'ระบายสีสี่สิบชั่วโมงของคนที่ไม่เคยว่าง ได้คนเพิ่มสี่คนในเดือนที่ยังไม่มีงานให้ทำ และนัดรายงานที่ข้อมูลอยู่บนกระดานอยู่แล้ว',
  ],
]);
written(peopleware, 'chapter-32-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 33 (p.199-202): ข้อความที่แค่แจ้งให้ทราบ ความเงียบที่ถูกนับเป็นคำตกลง และการสอนให้ประสานกันเอง
splitChapter(peopleware, 33, [
  [
    'แท็กไป 23 คน ไม่มีใครค้าน แปลว่าตกลงหรือเปล่า',
    'กติกาคืนเงินที่ผ่านเพราะทุกคนเงียบ ชื่อที่ใส่ไว้กันโดนว่า ข้อความ 38 ชิ้นที่จำเป็นจริง 5 ชิ้น และคำว่าฝากประสานหน่อยที่ลดลงได้',
  ],
]);
written(peopleware, 'chapter-33-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 34 (p.203-209) แตกสองตอน: คนที่ค้านและสิ่งที่เขาจะเสีย, ช่วงแย่หลังเปลี่ยนกับความปลอดภัย
splitChapter(peopleware, 34, [
  [
    'คนที่ค้านอาจเป็นคนที่ช่วยเราได้มากที่สุด',
    'เจ็ดคำถามบนกระดาษ ห้าข้อมาจากคนที่ไม่เห็นด้วย สมุดเก้าคืนที่กำลังจะหมดความหมาย และทำไมตัวเลขบนสไลด์ไม่เปลี่ยนใจใคร',
  ],
  [
    'เปลี่ยนแล้วแย่ลง ควรไปต่อหรือถอยกลับ',
    'สัปดาห์ที่สามปล่อยงานได้ครั้งเดียวจากที่เคยได้สี่ วิธีแยกช่วงฝึกออกจากการเลือกผิด กาแฟหนึ่งแก้วที่ทำให้คนเลิกลอง และวันที่ไม่ควรใช้ของใหม่',
  ],
]);
written(peopleware, 'chapter-34-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
written(peopleware, 'chapter-34-2/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 35 (p.211-215): ประสบการณ์กับการเรียนรู้ขององค์กร และหัวหน้าระดับกลาง
splitChapter(peopleware, 35, [
  [
    'เจอเรื่องเดิมสามครั้ง ทำไมบริษัทยังไม่เรียนรู้',
    'รายงานเหตุขัดข้องสามฉบับที่เขียนดีทุกฉบับ ดูว่าสิ่งที่ทำหลังแต่ละครั้งเหลืออยู่เท่าไร ใครจำได้ครบ และข้าวเที่ยงวันพฤหัสที่แก้เรื่องนี้ได้',
  ],
]);
written(peopleware, 'chapter-35-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 36 (p.217-220) จบภาคที่ 5: ที่ทำงานที่คนไม่อยากจากไป และคนที่สร้างมันขึ้นมา
splitChapter(peopleware, 36, [
  [
    'ที่ทำงานที่คนลาออกแล้วยังห่วง',
    'ใบลาสองใบจากทีมเดียวกันที่ไม่เหมือนกันเลย ใครเป็นคนเริ่มเรื่องเล็ก ๆ ที่คนลาออกเขียนขอบคุณ และจากน้ำใจของคนสองคนไปเป็นกติกาของทั้งทีม',
  ],
]);
written(peopleware, 'chapter-36-1/', { dateISO: '2026-12-23', readingMinutes: 5, videos: [] });
// บทที่ 37 (p.221, 223-229) แตกสองตอน: ความวุ่นที่อยู่ในงานประจำ (โปรเจกต์ทดลอง), วันพิเศษนอกงาน (แข่ง ระดมความคิด ทริป)
splitChapter(peopleware, 37, [
  [
    'งานเรียบร้อยแล้ว ทำไมทีมเงียบ',
    'ปล่อยงานได้เจ็ดครั้งไม่มีอะไรพัง แต่บนกระดานมีโน้ตใบเดียว ปัญหาเก้าเรื่องที่หัวหน้าเก็บไว้เอง และงานทดลองที่เปลี่ยนแค่อย่างเดียว',
  ],
  [
    'จัดวันแข่งยังไงไม่ให้เป็น OT',
    'hackathon ที่ทุกคนต้องมา คำตอบของคนยี่สิบคนเมื่อถามว่าถ้าไม่บังคับจะมาไหม และทำไมวันแข่งวันเดียวไม่ทำร้ายทีมแบบดาวประจำทีม',
  ],
]);
written(peopleware, 'chapter-37-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
written(peopleware, 'chapter-37-2/', { dateISO: '2026-12-23', readingMinutes: 8, videos: [] });
// บทที่ 38 (p.231-234) ตอนเดียว
splitChapter(peopleware, 38, [
  [
    'คนที่ไม่ต้องมีใครสั่ง',
    'เติ้ลได้ข้อเสนอฟรีแลนซ์ที่บริษัทสู้ไม่ได้เรื่องเงิน บทบาทที่ให้คนเลือกงานเอง ได้ผลกับใคร และทำไมซันยังไม่ควรได้แบบเดียวกัน',
  ],
]);
written(peopleware, 'chapter-38-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });
// บทที่ 39 (p.235-237) ตอนเดียว ปิดเล่ม
splitChapter(peopleware, 39, [
  [
    'คนเดียวเปลี่ยนที่ทำงานได้ไหม',
    'สิบเอ็ดข้อที่ยังผิดอยู่กับเวลาพูดสิบนาที เลือกให้เหลือข้อเดียวที่คนอื่นก็เห็น เก็บเลขหนึ่งตัว แล้วไปพูดด้วยกัน',
  ],
]);
written(peopleware, 'chapter-39-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });

const howLlmsWork = chapterEpisodes('how-llms-work', HOW_LLMS_WORK_CHAPTERS);
// LLM-CHAPTERS (writers add splitChapter/written lines for their chapter here, in chapter order)
// บทที่ 1 (p.1-13) แตกสองตอน: หัวข้อเปิดบทกับ 1.1-1.3 generative AI, LLM ใหญ่แค่ไหน และเล่มสอนอะไร, 1.4-1.8 ปัญญา คำเปรียบ คนกับเครื่องเรียนภาษา ใหญ่ขึ้นแทนฉลาดขึ้น และความเสี่ยง
splitChapter(howLlmsWork, 1, [
  [
    'generative AI กับ LLM: ใหญ่แค่ไหนถึงเรียกว่า large',
    'generative AI สร้างของใหม่จากข้อมูลที่เคยเห็น language model มีมาตั้งแต่ยุค 1940 สิ่งที่ใหม่คือขนาด พารามิเตอร์ 7 TB ต้องใช้การ์ด GPU 88 ใบแค่ให้มีที่เก็บ และเล่มนี้สอนอะไร ให้ใคร',
  ],
  [
    'AI ฉลาดจริงไหม: คำเปรียบที่พาหลง และทำไมใหญ่กว่าถึงชนะ',
    'ปัญญาไม่มีนิยามชัด ทำไมงานหาแมวในรูปเขียนเป็นกฎไม่ได้ คนเรียนภาษาไปพร้อมการคุย ส่วน LLM เรียนจบก่อนแล้วค่อยคุย ทำไมทำให้ใหญ่ถึงชนะคิดให้ฉลาด และทำไมพลาดแค่ 0.01% ก็ยังน่ากลัว',
  ],
]);
// ร่าง วิดีโอยังไม่มีใครตรวจ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz) หาร 1050
written(howLlmsWork, 'chapter-1-1/', { dateISO: '2026-12-04', readingMinutes: 8, videos: [{ local: 'reads-video/how-llms-work/chapter-1-1.mp4', youtubeId: 'idHKvMhAPcw', unchecked: true }] });
written(howLlmsWork, 'chapter-1-2/', { dateISO: '2026-12-04', readingMinutes: 9, videos: [{ local: 'reads-video/how-llms-work/chapter-1-2.mp4', youtubeId: 'o-cCNbyVVd8', unchecked: true }] });
// บทที่ 2 (p.14-28) แตกสองตอน: หัวข้อเปิดบทถึง 2.2.3 token, สี่ขั้น, normalization, BPE, 2.2.4 ถึงท้ายบท ความเสี่ยงและสิ่งที่ token ทำให้ LLM พลาด
splitChapter(howLlmsWork, 2, [
  [
    'token: LLM อ่านข้อความเป็นตัวเลข',
    'ข้อความถูกหั่นเป็น token ที่มีเลขประจำตัว สี่ขั้นของ tokenization ทำไมเลิกแปลงเป็นตัวพิมพ์เล็ก BPE รวมตัวอักษรเป็นชิ้นยังไง และลองรันจริงกับ tokenizer ของ OpenAI สามชุด',
  ],
  [
    'token พาพังตรงไหน: เกมคำ เลข และภาษาไทยที่จ่ายแพงกว่า',
    'ประโยคสั้นกว่าอาจได้ token มากกว่า ตัวอักษรหน้าเหมือนที่หลอกโมเดล ทำไม LLM นับตัวอักษรกับบวกเลขพลาด และประโยคไทยใช้ token มากกว่าอังกฤษ 1.6 ถึง 8 เท่า',
  ],
]);
written(howLlmsWork, 'chapter-2-1/', { dateISO: '2026-12-04', readingMinutes: 11, videos: [{ local: 'reads-video/how-llms-work/chapter-2-1.mp4', youtubeId: '1v6iyvJMYqs', unchecked: true }] });
written(howLlmsWork, 'chapter-2-2/', { dateISO: '2026-12-04', readingMinutes: 9, videos: [{ local: 'reads-video/how-llms-work/chapter-2-2.mp4', youtubeId: 'HGK3hBm7VoY', unchecked: true }] });
// บทที่ 3 (p.29-45) แตกสามตอน: หัวข้อเปิดบทถึง 3.2.1 word embedding, 3.2.1 ตำแหน่งกับ 3.2.2 attention, 3.2.3 ถึงท้ายบท unembedding, sampling และ temperature
splitChapter(howLlmsWork, 3, [
  [
    'สามชั้นของ transformer และ embedding',
    'transformer สามแบบ เจ็ดขั้นจากข้อความถึงข้อความ embedding layer ที่เป็นตาราง ทำไมเลขตัวเดียวแทนคำไม่ไหว และ king - man + woman กับ vector ของเล่นที่ลองรันจริง',
  ],
  [
    'ลำดับคำ และ attention',
    'transformer ไม่รู้ลำดับคำจนกว่าจะบวก vector ตำแหน่ง dictionary ที่ไม่ต้องตรงเป๊ะ query key value และสูตร attention ที่ลองรันจริงด้วย numpy',
  ],
  [
    'จากคะแนนเป็นคำ: sampling และ temperature',
    'unembedding ให้คะแนนทุก token ลูกเต๋าถ่วงน้ำหนัก ทำไม 65.2 กับ 65.1 ได้ 52.5% ไม่ใช่ 50.5% และ temperature ที่ 0.2, 1 และ 2',
  ],
]);
written(howLlmsWork, 'chapter-3-1/', { dateISO: '2026-12-04', readingMinutes: 8, videos: [{ local: 'reads-video/how-llms-work/chapter-3-1.mp4', youtubeId: '_Rx8r7IDRTI', unchecked: true }] });
written(howLlmsWork, 'chapter-3-2/', { dateISO: '2026-12-04', readingMinutes: 6, videos: [{ local: 'reads-video/how-llms-work/chapter-3-2.mp4', youtubeId: 'pcp-h1HZD34', unchecked: true }] });
written(howLlmsWork, 'chapter-3-3/', { dateISO: '2026-12-04', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-3-3.mp4', youtubeId: 'fD1wn4eEZjg', unchecked: true }] });
// บทที่ 4 (p.46-64) แตกสี่ตอน: หัวข้อเปิดบทกับ 4.1.1 loss function, 4.1.2 gradient descent SGD และ Adam, 4.2 LLM เลียนแบบข้อความ, 4.3 ถึงท้ายบท งานใหม่ ขอบเขตการใช้ และขนาดโมเดล
splitChapter(howLlmsWork, 4, [
  [
    'loss function: ให้คะแนนโมเดลด้วยอะไรดี',
    'ทำไมเล่มใช้คำว่าเรียนรู้แบบไม่เต็มใจ loss ที่ดีต้องเจาะจง คำนวณได้ และเรียบ ทำไมฝึกด้วย accuracy ตรง ๆ ไม่ได้ และลองรันจริงเทียบกับ cross-entropy',
  ],
  [
    'gradient descent: ลูกบอลกลิ้งลงแอ่ง',
    'วงจรปรับ parameter ทีละนิดเป็นพันล้านรอบ learning rate 0.01, 0.3 และ 1.05 ทำไมลูกบอลติดแอ่งตื้น SGD ที่ใช้ข้อมูลทีละ batch และแรงส่งของ Adam ที่กินหน่วยความจำสามเท่า',
  ],
  [
    'LLM ถูกฝึกให้เลียนแบบข้อความ',
    'ทายคำถัดไปทุกช่วงของประโยค ทำไม transformer ฝึกเร็วกว่า RNN ลองรันจริงให้เห็นว่าความน่าจะเป็นไปจบที่ความถี่ในข้อความ และคำถามนำผิดเรื่องสปาเกตตี',
  ],
  [
    'งานใหม่ที่ LLM พลาด และเมื่อไรใหญ่กว่าถึงดีกว่า',
    'ค่า pi ใน Python ถูกแต่ใน Modula-3 พลาดสามจุด ปริศนาแพะ หมาป่า กะหล่ำที่ถูกแก้ เกม 20 คำถาม จำกัดขอบเขตการใช้งาน และราคาของโมเดลใหญ่',
  ],
]);
written(howLlmsWork, 'chapter-4-1/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-4-1.mp4', youtubeId: '81Ro5VZOH7Y', unchecked: true }] });
written(howLlmsWork, 'chapter-4-2/', { dateISO: '2026-12-06', readingMinutes: 9, videos: [{ local: 'reads-video/how-llms-work/chapter-4-2.mp4', youtubeId: 'Blqm2B1cmwk', unchecked: true }] });
written(howLlmsWork, 'chapter-4-3/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/how-llms-work/chapter-4-3.mp4', youtubeId: 'N671XgTEe98', unchecked: true }] });
written(howLlmsWork, 'chapter-4-4/', { dateISO: '2026-12-06', readingMinutes: 10, videos: [{ local: 'reads-video/how-llms-work/chapter-4-4.mp4', youtubeId: 'IYrfuqX3h5s', unchecked: true }] });
// บทที่ 5 (p.65-87) แตกสี่ตอน: หัวข้อเปิดบทกับ 5.1 ทำไมต้องคุม, 5.2 fine-tuning SFT กับ RLHF, 5.3 ถึง 5.4.2 กลไก RLHF ข้อมูลฝึกและการฝึก, 5.4.3 ถึงท้ายบท ตรวจเอาต์พุต RAG และ DSPy
splitChapter(howLlmsWork, 5, [
  [
    'ทำไมต้องคุม LLM: base model ยังไม่พร้อมใช้',
    'บอตขายรถที่หลุดไปคุยเรื่องฟุตบอล สี่จุดที่เข้าไปปรับพฤติกรรมได้ ทำไมฝึกสองขั้น ยาปลอม MELTON-24 ที่ได้คำตอบเรื่องเมลาโทนิน และ JSON ที่พังเพราะวงเล็บตัวเดียว',
  ],
  [
    'fine-tuning: SFT เติมความรู้ RLHF เปลี่ยนเป้าหมาย',
    'จาก Llama ถึงโมเดลของเรา SFT คือวงจรฝึกเดิมที่เริ่มจาก base model การลืมของเก่า สี่คำของ reinforcement learning และบอตที่ถูกห้ามพูดถึงโลมาแต่ยังพูดถึง Miami Dolphins',
  ],
  [
    'RLHF ทำงานยังไง และการคุมตั้งแต่ข้อมูลกับการฝึก',
    'มุกเป็ดที่ได้ +1 reward model ที่ทายคะแนนแทนคน ไล่คะแนนอย่างเดียวจนเพี้ยนตามกฎของกู๊ดฮาร์ต คะแนนความคล้ายที่รั้งไว้ ข้อมูลฝึกที่ปนข้อความจาก LLM และ differential privacy',
  ],
  [
    'ตรวจคำตอบ RAG และ DSPy: โค้ดรอบตัวโมเดล',
    'ตรวจไวยากรณ์ระหว่างเขียนแล้วใช้ token ที่น่าจะเป็นรองลงมา ค้นเอกสาร 3 ชิ้นมาใส่ prompt context size 2,048 token และ signature ของ DSPy แทนการเขียน prompt เอง',
  ],
]);
written(howLlmsWork, 'chapter-5-1/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-5-1.mp4', youtubeId: 'TuU0H3SM7Jw', unchecked: true }] });
written(howLlmsWork, 'chapter-5-2/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-5-2.mp4', youtubeId: 'pfb9pdyCOxg', unchecked: true }] });
written(howLlmsWork, 'chapter-5-3/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-5-3.mp4', youtubeId: 'eOQ_yMqhe5k', unchecked: true }] });
written(howLlmsWork, 'chapter-5-4/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-5-4.mp4', youtubeId: 'EJlfKsmLygw', unchecked: true }] });
// บทที่ 6 (p.88-106) แตกสี่ตอน: หัวข้อเปิดบทกับ 6.1-6.1.1 โค้ดกับ tokenizer เดิมและสูตรฝึก, 6.1.2-6.1.3 ตรวจโค้ดและจัดรูปแบบ, 6.2 คณิตศาสตร์, 6.3 ถึงท้ายบท ภาพและ multimodal
splitChapter(howLlmsWork, 6, [
  [
    'LLM กับโค้ด: tokenizer เดิมใช้ได้ แล้วฝึกต่ออีกสองรอบ',
    'อะไรที่เรียงเป็นลำดับได้ transformer ก็รับได้ โค้ด คณิตศาสตร์ ภาพ แก้คนละช่วง ฟังก์ชัน Python กับ Java ที่หน้าตาซ้ำกัน ชื่อตัวแปรกับคอมเมนต์ และสูตร SFT ด้วยโค้ดจาก GitHub ต่อด้วย RLHF จากโหวตบน Stack Overflow',
  ],
  [
    'ตรวจโค้ดที่ LLM เขียน และจัดหน้าให้เหลือแบบเดียว',
    'ลองคอมไพล์ก่อนส่ง unit test ที่ได้ 0 + 0 + 1 + 4 = 5 ตรวจไวยากรณ์ทีละ token จน if (A > B) ได้โคลอน คำสั่ง if สี่แบบที่ทำงานเหมือนกัน formatter และ special token อย่าง <NEW SCOPE>',
  ],
  [
    'LLM กับคณิตศาสตร์: สัญลักษณ์ ตัวเลข และเครื่องมือตรวจ',
    'Minerva แก้สมการที่มีค่าคงที่ p ทำไม 3252 + 3253 บวกยาก สัญลักษณ์ที่ห้ามล้างทิ้ง TeX กับ MathML หั่นเลขทีละหลัก xVal ที่ใช้ NUM คูณค่าของเลข CAS อย่าง SymPy บทพิสูจน์ใน Lean และการถามหลายรอบ',
  ],
  [
    'transformer กับภาพ: patch แทน token และโมเดล multimodal',
    'ตัดภาพเป็น patch 16 × 16 ได้ vector ยาว 768 network เล็กก่อนเข้า transformer patch combiner ฝั่งทางออก ข้อความกับภาพจับคู่ได้สี่แบบ และสั่งห้ามวาดแมวแล้วได้แมว',
  ],
]);
written(howLlmsWork, 'chapter-6-1/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/how-llms-work/chapter-6-1.mp4', youtubeId: 'CFaE1s9kRzU', unchecked: true }] });
written(howLlmsWork, 'chapter-6-2/', { dateISO: '2026-12-06', readingMinutes: 5, videos: [{ local: 'reads-video/how-llms-work/chapter-6-2.mp4', youtubeId: 'yenymMjVxaQ', unchecked: true }] });
written(howLlmsWork, 'chapter-6-3/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/how-llms-work/chapter-6-3.mp4', youtubeId: '4DFNjxKF370', unchecked: true }] });
written(howLlmsWork, 'chapter-6-4/', { dateISO: '2026-12-06', readingMinutes: 5, videos: [{ local: 'reads-video/how-llms-work/chapter-6-4.mp4', youtubeId: 'GP0or_HhniI', unchecked: true }] });
// บทที่ 7 (p.107-124) แตกสี่ตอน: หัวข้อเปิดบทกับ 7.1 คนกับ LLM เรียนรู้ต่างกัน, 7.1.1-7.1.2 พัฒนาตัวเองไม่ได้และ few-shot, 7.2-7.3 ความคุ้มหลายแบบและการคิดกับการคำนวณ, 7.4 ถึงท้ายบท ความซับซ้อนของการคำนวณ
splitChapter(howLlmsWork, 7, [
  [
    'คนกับ LLM เรียนรู้ต่างกัน: จุดแข็ง จุดอ่อน และหลักใช้งาน',
    'เด็กได้ยินไม่เกิน 24 ล้านคำทั้งชีวิตก็พูดคล่อง แต่ GPT-3 ใช้หลายแสนล้านคำ เด็กเรียนจากคำง่ายไปคำยาก LLM เห็นทุกคำพร้อมกัน ชนะขาดเรื่องขนาด จุดอ่อนสามข้อ และหลักง่าย ๆ สี่ข้อของการใช้ LLM',
  ],
  [
    'LLM พัฒนาตัวเองได้ไหม และ few-shot คือการเรียนรู้หรือเปล่า',
    'ถ่ายเอกสารจากสำเนาภาพไม่มีวันคมขึ้น ทำไมข้อมูลที่ LLM เขียนเองไม่มีข้อมูลใหม่ เส้นตัว S กับ Moore\'s law ข้อมูลจากข้างนอกที่ช่วยได้แต่ถึงเพดาน และตัวอย่างใน prompt ที่ไม่เปลี่ยน weight',
  ],
  [
    'สมอง 10 วัตต์ กับเครื่อง 2,000 วัตต์ และ LLM ไม่ได้คิดก่อนพูด',
    'ไฟฟ้าต่างกันถึง 1,500 เท่า ราคาที่อาจไม่ใช่ราคาจริง เร็ว ขยายง่าย เปิดได้ตลอด emoji ใหม่กับ data drift เสื้อไหมพรมน่าเกลียด และทำไม "ค่อย ๆ คิดทีละขั้น" ถึงช่วย',
  ],
  [
    'โจทย์ยากก็ยังยาก: Big-O ชั้นของโจทย์ และใกล้พอก็พอ',
    'ข้อมูลเพิ่มสองเท่า งาน 2 วันกลายเป็น 4, 8 วันหรือไม่จบ LLM ทำงานแบบ O(n²) ขั้นกลางพาไปได้ถึง P แต่ไม่ถึง NP-hard โจทย์ fuzzy เส้นทางส่งของที่ยาวไม่เกินสองเท่า หมากรุก บอตโกะ และทบทวนทั้งบท',
  ],
]);
written(howLlmsWork, 'chapter-7-1/', { dateISO: '2026-12-06', readingMinutes: 5, videos: [{ local: 'reads-video/how-llms-work/chapter-7-1.mp4', unchecked: true }] });
written(howLlmsWork, 'chapter-7-2/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/how-llms-work/chapter-7-2.mp4', youtubeId: '_z6FYH-icqk', unchecked: true }] });
written(howLlmsWork, 'chapter-7-3/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-7-3.mp4', youtubeId: 'vSf3eK7VNn8', unchecked: true }] });
written(howLlmsWork, 'chapter-7-4/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-7-4.mp4', youtubeId: 'llITtIGpfCo', unchecked: true }] });
// บทที่ 8 (p.125-139) แตกสี่ตอน: หัวข้อเปิดบท 8.1 กับต้น 8.2 แชตบอตกับ automation bias, 8.2 ที่เหลือ 8.2.1-8.2.2 ทางหนีไปหาคน เปลี่ยนกระบวนการ และให้ LLM ตรวจคน, 8.3 embedding กับเครื่องมือ ML รุ่นเก่า, 8.4 ถึงท้ายบท explainable AI ความโปร่งใส แรงจูงใจ และวงจรผลย้อน
splitChapter(howLlmsWork, 8, [
  [
    'แค่ทำแชตบอตก็จบไหม: บอตพูดผิด บริษัทรับผิด',
    'ภาพที่วาดแชตบอตแทนอีเมล FAQ และโทรศัพท์ สายการบินที่ต้องทำตามนโยบายที่บอตแต่งขึ้น รถราคา 1 ดอลลาร์ phantom deployment และช่างที่ผ่าน 99 ร่างแล้วเผลอปล่อยร่างที่ 100',
  ],
  [
    'ทางหนีไปหาคน เปลี่ยนกระบวนการ และให้ LLM ตรวจคนแทน',
    'ปุ่มคุยกับพนักงานหลังวนมา 12 ข้อความ คนอนุมัติรอบเดียวตอนจบ กันวงเงินบัตรหรือส่วนลด 2 ดอลลาร์ คนเขียน LLM ตรวจ สี่กรณีเมื่อเห็นตรงหรือต่างกัน และ alert fatigue',
  ],
  [
    'ใช้มากกว่า LLM: embedding กับเครื่องมือ machine learning รุ่นเก่า',
    'คุณยายที่อยากโทรมากกว่าพิมพ์ สองข้อความเรื่องเน็ตที่ไม่มีคำซ้ำแต่อยู่ใกล้กัน clustering outlier detection UMAP กับ regression และ call center ที่จัดกลุ่มคนในคิวด้วย embedding',
  ],
  [
    'ให้ AI อธิบายตัวเองไม่ได้ช่วย: ความโปร่งใส แรงจูงใจ และวงจรผลย้อน',
    'คำอธิบายที่ทำให้คนเชื่อแม้คำตอบผิด สมการที่นักฟิสิกส์ตรวจได้ แอปถามคุณหมอ AI ต้องบอกว่าเป็นบอต ส่วนลดที่ได้ทั้งสองฝ่าย ค่ายมือถือที่เสียทั้ง family plan และทบทวนทั้งบท',
  ],
]);
written(howLlmsWork, 'chapter-8-1/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/how-llms-work/chapter-8-1.mp4', unchecked: true }] });
written(howLlmsWork, 'chapter-8-2/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-8-2.mp4', youtubeId: 'yigqgRUqn3U', unchecked: true }] });
written(howLlmsWork, 'chapter-8-3/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/how-llms-work/chapter-8-3.mp4', youtubeId: 'k9ioBtje8_g', unchecked: true }] });
written(howLlmsWork, 'chapter-8-4/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/how-llms-work/chapter-8-4.mp4', youtubeId: 'BLklQsjjSZo', unchecked: true }] });
// บทที่ 9 (p.140-161) แตกห้าตอน: หัวข้อเปิดบทกับ 9.1-9.1.1 สร้าง LLM ไปทำไมและความเสี่ยงที่ทดสอบไม่หมด, 9.1.2 งานกับข้อมูลฝึก, 9.2 ความเสี่ยงต่อการอยู่รอดของมนุษย์, 9.3 ข้อมูลฝึกกับลิขสิทธิ์, 9.4 ถึงท้ายเล่ม ผลลัพธ์ของ LLM
splitChapter(howLlmsWork, 9, [
  [
    'สร้าง LLM ไปทำไม: แอปที่ทำได้ทุกอย่าง กับความเสี่ยงที่ทดสอบไม่หมด',
    'แชตช่องเดียวที่แปลเมนู ถอดเสียง และอ่านใบเสร็จ หน้าตาแบบแชตที่ใครก็ใช้เป็น ภาพประชุมที่มีแต่ผู้ชายผิวขาว อคติที่ benchmark จับไม่ได้ และทำไมต้องเฝ้าดูหลังเปิดใช้',
  ],
  [
    'LLM จะแย่งงานไหม: ATM นักแปล และคนสร้างงานที่ป้อนข้อมูลให้ AI',
    'งานเกษตรที่ใช้คนน้อยลง 74% งานคอปกขาวที่ถูกเขย่า พนักงานธนาคารที่เพิ่มเป็นสองเท่าหลังมี ATM งานแปลที่โตตามเครื่องแปล ชัยชนะที่อาจกลายเป็นความแพ้ และคำตอบที่ถูกลบจาก Stack Overflow',
  ],
  [
    'LLM จะทำลายมนุษย์ไหม: พัฒนาตัวเองไม่สิ้นสุด กับ alignment problem',
    'หุ่นยนต์ดูดฝุ่นที่ขวางประตู กาน้ำชาในอวกาศของ Russell ตัว S ที่ต่อกันไปเรื่อย ๆ CEO กับผู้ถือหุ้น ค่านิยมของใครอยู่ในโมเดล และประตูหลังที่มีไว้ให้ฝ่ายดีเท่านั้น',
  ],
  [
    'ข้อมูลฝึกมาจากไหน: fair use ค่าตอบแทนเจ้าของงาน และข้อมูลไร้ลิขสิทธิ์',
    'ข้อความเท่าหนังสือล้านเล่ม license ที่เขียนก่อนมี LLM สี่ข้อของ fair use หนังสือเล่มละ 20 ดอลลาร์ ศิลปินภาพละดอลลาร์ และหนังสือเก่าที่ตามโลกไม่ทัน',
  ],
  [
    'ผลลัพธ์ของ LLM: โค้ด GPL เหล็กยุคก่อนระเบิด และ mode collapse',
    'หมอเป็นผู้ชาย พยาบาลเป็นผู้หญิง โค้ดที่ LLM เขียนต้องเป็น GPL ไหม ข้อมูลที่จืดลงทุกรอบ ลายน้ำจาก homoglyph คำถามที่หายไปจาก Stack Exchange และปิดเล่ม',
  ],
]);
written(howLlmsWork, 'chapter-9-1/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/how-llms-work/chapter-9-1.mp4', youtubeId: 'P2WLboUuUGY', unchecked: true }] });
written(howLlmsWork, 'chapter-9-2/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/how-llms-work/chapter-9-2.mp4', youtubeId: 'Ut4L7cDvAO8', unchecked: true }] });
written(howLlmsWork, 'chapter-9-3/', { dateISO: '2026-12-06', readingMinutes: 9, videos: [{ local: 'reads-video/how-llms-work/chapter-9-3.mp4', youtubeId: 'vbdFhIarroA', unchecked: true }] });
written(howLlmsWork, 'chapter-9-4/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/how-llms-work/chapter-9-4.mp4', youtubeId: 'CZzD-ymOyCs', unchecked: true }] });
written(howLlmsWork, 'chapter-9-5/', { dateISO: '2026-12-06', readingMinutes: 10, videos: [{ local: 'reads-video/how-llms-work/chapter-9-5.mp4', unchecked: true }] });

/** ทุกตอนของทุกเล่ม ลำดับในอาเรย์ = ลำดับในสารบัญ และลำดับก่อนหน้า/ถัดไป */
const buildAiAgent = chapterEpisodes('build-ai-agent', BUILD_AI_AGENT_CHAPTERS);
// AGENT-CHAPTERS (writers add splitChapter/written lines for their chapter here, in chapter order)
// บทที่ 1 (p.3-19) แตกสามตอน: เปิดบทกับ 1.1-1.2 agent คืออะไรและวงวน, 1.3-1.4 workflow กับ agent และงานแบบไหนต้องใช้ agent, 1.5-1.6 context engineering harness และเส้นทางของเล่ม
splitChapter(buildAiAgent, 1, [
  [
    'AI agent คืออะไร: LLM ที่ได้เลือกขั้นถัดไปเอง',
    'ทำไมต้องสร้างเองตั้งแต่ศูนย์ agent สามกลุ่มที่ใช้กันอยู่ LLM ที่ฝึกมาเดาคำถัดไป few-shot กับ zero-shot control flow ที่ยกให้โมเดล และวงวน LLM + tool + loop กับคำถามโนเบลฟิสิกส์ 2024',
  ],
  [
    'workflow หรือ agent: ยกการควบคุมให้โมเดลแค่ไหน',
    'เจ็ดระดับจากโค้ดล้วนถึงสร้าง tool เอง LLM call, chain, router ระบบเอกสารที่วาง agent ไว้ขั้นเดียว สองคำถามก่อนสร้าง agent วิ่งไปดวงจันทร์ของ Kipchoge 1 เซนต์กับ 10 เซนต์ และ GAIA',
  ],
  [
    'context engineering: agent ฉลาดได้เท่าข้อมูลที่เห็น',
    'prompt กับ context ต่างกันยังไง วันลาที่ตอบผิดเพราะไม่มีเอกสาร context rot และ lost in the middle ห้ากลยุทธ์ generate retrieve write reduce isolate, Agent = Model + Harness เส้นทางของทั้งเล่ม และของที่ต้องเตรียม',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz ไม่รวมภาพ) หาร 1050
written(buildAiAgent, 'chapter-1-1/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-1-1.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-1-2/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/build-ai-agent/chapter-1-2.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-1-3/', { dateISO: '2026-12-06', readingMinutes: 8, videos: [{ local: 'reads-video/build-ai-agent/chapter-1-3.mp4', unchecked: true }] });
// บทที่ 2 (p.20-44) แตกสี่ตอน: เปิดบทกับ 2.1 และ 2.2.1-2.2.3 เลือก LLM และเรียก API, 2.2.4-2.2.6 ประวัติการคุย structured output และ async, 2.3 system prompt ของ agent, 2.4 สอบ GAIA โดยไม่มี tool
splitChapter(buildAiAgent, 2, [
  [
    'เลือก LLM ให้ agent แล้วเรียกมันจากโค้ด',
    'โมเดลปิดกับโมเดลเปิด เริ่มที่ไหนและย้ายเมื่อไร สามความสามารถที่ agent ต้องมี ตั้งเครื่องด้วย uv กับ .env เรียก OpenAI และ Anthropic และ LiteLLM ที่รวมทุกเจ้าไว้ในฟังก์ชันเดียว',
  ],
  [
    'API ไม่จำอะไร ตอบเป็นแบบฟอร์ม และถามร้อยข้อพร้อมกัน',
    'ส่งประวัติการคุยไปเองทุกครั้ง แบบฟอร์มคำตอบด้วย Pydantic, async กับ gather ที่ย่นสามวินาทีเหลือหนึ่ง และ Semaphore ที่กันไม่ให้ชน rate limit',
  ],
  [
    'system prompt: เปลี่ยน LLM ให้ทำงานแบบ agent',
    'system prompt อยู่หน้า context ทุกรอบ สี่หน้าที่ใน system prompt ของ Claude, agent ทำเลยไม่ถามก่อน และสี่อย่างที่สอนให้ใช้ tool เป็น',
  ],
  [
    'LLM ไม่มี tool สอบ GAIA ได้แค่ไหน',
    'ข้อสอบ GAIA สามระดับ ระบบสอบอัตโนมัติที่ตรวจคำตอบเอง สี่โมเดลกับยี่สิบข้อ เพดาน 25% โมเดลที่ไม่ยอมตอบ และสามในสี่ข้อที่ต้องค้นเว็บหรืออ่านไฟล์',
  ],
]);
written(buildAiAgent, 'chapter-2-1/', { dateISO: '2026-12-07', readingMinutes: 7, videos: [{ local: 'reads-video/build-ai-agent/chapter-2-1.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-2-2/', { dateISO: '2026-12-07', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-2-2.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-2-3/', { dateISO: '2026-12-07', readingMinutes: 7, videos: [{ local: 'reads-video/build-ai-agent/chapter-2-3.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-2-4/', { dateISO: '2026-12-07', readingMinutes: 9, videos: [{ local: 'reads-video/build-ai-agent/chapter-2-4.mp4', unchecked: true }] });
// บทที่ 3 (p.45-78) แตกสี่ตอน: เปิดบทกับ 3.1-3.2.1 ทำไมต้องมี tool และห้าขั้นของการเรียก tool, 3.2.2-3.2.3 โมเดลเรียนเรียก tool และวิธีเขียน definition, 3.3.1-3.3.3 tool ค้นเว็บ ตัวแปลง และวงวน, 3.3.4 กับ 3.4 ความยากของ tool ที่เขียนเองและ MCP
// รันคู่กับ llama3.2:3b ผ่าน Ollama ในเครื่อง (10 ธ.ค. 2026) tool ค้นเว็บของเราค้น Wikipedia แทน Tavily
splitChapter(buildAiAgent, 3, [
  [
    'tool คือมือของ LLM: ห้าขั้นของการเรียก tool',
    'ข้อจำกัดสามข้อของ LLM กับ tool สามแบบ tool ที่เขียนเองกับของสำเร็จรูป นักปราชญ์ในห้องปิด และเครื่องคิดเลขที่รันจริงกับโมเดลเล็กจนเจอเลขที่ส่งมาเป็นข้อความ',
  ],
  [
    'เขียน tool definition ให้ LLM เรียกถูก',
    'โมเดลเรียนเรียก tool จากคู่ตัวอย่าง สี่ข้อแนะนำ จองโต๊ะที่ชัด enum แทนสองช่องที่ขัดกัน ให้โค้ดจำรหัสออร์เดอร์ และ tool ไม่เกิน 20 ตัว ลองทุกคู่กับโมเดลเล็ก',
  ],
  [
    'tool ค้นเว็บ ตัวแปลง definition และวงวนแรก',
    'search_web ที่จับ error ได้ ตัวแปลงที่อ่านฟังก์ชันด้วย inspect toolbox กับวงวนที่วนจนไม่ขอ tool และผลจริงของคำถามเมืองหลวงกับโนเบล 2025',
  ],
  [
    'MCP: ทำ tool ครั้งเดียว ใช้ได้ทุก agent',
    'สี่ความยากของ tool ที่เขียนเอง host client server ทาง stdio กับ Streamable HTTP server ทางการของ Tavily และ server กับ client ที่เขียนเองด้วย FastMCP',
  ],
]);
written(buildAiAgent, 'chapter-3-1/', { dateISO: '2026-12-10', readingMinutes: 7, videos: [{ local: 'reads-video/build-ai-agent/chapter-3-1.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-3-2/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-3-2.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-3-3/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-3-3.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-3-4/', { dateISO: '2026-12-10', readingMinutes: 8, videos: [{ local: 'reads-video/build-ai-agent/chapter-3-4.mp4', unchecked: true }] });
// บทที่ 4 (p.79-112) แตกห้าตอน: เปิดบทกับ 4.1-4.2 ReAct และภาพรวมของ agent, 4.3-4.4 ExecutionContext กับ tool หน้าตาเดียว, 4.5 ชั้นคุยกับ LLM, 4.6 คลาส Agent, 4.7-4.8 คำตอบเป็นแบบฟอร์มกับ GAIA รอบสอง
// รันโค้ดบทที่ 4 ของ repo คู่กับ llama3.2:3b ผ่าน Ollama ในเครื่อง (10 ธ.ค. 2026) ผล GAIA เป็นของเล่ม
splitChapter(buildAiAgent, 4, [
  [
    'ReAct: คิด ลงมือ ดูผล แล้ววนใหม่',
    'วงจรคิดและลงมือกับโจทย์ Kipchoge จากการแกะข้อความด้วย regex สู่ tool calling agent ที่เสร็จแล้วกับเลข 7,006,652 ห้าอย่างที่ list ของข้อความจำไม่ได้ และ ExecutionContext ที่อยู่ตรงกลาง',
  ],
  [
    'ExecutionContext กับ tool ที่หน้าตาเดียวกัน',
    'Message, ToolCall, ToolResult และ Event กล่องที่เก็บทั้งการรัน BaseTool กับ FunctionTool ที่ส่ง context ให้เฉพาะฟังก์ชันที่ขอ และ tool จาก MCP ที่เปิดการเชื่อมต่อใหม่ทุกครั้ง',
  ],
  [
    'ชั้นคุยกับ LLM: LlmRequest, LlmClient, LlmResponse',
    'ของในกล่องกับ dict ที่ API ต้องการ tool_choice แบบ auto กับ required error ที่ไม่ทำให้ล้ม ต่อ tool call เข้ากับข้อความ assistant และ 2 + 2 กับ 39 token จากโมเดลในเครื่อง',
  ],
  [
    'คลาส Agent: run, step, think และ act',
    'ห้าเมธอด กฎว่าจบเมื่อไม่มี tool call เพดาน max_steps act ที่เก็บ error เป็นผล และสามคำถามจริงกับโมเดล 3B ที่ตอบถูกจากความจำ ตอบผิดสองแบบ และไม่ยอมใช้เครื่องคิดเลข',
  ],
  [
    'ตอบเป็นแบบฟอร์ม และสอบ GAIA อีกรอบ',
    'tool final_answer กับ tool_choice required ห้าจุดที่แก้ รีวิวสินค้าที่ได้แบบฟอร์มหนึ่งในสามครั้ง แบบฟอร์มที่ผ่านแต่ข้างในว่าง และ GAIA 7 จาก 10 เมื่อมี tool ค้นเว็บ',
  ],
]);
written(buildAiAgent, 'chapter-4-1/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-4-1.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-4-2/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-4-2.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-4-3/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [{ local: 'reads-video/build-ai-agent/chapter-4-3.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-4-4/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [{ local: 'reads-video/build-ai-agent/chapter-4-4.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-4-5/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-4-5.mp4', unchecked: true }] });
// บทที่ 5 (p.115-148) แตกห้าตอน: เปิดบทกับ 5.1-5.2 ข้อมูลภายในสามแบบและสี่วิธีค้น, 5.3.1-5.3.4 embedding chunking vector search และ vector database, 5.3.5 แบบฝึกหัดย่อผลค้น, 5.4 ค้นตามโครงสร้างด้วย tool อ่านไฟล์, 5.5 callback ขออนุมัติและย่อผลค้น
// รันคู่กับ llama3.2:3b และ nomic-embed-text ผ่าน Ollama ในเครื่อง (10 ธ.ค. 2026) ค้น Wikipedia แทน Tavily ผล GAIA เป็นของเล่ม
splitChapter(buildAiAgent, 5, [
  [
    'RAG: ข้อมูลภายในสามแบบ กับสี่วิธีค้น',
    'ไฟล์เดียว zip ของโปรเจกต์ และ wiki พันหน้า RAG ค้นก่อนแล้วค่อยตอบ keyword ที่ไม่รู้ว่า sofa คือ couch vector ที่จับความหมาย graph ที่เดินตามความสัมพันธ์ และโครงโฟลเดอร์ที่เป็นแผนที่',
  ],
  [
    'embedding, chunking และ vector search ที่รันจริง',
    'แมวกับลูกแมว 0.613 หน้าต่าง chunk ที่ซ้อนกัน 20 ตัว คำค้น AI ที่เจอ deep learning คำค้นเรื่องงูที่ได้ภาษา Python และ Chroma ที่กรองด้วย metadata',
  ],
  [
    'แบบฝึกหัด: ย่อผลค้นโนเบลจากสองหมื่น token เหลือสามร้อย',
    'ห้าขั้นจากผลค้นถึงสามชิ้น ประหยัด 98.4% กับ 99.2% ของเล่ม ชิ้นที่คะแนนสูงแต่ไม่มีคำตอบ และ top_k ที่ไม่เคยบอกว่าไม่เจอ',
  ],
  [
    'ค้นตามโครงสร้าง: tool แตก zip ดูโฟลเดอร์ และอ่านไฟล์',
    'เตรียมไฟล์แนบของ GAIA unzip_file list_files read_file และ read_media_file โจทย์ใบสมัครงานของเล่ม และโมเดล 3B ที่พลาดหกครั้งกับ zip ของผมจนต้องบอกทีละขั้น',
  ],
  [
    'callback: ถามคนก่อนลบไฟล์ และย่อผลค้นเองอัตโนมัติ',
    'จุดเสียบรอบ LLM และ tool สองกติกาของค่าที่คืน Early Exit คนตอบ y กับ n ที่ได้ผลเป็น success ทั้งคู่ และผลค้นสองแสนตัวอักษรที่เหลือ 1,503 ก่อนเข้า context',
  ],
]);
written(buildAiAgent, 'chapter-5-1/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-5-1.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-5-2/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-5-2.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-5-3/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-ai-agent/chapter-5-3.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-5-4/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-5-4.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-5-5/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [{ local: 'reads-video/build-ai-agent/chapter-5-5.mp4', unchecked: true }] });
// บทที่ 6 (p.149-200) แตกหกตอน: เปิดบทกับ 6.1 ความจำสามแบบและสามรูปแบบ, 6.2.1-6.2.3 แยกที่เก็บกับที่ส่ง นับ token และ sliding window, 6.2.4-6.2.6 compaction summarization และการเรียงเป็นชั้น, 6.3-6.3.4 Session กับ SessionManager, 6.3.5-6.3.8 หยุดรออนุมัติแล้วทำต่อ, 6.4 ความจำระยะยาว
// รันคู่กับ llama3.2:3b และ nomic-embed-text ผ่าน Ollama ในเครื่อง (10 ธ.ค. 2026) บทสนทนาทดลองกับความจำสามรายการผมเขียนเอง คนอนุมัติเป็นสคริปต์
splitChapter(buildAiAgent, 6, [
  [
    'ความจำของ agent: ล้นในงานเดียว คุยต่อไม่ติด และลืมข้าม session',
    'deadline งานรีวิวโค้ดที่ agent ถามกลับว่างานไหน session กับความจำระยะสั้นและระยะยาว เว็บ server ที่ไม่จำอะไร และสามรูปแบบที่จับคู่กับ Reduce Write Retrieve',
  ],
  [
    'บีบ context ระหว่างรัน: เก็บของจริงไว้ นับ token และ sliding window',
    'ต้นฉบับใน ExecutionContext กับสิ่งที่ส่งให้ LLM callback ที่รอให้เกินขีดก่อน บทสนทนาทดลอง 9,305 token ผลอ่านไฟล์ชิ้นเดียว 1,415 และ window ที่เริ่มด้วยผลของ tool ที่ไม่มีคู่',
  ],
  [
    'compaction และ summarization: บีบจาก 9,305 เหลือ 560 token',
    'ผลค้นที่เหลือป้ายบรรทัดเดียว prompt caching ที่เสียเมื่อแก้กลางทาง สรุปของโมเดลเล็กที่แต่ง tool ขึ้นเอง และ ContextOptimizer ที่สรุปเฉพาะเมื่อ compaction ไม่พอ',
  ],
  [
    'Session: ให้ agent คุยต่อข้ามหลาย run()',
    'Alice ที่ถูกลืมเมื่อไม่มี session_id กล่องที่อยู่นานกว่า ExecutionContext แม่แบบ SessionManager กับตัวเก็บใน dict และ property ที่ทำให้โค้ดเก่าไม่ต้องแก้',
  ],
  [
    'หยุดรออนุมัติแล้วกลับมาทำต่อ: human-in-the-loop แบบไม่ต้องนั่งรอ',
    'PendingToolCall กับ ToolConfirmation tool ที่บอกเองว่าต้องถาม อนุมัติทีละตัว รอบที่สองที่ส่งแค่คำตอบ ไฟล์ที่ถูกลบหลังกดอนุมัติ และโมเดลที่เสนอ rm เมื่อโดนปฏิเสธ',
  ],
  [
    'ความจำระยะยาว: จำบทเรียนข้าม session',
    'ต่อแนวนอนกับแนวตั้ง ADD กับ SKIP แบบฟอร์ม TaskMemory ChromaDB ขั้นดึงความจำที่โมเดล 3B ทำพัง ความจำสามรายการที่ผมเขียนเอง กลอนที่ก็ยังค้นเจอ และบทเรียนเรื่อง PDF ที่ข้ามไป session ใหม่',
  ],
]);
written(buildAiAgent, 'chapter-6-1/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [{ local: 'reads-video/build-ai-agent/chapter-6-1.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-6-2/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-6-2.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-6-3/', { dateISO: '2026-12-10', readingMinutes: 7, videos: [{ local: 'reads-video/build-ai-agent/chapter-6-3.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-6-4/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-ai-agent/chapter-6-4.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-6-5/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-6-5.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-6-6/', { dateISO: '2026-12-10', readingMinutes: 8, videos: [{ local: 'reads-video/build-ai-agent/chapter-6-6.mp4', unchecked: true }] });
// บทที่ 7 (p.201-215) แตกสี่ตอน: เปิดบทกับ 7.1 ReAct พังตรงไหนและเวลาคิด, 7.2 tool วางแผน, 7.3 tool ทบทวนงาน, 7.4 ต่อเป็นวงเดียวกับปิดบท
// รันคู่กับ llama3.2:3b ผ่าน Ollama ในเครื่อง (12 ธ.ค. 2026) ค้น Wikipedia แทน Tavily โมเดล 3B ไม่เคยเดินวงวางแผน ติ๊ก ทบทวน ตามที่เล่มเล่า ผลของ gpt-5-mini เป็นของเล่ม
splitChapter(buildAiAgent, 7, [
  [
    'ให้ agent มีเวลาคิด: ReAct พังตรงไหนกับงานหลายขั้น',
    'agent ที่ค้นครั้งเดียวแล้วตอบ 85.51 พันชั่วโมง ขับรถโดยไม่เปิด GPS สี่อาการของ ReAct นักวิจัยที่แตกโจทย์ก่อนค้น spec ของนักพัฒนา chain-of-thought และแผนกับการทบทวนที่เป็นแค่ข้อความใน context',
  ],
  [
    'Planning: tool ที่จดแผนเป็น checklist ลงใน context',
    'โจทย์ Kipchoge สี่งาน คำถามสภาพอากาศที่ไม่ต้องมีแผน Task กับ create_tasks checklist ที่ติ๊กตามตัวอย่างของเล่ม listing ที่พิมพ์ได้ dict แทน checklist และโมเดล 3B ที่ติ๊กทุกงานว่าเสร็จก่อนได้ผลค้น',
  ],
  [
    'Reflection: หยุดเช็กตัวเองกลางทาง',
    'โทรจองร้านที่สายไม่ว่าง สี่จังหวะที่ควรหยุด need_replan Wikipedia ที่พังทุกครั้ง โมเดลที่ลอกประโยคตัวอย่างจน reflection รับรองคำตอบผิด และงานรวมผลค้นที่ค้นแค่ครั้งเดียว',
  ],
  [
    'วางแผนกับทบทวนเป็นวงเดียว: เปลี่ยนวิธี หรือเปลี่ยนแผน',
    'Wikipedia พังกับข้อมูลฮาล์ฟมาราธอนที่ผิด วงจรวางแผน ลงมือ ทบทวน ตารางสี่อาการกับตัวที่แก้ ใส่ครบทุก tool แล้วช้าลงแต่ไม่แม่นขึ้น และ sandbox ในบทที่ 8',
  ],
]);
written(buildAiAgent, 'chapter-7-1/', { dateISO: '2026-12-12', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-7-1.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-7-2/', { dateISO: '2026-12-12', readingMinutes: 7, videos: [{ local: 'reads-video/build-ai-agent/chapter-7-2.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-7-3/', { dateISO: '2026-12-12', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-7-3.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-7-4/', { dateISO: '2026-12-12', readingMinutes: 5, videos: [{ local: 'reads-video/build-ai-agent/chapter-7-4.mp4', unchecked: true }] });
// บทที่ 8 (p.216-251) แตกหกตอน: เปิดบทกับ 8.1 tool ที่เตรียมไว้กับโค้ดและ CodeAct, 8.2.1-8.2.2 sandbox กับ E2B, 8.2.3-8.2.4 ต่อเข้า Agent กับ Fibonacci, 8.3 port tool เข้า sandbox, 8.4 workspace, 8.5 agent skills กับปิดบท
// รันคู่กับ llama3.2:3b ผ่าน Ollama ในเครื่อง (12 ธ.ค. 2026) sandbox เป็น Docker ในเครื่องของผมแทน E2B (ไม่มีเน็ต) ทางที่ถูกเดินด้วยมือได้ครบ โมเดล 3B ไม่ได้คำตอบเองสักรอบ ผลของ gpt-5 เป็นของเล่ม
splitChapter(buildAiAgent, 8, [
  [
    'ให้ agent มีคอมพิวเตอร์: tool ที่เตรียมไว้ไม่พอ',
    'agent ที่ดูรายชื่อไฟล์ไม่ได้ สามข้อจำกัดของ tool ที่กำหนดไว้ก่อน control flow data flow tool composition สิบไฟล์ที่โมเดล 3B ตอบผิดทั้งสองแบบ และ CodeAct 74.4% กับ 52.4%',
  ],
  [
    'sandbox: ที่ให้โค้ดของโมเดลพังได้โดยไม่ลามถึงเครื่อง',
    'os.remove ที่ชี้ผิดที่ สามชั้นของ sandbox E2B ตามเล่ม state ข้ามรอบแบบ Jupyter และ sandbox Docker ของผมที่กันเน็ต ไฟล์ ลูปไม่รู้จบ และหน่วยความจำ 2 GB ได้จริง',
  ],
  [
    'ต่อ sandbox เข้ากับ Agent: Fibonacci ตัวที่ 100',
    'code_execution="e2b" สามจุดที่แก้ execute_python ที่คืน JSON recursion ที่ต้องเรียกตัวเองราว 1.1 × 10²¹ ครั้งจนโดนตัดที่ 60 วินาที และ SyntaxError ที่โมเดลอธิบายแต่ไม่รันซ้ำ',
  ],
  [
    'ย้าย tool เข้าไปรันใน sandbox',
    'โจทย์ Twitter/X ใน 31 หน้า Wikipedia ล้านหกแสนตัวอักษรกับ 217 ตัวอักษร sandbox_executable get_source_code tool ที่ไม่มี docstring และโมเดล 3B ที่เรียก tool ทีละวันแทนการเขียนลูป',
  ],
  [
    'workspace: ไฟล์กับ command line ใน sandbox',
    'grep บรรทัดเดียวแทน tool ใหม่ bash_tool กับ upload_file ไฟล์ Excel ของผมที่ Wharvton ได้ 766 และไฟล์เดียวกันที่มีสอง path',
  ],
  [
    'Agent skills: บอกแค่ชื่อ อ่านคู่มือเมื่อต้องใช้',
    'พนักงานใหม่กับคู่มือบริษัท SKILL.md สามระดับ token ที่วัดจริง 896 กับ 735 skill รวม PDF ที่โมเดลไม่เคยเปิดอ่าน tool สามชั้น และหลาย agent ในบทที่ 9',
  ],
]);
written(buildAiAgent, 'chapter-8-1/', { dateISO: '2026-12-12', readingMinutes: 8, videos: [{ local: 'reads-video/build-ai-agent/chapter-8-1.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-8-2/', { dateISO: '2026-12-12', readingMinutes: 6, videos: [{ local: 'reads-video/build-ai-agent/chapter-8-2.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-8-3/', { dateISO: '2026-12-12', readingMinutes: 5, videos: [{ local: 'reads-video/build-ai-agent/chapter-8-3.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-8-4/', { dateISO: '2026-12-12', readingMinutes: 8, videos: [{ local: 'reads-video/build-ai-agent/chapter-8-4.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-8-5/', { dateISO: '2026-12-12', readingMinutes: 5, videos: [{ local: 'reads-video/build-ai-agent/chapter-8-5.mp4', unchecked: true }] });
written(buildAiAgent, 'chapter-8-6/', { dateISO: '2026-12-12', readingMinutes: 8, videos: [{ local: 'reads-video/build-ai-agent/chapter-8-6.mp4', unchecked: true }] });
// บทที่ 9 (p.252-287) แตกหกตอน: เปิดบทกับ 9.1-9.2 ทำไมต้องหลาย agent และสามแบบ, 9.3-9.3.2 workflow ที่เป็น agent กับ Sequential, 9.3.3-9.3.5 Parallel Loop และการซ้อน, 9.4 Agent as Tool, 9.5 Transfer, 9.6 A2A กับปิดบท
// รันคู่กับ llama3.2:3b ผ่าน Ollama ในเครื่อง (18 ธ.ค. 2026) ค้น Wikipedia แทน Tavily sandbox Docker ของผมแทน E2B แอป Starlette บน 127.0.0.1 แทน a2a-sdk callback เติมบรรทัด user เป็นของผม ผลของ gpt-5 เป็นของเล่ม
splitChapter(buildAiAgent, 9, [
  [
    'หลาย agent ช่วยกัน: แบ่งงานแบบไหนดี',
    'ผู้ช่วยเขียนบล็อกที่แบกสี่บทบาท tool เกินสิบตัว ทีมผู้เชี่ยวชาญสี่ตัว สองคำถามว่าใครเลือกตัวถัดไปและเห็น context ร่วมกันไหม Workflow Agent as Tool Transfer และผู้จัดการกับการโอนสาย',
  ],
  [
    'Workflow แบบต่อคิว: ส่ง context ต่อเป็นทอด',
    'workflow ที่สืบทอด Agent จึงซ้อนกันได้ SequentialWorkflow สามจุดที่ต้องระวัง agent ปลอม 3.03 วินาที คิวโตเกียวกับโอซากาที่ได้ output ว่าง และ callback บรรทัดเดียวที่แก้คำตอบว่างแต่ไม่แก้ตัวเลข',
  ],
  [
    'Parallel กับ Loop: ทำพร้อมกัน และวนจนผ่าน',
    'สามเมืองพร้อมกัน 61.1 วินาที การ merge event listing 9.6 ที่ได้ event ซ้ำ ParallelWorkflowIncomplete stop_condition กับ max_iterations สโลแกน 14 คำที่ผ่านกติกาหกคำ และการซ้อนทุกท่าเป็นงานเดียว',
  ],
  [
    'Agent as Tool: เรียก agent เหมือนเรียกฟังก์ชัน',
    'ผู้เชี่ยวชาญที่ต้องใช้เปลี่ยนตามคำขอ นิยาม tool ที่มี request ตัวเดียว AgentTool ที่เป็น adapter การแยก context ได้อะไรเสียอะไร และ coordinator ที่ตอบโจทย์พื้นที่กรุงเทพเป็นโค้ด Python',
  ],
  [
    'Transfer: ส่งต่อทั้งบทสนทนาให้ผู้เชี่ยวชาญ',
    'โอนสายค่ายมือถือ transfer_to_agent ต้นไม้ของ agent ลูก parent พี่น้อง enum ที่กันชื่อผิด สี่จุดใน Agent repo ที่ส่งกลับไม่ได้ และ router ที่พิมพ์การเรียก tool เป็นข้อความ',
  ],
  [
    'A2A: ให้ agent ข้ามเครือข่ายมาช่วยกัน',
    'agent ของอีกทีมที่ import ไม่ได้ agent card ที่ /.well-known/agent.json server กับ client ตามเล่ม math_expert บน 127.0.0.1 ที่ได้ 579 กับ 8 ความปลอดภัย ตารางรวมผลของทั้งบท และบทที่ 10',
  ],
]);
written(buildAiAgent, 'chapter-9-1/', { dateISO: '2026-12-18', readingMinutes: 7, videos: [] });
written(buildAiAgent, 'chapter-9-2/', { dateISO: '2026-12-18', readingMinutes: 6, videos: [] });
written(buildAiAgent, 'chapter-9-3/', { dateISO: '2026-12-18', readingMinutes: 7, videos: [] });
written(buildAiAgent, 'chapter-9-4/', { dateISO: '2026-12-18', readingMinutes: 6, videos: [] });
written(buildAiAgent, 'chapter-9-5/', { dateISO: '2026-12-18', readingMinutes: 6, videos: [] });
written(buildAiAgent, 'chapter-9-6/', { dateISO: '2026-12-18', readingMinutes: 7, videos: [] });
// บทที่ 10 (p.288-306 บทสุดท้ายของเล่ม) แตกห้าตอน (ตอนสุดท้ายของเล่ม): เปิดบทกับ 10.1 observability และ OpenTelemetry, 10.2-10.2.2 สามมุมของการวัดและชุดโจทย์, 10.2.3-10.2.4 วิเคราะห์ข้อผิดพลาด rubric และ OPR, 10.3 LLM-as-a-judge, 10.4 ประตูกั้นก่อนปล่อย วงล้อคุณภาพ และปิดเล่ม (ภาคผนวก OpenAI API key ไม่ได้ทำเป็นตอน)
// รันคู่กับ llama3.2:3b ผ่าน Ollama ในเครื่อง (18 ธ.ค. 2026) span ของ OpenTelemetry เก็บในหน่วยความจำ ไม่มี backend ชุดโจทย์ 12 ข้อ ป้ายมือ และสคริปต์ประตูกั้นเป็นของผม คนตรวจเป็นโมเดล 3B ตัวเดียวกับ agent GAIA กับ backend เชิงพาณิชย์เล่าตามเล่ม
splitChapter(buildAiAgent, 10, [
  [
    'วัดผล agent: มองเห็นข้างในด้วย metric, trace และ log',
    'คำตอบถูกที่อาจได้มาเพราะโชค ทำไมการวัดผลต้องอัตโนมัติ telemetry สามเสา trace span event OpenTelemetry กับ OTLP และ span สี่ตัวที่เผยว่า lookup_fact ไม่เคยถูกเรียก',
  ],
  [
    'ชุดโจทย์ และสามมุมของการวัด: คำตอบ ชิ้นส่วน เส้นทาง',
    'agent ที่บอกว่าเลื่อนนัดแล้วแต่ปฏิทินไม่เปลี่ยน หกขั้นจากชุดโจทย์ถึง metric โซลกับปูซานที่ตกมุมเส้นทาง benchmark ชุดที่ทำเอง ข้อมูลจริง และชุด 12 ข้อของผมที่ผ่านตัวตรวจแค่ 3',
  ],
  [
    'อ่าน trace หาจุดพัง แล้วตั้ง rubric กับ OPR',
    'trace ของ C2 ที่แต่งตัวเลข open coding ทีละข้อ สี่หมวดของความผิดพลาด ผ่านหรือไม่ผ่านดีกว่าให้ 1 ถึง 5 สามเกณฑ์ของเล่ม และ OPR 2 จาก 12 จากป้ายมือ',
  ],
  [
    'LLM-as-a-judge: ให้ LLM เป็นคนตรวจ แล้วตรวจคนตรวจ',
    'สี่แบบของคนตรวจ ตรวจทีละคำตอบกับเทียบเป็นคู่ prompt ตรวจตาม rubric แบบ JSON คนตรวจ 3B ที่ให้ไม่ผ่านทั้ง 12 ข้อ และคำตอบที่ถูกกับคำตอบนอกเรื่องที่ได้ผลเท่ากัน',
  ],
  [
    'ประตูกั้นก่อนปล่อย วงล้อคุณภาพ และปิดเล่ม',
    'คำสั่ง v2 ที่ดูดีแต่ทำให้ OPR ตกเหลือศูนย์ CI ก่อนรวมโค้ด staging สคริปต์ที่ exit 1 วงล้อสี่ขั้น และแผนที่ agent ทั้งเล่มจากตอนที่ 1 ถึง 48',
  ],
]);
written(buildAiAgent, 'chapter-10-1/', { dateISO: '2026-12-18', readingMinutes: 7, videos: [] });
written(buildAiAgent, 'chapter-10-2/', { dateISO: '2026-12-18', readingMinutes: 6, videos: [] });
written(buildAiAgent, 'chapter-10-3/', { dateISO: '2026-12-18', readingMinutes: 6, videos: [] });
written(buildAiAgent, 'chapter-10-4/', { dateISO: '2026-12-18', readingMinutes: 8, videos: [] });
written(buildAiAgent, 'chapter-10-5/', { dateISO: '2026-12-18', readingMinutes: 7, videos: [] });

const buildLlmFromScratch = chapterEpisodes('build-llm-from-scratch', BUILD_LLM_FROM_SCRATCH_CHAPTERS);
// BLLM-CHAPTERS (writers add splitChapter/written lines for their chapter here, in chapter order)
// บทที่ 1 (p.1-16) แตกสามตอน: หัวข้อเปิดบทถึง 1.2 LLM คืออะไรกับงานที่ใช้, 1.3-1.4 สองขั้นของการฝึกกับ transformer, 1.5-1.7 ข้อมูลฝึก ข้างใน GPT และแผนสามช่วงของเล่ม
splitChapter(buildLlmFromScratch, 1, [
  [
    'LLM คืออะไร: จากตัวกรองสแปมถึงโมเดลที่ทายคำถัดไป',
    'งานที่โมเดลภาษารุ่นก่อนทำไม่ได้ LLM ฝึกด้วยการทายคำถัดไป large หมายถึงอะไร LLM อยู่ตรงไหนใน AI, machine learning และ deep learning และใช้ทำอะไรได้บ้าง',
  ],
  [
    'pretrain แล้ว fine-tune: สองช่วงของการฝึก และ transformer ที่เกิดมาเพื่อแปลภาษา',
    'ทำไมต้องสร้าง LLM เอง ข้อความดิบไม่มี label กลายเป็น foundation model ได้ยังไง fine-tune สองแบบ encoder กับ decoder, BERT กับ GPT และ zero-shot กับ few-shot',
  ],
  [
    'GPT-3 อ่านอะไรมา ข้างใน GPT และแผนสามช่วงของเล่ม',
    'ข้อมูลฝึก 300,000 ล้าน token ของ GPT-3 ค่า pretrain 4.6 ล้านดอลลาร์ ประโยคเดียวแตกเป็นโจทย์ฝึกหลายข้อ GPT เขียนทีละคำแบบ autoregressive ความสามารถที่ไม่มีใครสอน และเก้าขั้นที่เล่มจะลงมือเขียน',
  ],
]);
written(buildLlmFromScratch, 'chapter-1-1/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-1-1.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-1-2/', { dateISO: '2026-12-06', readingMinutes: 7, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-1-2.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-1-3/', { dateISO: '2026-12-06', readingMinutes: 6, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-1-3.mp4', unchecked: true }] });
// บทที่ 2 (p.17-49) แตกสี่ตอน: หัวข้อเปิดบทกับ 2.1-2.2 embedding และหั่นข้อความด้วย regex, 2.3-2.5 คลังคำ token พิเศษ และ BPE, 2.6 หน้าต่างเลื่อนกับ DataLoader, 2.7-2.8 embedding layer ตำแหน่ง และปิดบท
splitChapter(buildLlmFromScratch, 2, [
  [
    'ข้อความต้องเป็นตัวเลข: embedding และการหั่นข้อความเป็น token',
    'ทำไม neural network อ่านคำตรง ๆ ไม่ได้ embedding วางคำบนแผนที่ Word2Vec มิติ 768 กับ 12,288 เรื่องสั้น The Verdict 20,479 ตัวอักษร และหั่นด้วย regex จนได้ 4,690 token',
  ],
  [
    'คลังคำ token พิเศษ และ BPE: เมื่อเจอคำที่ไม่เคยเห็น',
    'คลังคำ 1,130 คำ encode กับ decode KeyError ของคำว่า Hello <|unk|> กับ <|endoftext|> BPE ของ GPT-2 ผ่าน tiktoken ที่หั่นคำแปลกเป็นชิ้นที่รู้จัก และแมวที่ได้ 6 token',
  ],
  [
    'หน้าต่างเลื่อน: ตัดเรื่องสั้นเป็นโจทย์ทายคำถัดไป',
    'อินพุตกับเป้าหมายที่เลื่อนกันหนึ่งช่อง Dataset กับ DataLoader ของ PyTorch stride ที่ทำให้แถวซ้อนหรือไม่ซ้อน batch ละ 8 แถว และ 160 batch จากเรื่องสั้นเรื่องเดียว',
  ],
  [
    'embedding layer และตำแหน่งของ token',
    'embedding layer คือตารางให้เปิดหา เทียบกับ one-hot token เดิมได้ vector เดิมทุกที่ ตำแหน่งแบบ absolute กับ relative และ tensor 8 x 4 x 256 ที่พร้อมส่งเข้าบทที่ 3',
  ],
]);
written(buildLlmFromScratch, 'chapter-2-1/', { dateISO: '2026-12-07', readingMinutes: 6, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-2-1.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-2-2/', { dateISO: '2026-12-07', readingMinutes: 7, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-2-2.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-2-3/', { dateISO: '2026-12-07', readingMinutes: 5, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-2-3.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-2-4/', { dateISO: '2026-12-07', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-2-4.mp4', unchecked: true }] });
// บทที่ 3 (p.50-91) แตกห้าตอน: หัวข้อเปิดบทถึง 3.3.1 self-attention แบบง่าย, 3.3.2-3.4.1 ทุกคำในคราวเดียวกับ query key value, 3.4.2-3.5.1 คลาสกับมาส์ก causal, 3.5.2-3.6.1 dropout CausalAttention และหลายหัวแบบ wrapper, 3.6.2 กับสรุปท้ายบท multi-head attention ตัวจริง
splitChapter(buildLlmFromScratch, 3, [
  [
    'self-attention แบบง่าย: ให้คำมองคำอื่นในประโยค',
    'แปลเยอรมันทีละคำไม่ได้ RNN ที่อัดทั้งประโยคไว้ในความจำก้อนเดียว Bahdanau attention ประโยค Your journey starts with one step คะแนนด้วย dot product softmax และ context vector ของ journey',
  ],
  [
    'query, key, value: self-attention ที่ฝึกได้',
    'ตาราง attention 6 x 6 ด้วยการคูณตารางบรรทัดเดียว Wq Wk Wv ที่ฝึกได้ query key value เทียบกับการค้นฐานข้อมูล หารด้วย √d ไปทำไม และ z(2) = [0.3061, 0.8210]',
  ],
  [
    'คลาส self-attention และมาส์กปิดคำอนาคต',
    'SelfAttention_v1 กับ v2 ที่ใช้ nn.Linear causal attention ที่ห้าม journey มอง starts มาส์กสามขั้น ทางลัดด้วย -inf และการเช็กว่าข้อมูลอนาคตไม่รั่ว',
  ],
  [
    'dropout, CausalAttention และหลายหัว',
    'dropout 0.5 ที่ปิดแถวของ journey ทั้งแถว คลาส CausalAttention ที่รับ batch ได้ register_buffer กับ GPU และ multi-head attention สองหัวต่อกันเป็น 4 มิติ',
  ],
  [
    'multi-head attention ตัวจริง: คูณครั้งเดียวแล้วหั่น',
    'ตารางใหญ่ตัวเดียวแทนหลายตาราง view กับ transpose ทีละขั้น batched matrix multiplication out_proj และโมดูลขนาด GPT-2 ที่มี 12 หัว 2,360,064 พารามิเตอร์',
  ],
]);
written(buildLlmFromScratch, 'chapter-3-1/', { dateISO: '2026-12-07', readingMinutes: 6, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-3-1.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-3-2/', { dateISO: '2026-12-07', readingMinutes: 5, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-3-2.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-3-3/', { dateISO: '2026-12-07', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-3-3.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-3-4/', { dateISO: '2026-12-07', readingMinutes: 5, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-3-4.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-3-5/', { dateISO: '2026-12-07', readingMinutes: 5, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-3-5.mp4', unchecked: true }] });
// ภาคผนวก A (p.251-288) วางต่อจากบทที่ 3 แตกห้าตอน: A.1-A.2 PyTorch กับ tensor, A.3-A.4 computation graph กับ autograd, A.5 MLP, A.6-A.7 DataLoader กับวงวนการฝึก, A.8-A.9 บันทึกโมเดล GPU และ DDP
addAppendix(buildLlmFromScratch, 'A', 3, [
  [
    'PyTorch สามชั้น และ tensor ที่ถือตัวเลขทุกตัว',
    'ไลบรารี tensor, autograd และชิ้นส่วน deep learning supervised learning ติดตั้งแบบ CPU หรือ CUDA tensor 0 ถึง 3 มิติ int64 กับ float32 และ view ที่ต่างจาก .T',
  ],
  [
    'computation graph และ autograd: คิด gradient ด้วยมือเทียบกับ PyTorch',
    'logistic regression หนึ่งข้อที่ได้ loss 0.0852 ไล่ย้อนด้วยกฎลูกโซ่ได้ -0.0898 กับ -0.0817 ตรงกับ grad และ backward ทุกหลัก และการขยับ weight หนึ่งก้าว',
  ],
  [
    'neural network หลายชั้นในคลาสเดียว',
    'MLP 50-30-20-3 ด้วย nn.Module กับ Sequential พารามิเตอร์ 2,213 ตัวนับทีละ layer เลขสุ่มตั้งต้นกับ seed grad_fn ที่ชื่อ AddmmBackward0 no_grad และ logits ที่ยังไม่ผ่าน softmax',
  ],
  [
    'DataLoader และวงวนการฝึก: ข้อมูลห้าแถว ฝึกจนทายถูกหมด',
    'Dataset สามเมธอด batch ที่สลับต่างจากเล่ม drop_last num_workers ห้าขั้นต่อ batch ที่ loss ลดจาก 0.75 ถึง 0.00 validation set พารามิเตอร์ 752 ตัว และความแม่น 100%',
  ],
  [
    'บันทึกโมเดล ย้ายไป GPU และฝึกบนหลาย GPU',
    'state_dict ในไฟล์ 5,885 ไบต์ tensor ต้องอยู่ device เดียวกัน แก้สามบรรทัดให้รันได้ทั้ง CPU และ GPU เวลาคูณตาราง และ DDP สองโปรเซสบน CPU ที่ได้ weight ตรงกัน',
  ],
]);
written(buildLlmFromScratch, 'appendix-a-1/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [{ local: 'reads-video/build-llm-from-scratch/appendix-a-1.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'appendix-a-2/', { dateISO: '2026-12-10', readingMinutes: 3, videos: [{ local: 'reads-video/build-llm-from-scratch/appendix-a-2.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'appendix-a-3/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/appendix-a-3.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'appendix-a-4/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [{ local: 'reads-video/build-llm-from-scratch/appendix-a-4.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'appendix-a-5/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-llm-from-scratch/appendix-a-5.mp4', unchecked: true }] });
// บทที่ 4 (p.92-127) แตกห้าตอน: หัวข้อเปิดบทกับ 4.1 โครง GPT, 4.2 layer normalization, 4.3-4.4 GELU feed forward และ shortcut, 4.5-4.6 transformer block กับ GPTModel, 4.7 การเขียนข้อความ Exercise 4.3 และสรุปท้ายบท
splitChapter(buildLlmFromScratch, 4, [
  [
    'โครง GPT: config ตัวเดียว กับโมเดลตัวแทนที่รันได้ทั้งตัว',
    'GPT มองจากข้างบน 124 ล้านพารามิเตอร์ที่เคยเป็น 117 ล้าน config เจ็ดค่าของ GPT-2 ตัวเล็กสุด DummyGPTModel และสองประโยคที่ได้คะแนน [2, 4, 50257]',
  ],
  [
    'layer normalization: จัดตัวเลขให้เฉลี่ย 0 กระจาย 1',
    'vanishing gradient หกค่าที่เฉลี่ย 0.13 กลายเป็นเฉลี่ย 0 dim=-1 กับ keepdim คลาส LayerNorm ที่ได้ 0.9995 เพราะ eps scale shift และหารด้วย n หรือ n - 1',
  ],
  [
    'GELU, feed forward และ shortcut ที่ช่วย gradient',
    'GELU ที่ให้ -0.1588 ตรงที่ ReLU ให้ 0 feed forward ที่ขยาย 768 เป็น 3,072 แล้วหดกลับ และ network ห้าชั้นที่ gradient ชั้นแรกโตจาก 0.0002 เป็น 0.22 เมื่อมี shortcut',
  ],
  [
    'transformer block และ GPTModel ที่นับได้ 163 ล้าน',
    'block สองช่วงแบบ Pre-LayerNorm Exercise 4.1 GPTModel 12 ชั้น weight tying ที่ทำให้เหลือ 124 ล้าน 621.83 MB และ GPT-2 สี่ขนาดจากคลาสเดียวใน Exercise 4.2',
  ],
  [
    'ให้ GPT เขียนข้อความ: ทีละ token ด้วย greedy decoding',
    'หนึ่งรอบจากคะแนนเป็นคำ generate_text_simple softmax ที่ไม่เปลี่ยนตัวที่ชนะ Hello, I am Featureiman Byeswickattribute argue จากโมเดลที่ยังไม่ฝึก และ dropout แยกสามที่ใน Exercise 4.3',
  ],
]);
written(buildLlmFromScratch, 'chapter-4-1/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-4-1.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-4-2/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-4-2.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-4-3/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-4-3.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-4-4/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-4-4.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-4-5/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-4-5.mp4', unchecked: true }] });
// บทที่ 5 (p.128-168) แตกห้าตอน: หัวข้อเปิดบทกับ 5.1.1-5.1.2 loss, 5.1.3 ชุดฝึกกับชุดตรวจ, 5.2 ฝึกจริง, 5.3 temperature กับ top-k (Exercise 5.1-5.3), 5.4-5.5 เซฟ โหลด weight ของ OpenAI (Exercise 5.4-5.6) และสรุปท้ายบท
splitChapter(buildLlmFromScratch, 5, [
  [
    'วัดว่าโมเดลเขียนผิดแค่ไหน: จากความน่าจะเป็นเป็น loss',
    'target ที่เลื่อนไปหนึ่งคำ ความน่าจะเป็น 0.0000745 ของคำตอบที่ถูก log เฉลี่ย กลับเครื่องหมายได้ 10.7940 cross_entropy บรรทัดเดียว และ perplexity 48,725',
  ],
  [
    'ชุดฝึกกับชุดตรวจ: loss ของเรื่องสั้นทั้งเรื่อง',
    'The Verdict 5,145 token แบ่ง 90 / 10 batch ฝึก 9 ก้อน batch ตรวจ 1 ก้อน calc_loss_loader และ loss 10.98 ของโมเดลที่ยังไม่ฝึก',
  ],
  [
    'ฝึกจริง 10 epoch: loss ลดแต่โมเดลเริ่มท่องจำ',
    'loop การฝึกแปดขั้น AdamW 33.7 นาทีบน CPU ข้อความที่โตจากลูกน้ำเป็นประโยค และช่องห่าง 1.03 กับ 6.25 ของ overfitting',
  ],
  [
    'temperature กับ top-k: ให้โมเดลสุ่มอย่างมีขอบเขต',
    'สุ่ม 1,000 ครั้งได้ forward 582 ครั้ง หาร logits ด้วย temperature ตัดคำนอก k อันดับด้วย -inf ฟังก์ชัน generate และ Exercise 5.1-5.3',
  ],
  [
    'เซฟ โหลด และ weight ของ OpenAI',
    'ไฟล์ 653 MB กับ 1.95 GB ฝึกต่อด้วย optimizer เดิม ย้าย weight ของ GPT-2 ใส่ GPTModel ข้อความที่ตรงกับเล่มทุกคำ และ Exercise 5.4-5.6',
  ],
]);
written(buildLlmFromScratch, 'chapter-5-1/', { dateISO: '2026-12-10', readingMinutes: 5, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-5-1.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-5-2/', { dateISO: '2026-12-10', readingMinutes: 3, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-5-2.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-5-3/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-5-3.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-5-4/', { dateISO: '2026-12-10', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-5-4.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-5-5/', { dateISO: '2026-12-10', readingMinutes: 6, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-5-5.mp4', unchecked: true }] });
// ภาคผนวก D (p.313-321) วางต่อจากบทที่ 5 แตกสองตอน: หัวข้อเปิดกับ D.1-D.2 warmup และ cosine decay, D.3-D.4 gradient clipping กับ train_model ที่ฝึก 15 epoch
addAppendix(buildLlmFromScratch, 'D', 5, [
  [
    'warmup กับ cosine decay: learning rate ที่ขึ้นแล้วค่อย ๆ ลง',
    '135 ก้าวที่ warmup 27 ก้าว (เล่มเขียนว่า 20) จาก 0.0001 ขึ้นก้าวละ 0.000367 ถึง 0.01 แล้วลดตามครึ่งลูกคลื่น cosine เหลือ 0.005 ที่ครึ่งทาง และ 0.0000121 ที่ก้าวสุดท้าย',
  ],
  [
    'gradient clipping และ train_model ที่รวมสามท่า',
    'L2 norm ของ matrix ที่ได้ 5 ย่อด้วย 1/5 gradient สูงสุด 0.0411 เหลือ 0.0185 เพราะ norm รวม 2.22 ฝึก 15 epoch ได้ 0.035 กับ 6.936 ก้าว 28 ที่ norm พุ่ง 33.1 และรอบเทียบกับ train_model_simple',
  ],
]);
written(buildLlmFromScratch, 'appendix-d-1/', { dateISO: '2026-12-11', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/appendix-d-1.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'appendix-d-2/', { dateISO: '2026-12-11', readingMinutes: 6, videos: [{ local: 'reads-video/build-llm-from-scratch/appendix-d-2.mp4', unchecked: true }] });
// บทที่ 6 (p.169-203) แตกห้าตอน: หัวข้อเปิดบทกับ 6.1-6.2 fine-tune สองแบบและชุดข้อมูล, 6.3 data loader, 6.4-6.5 โหลด GPT-2 กับเปลี่ยนหัว, 6.6-6.7 ความแม่น loss และฝึกจริง, 6.8 ใช้งาน Exercise 6.1-6.3 และสรุปท้ายบท
splitChapter(buildLlmFromScratch, 6, [
  [
    'fine-tune สองแบบ และ SMS 5,572 ข้อความ',
    'GPT-2 ที่ตอบคำถามสแปมไม่ได้ instruction กับ classification fine-tuning ham 4,825 กับ spam 747 สุ่มให้เหลือข้างละ 747 แล้วแบ่ง 1,045 / 149 / 300',
  ],
  [
    'เติม 50256 ให้ทุกข้อความยาว 120 token',
    'ตัดให้สั้นหรือเติมให้ยาว SpamDataset ที่ชุดฝึกกำหนดความยาว แถวที่เป็นตัวเติมราวสามในสี่ batch 8 x 120 คู่กับป้าย 8 ตัว และ 130 / 19 / 38 batch',
  ],
  [
    'เปลี่ยนหัวเป็นสองทาง แล้วอ่านคำตอบจาก token สุดท้าย',
    'out_head 768 ไป 50,257 กลายเป็น 768 ไป 2 แช่แข็งโมเดลแล้วฝึกแค่ 7,090,946 ตัว ผลขนาด [1, 4, 2] และ causal mask ที่ทำให้ token สุดท้ายเห็นทั้งข้อความ',
  ],
  [
    'ความแม่นจาก 50% เป็น 95.67%',
    'softmax กับ argmax ของสองค่า ความแม่นก่อนฝึก 46.25% ทำไมฝึกด้วย cross entropy แทนความแม่น train_classifier_simple ฝึก 5 epoch 40.3 นาทีที่ตรงกับเล่มทุกบรรทัด',
  ],
  [
    'ใช้แยกข้อความใหม่ และสามการทดลองของ Exercise',
    'classify_review กับข้อความที่ไม่เคยเห็น ไฟล์ 548 MB token แรกแทน token สุดท้ายได้ 75.67% ฝึกทั้งโมเดลได้ 97.67% กับเติมจนยาว 1,024 ได้ 84.33%',
  ],
]);
written(buildLlmFromScratch, 'chapter-6-1/', { dateISO: '2026-12-12', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-6-1.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-6-2/', { dateISO: '2026-12-12', readingMinutes: 3, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-6-2.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-6-3/', { dateISO: '2026-12-12', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-6-3.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-6-4/', { dateISO: '2026-12-12', readingMinutes: 5, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-6-4.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'chapter-6-5/', { dateISO: '2026-12-12', readingMinutes: 4, videos: [{ local: 'reads-video/build-llm-from-scratch/chapter-6-5.mp4', unchecked: true }] });
// ภาคผนวก E (p.322-336) วางต่อจากบทที่ 6 แตกสองตอน: หัวข้อเปิดกับ E.1 และ LoRALayer/LinearWithLoRA ของ E.4, E.2-E.3 กับส่วนที่เหลือของ E.4 ที่ฝึกงานสแปมด้วย LoRA
addAppendix(buildLlmFromScratch, 'E', 6, [
  [
    'LoRA: ฝึกตารางเล็กสองแผ่นแทนตารางใหญ่',
    'W_query 768 x 768 มี 589,824 ตัว A 768 x 16 คูณ B 16 x 768 ใช้แค่ 24,576 ทำไมเรียก low rank x(W + A·B) = xW + xA·B ที่ทำให้แยกไฟล์ได้ และ B ที่เริ่มเป็นศูนย์ ลองกับ Linear(6, 4) ได้ผลเท่าเดิมเป๊ะ',
  ],
  [
    'ฝึกงานสแปมด้วย 2,666,528 ตัว',
    'สลับ Linear 73 ตัว ฝึกได้น้อยลง 46.7 เท่า ความแม่นก่อนฝึกเท่าเดิม ฝึกจริง 69.89 นาทีได้ 97.00% ที่ไม่ตรงกับเล่ม (เล่มเองเขียนทั้ง 98.00 และ 97.33) และไฟล์ 10.7 MB เทียบ 548 MB ของบทที่ 6',
  ],
]);
written(buildLlmFromScratch, 'appendix-e-1/', { dateISO: '2026-12-12', readingMinutes: 5, videos: [{ local: 'reads-video/build-llm-from-scratch/appendix-e-1.mp4', unchecked: true }] });
written(buildLlmFromScratch, 'appendix-e-2/', { dateISO: '2026-12-12', readingMinutes: 7, videos: [{ local: 'reads-video/build-llm-from-scratch/appendix-e-2.mp4', unchecked: true }] });
// บทที่ 7 (p.204-250) บทสุดท้ายของเล่ม แตกเจ็ดตอน chapter-7-7 เป็นตอนปิด (ตอนสุดท้ายของเล่ม): หัวข้อเปิดบทกับ 7.1-7.2 ข้อมูลและแบบฟอร์ม Exercise 7.1, 7.3 ช่วงแรก collate function, 7.3 ช่วงหลัง -100 กับ Exercise 7.2, 7.4-7.5 data loader กับ GPT-2 355M, 7.6-7.7 ฝึกและเก็บคำตอบ Exercise 7.3, 7.7-7.8 ให้ Llama 3 ให้คะแนน, Exercise 7.4 กับ 7.9 ปิดเล่มและสรุปท้ายบท
splitChapter(buildLlmFromScratch, 7, [
  [
    'คำสั่งกับคำตอบ 1,100 คู่ และแบบฟอร์ม Alpaca',
    'GPT-2 355M ที่ทวนคำสั่งแทนการทำตาม ต่างจาก fine-tune แยกสแปมตรงไหน เก้าขั้นของบท ข้อมูล JSON 1,100 คู่ แบบ Alpaca กับ Phi-3 (56.4 กับ 38.9 token ต่อคู่) และแบ่ง 935 / 110 / 55',
  ],
  [
    'collate function: เติมเท่าที่ batch ต้องการ',
    'คู่ยาวสุด 91 token แต่ batch แรกต้องการแค่ 61 InstructionDataset ที่แปลงเป็นตัวเลขไว้ก่อน เติม 50256 ทีละ batch และเป้าที่เลื่อนไปหนึ่งช่องพร้อม 50256 ตัวที่บอกว่าจบ',
  ],
  [
    '-100: ช่องที่ loss ไม่นับ',
    'เก็บ 50256 ตัวแรก ที่เหลือเป็น -100 ทำไม loss กลับเป็น 1.1269 ตัดด้วย allowed_max_length และปิดส่วนคำสั่ง (Exercise 7.2) ที่เหลือ token ให้คิด 33.9% แต่คะแนนแย่ลงราว 4',
  ],
  [
    'data loader 116 batch และ GPT-2 ตัวกลาง 355M',
    'batch 8 x 61, 8 x 76, 8 x 73 ตรงกับเล่ม ย้ายข้อมูลไป device ใน collate function ใช้ partial กรอกค่า สี่ขนาดของ GPT-2 และคำตอบก่อน fine-tune ที่ทวนคำสั่งเดิม',
  ],
  [
    'ฝึกสอง epoch แล้วเก็บคำตอบ 110 ข้อ',
    'loss 3.826 ลงเหลือ 0.300 ใน 232 ก้าว ตารางเวลาฝึกตั้งแต่ 0.39 ถึง 15.78 นาที ประโยค passive ที่ถูกหลัง epoch สอง ข้อมูล Alpaca 52,002 คู่ (Exercise 7.3) และเมฆ cumulus ที่ผิดแบบใกล้เคียง',
  ],
  [
    'ให้ Llama 3 เป็นกรรมการ: เฉลี่ย 50.32',
    'ทำไมนับตรงเฉลยไม่พอ สามแบบของการวัดผล Ollama กับ query_model กรรมการให้ 85 / 40 / 95 เฉลี่ยทั้ง 110 ข้อได้ 50.32 (notebook ใน repo 49.45) เทียบ Llama 3 8B ที่ได้ 58.51 และ 82.6',
  ],
  [
    'ปิดเล่ม: LoRA กับงานทำตามคำสั่ง และทางทั้งเล่ม',
    'Exercise 7.4 เร็วขึ้นราว 28% คะแนนราว 50 เก้าขั้นของเล่มกับตอนที่สร้างแต่ละขั้น preference fine-tuning กับ DPO แหล่งตามข่าววงการ และคำปิดของผู้เขียน',
  ],
]);
written(buildLlmFromScratch, 'chapter-7-1/', { dateISO: '2026-12-18', readingMinutes: 5, videos: [] });
written(buildLlmFromScratch, 'chapter-7-2/', { dateISO: '2026-12-18', readingMinutes: 3, videos: [] });
written(buildLlmFromScratch, 'chapter-7-3/', { dateISO: '2026-12-18', readingMinutes: 4, videos: [] });
written(buildLlmFromScratch, 'chapter-7-4/', { dateISO: '2026-12-18', readingMinutes: 3, videos: [] });
written(buildLlmFromScratch, 'chapter-7-5/', { dateISO: '2026-12-18', readingMinutes: 5, videos: [] });
written(buildLlmFromScratch, 'chapter-7-6/', { dateISO: '2026-12-18', readingMinutes: 5, videos: [] });
written(buildLlmFromScratch, 'chapter-7-7/', { dateISO: '2026-12-18', readingMinutes: 3, videos: [] });

const softwareDesignPhilosophy = chapterEpisodes('philosophy-of-software-design', SOFTWARE_DESIGN_PHILOSOPHY_CHAPTERS);
// POSD-CHAPTERS (writers add splitChapter/written lines for their chapter here, in chapter order)
// บทที่ 1 (Introduction) ตอนเดียว: เพดานของงานเรา สองทางสู้ความซับซ้อน ทำไมออกแบบไม่มีวันเสร็จ และวิธีใช้เล่ม
splitChapter(softwareDesignPhilosophy, 1, [
  [
    'ปุ่มเดียว ทำไมใช้เวลาสามวัน',
    'เพดานของคนเขียนโปรแกรมคือเข้าใจระบบตัวเองได้แค่ไหน สองทางที่ใช้สู้กับความซับซ้อน ทำไมการออกแบบไม่มีวันเสร็จ และใช้เล่มนี้คู่กับการรีวิวโค้ดยังไง',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-1-1/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
// บทที่ 2 (The Nature of Complexity) แตกสามตอน: อาการสามแบบ (2.2), นิยามและใครตัดสิน (เปิดบท, 2.1), สาเหตุสองอย่างและการพอกทีละนิด (2.3-2.5)
splitChapter(softwareDesignPhilosophy, 2, [
  [
    'กระต่ายในห้องรอแมว: สามอาการของความซับซ้อน',
    'แก้หนึ่งบรรทัดแล้วไปผิดอีกไฟล์ ฟังก์ชันบรรทัดเดียวที่ทำให้จองซ้อนกัน และกฎเดียวที่ต้องแก้สี่ที่ อาการไหนแย่ที่สุด และโค้ดสั้นกว่าแปลว่าง่ายกว่าไหม',
  ],
  [
    'ซับซ้อนหรือไม่ คนอ่านเป็นคนตัดสิน',
    'นิยามของความซับซ้อนที่ไม่เกี่ยวกับขนาด ทำไมคนเขียนมองไม่เห็นเอง และทำไมส่วนที่แย่ที่สุดอาจไม่ใช่ส่วนที่ควรแก้ก่อน',
  ],
  [
    'ความซับซ้อนมาจากไหน',
    'การพึ่งพากับความคลุมเครือ สาเหตุไหนให้อาการไหน ย้ายสิ่งที่ซ่อนอยู่มาไว้ที่ที่มองเห็น และทำไมของเล็ก ๆ ทีละชิ้นถึงรวมกันเป็นเรื่องใหญ่',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-2-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-2-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-2-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
// บทที่ 3 (Working Code Isn't Enough) แตกสามตอน: สองวิธีทำงานและ technical debt (เปิดบท, 3.1-3.3), การลงทุนสองแบบ (3.2, 3.5), ลงทุนเท่าไหร่และสตาร์ทอัป (3.3-3.5)
splitChapter(softwareDesignPhilosophy, 3, [
  [
    'ใช้ได้แล้ว แต่ยังไม่พอ',
    'pull request ที่ถูกทุกจอแต่ไอซ์ยังไม่กดอนุมัติ เขียนแบบเอาให้เสร็จต่างจากเขียนแบบลงทุนยังไง รอยปะเล็ก ๆ กลายเป็นหนี้ได้ยังไง และทำไมคนที่ปิดงานเยอะสุดอาจแพงที่สุด',
  ],
  [
    'ลงทุนกับแบบทีละนิด',
    'ทำงานเดิมใหม่อีกแบบ เทียบสองแบบก่อนเขียน ซ่อมแบบเมื่อรู้ว่าผิด นับไฟล์ที่ต้องแตะในสี่คำขอ และทำไมรอให้งานซาก่อนถึงไม่เคยได้ทำ',
  ],
  [
    'จ่ายเท่าไหร่ คืนทุนเมื่อไหร่',
    'กันเวลา 10-20% ให้การออกแบบ จุดคืนทุนที่ผู้เขียนยอมรับว่าเดา ทำไมออกแบบทั้งระบบล่วงหน้าก็มากไป และสตาร์ทอัปที่รีบสุด ๆ ควรคิดยังไง',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-3-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-3-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-3-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
// บทที่ 4 (Modules Should Be Deep) แตกสามตอน: โมดูล interface abstraction (เปิดบท, 4.1-4.3), ลึกกับตื้น (4.4, 4.5), classitis กับค่าเริ่มต้น (4.6-4.8)
splitChapter(softwareDesignPhilosophy, 4, [
  [
    'ส่งค่าถูกทุกตัว แต่ได้ยา 360 มิลลิลิตร',
    'ก่อนเรียกโค้ดคนอื่นต้องรู้อะไรบ้าง interface ส่วนที่ภาษาตรวจให้ไม่ได้ ทำไมไม่ควรต้องเปิดอ่านข้างใน และ abstraction ที่ดูง่ายแต่ไม่ง่ายหน้าตาเป็นยังไง',
  ],
  [
    'โมดูลลึก โมดูลตื้น',
    'วัดโมดูลจากงานที่ได้เทียบกับเรื่องที่คนเรียกต้องรู้ ทำไมเมธอดบรรทัดเดียวถึงไม่คุ้ม แต่เมธอดที่วนสามชั้นคุ้ม และข้อเช็กสี่ข้อไว้ใช้ตอนรีวิว',
  ],
  [
    'สี่คลาสเล็ก กับเบอร์โทรที่หลุดออกไป',
    'โรคแตกคลาส ทุกชิ้นง่ายแต่รวมกันแล้วยาก ทำให้กรณีที่ใช้บ่อยง่ายที่สุดด้วยค่าเริ่มต้น และตัวอย่างการเปิดไฟล์ของ Java เทียบกับ Unix',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-4-1/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(softwareDesignPhilosophy, 'chapter-4-2/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(softwareDesignPhilosophy, 'chapter-4-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
// บทที่ 5 (Information Hiding (and Leakage)) แตกสามตอน: ซ่อนกับรั่ว (เปิดบท, 5.1, 5.2, 5.10), แบ่งตามลำดับเวลาและคลาสเยอะเกินไป (5.3-5.5, 5.10), ค่าเริ่มต้น ในคลาสเดียว และซ่อนมากไป (5.6-5.9)
splitChapter(softwareDesignPhilosophy, 5, [
  [
    'บันไดหน้ากรงที่อยู่ติดพื้น: ข้อมูลรั่ว',
    'แก้โปรแกรมครบแล้วแต่อีกสองไฟล์ยังผิด การซ่อนข้อมูลคืออะไร รั่วทางประตูหลังเป็นยังไง ทำไมใส่ private แล้วยังรั่ว และสองวิธีแก้เมื่อเจอ',
  ],
  [
    'แบ่งไฟล์ตามวัน แล้วราคาอยู่สองที่',
    'โค้ดที่เรียงตามว่าอะไรเกิดก่อนเกิดหลังอ่านง่าย แต่ทำให้ความรู้เรื่องเดียวกระจาย ควรแบ่งตามอะไรแทน เมื่อไหร่แบ่งตามเวลาได้ และทำไมคลาสที่ใหญ่ขึ้นนิดหนึ่งถึงดีกว่า',
  ],
  [
    'แฮมสเตอร์ในกรงหมา: คนเรียกควรรู้แค่ไหน',
    'ทำไมไม่ควรส่งข้อมูลตัวจริงข้างในออกไป ค่าเริ่มต้นช่วยซ่อนได้ยังไง ซ่อนกันเองในคลาสเดียว และเรื่องไหนที่ห้ามซ่อน',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-5-1/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(softwareDesignPhilosophy, 'chapter-5-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-5-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
// บทที่ 6 (General-Purpose Modules are Deeper) แตกสี่ตอน: ใช้ได้ทั่วไปพอประมาณ (เปิดบท, 6.1-6.3), คำถามสามข้อ (6.4, 6.5), ดันโค้ดเฉพาะงานขึ้นหรือลง (6.6, 6.7), กรณีพิเศษ (6.8, 6.9)
splitChapter(softwareDesignPhilosophy, 6, [
  [
    'ข้อความบรรทัดเดียวที่ต้องรอสามวัน',
    'ห้าเมธอดที่ถูกเรียกที่เดียวทุกตัว เทียบกับ send คำสั่งเดียว ควรทำเผื่อหรือทำเท่าที่ใช้ ใช้ได้ทั่วไปพอประมาณแปลว่าอะไร และทำไมถึงคุ้มแม้ไม่ได้ใช้ซ้ำ',
  ],
  [
    'ส่งแล้ว แต่ไม่ถึงคนที่ต้องรู้',
    'คำสั่งที่ซ่อนเรื่องที่คนเรียกต้องรู้ กฎคัดคนที่ควรมีเจ้าของเดียว ร่างที่ทั่วไปจนต้องเขียนแปดบรรทัด และคำถามสามข้อไว้เช็กว่า interface เฉพาะเกินไป ทั่วไปเกินไป หรือกำลังดี',
  ],
  [
    'เรียกคิวช้าไปเจ็ดนาที: โค้ดเฉพาะงานควรอยู่ไหน',
    'เลขตัวเดียวที่สองงานใช้ร่วมกันโดยไม่ตั้งใจ แยกกลไก เรื่องเฉพาะ และ policy ออกจากกัน แล้วดันโค้ดเฉพาะงานขึ้นหรือลงให้ถูกทาง',
  ],
  [
    'บิลที่ไม่มีส่วนลดทำรายงานพัง',
    'กรณีพิเศษคือความเฉพาะงานขนาดบรรทัด เปลี่ยนคำว่าไม่มีให้เป็นค่าว่างธรรมดา แล้ว if ก็หายไปเอง พร้อมจุดที่ใช้ท่านี้ไม่ได้',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-6-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-6-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-6-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(softwareDesignPhilosophy, 'chapter-6-4/', { dateISO: '2026-12-22', readingMinutes: 3, videos: [] });
// บทที่ 7 (Different Layer, Different Abstraction) แตกสามตอน: เมธอดที่แค่ส่งต่อ (เปิดบท, 7.1, 7.4), หน้าตาซ้ำที่ไม่เป็นไรกับ decorator (7.2, 7.3), ตัวแปรที่แค่ผ่านและ context (7.5, 7.6)
splitChapter(softwareDesignPhilosophy, 7, [
  [
    'แก้แล้ว แต่ error มาจากชั้นที่แค่ส่งต่อ',
    'คลาสที่ห้าในแปดเมธอดแค่ส่งต่อให้อีกคลาส มันบอกอะไรเรื่องการแบ่งงาน สามวิธีแก้เมื่อเรื่องเดียวมีเจ้าของสองคน และทำไม interface ไม่ควรเหมือนของที่เก็บอยู่ข้างใน',
  ],
  [
    'หน้าตาเหมือนกัน ผิดเสมอไหม',
    'สามกลุ่มที่ signature ซ้ำกัน แต่ควรแก้กลุ่มเดียว ตัวเลือกงานต่างจากตัวส่งต่อตรงไหน และสี่คำถามก่อนจะห่อคลาสด้วย decorator อีกชั้น',
  ],
  [
    'โหมดซ้อมที่ส่งข้อความจริง',
    'ค่าที่สี่ฟังก์ชันช่วยกันถือแต่มีคนใช้คนเดียว ทำไมตัวแปร global ทำให้สองจอกวนกัน และ context object ช่วยอะไรได้ แลกกับอะไร',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-7-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-7-2/', { dateISO: '2026-12-22', readingMinutes: 3, videos: [] });
written(softwareDesignPhilosophy, 'chapter-7-3/', { dateISO: '2026-12-22', readingMinutes: 3, videos: [] });
// บทที่ 8 (Pull Complexity Downwards) ตอนเดียว: พารามิเตอร์ตั้งค่า error ที่โยนให้คนเรียก และดึงลงแค่ไหนถึงพอ
splitChapter(softwareDesignPhilosophy, 8, [
  [
    'เรื่องยากนี้ ใครควรรับ',
    'ช่องตั้งค่าที่ไม่มีใครรู้ว่าควรใส่เท่าไหร่ กับ error ที่ทุกจอต้องจัดการเหมือนกัน เมื่อไหร่โมดูลควรรับไว้เอง ช่องไหนควรเหลือไว้ให้ตั้ง และสามข้อเช็กก่อนดึงลงมา',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-8-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
// บทที่ 9 (Better Together Or Better Apart?) แตกสี่ตอน: รวมหรือแยก (เปิดบท, 9.1, 9.2), โค้ดซ้ำ ของทั่วไปกับของเฉพาะ และคลาสช่วย (9.3-9.6), ตัดเมธอดตรงไหน (9.7), ความยาวกับ Clean Code (9.7 บางส่วน, 9.8, 9.9)
splitChapter(softwareDesignPhilosophy, 9, [
  [
    'สี่ไฟล์สั้น กับวันนัดที่ผิดไปหนึ่งปี',
    'ทุกไฟล์อ่านแล้วถูกหมด แต่สมุดวัคซีนยังผิด การแบ่งโค้ดพาอะไรเพิ่มเข้ามา สี่คำถามที่บอกว่าสองชิ้นควรอยู่ด้วยกันไหม และรวมแล้วอะไรหายไปจากมือคนเรียก',
  ],
  [
    'โค้ดซ้ำ แยกออกมาดีไหม',
    'ดอกจันที่หายจากรายงาน หัวตารางที่ไปอยู่คนละไฟล์ ไฟหน้าห้องที่ลืมดับ และไฟล์ยาที่ถูกวางทับ เมื่อไหร่ควรย้ายไปเป็นฟังก์ชัน เมื่อไหร่ควรจัดทางใหม่ และเมื่อไหร่ควรปล่อยไว้',
  ],
  [
    'ตัดเมธอดตรงไหนดี',
    'ฟังก์ชันเดียวตัดสองแบบ ได้ผลเหมือนกัน แต่อ่านง่ายไม่เท่ากัน วิธีเช็กด้วยการอ่านสองทาง ทำไมไม่ควรให้คนเรียกต่อขั้นตอนเอง และคู่ไหนควรรวมกลับ',
  ],
  [
    'เมธอดยาว ผิดไหม',
    'Clean Code ให้เล็กไว้ก่อน เล่มนี้ให้ลึกไว้ก่อน ลองกฎเดียวกันกับโค้ดสองตัว ตัวหนึ่งดีขึ้นจริง อีกตัวอ่านยากกว่าเดิม แล้วจะเขียนรีวิวว่ายังไงแทนคำว่ายาวไป',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-9-1/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(softwareDesignPhilosophy, 'chapter-9-2/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(softwareDesignPhilosophy, 'chapter-9-3/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-9-4/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
// บทที่ 10 (Define Errors Out Of Existence) แตกสี่ตอน: ราคาของ exception (เปิดบท, 10.1, 10.2), นิยามให้ error หายไป (10.3-10.5), รับไว้ข้างล่างหรือรวมไว้รับที่เดียว (10.6, 10.7, 10.9), หยุดโปรแกรมและเลือกวิธี (10.8, 10.7 บางส่วน, 10.10)
splitChapter(softwareDesignPhilosophy, 10, [
  [
    'ขวดจุ 60 แต่เหลือ 68: โค้ดรับ error ที่ผิดเอง',
    'โยน error ใช้บรรทัดเดียว แต่โค้ดที่คอยรับยาวกว่างานจริงกว่าสามเท่า และผิดมาสี่เดือนโดยไม่มีใครรู้ ทำไมส่วนนี้ถึงยาก และทำไมเราถึงสร้างมันขึ้นมาเยอะ',
  ],
  [
    'เปลี่ยนสัญญาหนึ่งประโยค แล้ว error หายไป',
    'จองตอนทุ่มยี่สิบแล้วเจอ error สองแบบ เขียนความหมายของคำสั่งใหม่ให้ทุกกรณีมีคำตอบ เช็กยังไงว่า error หายไปจริงหรือแค่ย้ายไปหาคนอื่น และตัวไหนห้ามทำแบบนี้',
  ],
  [
    'รับ error ตรงไหน ข้างล่างหรือบนยอด',
    'ตู้เย็นวัคซีนอุ่นทั้งคืนแต่กราฟยังเป็นเส้นตรง ซ่อมให้เงียบ ๆ ต่างจากกลืนไว้ยังไง เรื่องไหนต้องบอกคนข้างนอก และเมื่อไหร่ควรปล่อยให้ไต่ขึ้นไปรับที่เดียว',
  ],
  [
    'หยุดไปเลย เมื่อไหร่ถึงควร',
    'ตัวโอหนึ่งตัวในไฟล์ราคา พังตอนเปิดร้านดีกว่าพังตอนลูกค้ายืนรอ จอไหนห้ามดับ ทำไมสร้างใหม่ทั้งตารางถึงง่ายกว่าซ่อมแถวเดียว และตารางเลือกวิธีรับมือ error',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-10-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-10-2/', { dateISO: '2026-12-22', readingMinutes: 3, videos: [] });
written(softwareDesignPhilosophy, 'chapter-10-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(softwareDesignPhilosophy, 'chapter-10-4/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
// บทที่ 11 (Design it Twice) ตอนเดียว: ร่างหลายแบบที่ต่างกันจริง เทียบจากงานของคนเรียก แล้วเลือกหรือรวม (บทนี้ไม่มีหัวข้อย่อย)
splitChapter(softwareDesignPhilosophy, 11, [
  [
    'ใช้ได้แล้ว ทำไมต้องร่างอีกแบบ',
    'จัดลำดับสัตว์ในห้องรอได้สามแบบ ใช้ได้ทุกแบบจนหมอขอสลับตัวเดียว ร่างยังไงให้ต่างกันจริง เทียบกันที่ตรงไหน และเมื่อไหร่ไม่ต้องทำ',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-11-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
// บทที่ 12 (Why Write Comments? The Four Excuses) แตกสองตอน: ข้ออ้างสี่ข้อ (เปิดบท, 12.1-12.4), คอมเมนต์เก็บอะไร และความเห็นที่ต่างจาก Clean Code (12.5, 12.6)
splitChapter(softwareDesignPhilosophy, 12, [
  [
    'ข้ออ้างสี่ข้อที่ไม่เขียนคอมเมนต์',
    'ฟังก์ชันชื่อชัด ชนิดครบ แต่หน้าเคาน์เตอร์คืนเงินเกินไป 190 บาท โค้ดที่ดีตอบคำถามแทนคอมเมนต์ได้กี่ข้อ และข้ออ้างที่เหลือจริงแค่ไหน',
  ],
  [
    'คอมเมนต์คือความล้มเหลวหรือเปล่า',
    'แก้เครื่องหมายตัวเดียวที่ดูเหมือนพิมพ์ผิด เงินหายไป 600 บาท เรื่องแบบไหนที่โค้ดเก็บไว้ไม่ได้ ตั้งชื่อดี ๆ แทนได้ไหม ฟังสองฝั่งที่เห็นต่างกัน',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-12-1/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(softwareDesignPhilosophy, 'chapter-12-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
// บทที่ 13 (Comments Should Describe Things that Aren't Obvious from the Code) แตกห้าตอน: คอมเมนต์ที่ไม่บอกอะไรกับสี่แบบ (เปิดบท, 13.1, 13.2), ข้างตัวแปร (13.3), ในเมธอด (13.4, 13.6), บนหัวคลาสและเมธอด (13.5, 13.9), เรื่องข้ามไฟล์ (13.7, 13.8)
splitChapter(softwareDesignPhilosophy, 13, [
  [
    'คอมเมนต์มีแล้ว แต่ไม่ได้บอกอะไร',
    'จอวัคซีนเตือนผิดสี่ในห้าตัว เพราะคอมเมนต์แค่อ่านชื่อตัวแปรให้ฟัง เช็กยังไงว่าอันไหนควรลบ อันไหนควรเขียนใหม่ และต้องเขียนตรงไหนบ้าง',
  ],
  [
    'ไม่แพ้ยา หรือยังไม่เคยถาม',
    'คอมเมนต์ข้างตัวแปรควรตอบคำถามอะไร ไม่มีค่าแปลว่าอะไร คำว่าปัจจุบันคือเมื่อไหร่ และทำไมควรบอกว่ามันคืออะไรแทนที่จะบอกว่าใครใส่ค่า',
  ],
  [
    'ประโยคเดียวที่ทำให้เห็นบั๊ก',
    'มะลิมีสองนัดแต่ตารางของหมอเหลือแถวเดียว คอมเมนต์ในเมธอดควรบอกว่าทำอะไรและทำไม เขียนตรงไหน และเมธอดแบบไหนข้างในไม่ต้องมีคอมเมนต์เลย',
  ],
  [
    'ฉลากออกแล้ว แต่ไม่มีใครเห็น',
    'คำอธิบายบนหัวคลาสกับเมธอดเขียนให้คนเรียก เรื่องไหนเขาต้องรู้ เรื่องไหนเป็นของข้างใน และเขียนอธิบายไม่ได้บอกอะไรเราเรื่องโค้ด',
  ],
  [
    'กฎที่ไม่มีไฟล์ไหนเป็นเจ้าของ',
    'แก้ราคายาในบิลเก่าแล้วตัวเลขสามที่ไม่ตรงกัน เรื่องที่หลายไฟล์ใช้ร่วมกันควรเขียนไว้ที่ไหน และใครเป็นคนตัดสินว่าคอมเมนต์ชัดแล้ว',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-13-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-13-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-13-3/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-13-4/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-13-5/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
// บทที่ 14 (Choosing Names) แตกสามตอน: ชื่อที่แค่ใกล้เคียง (เปิดบท, 14.1, 14.2, 14.7), ความแม่นยำ (14.3), ใช้ให้คงเส้นคงวา ตัดคำเกิน และแนวของ Go (14.4 ถึง 14.6)
splitChapter(softwareDesignPhilosophy, 14, [
  [
    'อ่านกี่รอบก็ไม่เจอ เพราะชื่อบอกว่าถูก',
    'โบ้ได้กลับบ้านทั้งที่ยังค้าง 2,200 บาท เพราะชื่อฟังก์ชันคำเดียว ชื่อที่แค่ใกล้เคียงเสียหายยังไง วิธีเช็กชื่อกับคนที่ไม่เห็นโค้ด และคุ้มเวลาไหมที่จะคิดนาน',
  ],
  [
    'ชื่อที่กว้างไป แคบไป และตั้งไม่ออก',
    'คนดูแลเทอาหารผิดตัว เพราะช่องชื่อ food คำเดียว ชื่อตัวแปร True กับ False ควรอ่านเป็นประโยค ชื่อแคบไปก็พาหลงได้ และถ้าตั้งชื่อไม่ออกควรสงสัยอะไร',
  ],
  [
    'ชื่อเดียวใช้หลายที่ สั้นได้แค่ไหน',
    'ค้นวันรับกลับได้ 17 บรรทัด แต่ใช่แค่ 10 กฎสามข้อของการใช้ชื่อซ้ำ คำไหนตัดทิ้งได้ และเรื่องที่ผู้เขียนกับนักพัฒนา Go เห็นไม่ตรงกันว่าชื่อควรสั้นหรือยาว',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-14-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-14-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-14-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
// บทที่ 15 (Write The Comments First) แตกสองตอน: เขียนคอมเมนต์ก่อน (เปิดบท, 15.1, 15.2, 15.5, 15.6), คอมเมนต์เป็นเครื่องวัดแบบ (15.3, 15.4)
splitChapter(softwareDesignPhilosophy, 15, [
  [
    'ไฟล์ที่ยังไม่มีโค้ดสักบรรทัด',
    'ไอซ์ทำงานไปสี่สิบนาที ได้ไฟล์ที่มีแต่คำอธิบาย ลองเขียนคลาสใหม่แบบคอมเมนต์มาก่อนทีละขั้น ดูว่าทำไมคอมเมนต์ที่รอไว้ทีหลังมักไม่ได้เขียน และเขียนก่อนเสียเวลาแค่ไหน',
  ],
  [
    'คอมเมนต์ยาว บอกว่าแบบยังไม่ดี',
    'คำอธิบายเมธอดเดียวสั่งให้คนเรียกจำห้าเรื่อง ตัดให้สั้นช่วยไหม ใช้คอมเมนต์วัดแบบตั้งแต่ยังไม่มีโค้ด และความสนุกที่ผู้เขียนได้จากช่วงนี้',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-15-1/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(softwareDesignPhilosophy, 'chapter-15-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
// บทที่ 16 (Modifying Existing Code) แตกสามตอน: แก้โค้ดเดิมก็ยังต้องลงทุน (เปิดบท, 16.1), คอมเมนต์ควรอยู่ตรงไหน (16.2, 16.3, 16.6), เขียนที่เดียวแล้วอ่าน diff (16.4, 16.5)
splitChapter(softwareDesignPhilosophy, 16, [
  [
    'ว่าง 15 กรง แต่จอบอกว่าไม่มี',
    'เติมเงื่อนไขทีละห้าบรรทัดจนไม่มีใครรู้ว่าทำไมหากรงไม่ได้ คำถามที่ควรถามแทน "แก้น้อยสุดแค่ไหน" ราคาจริงของสองแบบ และทำยังไงเมื่อเวลาไม่พอ',
  ],
  [
    'คอมเมนต์อยู่ผิดที่ ก็เหมือนไม่ได้เขียน',
    'แพทสลับสองบรรทัดแล้วยาหายไป 15 มล. ทั้งที่เหตุผลเขียนไว้ใน log แล้ว คอมเมนต์ควรอยู่ตรงไหนให้คนแก้เห็น และถ้าต้องอยู่ไกลควรเขียนยังไง',
  ],
  [
    'เขียนไว้ที่เดียว แล้วชี้มาหา',
    'สติกเกอร์บอกว่ายายังใช้ได้ แต่โปรแกรมสั่งทิ้ง สำเนาของคำอธิบายพาหลงแบบเงียบ ๆ ยังไง บรรทัดชี้ดีกว่าตรงไหน และสองสามนาทีก่อน commit ควรดูอะไร',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-16-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-16-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-16-3/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
// บทที่ 17 (Consistency) แตกสองตอน: ทำเรื่องเดียวกันให้เหมือนกัน และเมื่อไหร่ถึงเกินไป (เปิดบท, 17.1, 17.3), รักษาข้อตกลงให้อยู่กับทีม (17.2, 17.4)
splitChapter(softwareDesignPhilosophy, 17, [
  [
    'จอบอกว่าย้ายนัดแล้ว แต่ช่องเป็นของโบ้',
    'ฟังก์ชันสามตัวบอกว่าทำไม่ได้คนละแบบ คนที่เพิ่งใช้ตัวหนึ่งจึงเดาอีกตัวผิด ทำให้เหมือนกันแล้วได้อะไร เอาไปใช้กับเรื่องไหนได้บ้าง และเหมือนกันเกินไปเป็นยังไง',
  ],
  [
    'ข้อตกลงที่ไม่มีใครบอกมิน',
    'คนใหม่เขียนโค้ดแบบปกติ แล้วรายชื่อวันจันทร์กลายเป็นของวันศุกร์ เดาข้อตกลงจากไฟล์ข้าง ๆ ให้โปรแกรมช่วยตรวจ และทำยังไงเมื่อวิธีของเราดีกว่าจริง',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-17-1/', { dateISO: '2026-12-22', readingMinutes: 3, videos: [] });
written(softwareDesignPhilosophy, 'chapter-17-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
// บทที่ 18 (Code Should be Obvious) แตกสองตอน: คนอ่านขาดข้อมูลอะไร (เปิดบท, 18.1, 18.3), สี่ท่าที่ซ่อนข้อมูลจากคนอ่าน (18.2)
splitChapter(softwareDesignPhilosophy, 18, [
  [
    'เลข 5 คือวันศุกร์หรือวันเสาร์',
    'มินอ่านโค้ดออกทุกคำ แต่ขึ้นราคาบนเว็บผิด โค้ดที่อ่านไม่เข้าใจมักขาดข้อมูลไปแค่เรื่องเดียว สามทางเติมให้คนอ่าน และช่องว่างที่ช่วยได้โดยไม่ต้องแก้สักคำ',
  ],
  [
    'ขอดูข้อความเดียว แต่โปรแกรมส่งไปสามบ้าน',
    'import ที่แอบทำงาน สองค่าที่ไม่มีชื่อ ฟังก์ชันที่ค้นแล้วไม่เจอคนเรียก และตัวแปรที่แค่ถามก็เปลี่ยน สี่ท่าที่ใช้กันทุกวันซ่อนอะไรไว้ และควรบอกคนอ่านตรงไหน',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-18-1/', { dateISO: '2026-12-22', readingMinutes: 3, videos: [] });
written(softwareDesignPhilosophy, 'chapter-18-2/', { dateISO: '2026-12-22', readingMinutes: 3, videos: [] });
// บทที่ 19 (Software Trends) แตกสามตอน: การสืบทอดกับ composition (เปิดบท, 19.1, 19.7), getter กับ design pattern (19.5, 19.6), เทสต์ TDD และ agile (19.2, 19.3, 19.4)
splitChapter(softwareDesignPhilosophy, 19, [
  [
    'โทรคุยแล้ว ข้อความทวงก็ยังตามไป',
    'แก้คลาสแม่ไฟล์เดียว ลูกพังโดยไม่มี error การสืบทอดมีสองแบบที่ราคาไม่เท่ากัน ตัวช่วยเล็ก ๆ แทนแม่ได้เมื่อไหร่ และคำถามข้อเดียวที่เล่มใช้วัดทุกแนวทางยอดนิยม',
  ],
  [
    'มีเมธอดครบสิบตัว แต่นิลไม่ได้หวีขน',
    'getter กับ setter ครบทุกตัวแปรให้อะไรคนใช้จริง ๆ ราคาปีใหม่ที่กลายเป็นห้าคลาส และจะรู้ได้ยังไงว่า design pattern ที่หยิบมาเข้ากับงานหรือเปล่า',
  ],
  [
    'ใบเสร็จที่ไม่มีใครกล้าแก้ก่อนปีใหม่',
    'เทสต์สี่ตัวทำให้กล้ารื้อโค้ดเก่า เทสต์ที่เขียวตั้งแต่ยังไม่แก้บั๊ก ข้อถกเถียงเรื่องเขียนเทสต์ก่อนทั้งสองฝั่ง และหนึ่งรอบของ agile ควรได้อะไรกลับมา',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-19-1/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-19-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-19-3/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
// บทที่ 20 (Designing for Performance) แตกสามตอน: เลือกทางที่ถูกตั้งแต่แรก (เปิดบท, 20.1), วัดก่อนแก้ (20.2, ครึ่งแรก 20.3), critical path กับ Buffer (ครึ่งหลัง 20.3, 20.4, 20.5)
splitChapter(softwareDesignPhilosophy, 20, [
  [
    'โค้ดสั้นเท่ากัน แต่รอไม่เท่ากัน',
    'หาชื่อจากเบอร์สองแบบที่ง่ายพอกัน ทำไมไม่ควรเร่งทุกบรรทัดและไม่ควรลืมเรื่องความเร็วไปเลย วิธีรู้ว่างานไหนแพง และสามคำถามก่อนเลือกทางที่เร็วกว่าแต่ยุ่งกว่า',
  ],
  [
    'แพทมั่นใจว่ารู้แล้วว่าช้าตรงไหน',
    'แก้เสร็จแล้วเวลาเท่าเดิม ทำไมต้องวัดก่อนแก้ อ่านผลจาก profiler ยังไง โค้ดที่ไม่ได้เร็วขึ้นควรเก็บไว้ไหม และเจอจุดที่ช้าแล้วควรลองอะไรก่อน',
  ],
  [
    'ช่องที่พิมพ์แค่ 450 ผ่านมาแปดด่าน',
    'ขีดฆ่าโค้ดจนเหลือแค่ที่กรณีปกติต้องใช้ แล้วสร้างแบบที่สะอาดรอบมัน เช็กครั้งเดียวคุ้มเมื่อไหร่ และเรื่องจริงของคลาส Buffer ที่เร็วขึ้นราวสองเท่าทั้งที่โค้ดสั้นลง',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-20-1/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(softwareDesignPhilosophy, 'chapter-20-2/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
written(softwareDesignPhilosophy, 'chapter-20-3/', { dateISO: '2026-12-22', readingMinutes: 4, videos: [] });
// บทที่ 21 (Decide What Matters) ตอนเดียว: เปิดบท, 21.1 ถึง 21.5
splitChapter(softwareDesignPhilosophy, 21, [
  [
    'ใบส่งตัวครบทุกช่อง แต่ยังต้องโทรถาม',
    'สิบพารามิเตอร์ที่หกตัวไม่มีใครอยากตอบ กับเรื่องยาที่ไม่มีใครบอก วิธีหาว่าอะไรสำคัญจริง เดายังไงเมื่อไม่แน่ใจ และทำยังไงให้เรื่องสำคัญเด่นขึ้นในโค้ด',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-21-1/', { dateISO: '2026-12-23', readingMinutes: 7, videos: [] });
// บทที่ 22 (Conclusion) ตอนเดียว ปิดเล่ม
splitChapter(softwareDesignPhilosophy, 22, [
  [
    'นกตัวแรกของคลินิก',
    'คำขอเดียวกันในโปรแกรมของบทที่ 2 กับโปรแกรมวันนี้ ต้องแก้กี่ที่ อะไรยังผิดอยู่ ออกแบบดี ๆ คุ้มไหม และหนึ่งอย่างที่ลองทำได้ในสัปดาห์นี้',
  ],
]);
written(softwareDesignPhilosophy, 'chapter-22-1/', { dateISO: '2026-12-23', readingMinutes: 6, videos: [] });

const managersPath = chapterEpisodes('managers-path', MANAGERS_PATH_CHAPTERS);
// MGR-CHAPTERS (writers add splitChapter/written lines for their chapter here, in chapter order)
// บทที่ 1 (Management 101) แตกสองตอน: What to Expect from a Manager (1-1, feedback, การเติบโต), How to Be Managed กับ Choose Your Managers Wisely และคำถามทบทวน
splitChapter(managersPath, 1, [
  [
    'หัวหน้าที่ดีควรทำอะไรให้เรา',
    'หัวหน้าห้าแบบตั้งแต่ปล่อยตามสบายถึงคุมทุกจุด 1-1 มีไว้สองอย่าง 1-1 ที่กลายเป็นประชุมสถานะ ติให้เร็ว ชมให้เห็น หัวหน้าเป็นพวกเราแต่เราต้องพูดก่อน และการเลื่อนขั้นสองแบบ',
  ],
  [
    'ถูกดูแลก็เป็นทักษะ และเลือกหัวหน้าให้เป็น',
    'หัวหน้าอ่านใจเราไม่ได้ ลงมือขอเอง เส้นแบ่งเวลางานที่ต้องขีดเอง คนเดียวที่เราเปลี่ยนได้คือตัวเรา มาพร้อมทางแก้ หัวหน้าแบบพี่เลี้ยงกับแบบคนผลักดัน และคำถามทบทวนตัวเอง',
  ],
]);
// ร่าง ยังไม่มีวิดีโอ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz ไม่รวมภาพ) หาร 1050
written(managersPath, 'chapter-1-1/', { dateISO: '2026-12-19', readingMinutes: 9, videos: [] });
written(managersPath, 'chapter-1-2/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
// บทที่ 2 (Mentoring) แตกสามตอน: พี่เลี้ยงน้องฝึกงาน, พี่เลี้ยงคนใหม่กับพี่เลี้ยงด้านเทคนิคและอาชีพ, alpha geek กับงานของหัวหน้าที่จับคู่พี่เลี้ยงและคำถามทบทวน
splitChapter(managersPath, 2, [
  [
    'เป็นพี่เลี้ยงน้องฝึกงาน',
    'ถ้าเป็นพี่เลี้ยงได้ไม่ดีจะพังแค่ไหน ก่อนน้องมาต้องมีอะไรรอไว้ น้องเงียบจะรู้ได้ยังไงว่าติด และควรนัดเช็กถี่แค่ไหน',
  ],
  [
    'พี่เลี้ยงคนใหม่ และพี่เลี้ยงข้ามทีม',
    'สัปดาห์แรกของคนใหม่ กฎที่ไม่มีใครเขียน ทำไมต้องพาไปรู้จักคน และเป็นพี่เลี้ยงข้ามทีมหรือหาพี่เลี้ยงให้ตัวเองต้องตกลงอะไรกัน',
  ],
  [
    'Alpha geek และการเลือกพี่เลี้ยง',
    'ทำไมไม่มีใครกล้าถามคนที่เก่งที่สุด เรากำลังเป็นแบบนั้นหรือเปล่า ควรดันเขาขึ้นเป็นหัวหน้าไหม และหัวหน้าเลือกพี่เลี้ยงให้คนใหม่ยังไง',
  ],
]);
written(managersPath, 'chapter-2-1/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-2-2/', { dateISO: '2026-12-19', readingMinutes: 5, videos: [] });
written(managersPath, 'chapter-2-3/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
// บทที่ 3 (Tech Lead) แตกสี่ตอน เล่าตามคำถามของเราเอง: มายด์ได้หมวก tech lead, ทำแผนโปรเจกต์, เลือกสายเทคนิคหรือสายหัวหน้า, เจรับหมวกต่อ (process czar และ tech lead ที่ดี)
splitChapter(managersPath, 3, [
  [
    'Tech lead: หมวกใหม่ที่กินเวลาเขียนโค้ด',
    'เวลาเขียนโค้ดของ tech lead หายไปไหน หมวกนี้คืองานอะไรกันแน่ ทำไมคนที่เก่งที่สุดไม่ได้หมวกเสมอ และงานก้อนเดียวแบ่งให้คนห้าคนยังไง',
  ],
  [
    'แผนโปรเจกต์ที่รู้อยู่แล้วว่าจะผิด',
    'ทีมที่ทำ agile อยู่แล้วต้องมีแผนไปทำไม แผนที่ยังไงก็ผิดซื้ออะไรให้เรา ลงมือทำแผนจริง ๆ ทำยังไง และสัปดาห์สุดท้ายก่อนปล่อยงานต้องมีอะไร',
  ],
  [
    'สายเทคนิคหรือสายหัวหน้า',
    'ลองเป็นหัวหน้าแล้วไม่ชอบกลับได้ไหม อยู่สายเทคนิคต่อชีวิตจริงเป็นยังไง เป็นหัวหน้าแล้วอะไรไม่เหมือนที่คิด และถ้ายังไม่พร้อม ปฏิเสธได้ไหม',
  ],
  [
    'Process czar และ tech lead ที่ดี',
    'sprint เลื่อนแล้วแก้ด้วยกระบวนการใหม่ได้ไหม เรื่องไหน tech lead ควรตัดสินเอง จะคืนเวลาให้ทีมยังไง และระบบที่ไม่เคยแตะจะนำงานได้ยังไง',
  ],
]);
written(managersPath, 'chapter-3-1/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
written(managersPath, 'chapter-3-2/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-3-3/', { dateISO: '2026-12-19', readingMinutes: 5, videos: [] });
written(managersPath, 'chapter-3-4/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
// บทที่ 4 (Managing People) แตกสี่ตอน เล่าตามคำถามของเราเอง: มายด์เป็นหัวหน้าเต็มตัวและรับตั้มเข้าทีม (1-1), มอบงานให้เจ (micromanager, continuous feedback), รอบประเมินผลและการเลื่อนขั้น, ลูกทีมที่ผลงานไม่ถึง
splitChapter(managersPath, 4, [
  [
    'ลูกทีมคนใหม่ กับ 1-1 ทุกสัปดาห์',
    '1-1 ทุกสัปดาห์จำเป็นแค่ไหน คนใหม่มาวันจันทร์ต้องรู้อะไรเกี่ยวกับเขาบ้าง 90 วันแรกวัดยังไงว่าไปถูกทาง และครึ่งชั่วโมงของ 1-1 ใช้ทำอะไรดี',
  ],
  [
    'มอบงานให้เจ โดยไม่คุมทุกจุด',
    'ลูกทีมเงียบมาสองสัปดาห์ควรให้รายงานทุกวันไหม อยากเข้าไปคุมงานเองผิดตรงไหน อยากรู้ว่างานไปถึงไหนโดยไม่ต้องถามใคร และ feedback ทุกสัปดาห์ทำยังไงไม่ให้กลายเป็นการจับผิด',
  ],
  [
    'รอบประเมินผลครั้งแรกของมายด์',
    'ลูกทีมถามเรื่องเลื่อนขั้นหัวหน้าต้องรู้อะไรก่อนตอบ ทำไมยังต้องมีรอบประเมิน เขียนรีวิวไม่ให้เหลือแค่สองเดือนล่าสุด ความเห็นที่มีคนเดียวพูด และวันคุยรีวิวเริ่มจากตรงไหน',
  ],
  [
    'ลูกทีมที่ผลงานไม่ถึง',
    'ทำไมคุยตอนเดือนที่หกยากกว่าตอนวันที่ 60 แผนปรับปรุงผลงานคืออะไรและควรใช้ตอนไหน และลูกทีมที่ไม่ได้ทำงานแย่แต่ไม่โตต่อแล้ว',
  ],
]);
written(managersPath, 'chapter-4-1/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
written(managersPath, 'chapter-4-2/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
written(managersPath, 'chapter-4-3/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
written(managersPath, 'chapter-4-4/', { dateISO: '2026-12-19', readingMinutes: 5, videos: [] });
// บทที่ 5 (Managing a Team) แตกสี่ตอน เล่าตามคำถามของเราเอง: งานใหม่ของหัวหน้าทั้งทีม อดีตเพื่อนร่วมระดับกับการอยู่ในโค้ด, ทีมป่วยสี่แบบกับหัวหน้าที่เป็นโล่, ทีมเถียงเรื่องออกแบบกับการตัดสินใจ, วางแผนไตรมาสกับคนที่ทำทีมแตก
splitChapter(managersPath, 5, [
  [
    'หัวหน้าทั้งทีม กับอดีตเพื่อนร่วมระดับ',
    'ดูแลหกคนก็แค่ 1-1 หกนัดใช่ไหม คุยกับเพื่อนรุ่นพี่ที่ตอนนี้มารายงานกับเราครั้งแรกควรพูดอะไร งานเก่าของเราควรยกให้ใคร และหัวหน้าทีมยังต้องเขียนโค้ดไหม ถ้าได้แค่แก้บั๊กเล็ก ๆ',
  ],
  [
    'ทีมป่วยตรงไหน กับหัวหน้าที่เป็นโล่',
    'ทีมเหนื่อยเกินแก้ที่ไหน งานไม่ออกเพราะคนหรือเพราะท่อ ปัญหากับทีมอื่นและคนที่ทำบรรยากาศเสียเริ่มจากตรงไหน และข่าวร้ายจากข้างนอกควรบอกทีมแค่ไหน',
  ],
  [
    'ให้ทีมโหวต หรือหัวหน้าตัดสิน',
    'ทีมเถียงเรื่องออกแบบไม่จบควรให้โหวตไหม หัวหน้ามีส่วนอะไรในการตัดสินใจเมื่อมี PM กับ tech lead แล้ว ลูกทีมบ่นครั้งเดียวต้องลงไปดูไหม และทำตัวให้คนชอบกับใจดีจริงต่างกันยังไง',
  ],
  [
    'ตัวเลขของหนึ่งไตรมาส กับคนที่ทำทีมแตก',
    'ไตรมาสหน้ารับโปรเจกต์ใหม่ได้ไหม ตอบจากตัวเลขอะไร คนเก่งที่เหยียดเพื่อนกลางประชุมต้องพูดทันทีไหม ทีมที่ดีวัดจากอะไร และหัวหน้าที่ย้ายมาใหม่ควรเริ่มยังไง',
  ],
]);
written(managersPath, 'chapter-5-1/', { dateISO: '2026-12-19', readingMinutes: 5, videos: [] });
written(managersPath, 'chapter-5-2/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-5-3/', { dateISO: '2026-12-19', readingMinutes: 5, videos: [] });
written(managersPath, 'chapter-5-4/', { dateISO: '2026-12-19', readingMinutes: 5, videos: [] });
// บทที่ 6 (Managing Multiple Teams) แตกสี่ตอน เล่าตามคำถามของเราเอง: มายด์ดูสองทีมกับปฏิทินที่เต็ม (ด่วนกับสำคัญ), มอบงานและการปฏิเสธ, งานเทคนิคที่ไม่ใช่โค้ด (สามตัวเลขสุขภาพทีม), เร็วขึ้นแบบไม่ทำงานดึกกับทีมของเราหรือทีมของบริษัท
splitChapter(managersPath, 6, [
  [
    'สองทีมในปฏิทินเดียว',
    'ปฏิทินเต็มจะตัดอะไรออก งานไหนไม่มีใครนัดแต่ต้องทำ หัวหน้าหลายทีมยังเขียนโค้ดได้แค่ไหน และคิดถึงโค้ดจนสงสัยว่าเลือกทางผิดหรือเปล่า',
  ],
  [
    'มอบงานแบบไหน และปฏิเสธใครยังไง',
    'ทำไมเหนื่อยทั้งที่ไม่ได้เขียนโค้ด สัญญาณของคนที่กำลังจะลาออก งานไหนยกให้คนอื่นและงานไหนทำเอง และปฏิเสธเพื่อนร่วมระดับ ลูกทีม กับหัวหน้ายังไง',
  ],
  [
    'งานเทคนิคที่ไม่ใช่การเขียนโค้ด',
    'ไม่ได้เขียนโค้ดแล้วยังเป็นงานเทคนิคไหม ตัวเลขสามตัวที่บอกสุขภาพทีม เวร on-call ที่หมดไปกับการดับไฟ ทำไมทีมไม่ปล่อยงานบ่อยกว่านี้ และ tech lead ที่ไม่ตามงานที่ควรตาม',
  ],
  [
    'เร็วขึ้นแบบไม่ต้องทำงานดึก',
    'เร็วกว่านี้แปลว่าอะไร ข้อความตอนห้าทุ่มของหัวหน้าทำอะไรกับทีม ทีมที่ภูมิใจว่าเก่งกว่าทีมอื่นดีหรือไม่ดี และทีมแรกของหัวหน้าคือใคร',
  ],
]);
written(managersPath, 'chapter-6-1/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-6-2/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-6-3/', { dateISO: '2026-12-19', readingMinutes: 5, videos: [] });
written(managersPath, 'chapter-6-4/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
// บทที่ 7 (Managing Managers) แตกห้าตอน เล่าจากมุมพี่ต่อ ตามคำถามของเราเอง: skip-level กับ accountability, หัวหน้าสี่คนที่ต้องการคนละอย่าง, สัมภาษณ์หัวหน้ากับทีมนอกความถนัด, ไล่บั๊กของทีมกับทำไมนานจัง, แผนที่เปลี่ยนกับการยังรู้เทคนิค
splitChapter(managersPath, 7, [
  [
    'หัวหน้าของหัวหน้า กับข่าวที่มาถึงช้า',
    'ประตูเปิดตลอดแล้วทำไมไม่มีใครเข้ามา ทำไมรู้ข่าวเป็นคนสุดท้าย คุยกับคนที่อยู่ห่างไปสองชั้นยังไง และปัญหาที่ต้นเหตุอยู่ทีมอื่นเป็นของใคร',
  ],
  [
    'หัวหน้าสี่คน ต้องการสี่อย่าง',
    'หัวหน้ามือใหม่ที่ตอบงานวันอาทิตย์ หัวหน้าที่ลูกทีมรักแต่งานไม่ออก หัวหน้ามือเก่าที่ทำไม่เหมือนเรา และหัวหน้าที่เก่งแล้วต้องการอะไรจากเรา',
  ],
  [
    'สัมภาษณ์หัวหน้า และทีมที่เราไม่รู้งาน',
    'ได้ทีมที่ไม่รู้งานเลยต้องเริ่มยังไง คนที่พูดเก่งทำงานหัวหน้าได้จริงไหม ควรถามอะไรคนที่เคยทำงานกับผู้สมัคร และทำไมวัฒนธรรมหนักกว่าเมื่อเป็นหัวหน้า',
  ],
  [
    'ไล่บั๊กของทีม กับคำถามว่าทำไมนานจัง',
    'ถูกถามว่าทำไมนานจังตอบอะไรได้ก่อน ทีมช้าลงโดยไม่มีอะไรพังเริ่มหาสาเหตุจากไหน เข้าไปนั่งดูเองเห็นของจริงไหม และให้หัวหน้าทีมแก้หรือลงไปช่วย',
  ],
  [
    'แผนที่เปลี่ยน และหัวหน้าที่ยังรู้เทคนิค',
    'งานเทคนิคที่สัญญาว่าไว้ทีหลังทำยังไงให้เกิด แผนเปลี่ยนกลางปีบอกทีมยังไง ไม่ได้เขียนโค้ดแล้วต้องรู้เทคนิคแค่ไหน และคำขอจากข้างบนควรกรองหรือส่งต่อ',
  ],
]);
written(managersPath, 'chapter-7-1/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-7-2/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
written(managersPath, 'chapter-7-3/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-7-4/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
written(managersPath, 'chapter-7-5/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
// บทที่ 8 (The Big Leagues) แตกห้าตอน เล่าจากมุมพี่ต่อที่เป็น VP ตามคำถามของเราเอง (เขียนจาก digest ของบท): วันของ VP กับชิ้นงานของผู้บริหาร, CTO กับการเปลี่ยนลำดับงาน, กลยุทธ์ ข่าวร้าย และหัวหน้าที่ไม่ใช่สายเทคนิค, เพื่อนผู้บริหารกับเสียงสะท้อน, ความกลัว True North และคำถามทบทวน
splitChapter(managersPath, 8, [
  [
    'VP คนใหม่ กับสัปดาห์ที่หายไปในห้องประชุม',
    'วันของ VP หายไปกับอะไร ทำไมไม่ต้องเป็นคนเก่งที่สุดในห้อง ตำแหน่งชื่อเดียวกันทำไมสองบริษัททำงานไม่เหมือนกัน และ VP of Engineering ทำอะไรจริง ๆ',
  ],
  [
    'CTO คืออะไร และงานด่วนที่ไม่ขยับ',
    'CTO ต่างจาก VP ตรงไหน CTO ที่ไม่มีทีมในมือจะเหลืออะไร เลือกทางไหนดี และทำไมงานด่วนที่ประกาศไปสองสัปดาห์แล้วยังไม่ขยับ',
  ],
  [
    'กลยุทธ์เทคโนโลยี ข่าวร้าย และหัวหน้าที่ไม่ใช่สายเทคนิค',
    'กลยุทธ์ใหญ่กว่าแผนสถาปัตยกรรมตรงไหน เขียนแผนให้รับอนาคตสองแบบยังไง ข่าวหยุดรับคนควรบอกใครก่อน และ 1-1 กับซีอีโอที่ไม่ใช่สายเทคนิค',
  ],
  [
    'เพื่อนผู้บริหาร กับเสียงสะท้อนของคำพูด',
    'เถียงแพ้ในห้องผู้บริหารแล้วออกมาพูดอะไร ทำงานกับเพื่อนผู้บริหารที่คิดไม่เหมือนเรา ทำไมพูดลอย ๆ ประโยคเดียวแล้วทีมทำตาม และควรห่างจากทีมแค่ไหน',
  ],
  [
    'ความกลัว ความไว้ใจ และ True North',
    'ทำไมข่าวร้ายมาถึงช้าทั้งที่ทีมรู้ แก้เริ่มจากคำขอโทษสั้น ๆ มาตรฐานที่ไม่ลดแม้งานด่วน และถ้าไม่ได้อ่านโค้ดมาครึ่งปีจะถือมาตรฐานยังไง',
  ],
]);
written(managersPath, 'chapter-8-1/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-8-2/', { dateISO: '2026-12-19', readingMinutes: 5, videos: [] });
written(managersPath, 'chapter-8-3/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-8-4/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-8-5/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
// บทที่ 9 (Bootstrapping Culture) แตกสี่ตอน เล่าจากมุมพี่ต่อกับมายด์ ตามคำถามของเราเอง: โครงสร้างที่ซ่อนกับเพิ่มโครงสร้างตรงไหน, ค่านิยมที่ใช้จริงกับนโยบายที่ยืมมา, career ladder กับทีมข้ามสายงาน, กระบวนการตามความเสี่ยง (รีวิวโค้ด learning review architecture review)
splitChapter(managersPath, 9, [
  [
    'ไม่มีกฎ ก็ยังมีกฎ',
    'ทีมที่บอกว่าไม่มีกฎไม่มีจริงไหม ใส่โครงสร้างเร็วไปหรือช้าไปอันไหนพบบ่อยกว่า รู้ได้ยังไงว่าต้องเพิ่มตรงไหน และกฎเก่าที่เคยปลอดภัยวันนี้ยังปลอดภัยไหม',
  ],
  [
    'ค่านิยมที่ใช้จริง และนโยบายที่ยืมมา',
    'วัฒนธรรมคืออะไรถ้าไม่มีใครเขียน คนแบบเรากับค่านิยมต่างกันยังไง เขียนค่านิยมแล้วใช้ยังไงไม่ให้เป็นโปสเตอร์ และนโยบายที่ยืมจากบริษัทอื่นทำไมพัง',
  ],
  [
    'Career ladder และทีมที่มีคนหลายสาย',
    'ladder ใครเขียนและเขียนยังไงไม่ให้ตกหล่นใคร ควรมีกี่ขั้น ไม่อยากเป็นหัวหน้าจะโตต่อได้ไหม และทีมข้ามสายงานเปลี่ยนอะไรบ้าง',
  ],
  [
    'กระบวนการที่พอดีกับความเสี่ยง',
    'กระบวนการแค่ไหนถึงพอดี รีวิวโค้ดมีไว้ทำอะไร หลังระบบล่มคุยยังไงไม่ให้เป็นการหาคนผิด และใครตัดสินเรื่องเปลี่ยนเครื่องมือใหญ่',
  ],
]);
written(managersPath, 'chapter-9-1/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
written(managersPath, 'chapter-9-2/', { dateISO: '2026-12-19', readingMinutes: 6, videos: [] });
written(managersPath, 'chapter-9-3/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
written(managersPath, 'chapter-9-4/', { dateISO: '2026-12-19', readingMinutes: 7, videos: [] });
// บทที่ 10 (Conclusion) ตอนเดียว ตอนสุดท้ายของเล่ม เล่าจากมุมมายด์ (เขียนจาก digest ของบท): มองย้อนเก้าขั้นของเรา ดูแลตัวเองก่อน ego กับเรื่องที่แต่งเพิ่ม ความอยากรู้ และคำถามสำหรับวันจันทร์
splitChapter(managersPath, 10, [
  [
    'ปิดเล่ม: เก้าขั้นที่เดินมา กับตัวเราที่ไม่เปลี่ยน',
    'ทางทั้งเล่มผ่านอะไรมาบ้าง ทุกขั้นเปลี่ยนงานในมือแล้วอะไรที่ไม่เปลี่ยน เวลาขัดกับใครเราเห็นข้อเท็จจริงหรือเรื่องที่แต่งเพิ่ม ถามอะไรเมื่อหงุดหงิดกับใคร และฝึกเห็นตัวเองให้ทันยังไง',
  ],
]);
written(managersPath, 'chapter-10-1/', { dateISO: '2026-12-19', readingMinutes: 8, videos: [] });

const programmersBrain = chapterEpisodes('programmers-brain', PROGRAMMERS_BRAIN_CHAPTERS);
// BRAIN-CHAPTERS (writers add splitChapter/written lines for their chapter here, in chapter order)
// บทที่ 1 (Decoding your confusion while coding) แตกสามตอน: ความงงสามแบบ (1.1), ความจำสามส่วน (1.2), ทำงานพร้อมกันกับแบบฝึก (1.3, Exercise 1.1)
splitChapter(programmersBrain, 1, [
  [
    'งงโค้ด งงแบบไหน',
    'งานเดียวกันเขียนสามแบบ งงไม่เหมือนกันสักแบบ แยกให้ออกว่าขาดความรู้ ขาดข้อมูล หรือขาดกำลังประมวลผล ด้วยสองคำถาม แล้วจะรู้ว่าต้องแก้ยังไง',
  ],
  [
    'ความจำสามส่วนตอนอ่านโค้ด',
    'อ่านโค้ดสามชิ้นเดิมอีกรอบแล้วดูหัวตัวเองทำงาน ความจำใช้งานเป็นที่ที่เราคิด ความจำระยะสั้นพักของที่เพิ่งเข้ามา ความจำระยะยาวเก็บของที่รู้แล้ว',
  ],
  [
    'สามส่วนทำงานพร้อมกัน และบางทีก็หลอกตา',
    'โค้ดหกบรรทัดที่คนอ่านคุ้นจนไม่เห็นบั๊ก เส้นทางของข้อมูลในหัวตอนอ่านโค้ดและออกแบบระบบ และแบบฝึกสามโปรแกรมไว้สังเกตตัวเอง',
  ],
]);
// ยังไม่มีวิดีโอ เวลาอ่านนับจากตัวอักษรไทยในเนื้อหา (รวม quiz ไม่รวมภาพ) หาร 1050 แล้วเผื่อเวลาอ่านโค้ด
written(programmersBrain, 'chapter-1-1/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-1-2/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(programmersBrain, 'chapter-1-3/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
// บทที่ 2 (Speed reading for code) แตกสี่ตอน: เขียนโค้ดกลับจากความจำ (2.1), จับเป็นก้อน (2.2), มองแวบแรกกับการนึกออก (2.3, 2.3.1, 2.3.3), เขียนให้คนอื่นจับเป็นก้อนง่าย (2.3.2)
splitChapter(programmersBrain, 2, [
  [
    'อ่านจบเมื่อกี้ ทำไมเขียนกลับไม่ได้',
    'โค้ด 15 บรรทัดสองชิ้น ยาวเท่ากัน ชิ้นหนึ่งจำแทบไม่ได้ อีกชิ้นเขียนกลับได้เกือบหมด ที่พักในหัวเล็กแค่ไหน และความรู้เดิมเข้ามาช่วยเติมตรงไหน',
  ],
  [
    'จำเป็นก้อน: ทำไมผู้เชี่ยวชาญจำโค้ดได้มากกว่า',
    'หกบรรทัดเดิม แค่สลับลำดับก็จำไม่ได้แล้ว ผลการทดลองกับโปรแกรมเมอร์และนักหมากรุก บอกว่าคนเก่งไม่ได้มีที่พักใหญ่กว่า แล้วเขาต่างจากเราตรงไหน',
  ],
  [
    'มองโค้ดแวบเดียว ได้อะไรมาบ้าง',
    'สามวินาทีบอกรูปทรงของโค้ดได้ สองนาทีบอกได้ว่าเรายังไม่รู้อะไร บรรทัดที่อ่านข้ามไปหายไปตอนไหน และแบบฝึกที่ใช้กับโค้ดที่ทำงานได้เลย',
  ],
  [
    'เขียนโค้ดให้คนอ่านร้องอ๋อ',
    'จุดสังเกตเล็ก ๆ ในโค้ดที่ทำให้คนอ่านเดาถูก comment แบบไหนช่วยและแบบไหนเป็นภาระ และ design pattern ช่วยได้มากเมื่อไหร่',
  ],
]);
written(programmersBrain, 'chapter-2-1/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-2-2/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-2-3/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-2-4/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
// บทที่ 3 (How to learn programming syntax quickly) แตกสี่ตอน: ทำไมต้องจำกับแฟลชการ์ด (3.1, 3.2), การลืมกับการทวนแบบเว้นระยะ (3.3), แรงเก็บกับแรงดึงออก (3.4.1-3.4.3), การคิดต่อยอด (3.4.4)
splitChapter(programmersBrain, 3, [
  [
    'ค้นเอาก็ได้ แล้วจะจำ syntax ไปทำไม',
    'ค้นหนึ่งครั้งเสียมากกว่านาทีเดียวที่เห็น และคนที่จำได้ก็อ่านไวกว่าด้วย เริ่มทำแฟลชการ์ดใบแรกจากคำที่กำลังจะค้น พร้อมวิธีใช้ทีละจังหวะ',
  ],
  [
    'จำได้เมื่อวาน ลืมสัปดาห์หน้า',
    'อัดวันแรกแล้วเติมวันรุ่งขึ้นรวม 75 รอบ กระจายสามวันใช้แค่ 38 รอบ ความจำจางเร็วแค่ไหน เว้นระยะเท่าไหร่ถึงอยู่นาน และแผนห้านัดที่ลงปฏิทินได้เลย',
  ],
  [
    'อ่านออก แต่เขียนเองไม่ได้',
    'เห็นโค้ดแล้วรู้จัก แต่หน้าไฟล์เปล่านึกไม่ออกสักที เพราะเก็บไว้แน่นกับหยิบออกมาได้เป็นคนละเรื่อง ฝึกดึงความจำยังไง และ 20 วินาทีก่อนกดค้น',
  ],
  [
    'ทำให้ของใหม่ติดหัวตั้งแต่วันแรก',
    'ของใหม่ที่ไม่มีที่ให้เกาะก็หลุดง่าย ใช้กระดาษสามแผ่นผูกแนวคิดใหม่เข้ากับของที่รู้อยู่แล้ว แล้วปิดบทด้วยเส้นทางของการ์ดหนึ่งใบที่ใช้ครบสี่วิธี',
  ],
]);
written(programmersBrain, 'chapter-3-1/', { dateISO: '2026-12-22', readingMinutes: 8, videos: [] });
written(programmersBrain, 'chapter-3-2/', { dateISO: '2026-12-22', readingMinutes: 9, videos: [] });
written(programmersBrain, 'chapter-3-3/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-3-4/', { dateISO: '2026-12-22', readingMinutes: 8, videos: [] });
// บทที่ 4 (How to read complex code) แตกห้าตอน: ความจำใช้งานกับภาระสมอง (4.1), refactor เพื่อให้ตัวเองอ่านออก (4.2), กราฟการพึ่งพา (4.3, 4.3.1), ตารางค่าตัวแปร (4.3.2), ฟังก์ชันที่เรียกตัวเองกับการใช้คู่กัน (4.3.3, Exercise 4.2)
splitChapter(programmersBrain, 4, [
  [
    'อ่านออกทุกบรรทัด แล้วทำไมหัวยังเต็ม',
    'ฟังก์ชันสิบเอ็ดบรรทัด ไม่มีคำสั่งไหนที่ไม่รู้จัก แต่คิดคำตอบในหัวไม่ทัน นับดูว่าต้องถืออะไรบ้าง แล้วแยกให้ออกว่าหนักเพราะโจทย์ หรือหนักเพราะวิธีเขียน',
  ],
  [
    'แก้โค้ดคนอื่นให้ตัวเองอ่านออก ได้ไหม',
    'กาง lambda, list comprehension และ ternary เป็นรูปที่คุ้น ยกฟังก์ชันที่ชื่อไม่ช่วยมาวางในที่เดียว ทำบน branch ที่ตั้งใจจะทิ้ง แล้วเก็บท่าที่ติดไว้เป็นแฟลชการ์ด',
  ],
  [
    'โค้ดพากระโดดไปทั่ว ลากเส้นไว้ก่อน',
    'พิมพ์โค้ดใส่กระดาษ หยิบปากกาสามสี วงแล้วลากเส้น ทำกราฟการพึ่งพาของโปรแกรม 34 บรรทัดไปด้วยกัน แล้วอ่านอีกรอบโดยไม่ต้องหาทาง',
  ],
  [
    'ได้ 60 หรือ 35 จดค่าลงตารางแล้วจะรู้',
    'โปรแกรมเดิมจากตอนที่แล้ว คราวนี้ถามแค่ว่าได้กี่คะแนน ทำตารางค่าตัวแปรทีละแถว ดูว่าช่องที่เกือบไม่ได้จดตัดสินคำตอบยังไง และเมื่อไหร่ควรให้เครื่องวาดให้',
  ],
  [
    'ฟังก์ชันเรียกตัวเอง ลากเส้นกับจดค่ายังไง',
    'ทำทั้งกราฟและตารางให้ฟังก์ชันที่เรียกตัวเอง หนึ่งครั้งที่เรียกคือหนึ่งแถว แล้วดูว่าค่าที่คืนกลับไปเขียนไว้ช่องไหน ก่อนใช้สองแผ่นคู่กันและปิดภาคแรกของเล่ม',
  ],
]);
written(programmersBrain, 'chapter-4-1/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-4-2/', { dateISO: '2026-12-22', readingMinutes: 8, videos: [] });
written(programmersBrain, 'chapter-4-3/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-4-4/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-4-5/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
// บทที่ 5 (Reaching a deeper understanding of code) แตกหกตอน: บทบาทของตัวแปร 11 แบบ (5.1), หาบทบาทแล้วเอาไปใช้ กับ Hungarian notation (Figure 5.1, 5.2), จากบรรทัดไปถึงแผน (5.3), เหมือนเลขหรือเหมือนภาษา (5.4), เจ็ดวิธีจากการอ่านข้อความ สี่วิธีแรก (5.5-5.5.4) และสามวิธีหลัง (5.5.5-5.5.7, Summary)
splitChapter(programmersBrain, 5, [
  [
    'ตัวเลขหกตัว ทำงานกันคนละอย่าง',
    'จำนวนเต็มหกตัวในฟังก์ชันเดียว ชื่อกับชนิดยังบอกไม่ได้ว่าแต่ละตัวทำอะไรอยู่ ถามคำถามเดียวว่าพอมีค่าใหม่ ค่าเก่าไปไหน แล้วจะได้บทบาทของตัวแปรครบสิบเอ็ดแบบ',
  ],
  [
    'ตัวแปรชื่อ last แต่ไม่ใช่ตัวสุดท้าย',
    'ชื่อพาไปผิดทางได้ ดูว่าโค้ดทำอะไรกับตัวแปรแทน พร้อมผังช่วยเลือกบทบาท ไอคอนไว้ใส่บนโค้ด และคำตอบให้เพื่อนที่บอกว่าแบบนี้คือ Hungarian notation',
  ],
  [
    'อ่านออกทุกบรรทัด แต่ไม่รู้ว่าไฟล์มีไว้ทำไม',
    'ฟังก์ชันที่ค้นแล้วไม่มีใครเรียก แต่ก็ยังทำงานได้ ปักจุดเริ่มอ่านหนึ่งบรรทัด ลากออกไปทีละขั้น จนเขียนได้ว่าคนเขียนตั้งใจอะไร',
  ],
  [
    'ไม่เก่งเลข เขียนโปรแกรมได้ไหม',
    'ทดลองกับคน 36 คน ทักษะตัวเลขกับความถนัดด้านภาษา อย่างไหนบอกได้มากกว่าว่าใครเรียนเขียนโปรแกรมได้ดี แล้วลองจับดูว่าตาของคุณอ่านโค้ดเป็นเส้นตรงไหม',
  ],
  [
    'สิบนาทีแรกกับโค้ดที่ไม่เคยเห็น',
    'ไฟล์ 16 บรรทัด ไม่มีเอกสาร คนเขียนลาพักร้อน กวาดก่อนอ่าน ใส่เครื่องหมาย จดชื่อ แล้วเลือกแค่สามบรรทัด วิธีที่ยืมมาจากการอ่านหนังสือ',
  ],
  [
    'เข้าใจแล้วจริงไหม เขียนสี่ช่องนี้ดู',
    'เขียนใบส่งงานให้คนถัดไป แล้วติดสองที่ ที่หนึ่งแก้ด้วยการจดว่าโค้ดทำอะไรกับแต่ละชื่อ อีกที่ต้องถามว่าทำไมเขาไม่เลือกทางอื่น',
  ],
]);
written(programmersBrain, 'chapter-5-1/', { dateISO: '2026-12-22', readingMinutes: 8, videos: [] });
written(programmersBrain, 'chapter-5-2/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-5-3/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-5-4/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-5-5/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-5-6/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
// บทที่ 6 (Getting better at solving programming problems) แตกหกตอน: วิธีวางโจทย์กับแบบจำลอง (6.1), ภาพในหัวกับที่มันพาผิด (6.2-6.2.2), สร้างภาพในความจำใช้งาน (6.2.3 ช่วงแรก), เก็บภาพไว้ในความจำระยะยาว (6.2.3 ช่วงหลัง), notional machine (6.3, 6.5.2), คำเปรียบกับโครงความรู้ (6.4, 6.5, Summary)
splitChapter(programmersBrain, 6, [
  [
    'แข่ง 37 คน นับยังไงไม่ต้องบวก',
    'โจทย์เดียวกันนับได้สองแบบ แบบหนึ่งหารหกครั้ง อีกแบบไม่ต้องคิดเลขเลย วิธีวางโจทย์พาเราไปหาวิธีแก้คนละทาง ตั้งแต่บนกระดาษไปจนถึงการเลือกว่าแอปจะเก็บข้อมูลยังไง',
  ],
  [
    'รู้จัก await ดี แล้วทำไมยังเดาผิด',
    'โค้ดสั้น ๆ ที่คนรู้จัก await ดียังตอบผิด คำตอบแรกในหัวมาจากไหน ทำไมเรียนของใหม่แล้วของเก่ายังโผล่มา และจับให้ได้ว่าตอนนี้เรากำลังเชื่ออะไรอยู่',
  ],
  [
    'วาดโค้ดให้ตอบคำถามแทนเรา',
    'โค้ดห้องเรียน 24 บรรทัด วาดเป็นของกับเส้นที่มีเลข แล้วปิดโค้ดถามภาพ ข้อแรกตอบถูก ข้อสองภาพตอบไม่ได้ ตรงนั้นเองที่เจอเรื่องที่ครูไม่อยากได้',
  ],
  [
    'ไม่เคยเรียน Perl แต่อ่านออก',
    'ของที่เก็บไว้ในความจำระยะยาวช่วยอ่านโค้ดภาษาที่ไม่รู้จักได้ ทำแฟลชการ์ดอีกแบบที่เก็บวิธีคิด แล้วเปิดทีละใบตอนติดกับโค้ดที่มี boolean สามตัว',
  ],
  [
    'เครื่องที่คุณใช้คิด ไม่มีอยู่จริง',
    'เติมคำให้ห้องเช้าห้องเดียว แต่ห้องเย็นก็ได้ด้วย คำอธิบายในหัวเราซ่อนอะไรไว้ เครื่องฉบับย่อนี้ชื่อ notional machine ต้องละเอียดแค่ไหน และต่างจากสิ่งที่เราเชื่อเองยังไง',
  ],
  [
    'น้องฝึกงานบอกว่าตัวแปรมีสองค่า',
    'ใครใส่ความคิดนี้ให้น้อง งานทดลองกับมือใหม่ 496 คนตอบว่าคำว่ากล่องมีทั้งข้อดีและข้อเสีย ดูว่าคำเปรียบช่วยตอนไหน พาหลงตอนไหน และเราพูดมันอยู่กี่คำต่อวัน',
  ],
]);
written(programmersBrain, 'chapter-6-1/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(programmersBrain, 'chapter-6-2/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-6-3/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-6-4/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-6-5/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-6-6/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
// บทที่ 7 (Misconceptions: Bugs in thinking) แตกห้าตอน: ภาษาแรกให้อะไรภาษาที่สอง (เปิดบท, 7.1, 7.1.3 ครึ่งแรก), ทำไมบางทีไม่ช่วย (7.1.4 หลักฐาน, 7.1.2, 7.1.1), ของเก่าพาผิด กับตารางก่อนย้ายภาษา (7.1.3 ครึ่งหลัง, ท้าย 7.1.4, ท้าย 7.2.1), มั่นใจแล้วผิด (7.2, 7.2.1, 7.2.2) และจับความเชื่อผิดของตัวเอง ปิดภาค 2 (7.2.3-7.2.5, Summary)
splitChapter(programmersBrain, 7, [
  [
    'ยังไม่ได้เรียน Go แต่รู้ไปแล้วครึ่งเล่ม',
    'ติ๊กแปดหัวข้อก่อนเปิดคู่มือภาษาใหม่ แล้วจะเห็นว่าของใหม่จริง ๆ มีน้อยกว่าที่คิด ความรู้เดิมโผล่มาช่วยได้ยังไง และถ้าอยากได้มากกว่านี้ต้องถามหาแบบไหน',
  ],
  [
    'หนึ่งชั่วโมงกับลูปที่รู้จักดี',
    'ความรู้มีครบ ใช้ได้พอดี แต่ไม่ยอมโผล่มา ไล่ดูหกข้อที่ขวางหรือช่วย เล่นหมากรุกทำให้คิดเก่งเรื่องอื่นไหม และทำไมภาษาที่สามถึงไม่ได้ฟรีเสมอไป',
  ],
  [
    'บิลศูนย์บาท',
    'โค้ดบรรทัดเดียว Python ล้มให้เห็น แต่ Go ไปต่อเงียบ ๆ ความรู้ที่ถูกในที่เก่าพาพลาดในที่ใหม่ได้ยังไง กับตารางหกแถวที่ควรทำก่อนย้ายภาษา',
  ],
  [
    'มีคนบอกแล้ว ทำไมยังผิดเรื่องเดิม',
    'ผิดเรื่องเดียวกันสามครั้งในวันเดียว ทั้งที่เพื่อนบอกคำตอบถูกตั้งแต่เช้า แยกให้ออกว่าเผลอหรือเชื่อผิด ทำไมต้องรื้อถึงฐาน และทำไมของเก่ายังกลับมาอีก',
  ],
  [
    'ผิด ทั้งที่มั่นใจเต็มสาม',
    'โค้ดสี่ชิ้นพร้อมคะแนนความมั่นใจ ความเชื่อผิดมาจากภาษาคน วิชาเลข และภาษาโปรแกรมเอง แล้วทำใบตรวจจับของตัวเอง เก็บไว้เป็นเทสต์ ก่อนปิดภาคที่ 2',
  ],
]);
written(programmersBrain, 'chapter-7-1/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(programmersBrain, 'chapter-7-2/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-7-3/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-7-4/', { dateISO: '2026-12-22', readingMinutes: 8, videos: [] });
written(programmersBrain, 'chapter-7-5/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
// บทที่ 8 (How to get better at naming things) แตกหกตอน: เปิดภาค 3 กับเหตุที่ชื่อสำคัญ (8.1, 8.1.1, 8.1.3), สองมุมของชื่อที่ดี (8.1.2, 8.2.1), ชื่อในหัวคนอ่าน กับคำเต็ม (8.2.2, 8.2.3, 8.3.1 ครึ่งแรก), ตัวอักษรเดียว กับ camel/snake (8.3.1 ครึ่งหลัง, 8.3.2), ดูชื่อเมื่อไหร่และตรงไหน (8.2.4, 8.4) และแม่แบบชื่อกับวิธีสามข้อ (8.5, Summary)
splitChapter(programmersBrain, 8, [
  [
    'ชื่อที่ตั้งตอนดึก',
    'พารามิเตอร์ชื่อ tmp ที่ไม่ได้ชั่วคราวเลย ทำไมหัวถึงยอมแค่นี้ ให้ห้าคนตั้งชื่อของสิ่งเดียวกันได้ห้าชื่อ แล้วถ้าไม่แก้ตอนนี้ ผ่านไปหลายปีชื่อจะดีขึ้นเองไหม',
  ],
  [
    'ชื่อที่ดีคืออะไร เพื่อนสองคนตอบไม่เหมือนกัน',
    'คนหนึ่งดูว่าทั้งโค้ดเรียกของเดียวกันเหมือนกันไหม อีกคนดูหน้าตาชื่อตามกฎ 12 ข้อ นักวิจัยก็เห็นต่างกันแบบนี้ แล้วเราจะเชื่อใครตอนแก้โค้ดจริง',
  ],
  [
    'หาบั๊กในชื่อย่อ กับในคำเต็ม',
    'ฟังก์ชันสามบรรทัด เครื่องหมายผิดหนึ่งตัว คำเต็มช่วยให้เจอที่ผิดได้เร็วขึ้นแค่ไหน ในหัวเกิดอะไรตอนอ่านชื่อหนึ่งชื่อ และชื่อยาวแพงตรงไหน',
  ],
  [
    'ยังใช้ i ได้ไหม แล้ว camel หรือ snake',
    'เห็นตัวแปรชื่อ b แล้วคิดว่าเป็นอะไร ถามโปรแกรมเมอร์ 96 คนมาแล้ว เห็นตรงกันแค่ไม่กี่ตัว ส่วนเรื่องต่อคำแบบไหนดีกว่า มีตัวเลข 51.5% ที่ต้องอ่านให้ถูก',
  ],
  [
    'รีวิวแปดชื่อ โดยยังไม่เปิดโค้ด',
    'วงชื่อที่อ่านแล้วสงสัย แล้วค่อยเปิดโค้ด บั๊กอยู่ตรงนั้นพอดี ชื่อแย่กับบั๊กมักอยู่ใกล้กันจริง แต่แก้ชื่อแล้วบั๊กหายไหม และควรดูชื่อตอนไหน',
  ],
  [
    'ตั้งชื่อสามข้อ เริ่มจากคอมเมนต์ข้างตัวแปร',
    'เลือกเรื่องที่ต้องบอก เลือกคำ แล้วประกอบ ค่าเดียวกันตั้งได้ถึง 13 แบบ พร้อมคำสั่งเดียวที่หาว่าโปรเจกต์ของคุณปนอยู่กี่แบบ',
  ],
]);
written(programmersBrain, 'chapter-8-1/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-8-2/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-8-3/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-8-4/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(programmersBrain, 'chapter-8-5/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(programmersBrain, 'chapter-8-6/', { dateISO: '2026-12-22', readingMinutes: 8, videos: [] });
// บทที่ 9 (Avoiding bad code and cognitive load) แตกหกตอน: โค้ดฝาแฝด ท่อนยาว พารามิเตอร์เยอะ กับชื่อ code smell (เปิดบท, 9.1, 9.1.2), smell 11 ตัวที่เห็นในไฟล์เดียวกับงานวิจัย (9.1.1), อีก 11 ตัวที่เห็นตอนแก้ กับแบบฝึก 9.1-9.2 (9.1.1), ชื่อที่พูดไม่จริงหกแบบ (9.2, 9.2.1, 9.2.4), วิธีวัดภาระสมอง (9.2.2) และผลการทดลองกับสรุปบท (9.2.2-9.2.4, Summary)
splitChapter(programmersBrain, 9, [
  [
    'อ่านอันแรกจบ แล้วคิดว่ารู้อันที่สอง',
    'สองฟังก์ชันหน้าตาเกือบเหมือนกัน ตอบคนละอย่าง ทำไมเราถึงอ่านข้ามคำที่ต่าง แล้วโค้ดที่ยาวไปหรือรับค่ามากไปทำให้หัวติดยังไง ก่อนจะรู้จักชื่อ code smell',
  ],
  [
    'เลื่อนไฟล์เดียว สะดุดสิบเอ็ดครั้ง',
    'อ่านไฟล์จากบนลงล่าง จดว่าสะดุดตรงไหนก่อน คลาสที่ดูแลทุกเรื่อง ค่าลอย ๆ เก้าค่าในบรรทัดเดียว คลาสที่ไม่มีอะไรข้างใน แล้วโค้ดที่ทำงานดีอยู่แล้วควรแก้ไหม',
  ],
  [
    'งานเล็กนิดเดียว ทำไมต้องแก้ห้าไฟล์',
    'smell อีกสิบเอ็ดตัวที่มองทีละไฟล์ไม่ค่อยเห็น มาเห็นตอนลงมือแก้ พร้อมคำถามเช็กทีละตัว แล้วเริ่มจากประโยคที่คุณบ่นเพื่อหาว่าหัวติดเพราะอะไร',
  ],
  [
    'แค่ถามขนาด ชุดบทเรียนก็พัง',
    'โค้ดสั้นและเรียบร้อย แต่ชื่อพูดไม่จริง สมองโดนหลอกได้สองทาง ผิดได้หกแบบ เจอบ่อยแค่ไหน แล้วตรวจสิบชื่อในโค้ดของคุณวันนี้',
  ],
  [
    'โค้ดนี้ยากระดับ 7 เชื่อได้แค่ไหน',
    'ให้คะแนนโค้ดสามชิ้นด้วยคำถามเดียว แล้วดูว่านักวิจัยวัดภาระสมองกันยังไง ตั้งแต่ถามตรง ๆ นับการกะพริบตา ไปจนถึงแถบคาดหัวที่ส่องแสงเข้าไป',
  ],
  [
    'แก้ชื่อก่อน หรือจัดบรรทัดก่อน',
    'โค้ดที่คนบ่นว่าหนัก เครื่องวัดยังไม่พบหลักฐานว่าหนักขึ้น ส่วนโค้ดที่เรียบร้อยแต่ชื่อพูดไม่จริง พบแล้ว ดูว่าเขาทดลองกับใครและยังไง แล้วเลือกว่าบ่ายนี้จะแก้อะไร',
  ],
]);
written(programmersBrain, 'chapter-9-1/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-9-2/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-9-3/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-9-4/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-9-5/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(programmersBrain, 'chapter-9-6/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
// บทที่ 10 (Getting better at solving complex problems) แตกเจ็ดตอน: ส่วนประกอบของโจทย์กับ state space (เปิดบท, 10.1), วิธีเดียวใช้ได้ทุกเรื่องไหม (10.2.1, 10.2.2), ชนิดของความจำระยะยาว (10.2.3), ฝึกจนไม่ต้องคิด (10.3, 10.3.1, 10.3.2), เลิกความเคยชินเดิมกับแผนฝึก (Unlearning, 10.3.3), ตัวอย่างพร้อมวิธีทำกับภาระจากการเรียนรู้ (10.4, 10.4.1) และเรียนจากทางแก้ของคนอื่น ปิดภาค 3 (10.4.2, Summary)
splitChapter(programmersBrain, 10, [
  [
    'เปลี่ยนช่องเดียว แอปห้ามล่ม',
    'เรียงสามก้าวให้แอปใช้ได้ตลอด แล้ววาดแผนที่ของทุกสภาพที่เป็นไปได้ ทางที่ดูถูกทุกก้าวกลับทำให้เวลาเตือนของมินหาย เพราะมีกติกาข้อหนึ่งที่ไม่มีใครพูด',
  ],
  [
    'คำถามไหนเปิดเจอของในหัว',
    'สองคำถามเรื่องงานเดียวกัน ข้อหนึ่งได้แค่ "คิดให้รอบคอบ" อีกข้อได้วิธีเป็นขั้น ๆ ทำไมถึงต่างกัน และมีวิธีแก้โจทย์ที่ใช้ได้กับทุกเรื่องไหม',
  ],
  [
    'มือไปก่อนที่จะรู้ว่าทำไม',
    'บันทึกการทำงาน 15 นาที แบ่งได้สามกอง เรื่องที่เคยเจอ เรื่องที่มือทำเอง และเรื่องที่รู้ แต่ละกองเข้าหัวคนละทาง จึงต้องฝึกคนละแบบ',
  ],
  [
    'ช่องที่เติมเสร็จโดยไม่ได้คิด',
    'เติมช่องว่างสามช่องจับเวลา ทำไมช่องหนึ่งออกมาเอง อีกช่องต้องหยุดคิด ระหว่างทางมีสามช่วง และได้อะไรคืนมานอกจากความเร็ว',
  ],
  [
    'รู้แล้ว แต่มือยังพิมพ์แบบเก่า',
    'ท่องได้แต่พิมพ์แล้วไม่ใช่ ต้องฝึกอีกแบบ แปลงโค้ดไปแล้วแปลงกลับ แปดข้อที่ต่างกันทีละนิด และแผนสองสัปดาห์ที่เริ่มได้วันนี้',
  ],
  [
    'ทำเสร็จเมื่อวาน วันนี้เล่าไม่ได้',
    'ออกแรงมาทั้งวันแต่เช้ามาตอบเพื่อนไม่ได้ ดูว่าที่ในหัวหมดไปกับอะไร ทำไมเด็กที่มีตัวอย่างพร้อมวิธีทำถึงได้ดีกว่า และการ์ดห้านาทีก่อนปิดงาน',
  ],
  [
    'อ่านทางแก้ของคนอื่น แบบไม่ใช่แค่ลอก',
    'เดาทีละขั้นก่อนเปิดดู แล้วทำงานพี่น้องที่กติกาต่างไปหนึ่งข้อ จะหาทางแก้ดี ๆ จากไหน อ่านคนเดียวหรือกับเพื่อน แล้วมองกลับทั้งภาค 3',
  ],
]);
written(programmersBrain, 'chapter-10-1/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-10-2/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-10-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(programmersBrain, 'chapter-10-4/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-10-5/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-10-6/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-10-7/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
// บทที่ 11 (The act of writing code) แตกห้าตอน: ค้นหา ทำความเข้าใจ แปลงแผนเป็นโค้ด (เปิดภาค 4, 11.1.1-11.1.3), เพิ่มของใหม่ สำรวจ และแก้บั๊ก (11.1.4-11.1.6), ราคาของการโดนขัด (11.2.1, 11.2.2), เตรียมไว้ก่อนโดนขัด (11.2.3) และทักตอนไหนดีกับทำหลายอย่างพร้อมกัน (11.2.4, 11.2.5, Summary)
splitChapter(programmersBrain, 11, [
  [
    'เขียนโค้ดทั้งเช้า ได้แปดบรรทัด',
    '90 นาที ได้โค้ดแปดบรรทัด แต่ตอนเขียนจริงใช้แค่ไม่กี่นาที เดินย้อนเช้าวันนั้นดูว่าเวลาหายไปไหน ทำไมแต่ละช่วงล้าคนละแบบ และช่วงไหนควรหยิบตัวช่วยอะไร',
  ],
  [
    'การ์ดเดียวกัน แต่เหนื่อยคนละที่',
    'แก้ราคา -51 บาทในห้าก้าว มีสองก้าวที่ยังไม่มีชื่อ งานเพิ่มฟีเจอร์บรรทัดเดียวหนักคนละที่เพราะอะไร แล้วจดหนึ่งช่วงงานของคุณเองว่าเวลาหมดไปกับงานแบบไหน',
  ],
  [
    'ถามแค่สองนาที ทำไมหายไปสิบแปด',
    'ไล่ค่าโค้ดอยู่ดี ๆ แล้วโดนทักกลางทาง ของในหัวหายไปไหน คนกลับมาทำงานต่อกันยังไง โดนขัดตอนไหนแพงที่สุด และงานวิจัยวัดไว้เท่าไหร่',
  ],
  [
    'หนึ่งนาทีก่อนลุกจากโต๊ะ',
    'ไฟล์เดียวกันสองฉบับ ฉบับหนึ่งใครก็ทำต่อไม่ได้ อีกฉบับคุณเขียนต่อให้จบได้เลย ต่างกันที่โน้ตไม่กี่บรรทัด มีเวลาสิบวินาทีหรือหนึ่งนาทีควรเขียนอะไร',
  ],
  [
    'ทักตอนนี้ หรือรอเขาส่งงานก่อน',
    'ไล่โค้ดไปเคาะเท้าไปทำได้ แต่นับเลขไปด้วยกลับพัง คนที่ทำหลายอย่างพร้อมกันรู้สึกว่าได้งานเยอะ จริงแค่ไหน แล้วควรทักเพื่อนที่กำลังทำงานอยู่ตอนไหน',
  ],
]);
written(programmersBrain, 'chapter-11-1/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-11-2/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-11-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(programmersBrain, 'chapter-11-4/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-11-5/', { dateISO: '2026-12-22', readingMinutes: 8, videos: [] });
// บทที่ 12 (Designing and improving larger systems) แตกหกตอนตามคำถามของคนใช้โค้ด: ต้องคิดหนักในหัวกับแผนที่ 13 ด้าน (12.1), อ่านแล้วรู้ไหมว่าคืออะไร, มองเห็นอะไรไม่เห็นอะไร, แตะแล้วเกิดอะไรขึ้น (12.1.1), หกท่าปรับดีไซน์กับราคา (12.1.2, 12.1.3) และเลือกด้านจากงานที่คนทำจริง (12.2, Summary)
splitChapter(programmersBrain, 12, [
  [
    'หนึ่งบรรทัดที่ใช้แล้วเหนื่อย',
    'library ที่เทสต์ผ่านหมด แต่คนเรียกใช้แล้วล้า ลองเขียนคำสั่งเดียวจากความจำดูว่าติดตรงไหน แล้วรู้จัก 13 ด้านไว้ส่องว่าโค้ดเรียกร้องอะไรจากคนใช้',
  ],
  [
    'โชว์รางวัล แต่ดันจ่ายเหรียญ',
    'ฟังก์ชันที่ชื่อฟังดูดีแต่คนหาไม่เจอ เรียกผิด และเดาตัวถัดไปไม่ถูก สี่ด้านที่บอกว่าอ่านชื่อแล้วรู้ไหมว่ามันคืออะไร พร้อมคำถามไว้ถามโค้ดของคุณ',
  ],
  [
    'ค้นครบแล้ว ทำไมยังพัง',
    'เปลี่ยนชื่อครบทุกที่ที่ค้นเจอ แต่แบนเนอร์หน้าแรกหายไป สี่ด้านของสิ่งที่มองไม่เห็นจากหน้าจอ ตั้งแต่ใครใช้โค้ดนี้อยู่ ไปจนถึงของที่คนใช้สร้างเพิ่มเองไม่ได้',
  ],
  [
    'เรียน 9 คำ ได้รางวัลของ 20 คำ',
    'สี่ด้านที่โผล่มาตอนลงมือกับโค้ด ค่าที่ผิดแล้วไม่มีใครทัก กฎข้อเดียวที่ต้องแก้สี่ไฟล์ คำสั่งเล็กสุดที่รันได้ และที่ไว้เขียนความคิดครึ่งเดียว',
  ],
  [
    'แก้ให้ดีขึ้น แล้วใครจ่าย',
    'รีวิวการแก้หนึ่งอันให้เห็นทั้งข้อดีและราคา หกท่าปรับดีไซน์เรียงตามว่าใครจ่ายและจ่ายเมื่อไหร่ แล้วทำใบตรวจ 13 แถวของโค้ดคุณเอง',
  ],
  [
    'สิบสามด้าน แก้ด้านไหนก่อน',
    'นับการ์ดงานหนึ่งเดือนว่าคนทำอะไรกับโค้ดบ่อยสุด แล้วให้กองนั้นเลือกด้านที่ควรแก้ เดินครบหนึ่งรอบจนรู้ว่าได้ผลไหม พร้อมแบบทำกับโค้ดของคุณ',
  ],
]);
written(programmersBrain, 'chapter-12-1/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-12-2/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-12-3/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-12-4/', { dateISO: '2026-12-22', readingMinutes: 8, videos: [] });
written(programmersBrain, 'chapter-12-5/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-12-6/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
// บทที่ 13 (How to onboard new developers) แตกเจ็ดตอน: ทำไมงานง่ายถึงล้ม (เปิดบท, 13.1, 13.2), สี่ขั้นกับโค้ด (13.2.1), คลื่นการอธิบาย (13.2.2), เตรียมก่อนวันแรก (13.3, 13.3.2), งานแรก (13.3.1, 13.3.2), อ่านด้วยกัน (13.3.3) และปิดเล่ม (Summary, Epilogue)
splitChapter(programmersBrain, 13, [
  [
    'แก้บรรทัดเดียว ทำไมใช้ทั้งวัน',
    'งานที่เรากะไว้ 20 นาที คนมาใหม่นั่งถึงสี่โมงเย็นยังไม่ได้แก้อะไรเลย ลองนับดูว่าบรรทัดเดียวนั้นต้องรู้อะไรมาก่อนกี่ข้อ และทำไมมือใหม่ถึงไม่ใช่คนเก่งฉบับช้า',
  ],
  [
    'ไล่ค่าถูกหมด แต่ไม่รู้ว่าไว้ทำอะไร',
    'โค้ดสี่บรรทัด สี่คนตอบไม่เหมือนกัน และคำตอบที่น่าห่วงที่สุดคือใบที่ตัวเลขถูก แยกสี่ขั้นให้ออกว่าวันนี้แต่ละคนควรได้ตัวช่วยอะไร',
  ],
  [
    'อธิบายครบแล้ว ทำไมพรุ่งนี้ลืม',
    'บอกทั้งเหตุผล เปิดทั้งโค้ดให้ดู คนฟังพยักหน้าทุกประโยค แต่เช้าวันต่อมาหายหมด ขาดไปแค่คำถามเดียวกับความเงียบไม่กี่วินาที',
  ],
  [
    'สมุดจดที่มีแต่ช่องว่าง',
    'คนใหม่จดประชุมแล้วเว้นว่างทุกคำที่ฟังไม่ทัน เตรียมอะไรไว้ก่อนวันแรกได้บ้าง วาดรูปให้แล้วรู้ได้ยังไงว่าช่วย และสอนให้เขาบ่นตรงจุดยังไง',
  ],
  [
    'การ์ดสามบรรทัด ซ่อนงานสี่อย่าง',
    'งานง่าย ๆ ให้ทำความรู้จักโค้ด กลายเป็นงานที่หนักสุดของสัปดาห์ เขียนการ์ดใบเดิมใหม่ให้เหลืองานเดียว แล้ววางห้าใบแรกให้คนใหม่',
  ],
  [
    'พยักหน้าสามสิบนาที สรุปมาผิด',
    'ทั้งทีมนั่งอ่านโค้ดกับคนใหม่ จบแล้วเขาเข้าใจผิดตั้งแต่นาทีที่ห้า ถอยกลับไปดูว่าตรงไหนควรถาม ตรงไหนควรชี้ และกฎไหนไม่เคยอยู่ในโค้ด',
  ],
  [
    'งงได้ แต่บอกให้ได้ว่าขาดอะไร',
    'ตอนจบของเล่ม แปดเหตุการณ์ในหนึ่งวันทำงานให้ลองหยิบเครื่องมือเอง ปฏิทินของคนพาเข้าทีม คำสารภาพของผู้เขียน และอ่านอะไรต่อดี',
  ],
]);
written(programmersBrain, 'chapter-13-1/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-13-2/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-13-3/', { dateISO: '2026-12-22', readingMinutes: 5, videos: [] });
written(programmersBrain, 'chapter-13-4/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });
written(programmersBrain, 'chapter-13-5/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-13-6/', { dateISO: '2026-12-22', readingMinutes: 7, videos: [] });
written(programmersBrain, 'chapter-13-7/', { dateISO: '2026-12-22', readingMinutes: 6, videos: [] });

export const readEpisodes: ReadEpisode[] = [
  ...bootstrappingMicroservices,
  ...akkaInAction,
  ...grokkingBitcoin,
  ...financialSoftwareGenai,
  ...promptEngineeringInPractice,
  ...peopleware,
  ...howLlmsWork,
  ...buildLlmFromScratch,
  ...buildAiAgent,
  ...softwareDesignPhilosophy,
  ...managersPath,
  ...programmersBrain,
];

/**
 * ด่านตรวจที่รันตอน import (ทุกหน้าใน /reads/ import ไฟล์นี้ จึงทำงานทุกครั้งที่ build)
 * ตรวจข้อมูลดิบทั้งหมด ไม่ขึ้นกับว่าอยู่ใน CI หรือไม่ ของที่ผิดจึงล้มตั้งแต่ในเครื่อง
 */
function assertReadsData(): void {
  const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const bookIds = new Set<string>();
  for (const b of readBooks) {
    const at = `reads.ts: เล่ม "${b.title || b.id}"`;
    if (!KEBAB.test(b.id)) throw new Error(`${at}: id "${b.id}" ต้องเป็นตัวพิมพ์เล็กคั่นด้วยขีด เช่น "quiet-engine"`);
    if (bookIds.has(b.id)) throw new Error(`${at}: id "${b.id}" ซ้ำกับเล่มอื่น`);
    bookIds.add(b.id);
    if (!b.title.trim()) throw new Error(`${at}: title ว่าง`);
    if (!b.originalTitle.trim()) throw new Error(`${at}: originalTitle ว่าง`);
    if (!b.author.trim()) throw new Error(`${at}: author ว่าง`);
    if (!b.desc.trim()) throw new Error(`${at}: desc ว่าง`);
    assertReadTheme(resolveReadTheme(b.theme), `${at}: theme`);
  }

  const seen = new Set<string>();
  for (const e of readEpisodes) {
    const at = `reads.ts: ตอน "${e.title || e.href}" ของเล่ม "${e.bookId}"`;
    if (!bookIds.has(e.bookId))
      throw new Error(`${at}: bookId "${e.bookId}" ไม่มีใน readBooks (มีอยู่: ${[...bookIds].join(', ')})`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*\/$/.test(e.href))
      throw new Error(`${at}: href "${e.href}" ต้องเป็นตัวพิมพ์เล็กคั่นด้วยขีด และลงท้ายด้วย / เช่น "chapter-3/"`);
    const key = `${e.bookId}/${e.href}`;
    if (seen.has(key)) throw new Error(`${at}: href "${e.href}" ซ้ำกับตอนอื่นในเล่มเดียวกัน`);
    seen.add(key);
    if (!e.title.trim()) throw new Error(`${at}: title ว่าง`);
    if (!e.desc.trim()) throw new Error(`${at}: desc ว่าง`);
    if (e.chapters.length === 0 && !e.appendix) throw new Error(`${at}: chapters ต้องมีอย่างน้อยหนึ่งบท (หรือเป็นตอนของภาคผนวก)`);

    if (e.soon) continue; // ตอนที่ยังไม่เขียน ยังไม่ต้องมีวันที่ เวลาอ่าน หรือวิดีโอ

    if (!e.dateISO || !/^\d{4}-\d{2}-\d{2}$/.test(e.dateISO) || Number.isNaN(Date.parse(e.dateISO)))
      throw new Error(`${at}: dateISO "${e.dateISO ?? ''}" ต้องเป็นวันที่จริงในรูป YYYY-MM-DD`);
    if (e.readingMinutes === undefined || !Number.isInteger(e.readingMinutes) || e.readingMinutes <= 0)
      throw new Error(`${at}: readingMinutes ต้องเป็นจำนวนเต็มบวก`);
    // ตอนที่ยังไม่มีคลิปก็ขึ้นเว็บได้ (Chi 2026-12-20: อ่านบทความได้ก่อน มีคลิปเมื่อไหร่ค่อยดู)
    // ReadsLayout ไม่วางตัวเล่นเมื่อ videos ว่าง และป้ายบอกว่า "ยังไม่มีคลิป"
    e.videos.forEach((v, i) => {
      if (!v.local && !v.youtubeId)
        throw new Error(`${at}: วิดีโอคลิปที่ ${i + 1} ต้องมี local หรือ youtubeId อย่างน้อยหนึ่งอย่าง`);
    });
  }
}
assertReadsData();

/** เล่มที่จะถูกสร้างเป็นหน้าเว็บใน build นี้ (CI ตัดเล่ม demo ทิ้ง) */
export const visibleReadBooks: ReadBook[] = readBooks.filter((b) => !(IS_CI && b.demo));
const visibleBookIds = new Set(visibleReadBooks.map((b) => b.id));

/** ทุกตอนของเล่มที่มองเห็น รวมตอน soon (ใช้ทำสารบัญ) แต่ตัดตอน draft ทิ้งใน CI */
const listedEpisodes: ReadEpisode[] = readEpisodes.filter(
  (e) => visibleBookIds.has(e.bookId) && !(IS_CI && e.draft),
);

/** ตอนที่มีหน้าเว็บจริงใน build นี้ */
export const visibleReadEpisodes: ReadEpisode[] = listedEpisodes.filter((e) => !e.soon);

// เว็บจริงไม่มีไฟล์ใน public/reads-video/ (ไม่ได้ขึ้น repo) คลิปที่ยังไม่มี youtubeId จึงถูกตัดออกตอน build ขึ้นเว็บ
// ตอนนั้นยังขึ้นเว็บเป็นบทความ ป้ายบอกว่า "ยังไม่มีคลิป" ส่วนในเครื่องยังเล่นไฟล์ local ได้ตามเดิม
// (เดิม build ล้มแทน แต่ Chi อยากอ่านบทความได้ก่อนคลิปขึ้น YouTube, 2026-12-20)
if (IS_CI) {
  for (const e of visibleReadEpisodes) {
    e.videos = e.videos.filter((v) => v.youtubeId);
  }
}

/** ธีมที่ใช้จริงของเล่ม (แปลงชื่อพรีเซ็ตเป็นออบเจกต์) */
export function readBookTheme(book: ReadBook): ReadTheme {
  return resolveReadTheme(book.theme);
}

export function getReadBook(id: string): ReadBook | undefined {
  return visibleReadBooks.find((b) => b.id === id);
}

export function getReadEpisode(bookId: string, href: string): ReadEpisode | undefined {
  return visibleReadEpisodes.find((e) => e.bookId === bookId && e.href === href);
}

/** สารบัญเต็มของเล่ม รวมตอน soon ตามลำดับในอาเรย์ */
export function readEpisodesOfBook(bookId: string): ReadEpisode[] {
  return listedEpisodes.filter((e) => e.bookId === bookId);
}

/** เฉพาะตอนที่มีหน้าแล้ว ของเล่มนี้ */
export function publishedReadEpisodesOfBook(bookId: string): ReadEpisode[] {
  return visibleReadEpisodes.filter((e) => e.bookId === bookId);
}

/** ก่อนหน้า/ถัดไป ภายในเล่มเดียวกัน (ข้ามตอน soon และตอน draft ที่ถูกตัดใน CI) */
export function getAdjacentReadEpisodes(bookId: string, href: string): {
  prev?: ReadEpisode;
  next?: ReadEpisode;
} {
  const list = publishedReadEpisodesOfBook(bookId);
  const i = list.findIndex((e) => e.href === href);
  if (i === -1) return {};
  return { prev: list[i - 1], next: list[i + 1] };
}

/** ลำดับของตอนในเล่ม (นับจาก 1) กับจำนวนตอนทั้งเล่มรวม soon */
export function readEpisodePosition(bookId: string, href: string): { n: number; total: number } {
  const list = readEpisodesOfBook(bookId);
  return { n: list.findIndex((e) => e.href === href) + 1, total: list.length };
}

export const READ_KIND_LABEL: Record<ReadKind, string> = {
  book: 'หนังสือ',
  paper: 'เปเปอร์',
  slides: 'สไลด์',
};

/** slug ของไฟล์เนื้อหา: 'quiet-engine/chapter-1' */
export function readEpisodeSlug(e: ReadEpisode): string {
  return `${e.bookId}/${e.href.replace(/\/$/, '')}`;
}
