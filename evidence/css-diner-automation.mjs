import { chromium } from 'playwright';

const evidenceDir = 'C:\\Users\\ibrah\\Documents\\Gemini\\Ibrahim\\DiGihu_httpsdigihubtechsolution.com\\Web & Developer Foundations\\Module 3\\Assignment 3.1\\evidence';

const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
const context = await browser.newContext({ viewport: { width: 1400, height: 1000 } });
const page = await context.newPage();

await page.goto('https://flukeout.github.io/', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => Array.isArray(window.levels) && window.levels.length > 0);

const noteToggle = page.locator('.note-toggle').first();
if (await noteToggle.isVisible().catch(() => false)) {
  await noteToggle.click().catch(() => {});
}

await page.evaluate(() => { if (window.resetProgress) window.resetProgress(); });
await page.waitForTimeout(300);

const total = await page.evaluate(() => window.levels.length);
const selectors = await page.evaluate(() => window.levels.map(l => l.selector));
console.log('total levels:', total);

const input = page.locator('input.input-strobe, input[type="text"]').first();

for (let i = 0; i < total; i++) {
  const sel = selectors[i];
  await page.waitForFunction(idx => window.currentLevel === idx, i, { timeout: 15000 });
  await page.waitForTimeout(1300);
  await input.fill('');
  await input.fill(sel);
  await input.press('Enter');
  try {
    await page.waitForFunction(idx => window.currentLevel >= idx + 1, i, { timeout: 8000 });
  } catch (e) {
    const cur = await page.evaluate(() => window.currentLevel);
    console.log(`LEVEL ${i + 1} FAILED selector=${JSON.stringify(sel)} currentLevel=${cur}`);
    await page.screenshot({ path: evidenceDir + '\\css-diner-FAILED.png', fullPage: true });
    await browser.close();
    process.exit(1);
  }
}

await page.waitForSelector('.winner', { timeout: 10000 });
await page.waitForTimeout(800);

const stats = await page.evaluate(() => ({
  currentLevel: window.currentLevel,
  totalLevels: window.levels.length,
  completedLevelLinks: document.querySelectorAll('.levels a.completed').length,
  winnerText: document.querySelector('.winner')?.textContent.replace(/\s+/g, ' ').trim(),
  progress: JSON.parse(localStorage.getItem('progress') || 'null')
}));

await page.screenshot({ path: evidenceDir + '\\css-diner-completion.png', fullPage: true, animations: 'disabled' });
console.log(JSON.stringify({ completed: stats.currentLevel, total: stats.totalLevels, completedLevelLinks: stats.completedLevelLinks, winnerText: stats.winnerText }, null, 2));

import { writeFileSync } from 'node:fs';
writeFileSync(evidenceDir + '\\css-diner-progress.json', JSON.stringify(stats.progress, null, 2));

await browser.close();
console.log('CSS DINER COMPLETED');
