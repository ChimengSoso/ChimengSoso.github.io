import type { APIRoute, GetStaticPaths } from 'astro';
import { visibleReadBooks, visibleReadEpisodes, getReadBook, readEpisodeSlug } from '../../../data/reads';
import { renderCard, type CardInput } from '../../../og/card';

// การ์ดแชร์ของหมวด /reads/ ธีม vault เดียวกับ /divine-lore/ และ /cp/
//   /og/reads/<เล่ม>.png         สารบัญของเล่ม
//   /og/reads/<เล่ม>/<ตอน>.png   หน้าตอน (ป้ายบนการ์ดคือชื่อเล่ม)
// อ่านจากรายการที่มองเห็นใน build นี้ จึงไม่มีการ์ดของเล่ม demo หรือตอน draft ใน CI
export const getStaticPaths: GetStaticPaths = () => [
  ...visibleReadBooks.map((b) => ({
    params: { slug: b.id },
    props: { title: b.title, tag: 'หมวดอ่านหนังสือ' },
  })),
  ...visibleReadEpisodes.map((e) => ({
    params: { slug: readEpisodeSlug(e) },
    props: { title: e.title, tag: getReadBook(e.bookId)?.title ?? 'หมวดอ่านหนังสือ' },
  })),
];

export const GET: APIRoute<CardInput> = async ({ props }) => {
  const png = await renderCard({ title: props.title, tag: props.tag, theme: 'divine' });
  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
