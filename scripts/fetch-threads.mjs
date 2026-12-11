// 從 Threads API 抓取教練最新貼文，寫入 src/data/threads.json，並把圖片下載到 public/threads-media/。
// 權杖只從環境變數 THREADS_ACCESS_TOKEN 讀取（在 GitHub Actions 由 Secrets 提供），絕不寫進檔案或印出。
// 抓取失敗時不會覆寫既有資料，網站會繼續顯示上一次的貼文。

import { mkdir, mkdtemp, readdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { hasFfmpeg, pickFrame } from './video-frame.mjs';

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

// 圖片縮到長邊 800px 以內（卡片最寬約 300px，800 已夠高解析度螢幕用），省下載量。
// sharp 是 Astro 的相依套件，npm ci 後就有；載入失敗時保留原圖。
let sharp = null;
try { sharp = (await import('sharp')).default; } catch { console.warn('找不到 sharp，圖片不縮圖。'); }
async function shrink(file) {
  if (!sharp || file.endsWith('.gif')) return;
  try {
    const buf = await sharp(file).rotate().resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
    await writeFile(file, buf);
  } catch (err) {
    console.warn(`縮圖失敗 ${path.basename(file)}：${err.message}`);
  }
}


async function download(url, name) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`下載圖片失敗 ${res.status}`);
  const type = (res.headers.get('content-type') || 'image/jpeg').split(';')[0];
  const file = name + (type === 'image/gif' ? '.gif' : '.jpg');
  await writeFile(path.join(MEDIA_DIR, file), Buffer.from(await res.arrayBuffer()));
  await shrink(path.join(MEDIA_DIR, file));
  return `threads-media/${file}`;
}

// 影片：Threads 給的縮圖常是全黑或全白的第一格。有 ffmpeg 時把影片暫時下載下來，
// 從影片中段挑一張畫面當封面（見 video-frame.mjs），影片本身不存，點擊連回 Threads 播放。
// 沒有 ffmpeg 或挑不到合適畫面時，改用 Threads 的縮圖。
const FFMPEG = await hasFfmpeg();
if (!FFMPEG) console.warn('找不到 ffmpeg，影片改用 Threads 的縮圖。');
let framesPicked = 0;

async function videoPoster(url, name) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'threads-'));
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`下載影片失敗 ${res.status}`);
    const raw = path.join(dir, 'raw.mp4');
    await writeFile(raw, Buffer.from(await res.arrayBuffer()));
    const file = `${name}.jpg`;
    if (!(await pickFrame(raw, path.join(MEDIA_DIR, file)))) {
      console.warn(`影片 ${name} 找不到合適畫面，改用縮圖。`);
      return null;
    }
    framesPicked += 1;
    await shrink(path.join(MEDIA_DIR, file));
    return `threads-media/${file}`;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

// 已經存過的圖片或封面（以 Threads 的媒體 ID 命名）直接沿用，不重新下載或擷取
let existing = new Set();
let reused = 0;

async function toMedia(item) {
  if (!['IMAGE', 'VIDEO'].includes(item.media_type)) return null;
  const cached = [...existing].find((f) => f.startsWith(`${item.id}.`));
  if (cached) {
    reused += 1;
    return { type: item.media_type, src: `threads-media/${cached}`, alt: item.alt_text || '' };
  }
  let src = null;
  if (item.media_type === 'VIDEO' && FFMPEG && item.media_url) {
    src = await videoPoster(item.media_url, item.id).catch((err) => {
      console.warn(`影片擷取畫面失敗，改用縮圖：${err.message}`);
      return null;
    });
  }
  if (!src) {
    const url = item.media_type === 'VIDEO' ? item.thumbnail_url : item.media_url;
    if (!url) return null;
    src = await download(url, item.id);
  }
  return { type: item.media_type, src, alt: item.alt_text || '' };
}

async function main() {
  const { data = [] } = await getJson(`${API}/me/threads?fields=${encodeURIComponent(FIELDS)}&limit=${LIMIT}`);

  await mkdir(MEDIA_DIR, { recursive: true });
  existing = new Set((await readdir(MEDIA_DIR)).filter((f) => f !== '.gitkeep'));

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

  // 刪掉已經不在最新貼文裡的檔案
  const used = new Set(posts.flatMap((p) => p.media.map((m) => path.basename(m.src))));
  for (const f of await readdir(MEDIA_DIR)) {
    if (f !== '.gitkeep' && !used.has(f)) await rm(path.join(MEDIA_DIR, f));
  }

  await writeFile(DATA_FILE, JSON.stringify(posts, null, 2) + '\n');
  console.log(
    `已更新 ${posts.length} 則貼文：沿用 ${reused} 個既有檔案，新擷取 ${framesPicked} 張影片封面。`,
  );
}

main().catch((err) => {
  console.error(`抓取 Threads 貼文失敗：${err.message}`);
  process.exit(1);
});
