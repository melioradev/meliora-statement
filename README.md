<p align="center">
  <img src="docs/favicon.png" width="72" height="72" alt="">
</p>

<h1 align="center">Meliora Statement</h1>

<p align="center">
  An accessibility statement generator for Israeli websites.<br>
  Hebrew and English · regulation 35 · IS 5568 / WCAG 2.1 AA · no dependencies · nothing leaves the browser.
</p>

<p align="center">
  <a href="https://melioradev.github.io/meliora-statement/"><strong>Open the generator</strong></a> ·
  <a href="https://melioradev.github.io/meliora-statement/he/" lang="he">בעברית</a> ·
  <a href="#use-it-on-your-own-site">Embed it</a> ·
  <a href="#in-code">In code</a> ·
  <a href="#license">License</a>
</p>

> [!IMPORTANT]
> **The statement wording has not yet been reviewed by legal counsel.** Every sentence the generator writes is a draft. Until a lawyer has reviewed it, the generator shows a notice saying so, and every statement it makes starts with an HTML comment that says so. Have your statement checked, and make sure it describes your website truthfully, before you publish it.

---

## What it does

Israeli websites that serve the public need an accessibility statement (הצהרת נגישות): what the site does for accessibility, which standard it follows, what isn't accessible yet, and how to reach the accessibility coordinator. It comes from regulation 35 of the Equal Rights for Persons with Disabilities (Accessibility Adjustments for Service) Regulations, 2013, and Israeli Standard IS 5568.

Fill in one form and get the statement in Hebrew, English or both:

- **Live preview** in either language as you type. Missing details show as highlighted placeholders.
- **Copy the HTML** to paste into your site or CMS, or **download a complete page** (`accessibility-statement-he.html`, `accessibility-statement-en.html`). The page has no styles or scripts, so it works under any Content-Security-Policy.
- **What goes in:** the organization's name and website; the accessibility coordinator's name, phone, email and postal address; the standard (IS 5568 with WCAG 2.0, 2.1 or 2.2 at level AA); conformance status (fully, partially, not yet); how the site was checked; the date of the last audit and who did it; accessibility features; known limitations; the last-updated date; and, if you use [Meliora Accessibility](https://github.com/melioradev/meliora-accessibility), a section about its menu and keyboard shortcuts.
- **Checks before you copy or download:** the coordinator's details, a valid email and phone, and known limitations unless the site fully conforms. Errors appear in text next to each field and focus moves to the first one.
- **Saved as you go** in your own browser (`localStorage`), so you can come back and update the statement. "Start over" clears it.
- **Names only once if you like:** when the Hebrew or English name is empty, the other one is used, marked with its language.

The wording is based on the statements on [melioranovotech.com/accessibility](https://melioranovotech.com/accessibility/), which were written by hand for that site.

## Accessible itself

- Keyboard-first: every field, the preview and the buttons in a logical Tab order; checkboxes with Space; radio groups with the arrow keys; a "Skip to main content" link.
- Every field has a visible label. Required fields say "(required)" in text. Errors are text, linked with `aria-describedby`, and marked `aria-invalid`.
- Hebrew fields are right to left (`lang="he" dir="rtl"`) and English fields left to right, on both pages. Email, phone and web address fields are always left to right.
- The preview is a named, scrollable region with headings below the page's own, so the page outline stays correct.
- Works at 320 px wide with 200% text, in light and dark mode, and honors reduced motion.

Tested with axe (WCAG 2.1 A and AA), keyboard-only use, right-to-left layout, 200% text at 320 px, and a strict Content-Security-Policy. Please report anything that doesn't work with your browser or assistive technology in [Issues](https://github.com/melioradev/meliora-statement/issues).

## Use it on your own site

Copy `src/` to your site and add:

```html
<link rel="stylesheet" href="/statement/meliora-statement.css">
<script src="/statement/meliora-statement.js" defer></script>
<script src="/statement/meliora-statement-ui.js" defer></script>

<div id="meliora-statement"></div>
```

The generator builds itself inside `#meliora-statement`, in the language of the page (`<html lang="he">` gives the Hebrew form). There are no inline scripts or styles, so it works under `script-src 'self'; style-src 'self'`.

### Configuration

All settings are optional. Put them in a file loaded before the scripts:

```js
window.MelioraStatementConfig = {
  mount: '#meliora-statement',      // CSS selector or element; false to mount yourself with MelioraStatement.mount()
  lang: 'he',                       // form language: 'he' or 'en' (default: the page's <html lang>)
  storage: true,                    // save answers in localStorage (false: nothing is stored)
  storageKey: 'meliora.statement',
  filename: 'accessibility-statement', // downloads are <filename>-he.html and <filename>-en.html
  defaults: {                       // prefill any answer (same shape as below)
    org: {he: 'שם החברה בע"מ', en: 'Company Ltd'},
    email: 'access@example.co.il',
  },
};
```

Override the `--ms-*` color tokens on `.meliora-statement` to match your site; see the top of `src/meliora-statement.css`.

The unmodified generator shows a small "By Meliora" line under the form ("פיתוח Meliora" in Hebrew), with "Meliora" linking to melioranovotech.com; keep it visible (see [License](#license)).

## In code

`src/meliora-statement.js` has no DOM dependency, so you can build statements in Node or in a build step:

```js
const {render, page, validate} = require('./src/meliora-statement.js');

const data = {
  langs: ['he', 'en'],
  org: {he: 'מליורה נובוטק בע"מ', en: 'Meliora Novotech Ltd'},
  site: 'melioranovotech.com',
  name: {he: 'דנה לוי', en: 'Dana Levi'},          // the accessibility coordinator
  phone: '077-801-1128',
  email: 'info@melioranovotech.com',
  address: {he: 'רחוב שלמה אבן גבירול 30, תל אביב', en: '30 Shlomo Ibn Gabirol St, Tel Aviv'},
  replyDays: '5',
  standard: 'wcag21',                               // wcag20 | wcag21 | wcag22
  status: 'partial',                                // full | partial | none
  checks: ['automated', 'keyboard'],                // automated | keyboard | screenReader
  auditDate: '2026-10-01', auditor: {he: '', en: ''},
  features: ['keyboard', 'screenReaders', 'zoom', 'contrast', 'motion', 'forms', 'noMedia', 'language'],
  more: {he: '', en: ''},                           // extra features, one per line
  exceptions: {he: 'טופס יצירת הקשר…', en: 'The contact form…'}, // known limitations, one per line
  updated: '2026-11-15',
  menu: true,                                       // add the Meliora Accessibility menu section
  credit: false,                                    // add "made with Meliora Statement" at the end
};

validate(data);          // [] when ready; otherwise [{field, code}]
render(data, 'he');      // the statement as an HTML fragment (starts with the review comment)
page(data, 'en');        // a complete HTML page
```

`render(data, lang, {level, mark, comment})`: `level` is the heading level of the title (default 1), `mark` wraps placeholders in `<mark>`, and `comment: false` leaves out the HTML comment. Everything you pass is escaped.

## Before you publish

- **Have the wording reviewed by a lawyer.** See the notice at the top.
- Check every sentence against your site. Tick only the features your site really has, and list everything that isn't accessible yet.
- Link the statement from the footer of every page, in the page's language. With Meliora Accessibility, set its statement URLs so the menu links to it too.
- Update **Last updated**, the conformance status and the audit date whenever the site changes or is audited, and review the statement at least once a year.
- If your service has physical premises or other channels (phone, branches), the regulations may also ask you to describe their accessibility. This version only covers the website.

## Development

```sh
npm install
npm run serve          # generator at http://127.0.0.1:8792/ and /he/, with a strict CSP
npm run check          # syntax check
npx playwright test    # browser tests: Chromium, Firefox, WebKit
```

The tests serve every page with a strict Content-Security-Policy and fail on any CSP violation or page error. They cover the statement engine, axe in both languages and color schemes (including the downloaded pages), keyboard order, right-to-left layout, validation, copy and download, saving, configuration, and reflow at 320 px with 200% text.

Not included yet: statements in other languages, a section on physical premises and service channels, importing an existing statement, and a hosted version that stores statements for you.

## License

**MIT with visible attribution:** see [LICENSE](LICENSE).

- You may use, copy, modify and redistribute it, including in commercial products, for free.
- Every site or product that uses the generator, or a modified version, must visibly show **"By Meliora"** (or a translation, such as "פיתוח Meliora"), with "Meliora" linking to <https://melioranovotech.com>. The unmodified generator already shows this credit at the bottom right, under the form.
- **The statements you make with it are yours** and don't need any credit. Adding the optional "made with Meliora Statement" line is up to you.

The generator and its output are not legal advice.

---

<p align="center">By <a href="https://melioranovotech.com">Meliora</a></p>
