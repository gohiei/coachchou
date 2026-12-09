// 排程用的輕量檢查：只抓最新貼文的 ID 與文字，跟 src/data/threads.json 比對。
// 有新貼文、刪文或改文字時輸出 changed=true，排程才會接著完整抓取、建置與發布；
// 沒變動就輸出 changed=false，這次排程直接結束，不重建網站。
// 權杖只從環境變數 THREADS_ACCESS_TOKEN 讀取，絕不寫進檔案或印出。

import { appendFile, readFile } from 'node:fs/promises';
import path from 'node:path';

const API = 'https://graph.threads.com/v1.0';
const LIMIT = Number(process.env.THREADS_LIMIT || 12); // 要跟 fetch-threads.mjs 一致
const DATA_FILE = path.resolve(import.meta.dirname, '../src/data/threads.json');

async function output(changed) {
  console.log(changed ? 'Threads 有新變動，接著重建網站。' : 'Threads 沒有新貼文，這次不重建。');
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
}

const token = process.env.THREADS_ACCESS_TOKEN;
if (!token) {
  console.warn('未設定 THREADS_ACCESS_TOKEN，無法檢查。');
  await output(false);
  process.exit(0);
}

const key = (posts) => JSON.stringify(posts.map((p) => [p.id, p.text || '']));

try {
  const url = `${API}/me/threads?fields=id,text,media_type&limit=${LIMIT}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  const body = await res.json().catch(() => ({}));
  // 只印錯誤訊息，不印網址（避免任何權杖外洩）
  if (!res.ok) throw new Error(`Threads API ${res.status}: ${body?.error?.message ?? 'unknown error'}`);

  const latest = (body.data ?? []).filter((p) => p.media_type !== 'REPOST_FACADE');
  const stored = JSON.parse(await readFile(DATA_FILE, 'utf8').catch(() => '[]'));
  await output(key(latest) !== key(stored));
} catch (err) {
  console.error(`檢查 Threads 貼文失敗：${err.message}`);
  process.exit(1);
}
