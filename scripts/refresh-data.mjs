// Refreshes src/data/snapshots from GitHub and Bear Blog.
// Any failure keeps the committed snapshot, so a build never depends on the network.
import { readFile, writeFile } from 'node:fs/promises';

const USER = 'RKV-07';
const BLOG = process.env.BLOG_URL ?? 'https://rkv-07.bearblog.dev';
const API = process.env.GITHUB_GRAPHQL ?? 'https://api.github.com/graphql';
const file = (name) => new URL(`../src/data/snapshots/${name}.json`, import.meta.url);
const get = (url, init = {}) => fetch(url, { ...init, signal: AbortSignal.timeout(15_000) });

async function contributions() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is not set');
  const query = `{user(login:"${USER}"){contributionsCollection{contributionCalendar{
    totalContributions weeks{firstDay contributionDays{contributionCount}}}}}}`;
  const res = await get(API, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
  const cal = (await res.json()).data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal?.weeks?.length) throw new Error('GitHub returned no calendar');
  return {
    total: cal.totalContributions,
    weeks: cal.weeks.map((w) => ({
      start: w.firstDay,
      count: w.contributionDays.reduce((sum, d) => sum + d.contributionCount, 0),
    })),
  };
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(\w+);/g, (m, n) => ENTITIES[n] ?? m)
    .trim();

async function posts() {
  const res = await get(`${BLOG}/blog/`);
  if (!res.ok) throw new Error(`Bear Blog returned ${res.status}`);
  const html = await res.text();
  const list = html.match(/<ul[^>]*blog-posts[^>]*>([\s\S]*?)<\/ul>/)?.[1] ?? '';
  const found = [...list.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].flatMap(([, li]) => {
    const date = li.match(/datetime=["']([^"']+)/)?.[1]?.slice(0, 10);
    const link = li.match(/<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/);
    if (!date || !link) return [];
    const url = new URL(link[1], BLOG);
    return url.protocol === 'https:' ? [{ date, title: decode(link[2]), url: url.href }] : [];
  });
  if (!found.length) throw new Error('no posts found in the blog page');
  return found.slice(0, 5);
}

await Promise.all(
  Object.entries({ contributions, posts }).map(async ([name, load]) => {
    try {
      const next = JSON.stringify(await load(), null, 2) + '\n';
      const prev = await readFile(file(name), 'utf8').catch(() => '');
      if (next !== prev) await writeFile(file(name), next);
      console.log(`${name}: refreshed`);
    } catch (err) {
      console.warn(`${name}: keeping the snapshot (${err.message})`);
    }
  }),
);
