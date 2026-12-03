// 從 Threads API 抓取教練最新貼文，寫入 src/data/threads.json，並把圖片下載到 public/threads-media/。
// 權杖只從環境變數 THREADS_ACCESS_TOKEN 讀取（在 GitHub Actions 由 Secrets 提供），絕不寫進檔案或印出。
// 抓取失敗時不會覆寫既有資料，網站會繼續顯示上一次的貼文。

import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const API = 'https://graph.threads.com/v1.0';
const LIMIT = Number(process.env.THREADS_LIMIT || 12);
const ROOT = path.resolve(import.meta.dirname, '..');
const DATA_FILE = path.join(ROOT, 'src/data/threads.json');
const MEDIA_DIR = path.join(ROOT, 'public/threads-media');

const FIELDS = [
  'id',
  'media_type',
  'media_url',
  'thumbnail_url',
  'permalink',
  'text',
  'timestamp',
  'is_quote_post',
  'alt_text',
  'children{id,media_type,media_url,thumbnail_url,alt_text}',
].join(',');

const token = process.env.THREADS_ACCESS_TOKEN;
if (!token) {
  console.warn('未設定 THREADS_ACCESS_TOKEN，略過抓取，沿用現有資料。');
  process.exit(0);
}

async function getJson(url) {
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    // 只印錯誤訊息，不印網址（避免任何權杖外洩）
    throw new Error(`Threads API ${res.status}: ${body?.error?.message ?? 'unknown error'}`);
  }
  return body;
}

const EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };

async function download(url, name) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`下載圖片失敗 ${res.status}`);
  const type = (res.headers.get('content-type') || 'image/jpeg').split(';')[0];
  const file = name + (EXT[type] || '.jpg');
  await writeFile(path.join(MEDIA_DIR, file), Buffer.from(await res.arrayBuffer()));
  return `threads-media/${file}`;
}

// 影片只存縮圖，點擊後連回 Threads 觀看
async function toMedia(item) {
  const src = item.media_type === 'VIDEO' ? item.thumbnail_url : item.media_url;
  if (!src || !['IMAGE', 'VIDEO'].includes(item.media_type)) return null;
  return {
    type: item.media_type,
    src: await download(src, item.id),
    alt: item.alt_text || '',
  };
}

async function main() {
  const { data = [] } = await getJson(`${API}/me/threads?fields=${encodeURIComponent(FIELDS)}&limit=${LIMIT}`);

  await mkdir(MEDIA_DIR, { recursive: true });
  for (const f of await readdir(MEDIA_DIR)) {
    if (f !== '.gitkeep') await rm(path.join(MEDIA_DIR, f));
  }

  const posts = [];
  for (const p of data) {
    if (p.media_type === 'REPOST_FACADE') continue; // 轉發他人的貼文不顯示
    const items = p.media_type === 'CAROUSEL_ALBUM' ? (p.children?.data ?? []) : [p];
    const media = (await Promise.all(items.map(toMedia))).filter(Boolean);
    posts.push({
      id: p.id,
      text: p.text || '',
      timestamp: p.timestamp,
      permalink: p.permalink || null,
      media,
    });
  }

  await writeFile(DATA_FILE, JSON.stringify(posts, null, 2) + '\n');
  console.log(`已更新 ${posts.length} 則貼文。`);
}

main().catch((err) => {
  console.error(`抓取 Threads 貼文失敗：${err.message}`);
  process.exit(1);
});
