// 續期 Threads 長效權杖（60 天）。新權杖只輸出到 stdout，由 workflow 接住後寫回 GitHub Secrets。
// 條件：舊權杖尚未過期、且已發出超過 24 小時。

const token = process.env.THREADS_ACCESS_TOKEN;
if (!token) {
  console.error('未設定 THREADS_ACCESS_TOKEN');
  process.exit(1);
}

const url = new URL('https://graph.threads.com/refresh_access_token');
url.searchParams.set('grant_type', 'th_refresh_token');
url.searchParams.set('access_token', token);

const res = await fetch(url);
const body = await res.json().catch(() => ({}));
if (!res.ok || !body.access_token) {
  console.error(`續期失敗 ${res.status}: ${body?.error?.message ?? 'unknown error'}`);
  process.exit(1);
}

const days = Math.round((body.expires_in ?? 0) / 86400);
console.error(`續期成功，新權杖約 ${days} 天後到期。`);
process.stdout.write(body.access_token);
