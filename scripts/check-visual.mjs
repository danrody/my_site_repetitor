import { existsSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const url = process.env.URL || 'http://localhost:5173/';
const outDir = '/tmp/repet-web-shots';

if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--no-sandbox'],
});

const viewports = [
  { name: 'desktop', width: 1440, height: 980, isMobile: false },
  { name: 'mobile', width: 390, height: 920, isMobile: true },
];

const results = [];

for (const viewport of viewports) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    isMobile: viewport.isMobile,
  });

  const browserIssues = [];
  page.on('console', (message) => {
    if (message.type() === 'error') {
      browserIssues.push(message.text());
    }
  });
  page.on('pageerror', (error) => browserIssues.push(error.message));

  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1400);

  const shotPath = `${outDir}/${viewport.name}.png`;
  await page.screenshot({ path: shotPath, fullPage: false });

  const report = await page.evaluate(() => {
    const canvas = document.querySelector('#math-scene');
    const canvasRect = canvas.getBoundingClientRect();
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    let litSamples = 0;

    if (gl) {
      const pixel = new Uint8Array(4);
      const width = gl.drawingBufferWidth;
      const height = gl.drawingBufferHeight;
      for (let x = 1; x < 10; x += 1) {
        for (let y = 1; y < 10; y += 1) {
          gl.readPixels(
            Math.floor((width * x) / 10),
            Math.floor((height * y) / 10),
            1,
            1,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            pixel,
          );
          if (pixel[0] + pixel[1] + pixel[2] + pixel[3] > 0) {
            litSamples += 1;
          }
        }
      }
    }

    const overflow = [...document.querySelectorAll('body *')]
      .filter((element) => {
        const style = window.getComputedStyle(element);
        if (style.display === 'none' || style.visibility === 'hidden') return false;
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return false;
        return rect.left < -2 || rect.right > window.innerWidth + 2;
      })
      .slice(0, 8)
      .map((element) => ({
        tag: element.tagName.toLowerCase(),
        className: element.className,
        text: element.textContent.trim().slice(0, 52),
        left: Math.round(element.getBoundingClientRect().left),
        right: Math.round(element.getBoundingClientRect().right),
      }));

    return {
      title: document.querySelector('h1')?.textContent.trim(),
      contactLinks: document.querySelectorAll('a[href^="https://t.me"], a[href^="https://max.ru"], a[href^="tel:"]').length,
      canvasVisible:
        canvasRect.width >= (window.visualViewport?.width || window.innerWidth) &&
        canvasRect.height >= (window.visualViewport?.height || window.innerHeight),
      canvasLitSamples: litSamples,
      overflow,
    };
  });

  results.push({ viewport: viewport.name, screenshot: shotPath, browserIssues, ...report });
  await page.close();
}

await browser.close();

const failures = results.flatMap((result) => {
  const issues = [];
  if (result.browserIssues.length) issues.push(`${result.viewport}: browser errors`);
  if (!result.canvasVisible) issues.push(`${result.viewport}: canvas is not full viewport`);
  if (result.canvasLitSamples < 2) issues.push(`${result.viewport}: canvas appears blank`);
  if (result.contactLinks < 8) issues.push(`${result.viewport}: missing repeated contact links`);
  if (result.overflow.length) issues.push(`${result.viewport}: horizontal overflow`);
  return issues;
});

console.log(JSON.stringify(results, null, 2));

if (failures.length) {
  console.error(`Visual check failed:\n${failures.join('\n')}`);
  process.exit(1);
}
