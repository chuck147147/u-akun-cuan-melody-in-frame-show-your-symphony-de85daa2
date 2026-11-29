import { chromium } from '/home/hatch/workspace/tools/playwright-lab/node_modules/playwright/index.mjs';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const output = new URL('./entry.png', import.meta.url);
const browser = await chromium.launch({
  executablePath: '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome',
  args: ['--no-sandbox'],
});
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
  await page.goto(new URL('./melody.html', import.meta.url).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(output), type: 'png', fullPage: false });
} finally {
  await browser.close();
}
const png = await readFile(output);
if (!png.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) throw new Error('Invalid PNG signature');
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
const { size } = await stat(output);
console.log(`PNG dimensions: ${width}x${height}`);
console.log(`PNG size: ${size} bytes (limit: 1,048,576)`);
if (width !== 1024 || height !== 1024 || size > 1_048_576) throw new Error('PNG exceeds entry constraints');
