import { getCollection, type CollectionEntry } from 'astro:content';

/** 教練動態頁顯示的最新文章數 */
export const LATEST_COUNT = 5;
/** 全部文章每頁篇數 */
export const PAGE_SIZE = 10;

export type Post = CollectionEntry<'posts'>;

/** 由新到舊；同一天的依檔名，數字大的在前 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() ||
      b.id.localeCompare(a.id, 'en', { numeric: true }),
  );
}

export const anchorOf = (post: Post) => post.data.anchor ?? post.id;

/** 全部文章第 n 頁的路徑（不含 base） */
export const listPath = (page: number) => (page === 1 ? 'news/all/' : `news/all/${page}/`);
