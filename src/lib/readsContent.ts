import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import {
  readEpisodes,
  readEpisodeSlug,
  readBooks,
  getReadBook,
  publishedReadEpisodesOfBook,
  type ReadBook,
  type ReadEpisode,
} from '../data/reads';

/*
 * ไฟล์เนื้อหาของตอนทั้งหมด: src/content-reads/<เล่ม>/<ตอน>.astro
 *
 * ไฟล์นี้อ่านแค่ "ชื่อไฟล์" (Object.keys ของ glob) ห้ามเก็บตัว glob ไว้ใช้โหลดเนื้อหา
 * เพราะ Astro ไล่เก็บ CSS ของทุกไฟล์ที่ glob ชี้ถึง แม้จะเป็นแบบ lazy
 * ตอนที่มี route เดียวใช้ glob ของทุกเล่ม เปิดหนึ่งตอนจึงได้ CSS ของครบทุกตอนทุกเล่ม (749 ตอน, 7-10 วินาทีใน dev)
 * route หน้าตอนจึงแยกไฟล์ต่อเล่ม: src/pages/reads/<เล่ม>/[episode].astro แล้ว glob เฉพาะเล่มของตัวเอง
 * (Vite บังคับให้ pattern ของ glob เป็นข้อความตายตัว จึงใช้ไฟล์เดียวแล้วเปลี่ยน id ตามเล่มไม่ได้)
 */
export type ContentModule = { default: AstroComponentFactory };

/** 'quiet-engine/chapter-1' */
const contentSlugs = new Set(
  Object.keys(import.meta.glob('../content-reads/*/*.astro')).map((path) =>
    path.replace('../content-reads/', '').replace(/\.astro$/, ''),
  ),
);

/** id ของเล่มที่มีไฟล์ route หน้าตอนแล้ว */
const routedBookIds = new Set(
  Object.keys(import.meta.glob('../pages/reads/*/*.astro'))
    .filter((path) => path.endsWith('/[episode].astro'))
    .map((path) => path.split('/').at(-2) ?? ''),
);

/*
 * ด่านตรวจสองทาง ระหว่างรายการใน reads.ts กับไฟล์เนื้อหาที่มีอยู่จริง
 * ตรวจกับข้อมูลดิบทั้งหมด (ไม่ใช่เฉพาะที่มองเห็นใน build นี้) ผลจึงเหมือนกันทั้งในเครื่องและใน CI
 */
function assertReadsContent(): void {
  const bookIds = new Set(readBooks.map((b) => b.id));
  for (const e of readEpisodes) {
    if (e.soon) continue;
    const slug = readEpisodeSlug(e);
    if (!contentSlugs.has(slug))
      throw new Error(
        `reads.ts มีตอน "${e.title}" ที่เขียนแล้ว (ไม่ได้เป็น soon) แต่ไม่มีไฟล์ src/content-reads/${slug}.astro ` +
          'ลิงก์ในสารบัญจะกดแล้ว 404 ให้สร้างไฟล์จาก docs/reads-episode-template.astro.txt หรือใส่ soon: true กลับไป',
      );
  }
  for (const slug of contentSlugs) {
    const [bookId, ep] = slug.split('/');
    if (!bookIds.has(bookId))
      throw new Error(`มีไฟล์ src/content-reads/${slug}.astro แต่ไม่มีเล่ม id "${bookId}" ใน reads.ts`);
    const entry = readEpisodes.find((e) => e.bookId === bookId && e.href === `${ep}/`);
    if (!entry)
      throw new Error(
        `มีไฟล์ src/content-reads/${slug}.astro แต่ไม่มีตอน href "${ep}/" ในเล่ม "${bookId}" ของ reads.ts ` +
          'หน้านี้จะไม่ถูกสร้าง ไม่มีในสารบัญ และไม่มีการ์ดแชร์',
      );
    if (entry.soon)
      throw new Error(
        `มีไฟล์ src/content-reads/${slug}.astro แต่ตอนนี้ยังเป็น soon: true ใน reads.ts ` +
          'ถ้ายังเขียนไม่เสร็จให้เปลี่ยนเป็น draft: true (อ่านได้ในเครื่อง ไม่ขึ้นเว็บ) แล้วเติมวันที่ เวลาอ่าน และวิดีโอ',
      );
  }
  for (const b of readBooks) {
    if (!routedBookIds.has(b.id) && readEpisodes.some((e) => e.bookId === b.id && !e.soon))
      throw new Error(
        `เล่ม "${b.id}" มีตอนที่เขียนแล้ว แต่ไม่มีไฟล์ src/pages/reads/${b.id}/[episode].astro ` +
          'ทุกตอนของเล่มนี้จะ 404 ให้คัดลอกไฟล์ของเล่มอื่นมา แล้วเปลี่ยน id สองจุดในไฟล์',
      );
  }
  for (const id of routedBookIds) {
    if (!bookIds.has(id))
      throw new Error(`มีไฟล์ src/pages/reads/${id}/[episode].astro แต่ไม่มีเล่ม id "${id}" ใน reads.ts`);
  }
}
assertReadsContent();

// ต้องเป็น type ไม่ใช่ interface: GetStaticPaths รับ props แบบ Record<string, any> ซึ่ง interface ใส่ลงไปไม่ได้
type EpisodeRouteProps = { book: ReadBook; episode: ReadEpisode };

/**
 * getStaticPaths ของ route หน้าตอนหนึ่งเล่ม
 * อ่านจากตอนที่มองเห็นใน build นี้เท่านั้น (ใน CI เล่ม demo กับตอน draft จึงไม่ได้หน้าเว็บ)
 */
export function readBookPaths(bookId: string): { params: { episode: string }; props: EpisodeRouteProps }[] {
  const book = getReadBook(bookId);
  if (!book) return [];
  return publishedReadEpisodesOfBook(bookId).map((episode) => ({
    params: { episode: episode.href.replace(/\/$/, '') },
    props: { book, episode },
  }));
}

/** โหลดเนื้อหาของตอนจาก glob ของเล่มนั้น และจับไฟล์ route ที่คัดลอกมาแล้วลืมเปลี่ยน id */
export function pickReadsContent(
  loaders: Record<string, () => Promise<ContentModule>>,
  episode: ReadEpisode,
  pathname: string,
): Promise<ContentModule> {
  const slug = readEpisodeSlug(episode);
  if (!pathname.startsWith(`/reads/${slug}`))
    throw new Error(`หน้า ${pathname} ได้ตอนของ "${slug}" มาแทน: id ใน readBookPaths() ไม่ตรงกับชื่อโฟลเดอร์ของ route`);
  const load = loaders[`../../../content-reads/${slug}.astro`];
  if (!load) throw new Error(`ไม่พบ src/content-reads/${slug}.astro ใน glob ของ route: ตรวจ id ใน import.meta.glob()`);
  return load();
}
