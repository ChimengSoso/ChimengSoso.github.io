import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// เว็บนี้เป็น user page (ChimengSoso.github.io) จึง deploy ที่ root โดยไม่ต้องตั้ง base
// ใช้ build.format แบบ default ("directory") -> /knowledge/index.html, /knowledge/claude-intro/index.html
// GitHub Pages เสิร์ฟ directory index ได้เองตามปกติ ไม่ต้องบังคับ flat .html
export default defineConfig({
  site: 'https://chimengsoso.github.io',
  // Short links Chi puts in CodeMeng posts and clips: change the target here and every old post follows.
  // Each key becomes a small page that forwards at once. Never delete or rename a key already published.
  redirects: {
    '/donate': 'https://forms.gle/HCiLi5exTwKrqPuB8',
  },
  // divine-lore (and the /cp/ problem vault and /reads/ bookshelf it is the only door to) are hidden
  // easter-egg pages, unlocked in-app -- keep them out of the sitemap so they
  // aren't discoverable by crawling /sitemap-0.xml.
  integrations: [
    sitemap({ filter: (page) => !page.includes('/divine-lore') && !page.includes('/cp/') && !page.includes('/reads/') }),
  ],
  vite: {
    server: {
      watch: {
        // Astro dev อ่านไฟล์หน้าเว็บทุกไฟล์ใหม่ทุกครั้งที่มีไฟล์ใดก็ได้เพิ่มหรือหายไปในโปรเจกต์
        // `astro build --outDir <นอกโปรเจกต์>` วางไฟล์ชั่วคราวเป็นพันไฟล์ใน .astro/ ถ้า dev server เปิดอยู่จะล้มด้วย
        // "EMFILE: too many open files" จึงไม่ต้องเฝ้าโฟลเดอร์ที่ไม่ใช่ต้นทางของหน้าเว็บ
        ignored: ['**/.astro/**', '**/dist/**', '**/docs/**', '**/media-out/**', '**/.reads-src/**'],
      },
    },
  },
});