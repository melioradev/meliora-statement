// Browser tests for Meliora Statement. Every page is served with a strict CSP; CSP violations and page errors fail the test.
const {test, expect} = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const S = require('../src/meliora-statement.js');

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'";
// Made-up answers.
const FULL = {
  langs: ['he', 'en'],
  org: {he: 'חברת הדוגמה בע"מ', en: 'Example Company Ltd'},
  site: 'example.co.il',
  name: {he: 'ישראלה ישראלי', en: 'Israela Israeli'},
  phone: '03-123-4567', email: 'access@example.co.il',
  address: {he: 'רחוב הדוגמה 1, תל אביב', en: '1 Example St, Tel Aviv'},
  exceptions: {he: 'מפת הסניפים אינה פועלת במקלדת. רשימת הכתובות מופיעה מתחת למפה.', en: 'The branch map does not work with the keyboard. The addresses are listed below it.'},
  auditDate: '2026-10-01', updated: '2026-11-15', menu: true,
};
const gen = page => page.locator('.meliora-statement');
const preview = page => page.getByRole('region', {name: /Statement preview|תצוגה מקדימה של ההצהרה/});
// Sets answers through the generator's API (window.MelioraStatement.mount() returns the same object).
const fill = (page, data) => page.evaluate(d => { document.querySelector('.meliora-statement').__melioraStatement.set(d); }, data);

async function axe(page) {
  const result = await new AxeBuilder({page}).withTags(TAGS).analyze();
  expect(result.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`)).toEqual([]);
}

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', e => window.__csp.push(`${e.violatedDirective} ${e.blockedURI} ${e.target && e.target.nodeName}`));
  });
  page.__errors = [];
  page.on('pageerror', error => page.__errors.push(String(error)));
});
// WebKit reports a style-src-attr violation for every <select> under a strict CSP, even one written in plain HTML with no
// script on the page (Chromium and Firefox don't). The "Standard" field is a <select>.
const webkitSelect = (browserName, report) => browserName === 'webkit' && report === 'style-src-attr inline SELECT';
test.afterEach(async ({page, browserName}) => {
  expect(page.__errors).toEqual([]);
  const csp = await page.evaluate(() => window.__csp || []).catch(() => []);
  expect(csp.filter(report => !webkitSelect(browserName, report))).toEqual([]);
});

/* ---------- the statement engine (no browser) ---------- */

test.describe('engine', () => {
  test.skip(({browserName}) => browserName !== 'chromium', 'Node only: run once');

  test('escapes everything the user types, in both languages and in the full page', () => {
    const evil = '<script>alert(1)</script>"\'&';
    const data = {...FULL, org: {he: evil, en: evil}, name: {he: evil, en: evil}, address: {he: evil, en: evil},
      auditor: {he: evil, en: evil}, more: {he: evil, en: evil}, exceptions: {he: evil, en: evil}, site: 'javascript:alert(1)'};
    for (const lang of ['he', 'en']) {
      for (const html of [S.render(data, lang), S.page(data, lang)]) {
        expect(html).not.toContain('<script');
        expect(html).not.toContain('javascript:');
        expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;&quot;\'&amp;');
      }
    }
    expect(S.validate(data).map(e => e.field)).toContain('site');
  });

  test('renders the statement with dates, links and lists in each language', () => {
    const en = S.render({...FULL, checks: ['automated', 'keyboard', 'screenReader'], auditor: {en: 'Acme Access'}}, 'en');
    expect(en).toContain('<h1>Accessibility statement</h1>');
    expect(en).toContain('Last updated: 15 November 2026');
    expect(en).toContain('<a href="https://example.co.il/" dir="ltr">example.co.il</a>');
    expect(en).toContain('Conformance status: partially conforms.');
    expect(en).toContain('checked with automated testing, keyboard-only use and screen readers.');
    expect(en).toContain('audit was done on 1 October 2026 by Acme Access.');
    expect(en).toContain('<a href="mailto:access@example.co.il?subject=Accessibility"><span dir="ltr">access@example.co.il</span></a>');
    expect(en).toContain('<a href="tel:031234567"><span dir="ltr">03-123-4567</span></a>');
    expect(en).toContain('<li>The branch map does not work with the keyboard. The addresses are listed below it.</li>');
    expect(en).toContain('<caption>Accessibility menu keyboard shortcuts</caption>');
    const he = S.render({...FULL, checks: ['automated', 'keyboard', 'screenReader']}, 'he');
    expect(he).toContain('<h1>הצהרת נגישות</h1>');
    expect(he).toContain('עודכן לאחרונה: 15 בנובמבר 2026');
    expect(he).toContain('האתר נבדק בבדיקות אוטומטיות, בשימוש במקלדת בלבד ובקוראי מסך.');
    expect(he).toContain('מצב ההתאמה: האתר עומד בדרישות התקן באופן חלקי.');
    // "Checked" (נבדק) and "no audit yet" (ביקורת) are different words, or the two sentences contradict each other.
    expect(S.render({...FULL, auditDate: ''}, 'he')).toContain('האתר נבדק בבדיקות אוטומטיות ובשימוש במקלדת בלבד. טרם נערכה באתר ביקורת נגישות.');
    expect(he).toContain('?subject=%D7%A0%D7%92%D7%99%D7%A9%D7%95%D7%AA');
  });

  test('an empty name falls back to the other language, marked with its language', () => {
    const he = S.render({...FULL, name: {he: '', en: 'Israela Israeli'}}, 'he');
    expect(he).toContain('<strong>שם:</strong> <span lang="en" dir="ltr">Israela Israeli</span>');
    expect(S.validate({...FULL, name: {he: '', en: 'Israela Israeli'}})).toEqual([]);
  });

  test('validation: required fields, formats, and exceptions unless the site fully conforms', () => {
    expect(S.validate({}).map(e => `${e.field}:${e.code}`)).toEqual(
      ['org:required', 'name:required', 'phone:required', 'email:required', 'exceptions.he:required', 'exceptions.en:required']);
    expect(S.validate({...FULL, status: 'full', exceptions: {he: '', en: ''}})).toEqual([]);
    expect(S.validate({...FULL, email: 'nope', phone: '12', site: 'not a site', replyDays: '0', auditDate: '2026-13-45', updated: ''})
      .map(e => `${e.field}:${e.code}`)).toEqual(['site:url', 'phone:phone', 'email:email', 'replyDays:number', 'auditDate:date', 'updated:required']);
    expect(S.validate({...FULL, langs: []}).map(e => e.field)).toEqual(['langs']);
    expect(S.validate({...FULL, exceptions: {he: 'x', en: ''}}, 'he')).toEqual([]);
    expect(S.validate({...FULL, exceptions: {he: 'x', en: ''}}, 'en').map(e => e.field)).toEqual(['exceptions.en']);
  });

  test('dates must exist, star numbers are phone numbers, and an email cannot add to its mailto: link', () => {
    for (const day of ['2026-02-30', '2026-04-31', '2027-02-29']) expect(S.validate({...FULL, auditDate: day}).map(e => `${e.field}:${e.code}`), day).toEqual(['auditDate:date']);
    expect(S.validate({...FULL, auditDate: '2028-02-29'})).toEqual([]);
    expect(S.formatDate('2026-02-30', 'en')).toBe(null);
    expect(S.validate({...FULL, phone: '*1234'})).toEqual([]);
    expect(S.render({...FULL, phone: '*1234'}, 'he')).toContain('<a href="tel:*1234"><span dir="ltr">*1234</span></a>');
    expect(S.validate({...FULL, phone: '*12'}).map(e => e.field)).toEqual(['phone']);
    expect(S.render({...FULL, email: 'a&cc=b%41@example.com'}, 'en')).toContain('href="mailto:a%26cc%3Db%2541@example.com?subject=Accessibility"');
  });

  test('text only in the other script gets its own direction; mixed text is left alone', () => {
    const he = S.render({...FULL, org: {he: 'Example Ltd.'}, address: {he: '30 Example St, Haifa'}, more: {he: 'קוד HTML תקין'}}, 'he');
    expect(he).toContain('<p><span dir="ltr">Example Ltd.</span> רואה');
    expect(he).toContain('<span dir="ltr">30 Example St, Haifa</span>');
    expect(he).toContain('<li>קוד HTML תקין</li>');
    expect(S.render({...FULL, address: {en: 'רחוב הדוגמה 1'}}, 'en')).toContain('<span dir="rtl">רחוב הדוגמה 1</span>');
  });

  test('unknown settings fall back to the defaults, and an unknown language is an error', () => {
    expect(S.normalize({standard: 'constructor', status: 'toString', langs: ['fr']})).toMatchObject({standard: 'wcag21', status: 'partial', langs: []});
    for (const make of [S.render, S.page]) for (const lang of ['fr', 'constructor']) expect(() => make(FULL, lang)).toThrow(RangeError);
  });

  test('the full page has the language, direction, title and the legal-review comment, and no styles or scripts', () => {
    const html = S.page(FULL, 'he');
    expect(html.startsWith('<!doctype html>\n<!-- Hebrew accessibility statement made with Meliora Statement')).toBe(true);
    expect(html).toContain('has not been reviewed by legal counsel');
    expect(html).toContain('<html lang="he" dir="rtl">');
    expect(html).toContain('<title>הצהרת נגישות — חברת הדוגמה בע&quot;מ</title>');
    expect(html).not.toMatch(/<style|<script|\sstyle=|\son\w+=/i);
    expect(S.render(FULL, 'en', {comment: false})).not.toContain('<!--');
  });

  test('as a package: require, import with names, and the global that a bundled form needs', async () => {
    const {render, page} = await import('../src/meliora-statement.js');
    expect([render, page]).toEqual([S.render, S.page]);
    // A bundler gives the file a module object in a page; meliora-statement-ui.js still looks for the global.
    const source = require('node:fs').readFileSync(require.resolve('../src/meliora-statement.js'), 'utf8');
    const bundled = {exports: {}};
    const root = {};
    new Function('module', 'document', 'globalThis', source)(bundled, {}, root);
    expect(root.MelioraStatement).toBe(bundled.exports);
    expect(typeof root.MelioraStatement.render).toBe('function');
    expect(globalThis.MelioraStatement).toBeUndefined();
  });

  test('the credit line is off by default', () => {
    expect(S.defaults().credit).toBe(false);
    expect(S.render(FULL, 'en')).not.toContain('<small>');
    expect(S.render({...FULL, credit: true}, 'en')).toContain('made with <a href="https://github.com/melioradev/meliora-statement">Meliora Statement</a> by <a href="https://melioranovotech.com">Meliora</a>.');
    expect(S.render({...FULL, credit: true}, 'he')).toContain('של <a href="https://melioranovotech.com" lang="en" dir="ltr">Meliora</a>.');
  });
});

/* ---------- axe ---------- */

for (const lang of ['en', 'he']) {
  for (const scheme of ['light', 'dark']) {
    test(`axe: no WCAG 2.1 AA violations (${lang}, ${scheme})`, async ({page}) => {
      await page.emulateMedia({colorScheme: scheme});
      await page.goto(lang === 'he' ? '/he/' : '/');
      await expect(preview(page)).toBeVisible();
      await axe(page);
      // With errors showing, the menu section, and the HTML open.
      await page.locator('[data-action="copy"]').click();
      await expect(page.locator('.ms-error:not([hidden])').first()).toBeVisible();
      await fill(page, {menu: true, credit: true});
      await page.locator('.ms-code summary').click();
      await axe(page);
    });
  }
}

test('axe: embedded in a page with only a light theme, for a visitor who uses a dark one', async ({page}) => {
  await page.emulateMedia({colorScheme: 'dark'});
  await page.goto('/tests/fixtures/config.html');
  await expect(preview(page)).toBeVisible();
  await axe(page);
});

test('axe: the downloaded page in each language', async ({page}) => {
  for (const lang of ['he', 'en']) {
    await page.route('**/downloaded.html', route => route.fulfill({contentType: 'text/html; charset=utf-8', headers: {'Content-Security-Policy': CSP}, body: S.page(FULL, lang)}));
    await page.goto('/downloaded.html');
    expect(await page.evaluate(() => [document.documentElement.lang, document.dir])).toEqual([lang, lang === 'he' ? 'rtl' : 'ltr']);
    await axe(page);
    await page.unroute('**/downloaded.html');
  }
});

/* ---------- live preview and output ---------- */

test('the preview follows the form as you type, with placeholders marked until filled', async ({page}) => {
  await page.goto('/');
  await expect(preview(page).locator('mark').first()).toHaveText('[organization name]');
  await page.getByRole('textbox', {name: 'In English'}).first().fill('Acme <Ltd>');
  await expect(preview(page)).toContainText('Acme <Ltd> believes everyone');
  expect(await preview(page).locator('script').count()).toBe(0);
  await page.getByLabel('Phone').fill('03-123-4567');
  await expect(preview(page).getByRole('link', {name: '03-123-4567'})).toHaveAttribute('href', 'tel:031234567');
  await page.getByRole('radio', {name: 'Fully conforms'}).check();
  await expect(preview(page)).toContainText('Conformance status: fully conforms.');
  await expect(preview(page).getByRole('heading', {name: 'Known limitations'})).toHaveCount(0);
  // Headings inside the preview sit below the page's own.
  expect(await preview(page).locator('h3, h4').count()).toBeGreaterThan(3);
  expect(await preview(page).locator('h1, h2').count()).toBe(0);
});

test('download: a complete page per language, named after the language', async ({page}) => {
  await page.goto('/he/');
  await fill(page, FULL);
  for (const [radio, lang] of [['עברית', 'he'], ['אנגלית', 'en']]) {
    await page.getByRole('radio', {name: radio, exact: true}).check();
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('[data-action="download"]').click()]);
    expect(download.suggestedFilename()).toBe(`accessibility-statement-${lang}.html`);
    const body = require('node:fs').readFileSync(await download.path(), 'utf8');
    expect(body).toBe(S.page(FULL, lang));
    await expect(page.getByRole('status')).toHaveText(`הקובץ accessibility-statement-${lang}.html הורד.`);
  }
});

test('copy: the HTML of the previewed language goes to the clipboard', async ({page, context, browserName}) => {
  test.skip(browserName !== 'chromium', 'Reading the clipboard needs Chromium permissions');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await fill(page, FULL);
  await page.getByRole('button', {name: 'Copy the English HTML'}).click();
  await expect(page.getByRole('status')).toHaveText('The English HTML was copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(S.render(FULL, 'en'));
  await page.getByRole('radio', {name: 'Hebrew'}).check();
  await page.getByRole('button', {name: 'Copy the Hebrew HTML'}).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(S.render(FULL, 'he'));
});

test('copy without clipboard access: the HTML is shown and selected', async ({page}) => {
  await page.addInitScript(() => { Object.defineProperty(navigator, 'clipboard', {value: {writeText: () => Promise.reject(new Error('denied'))}}); });
  await page.goto('/');
  await fill(page, FULL);
  await page.getByRole('button', {name: 'Copy the English HTML'}).click();
  await expect(page.getByRole('status')).toHaveText('The HTML is selected: press Ctrl+C (⌘C on a Mac) to copy it.');
  await expect(page.locator('.ms-code')).toHaveAttribute('open', '');
  await expect(page.getByLabel('English statement HTML')).toBeFocused();
  expect(await page.evaluate(() => getSelection().toString().trim())).toBe(S.render(FULL, 'en').trim());
});

/* ---------- validation ---------- */

test('errors: in text next to the field, linked to it, focus on the first; they clear as you fix them', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button', {name: 'Download the English page'}).click();
  await expect(page.getByRole('status')).toHaveText('Fix 5 fields before you copy or download the statement.');
  const org = page.locator('input[name="org.en"]');
  await expect(org).toBeFocused();
  await expect(org).toHaveAttribute('aria-invalid', 'true');
  await expect(org).toHaveAccessibleDescription(/Enter the organization name in at least one language\./);
  const email = page.getByLabel('Email');
  await expect(email).toHaveAccessibleDescription('Fill in this field.');
  await email.fill('not-an-email');
  await expect(email).toHaveAccessibleDescription('Enter an email address, such as access@example.co.il.');
  await email.fill('access@example.co.il');
  await expect(email).not.toHaveAttribute('aria-invalid');
  // A Hebrew-only organization name is enough for both statements.
  await page.locator('input[name="org.he"]').fill('חברה בע"מ');
  await expect(org).not.toHaveAttribute('aria-invalid');
  await expect(page.locator('textarea[name="exceptions.en"]')).toHaveAccessibleDescription(/List at least one part that is not accessible/);
  // Hebrew errors were never asked for: the Hebrew exceptions field stays quiet.
  await expect(page.locator('textarea[name="exceptions.he"]')).not.toHaveAttribute('aria-invalid');
});

test('errors in Hebrew, focus on the Hebrew field first', async ({page}) => {
  await page.goto('/he/');
  await page.locator('[data-action="copy"]').click();
  await expect(page.getByRole('status')).toHaveText('יש לתקן 5 שדות לפני העתקה או הורדה של ההצהרה.');
  await expect(page.locator('input[name="org.he"]')).toBeFocused();
  await expect(page.locator('input[name="org.he"]')).toHaveAccessibleDescription(/יש להזין את שם הארגון לפחות בשפה אחת\./);
});

test('a half-typed audit date is an error, not “no audit yet”', async ({page, browserName}) => {
  test.skip(browserName === 'webkit', 'The date field of Playwright’s WebKit is a plain text field');
  await page.goto('/');
  await fill(page, {...FULL, auditDate: ''});
  const date = page.getByLabel('Date of the last accessibility audit');
  await date.focus();
  await page.keyboard.type('10');
  await page.getByRole('button', {name: 'Copy the English HTML'}).click();
  await expect(page.getByRole('status')).toHaveText('Fix 1 field before you copy or download the statement.');
  await expect(date).toBeFocused();
  await expect(date).toHaveAccessibleDescription(/Enter a full date\./);
  await date.fill('2026-10-01');
  await expect(date).not.toHaveAttribute('aria-invalid');
});

/* ---------- keyboard ---------- */

test('keyboard: skip link first, then the whole generator in order, and copy / download with the keyboard', async ({page, browserName}) => {
  test.skip(browserName === 'webkit', 'WebKit skips links on Tab by default (a macOS setting)');
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', {name: 'Skip to main content'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  // Tab forward through everything; the order must follow the form, then the output, then the credit.
  const seen = [];
  for (let i = 0; i < 150; i++) {
    await page.keyboard.press('Tab');
    const name = await page.evaluate(() => {
      const e = document.activeElement;
      return e === document.body ? 'body' : (e.name || e.getAttribute('aria-label') || e.textContent.trim().slice(0, 40));
    });
    seen.push(name);
    if (name === 'MIT with visible attribution') break;
  }
  const at = name => seen.indexOf(name);
  expect(at('langs')).toBeGreaterThanOrEqual(0);
  expect(at('org.en')).toBeLessThan(at('org.he'));
  expect(at('org.he')).toBeLessThan(at('site'));
  expect(at('exceptions.he')).toBeLessThan(at('updated'));
  expect(at('Statement preview')).toBeGreaterThan(at('updated'));
  expect(at('Copy the English HTML')).toBeGreaterThan(at('Statement preview'));
  expect(at('Download the English page')).toBe(at('Copy the English HTML') + 1);
  expect(at('Meliora')).toBeGreaterThan(at('Download the English page'));
  expect(seen.at(-1)).toBe('MIT with visible attribution');

  // Fill in by keyboard and download with Enter.
  await fill(page, FULL);
  await page.getByRole('button', {name: 'Download the English page'}).focus();
  const [download] = await Promise.all([page.waitForEvent('download'), page.keyboard.press('Enter')]);
  expect(download.suggestedFilename()).toBe('accessibility-statement-en.html');
  // Arrow keys switch the preview language.
  await page.getByRole('radio', {name: 'English'}).focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('radio', {name: 'Hebrew'})).toBeChecked();
  await expect(preview(page)).toHaveAttribute('lang', 'he');
});

test('keyboard: checkboxes toggle with Space and the status radios move with the arrows', async ({page}) => {
  await page.goto('/');
  const menu = page.getByRole('checkbox', {name: /Meliora Accessibility menu/});
  await menu.focus();
  await page.keyboard.press('Space');
  await expect(menu).toBeChecked();
  await expect(preview(page).getByRole('heading', {name: 'Accessibility menu'})).toBeVisible();
  await page.getByRole('radio', {name: 'Partially conforms'}).focus();
  await page.keyboard.press('ArrowUp');
  await expect(page.getByRole('radio', {name: 'Fully conforms'})).toBeChecked();
});

/* ---------- right to left ---------- */

test('RTL: the Hebrew page, its fields and the preview have the right language and direction', async ({page}) => {
  await page.goto('/he/');
  expect(await page.evaluate(() => [document.documentElement.lang, document.dir])).toEqual(['he', 'rtl']);
  await expect(gen(page)).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('input[name="org.he"]')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('input[name="org.he"]')).toHaveAttribute('lang', 'he');
  await expect(page.locator('input[name="org.en"]')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('input[name="org.en"]')).toHaveAttribute('lang', 'en');
  for (const name of ['email', 'phone', 'site']) await expect(page.locator(`input[name="${name}"]`)).toHaveAttribute('dir', 'ltr');
  await expect(preview(page)).toHaveAttribute('dir', 'rtl');
  await expect(preview(page)).toHaveAttribute('lang', 'he');
  // The form is on the right, the output on the left.
  const form = await page.locator('.ms-form').boundingBox();
  const output = await page.locator('.ms-output').boundingBox();
  expect(form.x).toBeGreaterThan(output.x);
  // Text in the preview starts at the right edge.
  expect(await preview(page).locator('p').first().evaluate(p => getComputedStyle(p).direction)).toBe('rtl');
  await page.getByRole('radio', {name: 'אנגלית'}).check();
  await expect(preview(page)).toHaveAttribute('dir', 'ltr');
  await expect(preview(page)).toHaveAttribute('lang', 'en');
  await expect(preview(page).getByRole('heading', {level: 3})).toHaveText('Accessibility statement');
});

test('RTL: on the English page, the Hebrew fields are still right to left', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('textarea[name="exceptions.he"]')).toHaveAttribute('dir', 'rtl');
  await page.locator('textarea[name="exceptions.he"]').fill('טופס');
  expect(await page.locator('textarea[name="exceptions.he"]').evaluate(e => getComputedStyle(e).textAlign)).toBe('right');
  const form = await page.locator('.ms-form').boundingBox();
  const output = await page.locator('.ms-output').boundingBox();
  expect(form.x).toBeLessThan(output.x);
});

/* ---------- languages, saving, config ---------- */

test('statement languages: one language hides the other’s fields; none hides the output', async ({page}) => {
  await page.goto('/');
  await page.getByRole('checkbox', {name: 'Hebrew'}).uncheck();
  await expect(page.locator('input[name="org.he"]')).toBeHidden();
  await expect(page.getByRole('group', {name: 'Preview language'})).toBeHidden();
  await expect(preview(page)).toHaveAttribute('lang', 'en');
  await page.getByRole('checkbox', {name: 'English'}).uncheck();
  await expect(preview(page)).toBeHidden();
  await expect(page.getByText('Choose at least one statement language to see the preview.')).toBeVisible();
  await page.getByRole('checkbox', {name: 'Hebrew'}).check();
  await expect(preview(page)).toHaveAttribute('lang', 'he');
  await expect(page.getByRole('button', {name: 'Copy the Hebrew HTML'})).toBeVisible();
});

test('answers are saved in this browser and come back; Start over clears them after confirming', async ({page}) => {
  await page.goto('/');
  await page.locator('input[name="org.en"]').fill('Saved Ltd');
  await page.getByLabel('Email').fill('saved@example.com');
  await page.reload();
  await expect(page.locator('input[name="org.en"]')).toHaveValue('Saved Ltd');
  await expect(page.getByLabel('Email')).toHaveValue('saved@example.com');
  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('button', {name: 'Start over'}).click();
  await expect(page.locator('input[name="org.en"]')).toHaveValue('Saved Ltd');
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', {name: 'Start over'}).click();
  await expect(page.locator('input[name="org.en"]')).toHaveValue('');
  await expect(page.getByRole('status')).toHaveText('The form was cleared.');
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  await page.reload();
  await expect(page.getByLabel('Email')).toHaveValue('');
});

test('storage blocked: the generator still works, without errors', async ({page}) => {
  await page.addInitScript(() => { Object.defineProperty(window, 'localStorage', {get() { throw new Error('blocked'); }}); });
  await page.goto('/');
  await page.locator('input[name="org.en"]').fill('No Storage Ltd');
  await expect(preview(page)).toContainText('No Storage Ltd believes');
});

test('window.MelioraStatementConfig: mount point, language, defaults, no storage, file name', async ({page}) => {
  await page.goto('/tests/fixtures/config.html');
  await expect(page.locator('.generator')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('input[name="org.he"]')).toHaveValue('חברה לדוגמה בע"מ');
  await expect(page.locator('input[name="org.en"]')).toBeHidden();
  await expect(page.getByRole('radio', {name: 'עומד בדרישות התקן', exact: true})).toBeChecked();
  await expect(page.locator('.ms-saved')).toBeHidden();
  await fill(page, {name: {he: 'ישראלה'}, phone: '03-123-4567'});
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('[data-action="download"]').click()]);
  expect(download.suggestedFilename()).toBe('hatsharat-negishut-he.html');
  // A second generator with a Hebrew file name.
  await page.evaluate(data => {
    const box = document.querySelector('main').appendChild(document.createElement('div'));
    window.MelioraStatement.mount({mount: box, filename: 'הצהרת נגישות'}).set(data);
  }, FULL);
  await page.locator('[data-action="download"]').nth(1).click();
  await expect(page.getByRole('status').nth(1)).toHaveText('הקובץ הצהרת-נגישות-he.html הורד.');
});

/* ---------- the GitHub Page ---------- */

test('GitHub Page: every file and link works under /meliora-statement/, in both languages', async ({page, request}) => {
  const base = 'http://127.0.0.1:8792/meliora-statement/';
  for (const [url, language, other] of [[base, 'עברית', `${base}he/`], [`${base}he/`, 'English', base]]) {
    await page.goto(url);
    await expect(preview(page)).toBeVisible();
    const local = await page.evaluate(() => [...document.querySelectorAll('[src], [href]')].map(e => e.src || e.href)
      .filter(u => u.startsWith(location.origin)));
    expect(local.length).toBeGreaterThan(6);
    for (const link of local) {
      expect(link.startsWith(base), link).toBe(true);
      expect((await request.get(link)).status(), link).toBe(200);
    }
    // The addresses that point at the published page itself, such as the picture for link previews.
    const published = await page.evaluate(() => [...document.querySelectorAll('meta[content^="https://melioradev.github.io"], link[href^="https://melioradev.github.io"]')].map(e => e.content || e.href));
    expect(published.length).toBeGreaterThan(4);
    for (const link of published) expect((await request.get(link.replace('https://melioradev.github.io/meliora-statement/', base))).status(), link).toBe(200);
    await page.getByRole('link', {name: language, exact: true}).click();
    await expect(page).toHaveURL(other);
    await expect(preview(page)).toBeVisible();
  }
});

test.describe('README', () => {
  test.skip(({browserName}) => browserName !== 'chromium', 'Node only: run once');

  test('its pictures and links to files exist, and its code example is a valid statement', () => {
    const fs = require('node:fs'), path = require('node:path');
    const root = path.join(__dirname, '..');
    const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
    const targets = [...readme.replace(/^```[\s\S]*?^```/gm, '').matchAll(/(?:src|href)="([^"]+)"|\]\(([^)\s]+)\)/g)].map(m => m[1] || m[2]);
    const files = targets.filter(t => !/^(https?:|#)/.test(t));
    expect(files.length).toBeGreaterThan(4);
    for (const file of files) expect(fs.existsSync(path.join(root, file)), file).toBe(true);
    const headings = [...readme.matchAll(/^#+ (.+)$/gm)].map(m => `#${m[1].toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').replace(/ /g, '-')}`);
    for (const anchor of targets.filter(t => t.startsWith('#'))) expect(headings, anchor).toContain(anchor);
    const example = readme.match(/const data = (\{[\s\S]*?\n\});/)[1];
    expect(S.validate(new Function(`return ${example}`)())).toEqual([]);
  });
});

/* ---------- reflow and the credit ---------- */

for (const [name, css] of [['', 'text-200.css'], [' in a wide font', 'text-200-wide.css']]) {
  test(`320px wide at 200% text${name}: no horizontal scrolling`, async ({page}) => {
    await page.setViewportSize({width: 320, height: 640});
    for (const url of ['/', '/he/']) {
      await page.goto(url);
      await page.addStyleTag({url: `/tests/fixtures/${css}`});
      const width = () => page.evaluate(() => document.documentElement.scrollWidth);
      await page.locator('[data-action="copy"]').click(); // empty form: every error message is on the page
      await expect(page.locator('.ms-error:visible').first()).toBeVisible();
      expect.soft(await width(), `${url} with errors`).toBeLessThanOrEqual(320);
      await fill(page, {...FULL, menu: true});
      expect.soft(await width(), `${url} filled in`).toBeLessThanOrEqual(320);
      await page.evaluate(() => localStorage.clear()); // the next page starts empty
    }
  });
}

test('the credit: a small “Made by Meliora” at the right, linked to melioranovotech.com, in both languages', async ({page}) => {
  for (const [path, text] of [['/', 'Made by Meliora'], ['/he/', 'פיתוח Meliora']]) {
    await page.goto(path);
    const credit = page.locator('.ms-credit');
    await expect(credit).toHaveText(text);
    await expect(credit.getByRole('link')).toHaveCount(1);
    const link = credit.getByRole('link', {name: 'Meliora', exact: true});
    await expect(link).toHaveAttribute('href', 'https://melioranovotech.com');
    // On the Hebrew page the English word is marked as English, so screen readers say it with an English voice.
    expect(await link.evaluate(a => a.closest('[lang]').lang)).toBe('en');
    // Flush with the right edge of the generator in both directions.
    const [right, edge] = await Promise.all([
      credit.evaluate(el => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().right; }),
      page.locator('.ms-layout').evaluate(el => el.getBoundingClientRect().right),
    ]);
    expect(Math.abs(right - edge), `at the right on ${path}`).toBeLessThanOrEqual(1);
  }
});
