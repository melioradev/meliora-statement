<p align="center">
  <img src="docs/favicon.png" width="72" height="72" alt="">
</p>

<h1 align="center">Meliora Statement</h1>

<p align="center">
  A free accessibility statement generator for Israeli websites.<br>
  Hebrew and English · live preview · no dependencies · nothing leaves the browser.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/meliora-statement"><img src="https://img.shields.io/npm/v/meliora-statement?color=2557b4&label=npm" alt="npm version"></a>
  <img src="https://img.shields.io/badge/dependencies-0-2557b4" alt="No dependencies">
</p>

<p align="center">
  <code>npm install meliora-statement</code>
</p>

<p align="center">
  <a href="https://melioradev.github.io/meliora-statement/"><strong>Open the generator</strong></a> ·
  <a href="https://melioradev.github.io/meliora-statement/he/" lang="he">בעברית</a> ·
  <a href="#use-it-on-your-own-site">Use it on your own site</a> ·
  <a href="#in-code">In code</a> ·
  <a href="#license">License</a>
</p>

<p align="center">
  <img src="docs/screenshots/form-light.png" width="420" alt="The form on the left and the live preview of the English statement on the right, with buttons to copy the HTML or download the page">
  &nbsp;
  <img src="docs/screenshots/form-dark-he.png" width="420" alt="The same generator in Hebrew, right to left, in a dark theme">
</p>
<p align="center">
  <img src="docs/screenshots/publish-light.png" width="420" alt="The end of the form: known limitations, the last-updated date and Start over. Under the preview is the credit “Made by Meliora”">
  &nbsp;
  <img src="docs/screenshots/mobile-he.png" width="140" alt="On a phone, in Hebrew: the coordinator’s details in the preview, the two buttons, and the credit “פיתוח Meliora”">
</p>

> [!IMPORTANT]
> **The statement wording has not yet been reviewed by legal counsel.** Every sentence the generator writes is a draft. Until a lawyer has reviewed it, the generator shows a notice saying so, and every statement it makes starts with an HTML comment that says so. Have your statement checked, and make sure it describes your website truthfully, before you publish it.

---

## What it does

An accessibility statement (הצהרת נגישות) tells visitors what your website does for accessibility, what isn't accessible yet, and who can help. Fill in one form and get yours in Hebrew, English or both.

- **Live preview** in either language as you type. Missing details show as highlighted placeholders.
- **Copy the HTML** into your site, or **download a complete page** for each language. The page has no styles or scripts, so it works under any Content-Security-Policy.
- **Checks before you copy or download.** Errors appear in text next to each field, and focus moves to the first one.
- **Saved as you go,** only in your own browser (`localStorage`), so you can come back and update the statement. "Start over" clears it.
- **One language is enough for names.** When the Hebrew or English name is empty, the other one is used and marked with its language.

| Part of the statement | What you fill in |
|---|---|
| **Organization** | Name and website address |
| **Accessibility coordinator** | Name, phone, email, postal address, reply time |
| **Standard** | IS 5568 at level AA, with WCAG 2.0, 2.1 or 2.2 |
| **Conformance** | Fully, partially or not yet; how the site was checked; the last audit and who did it |
| **Features** | What the site does for accessibility, from a list or in your own words |
| **Known limitations** | What isn't accessible yet, and what visitors can do instead |
| **Accessibility menu** | Optional: a section on the [Meliora Accessibility](https://github.com/melioradev/meliora-accessibility) menu and its keyboard shortcuts |

The wording is based on the statements on [melioranovotech.com/accessibility](https://melioranovotech.com/accessibility/), which were written by hand for that site.

## The rules behind it

- **The statement** is asked for by regulation 35E (35ה) of the Equal Rights for Persons with Disabilities (Accessibility Adjustments for Service) Regulations, 2013 ([full text in Hebrew](https://www.btl.gov.il/Laws1/02_0041_100100.pdf)). It covers the adjustments you made, the coordinator's details if you must appoint one, and how to report a problem.
- **The website** is measured by Israeli Standard IS 5568, at level AA. Its part on websites, from September 2023, is WCAG 2.0 with a few Israeli changes ([full text in Hebrew](https://www.gov.il/BlobFolder/legalinfo/israeli_accessibility_standards_pdf/he/sitedocs_si-5568-1-september-2023.pdf)). WCAG 2.1 and 2.2 add newer requirements.
- **There are exemptions,** for example for very small businesses. Ask a lawyer whether one applies to you.

## Before you publish

- **Have the wording reviewed by a lawyer.** See the notice at the top.
- **Check every sentence against your site.** Some features are ticked when you start: keep only what your site really has, and list everything that isn't accessible yet.
- **No accessibility coordinator?** The form always asks for a name, and the statement calls that person your accessibility coordinator. Ask your lawyer what to write.
- **Link the statement** from the footer of every page, in the page's language. With Meliora Accessibility, set its statement URLs so the menu links to it too.
- **Keep it up to date.** Change the date, the conformance status and the audit whenever the site changes or is audited, and read the statement again at least once a year.
- **Other places and channels.** If you also serve people in a building or by phone, the regulations may ask you to describe that too. This version only covers the website.

## Use it on your own site

```sh
npm install meliora-statement
```

The generator is two scripts and one stylesheet in `src/`, with no dependencies. It builds itself inside `<div id="meliora-statement"></div>`, in the language of the page (`<html lang="he">` gives the Hebrew form). Use it whichever way suits your site:

**1. As script tags (any site).** Copy the three files from `node_modules/meliora-statement/src/` to your site, here into `/statement/`:

```html
<link rel="stylesheet" href="/statement/meliora-statement.css">
<script src="/statement/meliora-statement.js" defer></script>
<script src="/statement/meliora-statement-ui.js" defer></script>

<div id="meliora-statement"></div>
```

**2. With a bundler** (Vite, webpack, esbuild…). Import the engine first, then the form:

```js
import 'meliora-statement';
import 'meliora-statement/ui';
import 'meliora-statement/css';
```

**3. From a CDN, without installing.** npm packages are on jsDelivr automatically:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/meliora-statement@0.1.0/src/meliora-statement.min.css">
<script src="https://cdn.jsdelivr.net/npm/meliora-statement@0.1.0/src/meliora-statement.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/meliora-statement@0.1.0/src/meliora-statement-ui.min.js" defer></script>

<div id="meliora-statement"></div>
```

There are no inline scripts or styles, so the first two ways work under `script-src 'self'; style-src 'self'`. The CDN needs `https://cdn.jsdelivr.net` in both.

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
    org: {he: 'חברת הדוגמה בע"מ', en: 'Example Company Ltd'},
    email: 'access@example.co.il',
  },
};
```

The generator follows the visitor's light or dark theme. Override the `--ms-*` color tokens on `.meliora-statement` to match your site; see the top of [`src/meliora-statement.css`](src/meliora-statement.css).

It shows a small "Made by Meliora" line under the form ("פיתוח Meliora" in Hebrew). Keep it visible (see [License](#license)).

## In code

The engine needs no browser, so you can build statements in Node or in a build step:

```js
import {render, page, validate} from 'meliora-statement'; // or: const {…} = require('meliora-statement')

const data = {
  langs: ['he', 'en'],
  org: {he: 'חברת הדוגמה בע"מ', en: 'Example Company Ltd'},
  site: 'example.co.il',
  name: {he: 'ישראלה ישראלי', en: 'Israela Israeli'}, // the accessibility coordinator
  phone: '03-123-4567',
  email: 'access@example.co.il',
  address: {he: 'רחוב הדוגמה 1, תל אביב', en: '1 Example St, Tel Aviv'},
  replyDays: '5',
  standard: 'wcag21',                               // wcag20 | wcag21 | wcag22
  status: 'partial',                                // full | partial | none
  checks: ['automated', 'keyboard'],                // automated | keyboard | screenReader
  auditDate: '2026-12-01', auditor: {he: '', en: ''},
  features: ['keyboard', 'screenReaders', 'zoom', 'contrast', 'motion', 'forms', 'noMedia', 'language'], // or 'media'
  more: {he: '', en: ''},                           // extra features, one per line
  exceptions: {                                     // known limitations, one per line
    he: 'מפת הסניפים אינה פועלת במקלדת. רשימת הכתובות מופיעה מתחת למפה.',
    en: 'The branch map does not work with the keyboard. The addresses are listed below it.',
  },
  updated: '2026-12-29',
  menu: true,                                       // add the Meliora Accessibility menu section
  credit: false,                                    // add "made with Meliora Statement" at the end
};

validate(data);          // [] when ready; otherwise [{field, code}]
render(data, 'he');      // the statement as an HTML fragment (starts with the review comment)
page(data, 'en');        // a complete HTML page
```

`render(data, lang, {level, mark, comment})`: `level` is the heading level of the title (default 1), `mark` wraps placeholders in `<mark>`, and `comment: false` leaves out the HTML comment. Everything you pass is escaped.

## Accessible itself

- **Keyboard:** every field, the preview and the buttons in a logical Tab order, with visible focus.
- **Labels and errors:** every field has a visible label. Required fields say "(required)" in text, and errors are text linked to their field.
- **Direction:** Hebrew fields are right to left and English fields left to right, on both pages. Email, phone and web address fields are always left to right.
- **Small screens and large text:** works at 320 px wide with 200% text, in light and dark mode, and honors reduced motion.

The tests run in Chromium, Firefox and WebKit with a strict Content-Security-Policy. They cover axe (WCAG 2.1 A and AA), keyboard-only use (not in WebKit), right-to-left layout, and 200% text at 320 px. They don't replace trying it with a real screen reader, so please report anything that doesn't work with your browser or assistive technology in [Issues](https://github.com/melioradev/meliora-statement/issues).

## Development

```sh
npm install
npm run serve          # generator at http://127.0.0.1:8792/ and /he/, with a strict CSP
npm run check          # syntax check
npx playwright test    # browser tests: Chromium, Firefox, WebKit
npm run screenshots    # retake docs/screenshots/
```

Not included yet: statements in other languages, a section on physical premises and other service channels, importing an existing statement, and a hosted version that stores statements for you.

## License

**MIT with visible attribution:** see [LICENSE](LICENSE).

- You may use, copy, modify and redistribute it, including in commercial products, for free.
- Every site or product that uses the generator, or a modified version, must visibly show **"Made by [Meliora](https://melioranovotech.com)"** (or a translation).
- The unmodified generator already shows this credit under the form.
- **The statements you make with it are yours** and don't need any credit. Adding the optional "made with Meliora Statement" line is up to you.

The generator and its output are not legal advice.

---

<p align="center">Made by <a href="https://melioranovotech.com">Meliora</a></p>
