// One-off: renders public/og.png from the live contribution data. Run: node scripts/og.mjs
import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { tracePath, W, H } from '../src/lib/trace.ts';

const root = new URL('..', import.meta.url);
const { weeks } = JSON.parse(await readFile(new URL('src/data/snapshots/contributions.json', root), 'utf8'));
const font = await readFile(
  new URL('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', root),
);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>
@font-face{font-family:B;font-weight:200 800;src:url(data:font/woff2;base64,${font.toString('base64')})}
body{margin:0;height:630px;background:#121314;color:#eceae6;font-family:B;position:relative}
h1{position:absolute;left:72px;top:56px;margin:0;font-size:210px;font-weight:800;letter-spacing:-.045em;line-height:1}
p{position:absolute;left:80px;top:290px;margin:0;font-size:38px;color:#a3a09a}
svg{position:absolute;left:0;bottom:24px;width:1200px;height:240px}
path{fill:none;stroke:#ff7d73;stroke-width:4;stroke-linejoin:round}
</style><h1>RKV-07</h1><p>Software engineer. AI agents and full-stack tools.</p>
<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="${tracePath(weeks)}"/></svg>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL('public/og.png', root).pathname });
await browser.close();
