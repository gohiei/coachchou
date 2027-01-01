// 教練自己的文章：src/content/posts/ 一篇一個 .md 檔，寫法見 README「新增教練文章」。
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** 網址 # 後面的代號，沒填就用檔名。發布後不要改，分享出去的連結才不會失效。 */
    anchor: z.string().optional(),
    /** 影片路徑（public/ 之下），封面圖要有同檔名的 .jpg */
    videos: z.array(z.object({ src: z.string().endsWith('.mp4'), label: z.string() })).default([]),
    /** wide：橫式圖表放在文字下方、佔滿寬度 */
    image: z
      .object({
        src: z.string(),
        alt: z.string(),
        width: z.number(),
        height: z.number(),
        wide: z.boolean().default(false),
      })
      .optional(),
    tags: z.array(z.string()).default([]),
    /** 同一篇也發在 Threads 時，填貼文網址 /post/ 後面的代碼，避免動態牆重複顯示 */
    threadsCode: z.string().optional(),
  }),
});

export const collections = { posts };
