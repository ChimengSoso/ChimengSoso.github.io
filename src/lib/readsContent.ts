import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { readEpisodes, readEpisodeSlug, readBooks } from '../data/reads';

/*
 * ไฟล์เนื้อหาของตอนทั้งหมด: src/content-reads/<เล่ม>/<ตอน>.astro
 * glob แบบ lazy จึงไม่ได้โหลดตัวไฟล์จนกว่า route หน้าตอนจะเรียกใช้จริง
 * (ใน CI ไฟล์ของเล่ม demo ยังอยู่ในรายชื่อ แต่ไม่มีหน้าไหนเรียกมันขึ้นมาเรนเดอร์)
 */
type ContentModule = { default: AstroComponentFactory };
const loaders = import.meta.glob<ContentModule>('../content-reads/*/*.astro');

/** 'quiet-engine/chapter-1' -> ตัวโหลดไฟล์เนื้อหา */
const bySlug = new Map<string, () => Promise<ContentModule>>(
  Object.entries(loaders).map(([path, load]) => [
    path.replace('../content-reads/', '').replace(/\.astro$/, ''),
    load,
  ]),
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
    if (!bySlug.has(slug))
      throw new Error(
        `reads.ts มีตอน "${e.title}" ที่เขียนแล้ว (ไม่ได้เป็น soon) แต่ไม่มีไฟล์ src/content-reads/${slug}.astro ` +
          'ลิงก์ในสารบัญจะกดแล้ว 404 ให้สร้างไฟล์จาก docs/reads-episode-template.astro.txt หรือใส่ soon: true กลับไป',
      );
  }
  for (const slug of bySlug.keys()) {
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
}
assertReadsContent();

export function loadReadsContent(slug: string): () => Promise<ContentModule> {
  const load = bySlug.get(slug);
  if (!load) throw new Error(`ไม่พบไฟล์เนื้อหา src/content-reads/${slug}.astro`);
  return load;
}
