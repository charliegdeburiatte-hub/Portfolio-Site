// Safety net: loads the built site at 390px and 1440px and fails on console errors,
// page errors or sideways scrolling. Nothing else.
//
// Usage: npm run build && node scripts/check-basics.mjs [url]
// With no url it serves dist/ itself with `vite preview` and stops it afterwards.
import { chromium } from 'playwright';
import { preview } from 'vite';

const server = process.argv[2] ? null : await preview({ preview: { port: 4174, strictPort: true } });
const url = process.argv[2] || 'http://localhost:4174/';
const browser = await chromium.launch();
let failures = 0;

for (const width of [390, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on('console', (msg) => msg.type() === 'error' && errors.push(`console: ${msg.text()}`));
  page.on('pageerror', (err) => errors.push(`page error: ${err.message}`));
  await page.goto(url, { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 0) errors.push(`sideways scroll: page is ${overflow}px wider than the window`);
  console.log(`${errors.length ? 'FAIL' : 'PASS'}  ${width}px`);
  errors.forEach((e) => console.log(`      ${e}`));
  failures += errors.length;
  await page.close();
}

await browser.close();
if (server) await new Promise((resolve) => server.httpServer.close(resolve));
console.log(failures ? `\n${failures} problem(s) found.` : '\nAll checks passed.');
process.exit(failures ? 1 : 0);
