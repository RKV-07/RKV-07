import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const watch = (page: Page) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  return errors;
};

for (const width of [320, 375, 768, 1280]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`layout ${width} ${colorScheme}`, async ({ page }) => {
      const errors = watch(page);
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 900 });
      await page.goto('');
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const nav = await page.locator('.nav').evaluate((n) => n.scrollWidth <= n.clientWidth);
      expect(nav).toBe(true);
      await page.screenshot({ path: `test-results/shots/${width}-${colorScheme}.png`, fullPage: true });
      const axe = await new AxeBuilder({ page }).analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

test('trace responds to pointer and keyboard', async ({ page }) => {
  await page.goto('');
  const out = page.locator('.signal output');
  const last = await out.textContent();
  await page.getByLabel('Browse GitHub contributions by week').focus();
  await page.keyboard.press('ArrowLeft');
  await expect(out).not.toHaveText(last!);
  const box = (await page.locator('.paper').boundingBox())!;
  await page.mouse.move(box.x + 2, box.y + 40);
  const first = await out.textContent();
  await page.mouse.click(box.x + 2, box.y + 40);
  await expect(out).toHaveText(first!);
  await page.mouse.move(box.x + box.width - 2, box.y + 40);
  await expect(out).toHaveText(last!);
});

test('command palette', async ({ page }) => {
  await page.goto('');
  const dialog = page.getByRole('dialog');
  await page.keyboard.press('Control+k');
  await expect(dialog).toBeVisible();
  const axe = await new AxeBuilder({ page }).include('.palette').analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.type('shaadi');
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/#shaadi-seating$/);
  await page.getByRole('button', { name: 'Search and commands' }).click();
  await page.keyboard.type('zzzz');
  await expect(dialog.getByRole('status')).toContainText('Nothing matches');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await page.keyboard.press('Control+k');
  await page.keyboard.type('theme');
  await page.keyboard.press('Enter');
  const theme = await page.locator('html').getAttribute('data-theme');
  expect(theme).toBe('dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('collateral demo', async ({ page }) => {
  await page.goto('');
  const demo = page.locator('.collateral');
  await demo.getByRole('slider').focus();
  await page.keyboard.press('End');
  await expect(demo.locator('[data-status]')).toHaveText('High Risk');
  await expect(demo.locator('.verdict')).toContainText('Margin call');
  await page.keyboard.press('Home');
  await expect(demo.locator('[data-status]')).toHaveText('Safe');
});

test('seating demo', async ({ page }) => {
  await page.goto('');
  const demo = page.locator('.seating');
  await demo.getByRole('button', { name: 'Family of 3 arrives' }).click();
  await expect(demo.locator('.verdict')).toContainText('3 guests moved');
  await expect(demo.getByRole('button', { name: 'One uncle arrives' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(demo.getByText('Late uncle')).toBeVisible();
  await demo.screenshot({ path: 'test-results/shots/seating.png' });
  await page.keyboard.press('Enter');
  await expect(demo.getByText('Late uncle')).toHaveCount(0);
});

test('easysort demo', async ({ page }) => {
  await page.goto('');
  const demo = page.locator('.easysort');
  await demo.getByRole('button', { name: 'Preview' }).click();
  await expect(demo.locator('pre')).toContainText('nothing has moved');
  await demo.getByRole('button', { name: 'Sort it' }).click();
  await expect(demo.locator('pre')).toContainText('7 files moved into 5 folders');
  await page.keyboard.press('Enter');
  await expect(demo.locator('pre')).toContainText('put back');
});

test('works without JavaScript', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await ctx.newPage();
  await page.goto('');
  await expect(page.getByRole('heading', { name: 'Shaadi Seating' })).toBeVisible();
  await expect(page.locator('.seating .table')).toHaveCount(4);
  await expect(page.locator('.actions').first()).toBeHidden();
  await page.locator('#collateral summary').click();
  await expect(page.locator('#collateral details li').first()).toBeVisible();
  await ctx.close();
});

test('section links point at real sections', async ({ page }) => {
  await page.goto('');
  const missing = await page.evaluate(() =>
    [...document.querySelectorAll('[href^="#"], [data-href^="#"]')]
      .map((e) => e.getAttribute('href') ?? e.getAttribute('data-href')!)
      .filter((h) => !document.querySelector(h)));
  expect(missing).toEqual([]);
});
