// Regenerates docs/screenshots/ from the generator page, with made-up answers: npm run screenshots
import {spawn} from 'node:child_process';
import {chromium} from '@playwright/test';

const PORT = 8792;
const server = spawn(process.execPath, ['tests/server.mjs'], {env: {...process.env, PORT: String(PORT)}, stdio: 'ignore'});
await new Promise(r => setTimeout(r, 500));
const browser = await chromium.launch();
const answers = {
  org: {he: 'חברת הדוגמה בע"מ', en: 'Example Company Ltd'},
  site: 'example.co.il',
  name: {he: 'ישראלה ישראלי', en: 'Israela Israeli'},
  phone: '03-123-4567',
  email: 'access@example.co.il',
  address: {he: 'רחוב הדוגמה 1, תל אביב', en: '1 Example St, Tel Aviv'},
  auditDate: '2026-12-01',
  exceptions: {
    he: 'מפת הסניפים אינה פועלת במקלדת. רשימת הכתובות מופיעה מתחת למפה.',
    en: 'The branch map does not work with the keyboard. The addresses are listed below it.',
  },
  updated: '2026-12-29',
};
// at: what to scroll to the top of the picture, or 'end' for the end of the page, where the credit is.
const shots = [
  {name: 'form-light', width: 1200, height: 800, scheme: 'light', path: '/', at: '[data-field="langs"]'},
  {name: 'form-dark-he', width: 1200, height: 800, scheme: 'dark', path: '/he/', at: '[data-field="langs"]'},
  {name: 'publish-light', width: 1200, height: 800, scheme: 'light', path: '/', at: 'end'},
  {name: 'mobile-he', width: 390, height: 780, scheme: 'light', path: '/he/', at: 'end'},
];
try {
  for (const shot of shots) {
    const context = await browser.newContext({viewport: {width: shot.width, height: shot.height}, colorScheme: shot.scheme, reducedMotion: 'reduce', deviceScaleFactor: 2});
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${PORT}${shot.path}`);
    await page.evaluate(data => { document.querySelector('.meliora-statement').__melioraStatement.set(data); }, answers);
    if (shot.at === 'end') await page.locator('.ms-credit').evaluate(e => window.scrollTo(0, e.getBoundingClientRect().bottom + window.scrollY - innerHeight + 16));
    else await page.locator(shot.at).evaluate(e => window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 16));
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await page.screenshot({path: `docs/screenshots/${shot.name}.png`});
    await context.close();
  }
} finally {
  await browser.close();
  server.kill();
}
