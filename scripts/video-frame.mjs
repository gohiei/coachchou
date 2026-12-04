// 從影片挑一張適合當封面的畫面：先試第 5 秒，不行再試其他位置，選第一張不太暗、不太亮、有內容的畫面。需要系統有 ffmpeg / ffprobe（GitHub Actions 的 ubuntu 已內建）。

import { execFile } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
// 先試第 5 秒，不行再試影片長度的幾個比例位置
const PREFERRED_SECOND = 5;
const SAMPLE_AT = [0.25, 0.4, 0.55, 0.7, 0.1];

export async function hasFfmpeg() {
  try {
    await run('ffmpeg', ['-version']);
    await run('ffprobe', ['-version']);
    return true;
  } catch {
    return false;
  }
}

async function grab(video, at, out) {
  // signalstats：YAVG 平均亮度、YLOW / YHIGH 亮度分布（0–255）
  const { stderr } = await run('ffmpeg', [
    '-hide_banner', '-y', '-ss', String(at), '-i', video,
    '-frames:v', '1', '-vf', 'signalstats,metadata=print', '-q:v', '3', out,
  ]);
  const num = (k) => Number(stderr.match(new RegExp(`lavfi\\.signalstats\\.${k}=([\\d.]+)`))?.[1]);
  return { avg: num('YAVG'), low: num('YLOW'), high: num('YHIGH') };
}

/** 成功時把畫面寫到 out 並回傳 true；找不到合適畫面回傳 false */
export async function pickFrame(video, out) {
  const { stdout } = await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]);
  const duration = Number(stdout) || 10;
  const dir = await mkdtemp(path.join(os.tmpdir(), 'frame-'));
  try {
    const times = [
      ...(duration > PREFERRED_SECOND + 0.5 ? [PREFERRED_SECOND] : []),
      ...SAMPLE_AT.map((r) => duration * r),
    ];
    for (const [i, at] of times.entries()) {
      const tmp = path.join(dir, `f${i}.jpg`);
      const { avg, low, high } = await grab(video, at.toFixed(2), tmp);
      if (avg > 25 && avg < 230 && high - low > 60) {
        await run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', tmp, '-vf', "scale='min(1080,iw)':-2", '-q:v', '4', out]);
        return true;
      }
    }
    return false;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

