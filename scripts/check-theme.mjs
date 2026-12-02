import assert from 'node:assert/strict';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };
const server = createServer((req, res) => {
  let path = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html');
  if (!existsSync(path)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(res);
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;

// Samples every visible text run: its color and the first opaque-ish background behind it.
const sample = () => {
  const lum = ([r, g, b]) => {
    const c = [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const parse = (s) => {
    const n = (s.match(/[\d.]+/g) ?? []).map(Number);
    // color-mix() resolves to color(srgb r g b / a) with 0–1 channels.
    return s.startsWith('color(srgb') ? [n[0] * 255, n[1] * 255, n[2] * 255, n[3] ?? 1] : n;
  };
  const bgOf = (el) => {
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage !== 'none' && n !== document.body && n !== document.documentElement) return null;
      const [r, g, b, a = 1] = parse(cs.backgroundColor);
      if (a >= 0.5) return [r, g, b];
    }
    return parse(getComputedStyle(document.body).backgroundColor);
  };
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.textContent.trim() || !el.checkVisibility?.() || el.closest('svg, [data-mockup], .mockup, script, style')) continue;
    const bg = bgOf(el);
    if (!bg) continue;
    const fg = parse(getComputedStyle(el).color);
    const [l1, l2] = [lum(fg), lum(bg)].sort((a, b) => b - a);
    out.push({ text: walker.currentNode.textContent.trim().slice(0, 40), cls: el.className, ratio: (l1 + 0.05) / (l2 + 0.05) });
  }
  return { body: lum(parse(getComputedStyle(document.body).backgroundColor)), texts: out };
};

const browser = await chromium.launch();
try {
  for (const path of ['/', '/diduny/', '/en/diduny/', '/appcat/', '/legal/', '/about/', '/updates/', '/discover/']) {
    let lightLow = new Set();
    for (const colorScheme of ['light', 'dark']) {
      const page = await browser.newPage({ colorScheme });
      await page.route(/google(tagmanager|-analytics)\.com/, (route) => route.abort());
      await page.goto(base + path);
      const { body, texts } = await page.evaluate(sample);
      if (colorScheme === 'dark') assert.ok(body < 0.05, `${path}: dark scheme must use a dark page background (luminance ${body.toFixed(3)})`);
      else assert.ok(body > 0.7, `${path}: light scheme must keep the light page background`);
      // Light mode is the existing design baseline; dark mode must not add unreadable text.
      const low = texts.filter((t) => t.ratio < 3);
      if (colorScheme === 'light') lightLow = new Set(low.map((t) => t.cls + t.text));
      else assert.deepEqual(low.filter((t) => !lightLow.has(t.cls + t.text)), [], `${path} (dark): text below 3:1 contrast`);
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
console.log('Theme: light and dark schemes render with readable text on key pages.');
