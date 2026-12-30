// Draws the animated README header from the contribution snapshot. Run: npm run readme-art
import { readFile, writeFile } from 'node:fs/promises';
import { tracePath, W, H } from '../src/lib/trace.ts';

const root = new URL('..', import.meta.url);
const { weeks } = JSON.parse(await readFile(new URL('src/data/snapshots/contributions.json', root), 'utf8'));
const font = await readFile(
  new URL('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', root),
);
const d = tracePath(weeks);

const themes = {
  dark: { bg: '#121314', ink: '#eceae6', soft: '#a3a09a', grid: '#202425', signal: '#ff7d73', line: '#2b2e2f' },
  light: { bg: '#faf6f0', ink: '#1d1a18', soft: '#645c56', grid: '#f3dfd8', signal: '#b8283c', line: '#e2d8cc' },
};

for (const [name, c] of Object.entries(themes)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 440" role="img" aria-label="RKV-07, software engineer. A heartbeat trace drawn from a year of GitHub contributions.">
<style>
@font-face{font-family:B;font-weight:200 800;src:url(data:font/woff2;base64,${font.toString('base64')})}
text{font-family:B,system-ui,sans-serif}
.name{font-size:176px;font-weight:800;letter-spacing:-.045em;fill:${c.ink}}
.sub{font-size:31px;fill:${c.soft}}
.beat{fill:none;stroke:${c.signal};stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}
.ghost{opacity:.28}
@media (prefers-reduced-motion:no-preference){
.live{animation:sweep 7s linear infinite}
@keyframes sweep{0%{clip-path:inset(0 100% 0 0);opacity:1}55%{clip-path:inset(0 0 0 0);opacity:1}88%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(0 0 0 0);opacity:0}}
}
</style>
<defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${c.grid}"/></pattern>
<clipPath id="r"><rect width="${W}" height="440" rx="18"/></clipPath></defs>
<g clip-path="url(#r)"><rect width="${W}" height="440" fill="${c.bg}"/>
<rect y="256" width="${W}" height="184" fill="url(#g)"/><path d="M0 256H${W}" stroke="${c.line}"/>
<text class="name" x="42" y="168">RKV-07</text>
<text class="sub" x="50" y="220">I build AI agents and full-stack tools.</text>
<g transform="translate(0 254)"><path class="beat ghost" d="${d}"/>
<g class="live"><rect width="${W}" height="${H}" fill="none"/><path class="beat" d="${d}"/></g></g></g>
<rect x=".5" y=".5" width="${W - 1}" height="439" rx="17.5" fill="none" stroke="${c.line}"/>
</svg>
`;
  await writeFile(new URL(`assets/header-${name}.svg`, root), svg);
}
