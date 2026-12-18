#!/usr/bin/env node
/**
 * Deterministic multi-worker headless Chrome renderer for HTML/CSS scenes
 * and transparent subtitle overlays (1080x1920, 30fps).
 *
 * Usage:
 *   node render_html.mjs --page=index.html --start=0 --end=19.98 --out=build/s123.mp4 [--mode=html|overlay] [--fps=30] [--workers=4]
 */
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';

const flags = Object.fromEntries(
  process.argv.slice(2).filter(a => a.startsWith('--')).map(a => {
    const idx = a.indexOf('=');
    return idx === -1 ? [a.slice(2), 'true'] : [a.slice(2, idx), a.slice(idx + 1)];
  })
);

const PAGE = flags.page;
const OUT = flags.out ? path.resolve(flags.out) : null;
const START = Number(flags.start ?? 0);
const END = Number(flags.end ?? 5);
const MODE = flags.mode ?? 'html';
const FPS = Number(flags.fps ?? 30);
const WORKERS = Math.max(1, Number(flags.workers ?? Math.min(6, Math.max(2, Math.floor(os.cpus().length / 2)))));
const W = 1080, H = 1920;
const CHROME = process.env.CHROME ?? 'google-chrome-stable';

if (!PAGE || !OUT) {
  console.error('Usage: node render_html.mjs --page=index.html --start=0 --end=5 --out=out.mp4 [--mode=html|overlay]');
  process.exit(1);
}

const url = `${pathToFileURL(path.resolve(PAGE)).href}?render&mode=${MODE}`;
const tmpBase = fs.existsSync('/dev/shm') ? '/dev/shm' : os.tmpdir();
const work = fs.mkdtempSync(path.join(tmpBase, 'fokar-reels-'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const chromes = [];

process.on('exit', () => {
  chromes.forEach(c => { try { c.kill('SIGKILL'); } catch {} });
  try { fs.rmSync(work, { recursive: true, force: true, maxRetries: 3 }); } catch {}
});

async function openWorker(i) {
  const port = 9400 + Math.floor(Math.random() * 400) + i * 500;
  const chrome = spawn(CHROME, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${path.join(work, 'profile-' + i)}`,
    '--hide-scrollbars',
    '--mute-audio',
    '--force-device-scale-factor=1',
    `--window-size=${W},${H}`,
    '--allow-file-access-from-files',
    'about:blank',
  ], { stdio: 'ignore' });
  chromes.push(chrome);

  let target;
  for (let k = 0; k < 75 && !target; k++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      target = list.find(t => t.type === 'page');
    } catch {
      await sleep(180);
    }
  }
  if (!target) throw new Error(`Chrome worker ${i} failed to open debug port`);

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));

  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', ({ data }) => {
    const m = JSON.parse(data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
  });

  const send = (method, params = {}) => new Promise((res, rej) => {
    const n = ++id;
    pending.set(n, m => m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result));
    ws.send(JSON.stringify({ id: n, method, params }));
  });

  const evaluate = async expr => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? 'JS error');
    return r.result.value;
  };

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  if (MODE === 'overlay') {
    await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  }
  await send('Page.navigate', { url });

  for (let k = 0; k < 100 && !(await evaluate('typeof window.renderFrame === "function"').catch(() => false)); k++) {
    await sleep(100);
  }
  // Wait for fonts & images to settle
  await evaluate(`
    Promise.all([
      document.fonts.ready,
      ...Array.from(document.images).map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; }))
    ])
  `);

  return { send, evaluate, close: () => ws.close() };
}

const t0 = Date.now();
const duration = Math.max(0.1, END - START);
const frames = Math.round(duration * FPS);
const ext = MODE === 'overlay' ? 'png' : 'jpg';

console.log(`[render_html:${MODE}] ${START.toFixed(2)}s -> ${END.toFixed(2)}s (${frames} frames, ${WORKERS} Chrome workers)`);
const workers = await Promise.all(Array.from({ length: WORKERS }, (_, i) => openWorker(i)));

let next = 0, done = 0;
await Promise.all(workers.map(async w => {
  for (let f = next++; f < frames; f = next++) {
    const t = START + f / FPS;
    await w.evaluate(`window.renderFrame(${t.toFixed(4)})`);
    const shotParams = MODE === 'overlay'
      ? { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } }
      : { format: 'jpeg', quality: 85, clip: { x: 0, y: 0, width: W, height: H, scale: 1 } };
    const { data } = await w.send('Page.captureScreenshot', shotParams);
    fs.writeFileSync(path.join(work, `f${String(f).padStart(5, '0')}.${ext}`), Buffer.from(data, 'base64'));
    if (++done % 60 === 0 || done === frames) {
      process.stdout.write(`\r  [${MODE}] frame ${done}/${frames} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
    }
  }
  w.close();
}));

process.stdout.write(`\n  encoding ${path.basename(OUT)}...\n`);
fs.mkdirSync(path.dirname(OUT), { recursive: true });

const ffArgs = MODE === 'overlay'
  ? ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(work, 'f%05d.png'),
     '-c:v', 'png', '-compression_level', '1', '-pix_fmt', 'rgba', OUT]
  : ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(work, 'f%05d.jpg'),
     '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '15', '-pix_fmt', 'yuv420p', OUT];

await new Promise((res, rej) =>
  spawn('ffmpeg', ffArgs, { stdio: ['ignore', 'inherit', 'inherit'] })
    .on('close', c => c === 0 ? res() : rej(new Error(`ffmpeg exited with code ${c}`)))
);

console.log(`✔ ${OUT} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
process.exit(0);
