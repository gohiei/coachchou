// 幫 public/videos/ 裡的影片產生封面圖（同檔名 .jpg），給 <video poster> 用。
// 用法：node scripts/make-posters.mjs（需要 ffmpeg）。已經有封面的影片會跳過。
import { readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hasFfmpeg, pickFrame } from './video-frame.mjs';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public/videos');
if (!(await hasFfmpeg())) throw new Error('找不到 ffmpeg');
for (const f of (await readdir(DIR)).filter((f) => f.endsWith('.mp4'))) {
  const out = path.join(DIR, f.replace(/\.mp4$/, '.jpg'));
  try { await access(out); continue; } catch {}
  console.log(f, (await pickFrame(path.join(DIR, f), out)) ? '→ 封面完成' : '→ 找不到合適畫面');
}
