/*! Meliora Statement 0.1.0 | MIT with visible attribution | https://github.com/melioradev/meliora-statement */
// The statement itself: wording in Hebrew and English, rendering to HTML, and validation.
// No DOM needed, so it also runs in Node: import {render, page, validate} from 'meliora-statement' (or require).
//
// LEGAL REVIEW NEEDED: every sentence in TEXT below is draft wording written by developers. It has not been reviewed
// by legal counsel. Until it has, the generator says so, and every statement it makes carries an HTML comment saying so.
(function (root, factory) {
  const api = factory();
  const isModule = typeof module === 'object' && module.exports;
  if (isModule) module.exports = api;
  // In a page, also when bundled: the form (meliora-statement-ui.js) finds the engine here.
  if (!isModule || typeof document === 'object') root.MelioraStatement = Object.assign(root.MelioraStatement || api, api);
})(typeof globalThis !== 'undefined' ? globalThis : this, () => {
  'use strict';

  const VERSION = '0.1.0';
  const REPO = 'https://github.com/melioradev/meliora-statement';
  const SITE = 'https://melioranovotech.com';
  const LANGS = ['he', 'en'];
  const DIR = {he: 'rtl', en: 'ltr'};
  const LOCALE = {he: 'he-IL', en: 'en-GB'};
  const STANDARDS = {wcag20: '2.0', wcag21: '2.1', wcag22: '2.2'};
  const STATUSES = ['full', 'partial', 'none'];
  const CHECKS = ['automated', 'keyboard', 'screenReader'];
  const FEATURES = ['keyboard', 'screenReaders', 'zoom', 'contrast', 'motion', 'forms', 'media', 'noMedia', 'language'];

  const esc = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ltr = html => `<span dir="ltr">${html}</span>`;
  const kbd = key => `<kbd>${key}</kbd>`;

  // LEGAL REVIEW NEEDED: all of TEXT. Arguments are already-escaped HTML; the strings themselves contain no user input.
  const TEXT = {
    en: {
      title: 'Accessibility statement',
      updated: date => `Last updated: ${date}`,
      intro: org => `${org} believes everyone should be able to use our website on equal terms, including people with disabilities. We work to make the website accessible, and we keep improving it.`,
      standardTitle: 'Accessibility standard',
      regulation: 'Equal Rights for Persons with Disabilities (Accessibility Adjustments for Service) Regulations, 2013',
      standard: (site, regulation, version) => `This website${site ? ` (${site})` : ''} is designed to meet the ${regulation}, and Israeli Standard <strong>IS 5568 at level AA</strong>. That standard is based on the Web Content Accessibility Guidelines (WCAG) published by the W3C. Our target is <strong>WCAG ${version} level AA</strong>.`,
      statusLabel: {full: 'fully conforms', partial: 'partially conforms', none: 'does not yet conform'},
      status: label => `Conformance status: ${label}.`,
      statusText: {
        full: '',
        partial: 'Some parts of the website do not yet meet the standard. They are listed under “Known limitations” below.',
        none: 'The website does not yet meet the standard. We are working on it, and the known problems are listed under “Known limitations” below.',
      },
      check: {automated: 'automated testing', keyboard: 'keyboard-only use', screenReader: 'screen readers'},
      checked: list => `The website was checked with ${list}.`,
      audit: (date, by) => `The last accessibility audit was done on ${date}${by ? ` by ${by}` : ''}.`,
      noAudit: 'The website has not yet had an accessibility audit.',
      featuresTitle: 'What we have done',
      feature: {
        keyboard: `<strong>Keyboard navigation:</strong> every part of the website works with the keyboard alone (Tab, Shift+Tab, Enter, Space, arrow keys and Esc), and keyboard focus is always visible.`,
        screenReaders: '<strong>Screen reader support:</strong> semantic HTML, a clear heading structure, page regions (landmarks), text alternatives for images, and labels for every button and form field.',
        zoom: '<strong>Zoom and resizing:</strong> the website can be zoomed to 200% and used on narrow screens without losing content.',
        contrast: '<strong>Color and contrast:</strong> text and controls meet AA contrast ratios, and color is never the only way information is shown.',
        motion: '<strong>Motion:</strong> the website respects your device’s “reduce motion” setting, anything that moves for more than five seconds can be paused, and nothing flashes.',
        forms: '<strong>Forms:</strong> every field has a visible label, required fields are marked in text, and errors are explained in text next to the field.',
        media: '<strong>Video and audio:</strong> videos have captions, and audio-only content has a transcript.',
        noMedia: '<strong>Video and audio:</strong> the website has no video or audio at the moment. Anything we add will have captions or a transcript.',
        language: both => `<strong>Language:</strong> every page declares its language for assistive technology.${both ? ' This statement is available in Hebrew and English.' : ''}`,
      },
      menuTitle: 'Accessibility menu',
      menu: [
        'An accessibility button appears on every page. It opens a menu with extra display options. You can drag the button anywhere on the screen, or focus it and move it with the arrow keys. The small × on the button hides it until you next open the menu.',
        'The menu is available in English, Arabic, Chinese, French, German, Hebrew, Italian, Russian, Spanish and Ukrainian.',
      ],
      menuTable: {region: 'Keyboard shortcuts table', caption: 'Accessibility menu keyboard shortcuts', head: ['In the menu', 'Anywhere on the page', 'Action']},
      menuRows: [
        ['–', `${kbd('Alt')} + ${kbd('0')} (${kbd('⌥')} + ${kbd('0')} on Mac)`, 'Open or close the accessibility menu'],
        [kbd('1'), `${kbd('Shift')} + ${kbd('1')}`, 'Highlight focus: a thicker outline around the selected element, and a highlight on the word under the mouse pointer'],
        [kbd('2'), `${kbd('Shift')} + ${kbd('2')}`, 'Page outline: a list of the page’s sections and headings, to jump to any of them'],
        [`${kbd('−')} / ${kbd('+')}`, `${kbd('Shift')} + ${kbd('−')} / ${kbd('Shift')} + ${kbd('+')}`, 'Text size, from 100% to 200% in steps of 25%'],
        [kbd('3'), `${kbd('Shift')} + ${kbd('3')}`, 'High contrast'],
        [kbd('4'), `${kbd('Shift')} + ${kbd('4')}`, 'Stop animations'],
        [kbd('5'), `${kbd('Shift')} + ${kbd('5')}`, 'Highlight links and form fields'],
        [kbd('6'), `${kbd('Shift')} + ${kbd('6')}`, 'Turn on captions for all videos (available when a page has video)'],
        [kbd('7'), `${kbd('Shift')} + ${kbd('7')}`, 'Open this accessibility statement'],
        [kbd('0'), `${kbd('Shift')} + ${kbd('0')}`, 'Reset all settings'],
        [kbd('Esc'), '–', 'Close the menu'],
      ],
      menuAfter: [
        `Inside the menu, press the key alone. Anywhere else on the page, hold ${kbd('Shift')} and press the same key; a short message near the button confirms the change. The Shift shortcuts don’t work while you are typing in a form field. If you use a screen reader, switch to focus mode (forms mode) to use the keys, or use the menu buttons as usual. You can turn off all keyboard shortcuts in the menu, under “Keyboard shortcuts”.`,
        'Your choices are saved only in your own browser, for your next visit.',
      ],
      limitsTitle: 'Known limitations',
      limits: 'The following parts of the website are not yet fully accessible. We are working to fix them. Until then, our accessibility coordinator can help you, or give you the information in another way.',
      contactTitle: 'Contact our accessibility coordinator',
      contact: 'If you run into an accessibility problem, need information in an accessible format, or have a suggestion, please contact our accessibility coordinator:',
      field: {name: 'Name', email: 'Email', phone: 'Phone', address: 'Mail'},
      subject: 'Accessibility',
      help: 'To help us respond, please tell us what the problem is, the page address, and the browser and assistive technology you used, if any.',
      reply: days => `We aim to reply within ${days === 1 ? '1 business day' : `${days} business days`}.`,
      credit: (tool, maker) => `This statement was made with ${tool} by ${maker}.`,
      missing: {org: 'organization name', name: 'coordinator’s name', email: 'email', phone: 'phone', date: 'date', limits: 'list the parts that are not accessible'},
      pageTitle: org => `Accessibility statement — ${org}`,
      description: org => `How ${org} makes its website accessible, its conformance with Israeli Standard IS 5568, and how to contact its accessibility coordinator.`,
    },
    he: {
      title: 'הצהרת נגישות',
      updated: date => `עודכן לאחרונה: ${date}`,
      intro: org => `${org} רואה חשיבות רבה במתן שירות שוויוני לכלל המשתמשים, ובכלל זה אנשים עם מוגבלות. אנו פועלים להנגיש את האתר, וממשיכים לשפר אותו.`,
      standardTitle: 'תקן הנגישות',
      regulation: 'תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013',
      standard: (site, regulation, version) => `האתר${site ? ` (${site})` : ''} נבנה במטרה לעמוד בדרישות ${regulation}, ובדרישות התקן הישראלי <strong>ת"י 5568 ברמה AA</strong>. התקן מבוסס על הקווים המנחים לנגישות תכנים באינטרנט (WCAG) של ארגון W3C. היעד שלנו הוא <strong>WCAG ${version} ברמה AA</strong>.`,
      statusLabel: {full: 'האתר עומד בדרישות התקן', partial: 'האתר עומד בדרישות התקן באופן חלקי', none: 'האתר עדיין אינו עומד בדרישות התקן'},
      status: label => `מצב ההתאמה: ${label}.`,
      statusText: {
        full: '',
        partial: 'חלקים מסוימים באתר עדיין אינם עומדים בדרישות התקן. הם מפורטים בהמשך, בחלק "מגבלות ידועות".',
        none: 'אנו פועלים להנגיש את האתר, והבעיות הידועות מפורטות בהמשך, בחלק "מגבלות ידועות".',
      },
      check: {automated: 'בבדיקות אוטומטיות', keyboard: 'בשימוש במקלדת בלבד', screenReader: 'בקוראי מסך'},
      checked: list => `האתר נבדק ${list}.`,
      audit: (date, by) => `ביקורת הנגישות האחרונה באתר נערכה בתאריך ${date}${by ? ` על ידי ${by}` : ''}.`,
      noAudit: 'טרם נערכה באתר ביקורת נגישות.',
      featuresTitle: 'התאמות הנגישות שבוצעו',
      feature: {
        keyboard: `<strong>ניווט במקלדת:</strong> ניתן להשתמש בכל חלקי האתר באמצעות המקלדת בלבד (${ltr('Tab')}, ${ltr('Shift+Tab')}, ${ltr('Enter')}, רווח, מקשי החצים ו-${ltr('Esc')}), ומיקוד המקלדת מסומן תמיד באופן ברור.`,
        screenReaders: '<strong>תמיכה בקוראי מסך:</strong> קוד סמנטי, מבנה כותרות מסודר, חלוקה לאזורים, טקסט חלופי לתמונות ותוויות לכל הכפתורים ושדות הטפסים.',
        zoom: '<strong>הגדלה:</strong> ניתן להגדיל את האתר עד 200% ולהשתמש בו במסכים צרים בלי לאבד תוכן.',
        contrast: '<strong>צבע וניגודיות:</strong> הטקסט ורכיבי הממשק עומדים ביחסי הניגודיות של רמה AA, והמידע אינו מוצג באמצעות צבע בלבד.',
        motion: '<strong>תנועה:</strong> האתר מכבד את הגדרת "הפחתת תנועה" של המכשיר, ניתן לעצור כל תוכן שנע יותר מחמש שניות, ואין באתר תוכן מהבהב.',
        forms: '<strong>טפסים:</strong> לכל שדה יש תווית גלויה, שדות חובה מסומנים בטקסט, והודעות שגיאה מוצגות בטקסט ליד השדה.',
        media: '<strong>וידאו ושמע:</strong> לסרטונים יש כתוביות, ולתוכן שמע יש תמליל.',
        noMedia: '<strong>וידאו ושמע:</strong> כרגע אין באתר תוכן וידאו או שמע. כל תוכן כזה שיתווסף ילווה בכתוביות או בתמליל.',
        language: both => `<strong>שפה:</strong> כל עמוד מצהיר על שפתו עבור טכנולוגיות מסייעות.${both ? ' הצהרה זו זמינה בעברית ובאנגלית.' : ''}`,
      },
      menuTitle: 'תפריט הנגישות',
      menu: [
        'בכל עמוד מופיע כפתור נגישות. הכפתור פותח תפריט עם אפשרויות תצוגה נוספות. ניתן לגרור את הכפתור לכל מקום במסך, או להעביר אליו את המיקוד ולהזיז אותו במקשי החצים. לחיצה על ה-× הקטן שעל הכפתור מסתירה אותו עד לפתיחה הבאה של התפריט.',
        'התפריט זמין באנגלית, ערבית, סינית, צרפתית, גרמנית, עברית, איטלקית, רוסית, ספרדית ואוקראינית.',
      ],
      menuTable: {region: 'טבלת קיצורי מקלדת', caption: 'קיצורי המקלדת של תפריט הנגישות', head: ['בתוך התפריט', 'בכל מקום בעמוד', 'פעולה']},
      menuRows: [
        ['–', `${ltr(`${kbd('Alt')} + ${kbd('0')}`)} (במק: ${ltr(`${kbd('⌥')} + ${kbd('0')}`)})`, 'פתיחה וסגירה של תפריט הנגישות'],
        [kbd('1'), ltr(`${kbd('Shift')} + ${kbd('1')}`), 'הדגשת מיקוד: מסגרת עבה יותר סביב הרכיב הנבחר, וסימון המילה שמתחת לסמן העכבר'],
        [kbd('2'), ltr(`${kbd('Shift')} + ${kbd('2')}`), 'מבנה העמוד: רשימת האזורים והכותרות בעמוד למעבר מהיר'],
        [ltr(`${kbd('−')} / ${kbd('+')}`), ltr(`${kbd('Shift')} + ${kbd('−')} / ${kbd('Shift')} + ${kbd('+')}`), 'גודל טקסט, מ-100% עד 200% בקפיצות של 25%'],
        [kbd('3'), ltr(`${kbd('Shift')} + ${kbd('3')}`), 'ניגודיות גבוהה'],
        [kbd('4'), ltr(`${kbd('Shift')} + ${kbd('4')}`), 'עצירת אנימציות'],
        [kbd('5'), ltr(`${kbd('Shift')} + ${kbd('5')}`), 'הדגשת קישורים ושדות טופס'],
        [kbd('6'), ltr(`${kbd('Shift')} + ${kbd('6')}`), 'הפעלת כתוביות בכל הסרטונים (זמין כשיש וידאו בעמוד)'],
        [kbd('7'), ltr(`${kbd('Shift')} + ${kbd('7')}`), 'מעבר להצהרת נגישות זו'],
        [kbd('0'), ltr(`${kbd('Shift')} + ${kbd('0')}`), 'איפוס כל ההגדרות'],
        [kbd('Esc'), '–', 'סגירת התפריט'],
      ],
      menuAfter: [
        `בתוך התפריט, לחצו על המקש לבדו. בכל מקום אחר בעמוד, החזיקו ${kbd('Shift')} ולחצו על אותו מקש; הודעה קצרה ליד הכפתור מאשרת את השינוי. קיצורי Shift אינם פועלים בזמן הקלדה בשדה טופס. משתמשים בקורא מסך? עברו למצב מיקוד (מצב טפסים) כדי להשתמש במקשים, או השתמשו בכפתורי התפריט כרגיל. ניתן לכבות את כל קיצורי המקלדת מתוך התפריט, בחלק "קיצורי מקלדת".`,
        'ההגדרות שבחרתם נשמרות רק בדפדפן שלכם, לביקור הבא.',
      ],
      limitsTitle: 'מגבלות ידועות',
      limits: 'החלקים הבאים באתר עדיין אינם נגישים במלואם. אנו פועלים לתקן אותם. עד אז, ניתן לפנות לרכז הנגישות שלנו לקבלת עזרה, או כדי לקבל את המידע בדרך אחרת.',
      contactTitle: 'פנייה לרכז הנגישות',
      contact: 'נתקלתם בבעיית נגישות, אתם זקוקים למידע בפורמט נגיש או שיש לכם הצעה לשיפור? אנא פנו לרכז הנגישות שלנו:',
      field: {name: 'שם', email: 'דוא"ל', phone: 'טלפון', address: 'כתובת למשלוח דואר'},
      subject: 'נגישות',
      help: 'כדי שנוכל לטפל בפנייה, נשמח אם תציינו מהי הבעיה, מהי כתובת העמוד, באיזה דפדפן השתמשתם ובאיזו טכנולוגיה מסייעת, אם יש.',
      reply: days => `אנו שואפים להשיב תוך ${days === 1 ? 'יום עסקים אחד' : `${days} ימי עסקים`}.`,
      credit: (tool, maker) => `הצהרה זו נוצרה באמצעות ${tool} של ${maker}.`,
      missing: {org: 'שם הארגון', name: 'שם רכז הנגישות', email: 'דוא"ל', phone: 'טלפון', date: 'תאריך', limits: 'פרטו את החלקים שאינם נגישים'},
      pageTitle: org => `הצהרת נגישות — ${org}`,
      description: org => `נגישות האתר של ${org}: ההתאמות שבוצעו, מצב ההתאמה לתקן הישראלי ת"י 5568, ודרכי הפנייה לרכז הנגישות.`,
    },
  };

  /* ---------- data ---------- */

  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const pair = () => ({he: '', en: ''});

  /** A blank statement with sensible defaults. */
  function defaults() {
    return {
      langs: ['he', 'en'],
      org: pair(), site: '',
      name: pair(), phone: '', email: '', address: pair(), replyDays: '5',
      standard: 'wcag21', status: 'partial', checks: ['automated', 'keyboard'],
      auditDate: '', auditor: pair(),
      features: ['keyboard', 'screenReaders', 'zoom', 'contrast', 'motion', 'forms', 'language'], more: pair(),
      exceptions: pair(),
      updated: today(),
      menu: false, credit: false,
    };
  }

  /** Fills in missing keys from defaults() and drops unknown ones, so saved drafts and configs can be partial. */
  function normalize(input) {
    const base = defaults();
    const data = input && typeof input === 'object' ? input : {};
    const out = {};
    for (const key of Object.keys(base)) {
      const def = base[key], value = data[key];
      if (Array.isArray(def)) out[key] = Array.isArray(value) ? value.filter(v => typeof v === 'string') : def;
      else if (typeof def === 'object') out[key] = {he: str(value && value.he), en: str(value && value.en)};
      else if (typeof def === 'boolean') out[key] = typeof value === 'boolean' ? value : def;
      else out[key] = value === undefined || value === null ? def : str(value);
    }
    out.langs = LANGS.filter(l => out.langs.includes(l));
    out.checks = CHECKS.filter(c => out.checks.includes(c));
    out.features = FEATURES.filter(f => out.features.includes(f));
    if (!Object.keys(STANDARDS).includes(out.standard)) out.standard = base.standard;
    if (!STATUSES.includes(out.status)) out.status = base.status;
    return out;
  }
  function str(value) { return value === undefined || value === null ? '' : String(value); }

  const lines = text => str(text).split(/\r?\n/).map(s => s.trim().replace(/^[-*•]\s+/, '')).filter(Boolean);
  const other = lang => (lang === 'he' ? 'en' : 'he');

  // User text, escaped. Text only in the other script (an English address in the Hebrew field) gets its own direction, so
  // its numbers and punctuation stay in order: "30 Main St", not "Main St 30".
  const HEBREW = /[\u0590-\u05ff]/, LATIN = /[a-z]/i;
  function own(text, lang) {
    const [script, foreign] = lang === 'he' ? [HEBREW, LATIN] : [LATIN, HEBREW];
    return foreign.test(text) && !script.test(text) ? `<span dir="${DIR[other(lang)]}">${esc(text)}</span>` : esc(text);
  }

  /** The value of a name-like field in this language, or the other language's, with its language marked. */
  function named(data, key, lang) {
    const value = str(data[key][lang]).trim();
    if (value) return {html: own(value, lang)};
    const alt = str(data[key][other(lang)]).trim();
    if (alt) return {html: `<span lang="${other(lang)}" dir="${DIR[other(lang)]}">${esc(alt)}</span>`};
    return null;
  }

  function siteUrl(value) {
    let v = str(value).trim();
    if (!v) return null;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = `https://${v}`;
    try {
      const url = new URL(v);
      if (!/^https?:$/.test(url.protocol) || !url.hostname.includes('.')) return null;
      return url;
    } catch { return null; }
  }
  // A real calendar day: some engines read 2026-02-30 as 2 March, so the parsed date has to give the same text back.
  const isDate = value => {
    const date = new Date(`${str(value)}T00:00:00Z`);
    return /^\d{4}-\d{2}-\d{2}$/.test(str(value)) && !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
  };
  const isEmail = value => /^[A-Za-z0-9.!#$%&'*+/=^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/.test(str(value).trim());
  const phoneDigits = value => str(value).replace(/\D/g, '');
  const isStar = value => /^\*\d{4}$/.test(str(value).trim()); // Israeli short number, such as *1234
  const isPhone = value => isStar(value) || (/^\+?[\d\s\-().]+$/.test(str(value).trim()) && phoneDigits(value).length >= 7 && phoneDigits(value).length <= 15);
  const replyDays = value => {
    const n = Number(str(value).trim());
    return Number.isInteger(n) && n >= 1 && n <= 90 ? n : null;
  };

  function formatDate(value, lang) {
    if (!isDate(value)) return null;
    return new Intl.DateTimeFormat(LOCALE[lang], {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'}).format(new Date(`${value}T00:00:00Z`));
  }
  function list(items, lang) {
    if (items.length < 2) return items.join('');
    const last = items[items.length - 1];
    return `${items.slice(0, -1).join(', ')} ${lang === 'he' ? `ו${last}` : `and ${last}`}`;
  }

  /* ---------- validation ---------- */

  /**
   * Problems that stop the statement in `lang` from being published, as [{field, code}].
   * field is a form name ("email", "exceptions.he", …), or "org" / "name" when neither language has a value;
   * code is required | email | phone | url | date | number | langs.
   */
  function validate(input, lang) {
    const data = normalize(input);
    const errors = [];
    const add = (field, code) => { if (!errors.some(e => e.field === field)) errors.push({field, code}); };
    const langs = lang ? [lang] : data.langs;
    if (!data.langs.length) add('langs', 'langs');
    for (const l of langs) {
      if (!named(data, 'org', l)) add('org', 'required');
      if (!named(data, 'name', l)) add('name', 'required');
    }
    if (!str(data.phone).trim()) add('phone', 'required'); else if (!isPhone(data.phone)) add('phone', 'phone');
    if (!str(data.email).trim()) add('email', 'required'); else if (!isEmail(data.email)) add('email', 'email');
    if (str(data.site).trim() && !siteUrl(data.site)) add('site', 'url');
    if (str(data.replyDays).trim() && !replyDays(data.replyDays)) add('replyDays', 'number');
    if (str(data.auditDate).trim() && !isDate(data.auditDate)) add('auditDate', 'date');
    for (const l of langs) if (data.status !== 'full' && !lines(data.exceptions[l]).length) add(`exceptions.${l}`, 'required');
    if (!str(data.updated).trim()) add('updated', 'required'); else if (!isDate(data.updated)) add('updated', 'date');
    // Report in form order.
    const order = ['langs', 'org', 'site', 'name', 'phone', 'email', 'replyDays', 'auditDate', 'exceptions.he', 'exceptions.en', 'updated'];
    const pos = f => order.indexOf(f);
    return errors.sort((a, b) => pos(a.field) - pos(b.field));
  }

  /* ---------- rendering ---------- */

  /**
   * The statement body as an HTML fragment.
   * options.level: the heading level of the title (default 1; sections are one level below).
   * options.mark: wrap placeholders for missing values in <mark> (for previews).
   * options.comment: start with an HTML comment saying how it was made and that it needs legal review (default true).
   */
  function render(input, lang = 'he', options = {}) {
    if (!LANGS.includes(lang)) throw new RangeError(`Meliora Statement: unknown language "${lang}" (use "he" or "en")`);
    const data = normalize(input);
    const t = TEXT[lang];
    const level = Math.min(Math.max(Number(options.level) || 1, 1), 5);
    const h1 = `h${level}`, h2 = `h${level + 1}`;
    const gap = key => (options.mark ? `<mark>[${t.missing[key]}]</mark>` : `[${t.missing[key]}]`);
    const out = [];

    if (options.comment !== false) {
      out.push(`<!-- ${t === TEXT.he ? 'Hebrew' : 'English'} accessibility statement made with Meliora Statement ${VERSION} (${REPO}). The wording is a draft that has not been reviewed by legal counsel: have it checked, and make sure it describes your website truthfully, before you publish it. -->`);
    }
    const org = named(data, 'org', lang);
    out.push(`<${h1}>${t.title}</${h1}>`);
    out.push(`<p>${t.updated(formatDate(data.updated, lang) ? esc(formatDate(data.updated, lang)) : gap('date'))}</p>`);
    out.push(`<p>${t.intro(org ? org.html : gap('org'))}</p>`);

    // Standard and status
    const url = siteUrl(data.site);
    const site = url ? `<a href="${esc(url.href)}" dir="ltr">${esc(str(data.site).trim().replace(/^https?:\/\//i, '').replace(/\/$/, ''))}</a>` : '';
    out.push(`<${h2}>${t.standardTitle}</${h2}>`);
    out.push(`<p>${t.standard(site, t.regulation, STANDARDS[data.standard])}</p>`);
    const status = [`<strong>${t.status(t.statusLabel[data.status])}</strong>`];
    if (t.statusText[data.status]) status.push(t.statusText[data.status]);
    if (data.checks.length) status.push(t.checked(list(data.checks.map(c => t.check[c]), lang)));
    const auditDate = formatDate(data.auditDate, lang);
    const auditor = named(data, 'auditor', lang);
    status.push(auditDate ? t.audit(esc(auditDate), auditor && auditor.html) : t.noAudit);
    out.push(`<p>${status.join(' ')}</p>`);

    // Features
    const features = data.features.map(f => (f === 'language' ? t.feature.language(data.langs.length === 2) : t.feature[f]));
    const more = lines(data.more[lang]).map(line => own(line, lang));
    if (features.length || more.length) {
      out.push(`<${h2}>${t.featuresTitle}</${h2}>`);
      out.push(`<ul>\n${[...features, ...more].map(item => `  <li>${item}</li>`).join('\n')}\n</ul>`);
    }

    // The Meliora Accessibility menu
    if (data.menu) {
      out.push(`<${h2}>${t.menuTitle}</${h2}>`);
      for (const p of t.menu) out.push(`<p>${p}</p>`);
      const head = t.menuTable.head.map(h => `<th scope="col">${h}</th>`).join('');
      const rows = t.menuRows.map(r => `    <tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n');
      out.push(`<div role="region" aria-label="${t.menuTable.region}" tabindex="0">\n<table>\n  <caption>${t.menuTable.caption}</caption>\n  <thead><tr>${head}</tr></thead>\n  <tbody>\n${rows}\n  </tbody>\n</table>\n</div>`);
      for (const p of t.menuAfter) out.push(`<p>${p}</p>`);
    }

    // Known limitations
    const limits = lines(data.exceptions[lang]).map(line => own(line, lang));
    if (limits.length || data.status !== 'full') {
      out.push(`<${h2}>${t.limitsTitle}</${h2}>`);
      out.push(`<p>${t.limits}</p>`);
      out.push(`<ul>\n${(limits.length ? limits : [gap('limits')]).map(item => `  <li>${item}</li>`).join('\n')}\n</ul>`);
    }

    // Contact
    const name = named(data, 'name', lang);
    const address = named(data, 'address', lang);
    const email = str(data.email).trim();
    const phone = str(data.phone).trim();
    const emailHtml = isEmail(email) ? `<a href="mailto:${email.replace(/[^\w.@+~-]/g, encodeURIComponent).replace(/'/g, '%27')}?subject=${encodeURIComponent(t.subject)}">${ltr(esc(email))}</a>` : email ? ltr(esc(email)) : gap('email');
    const phoneHtml = isPhone(phone) ? `<a href="tel:${/^[+*]/.test(phone) ? phone[0] : ''}${phoneDigits(phone)}">${ltr(esc(phone))}</a>` : phone ? ltr(esc(phone)) : gap('phone');
    out.push(`<${h2}>${t.contactTitle}</${h2}>`);
    out.push(`<p>${t.contact}</p>`);
    const items = [
      `<strong>${t.field.name}:</strong> ${name ? name.html : gap('name')}`,
      `<strong>${t.field.email}:</strong> ${emailHtml}`,
      `<strong>${t.field.phone}:</strong> ${phoneHtml}`,
    ];
    if (address) items.push(`<strong>${t.field.address}:</strong> ${address.html}`);
    out.push(`<ul>\n${items.map(item => `  <li>${item}</li>`).join('\n')}\n</ul>`);
    const days = replyDays(data.replyDays);
    out.push(`<p>${t.help}${days ? ` ${t.reply(days)}` : ''}</p>`);

    if (data.credit) {
      const mark = lang === 'en' ? '' : ' lang="en" dir="ltr"';
      out.push(`<p><small>${t.credit(`<a href="${REPO}"${mark}>Meliora Statement</a>`, `<a href="${SITE}"${mark}>Meliora</a>`)}</small></p>`);
    }
    return `${out.join('\n')}\n`;
  }

  /** A complete HTML page with the statement: no styles or scripts, so it works under any Content-Security-Policy. */
  function page(input, lang = 'he', options = {}) {
    if (!LANGS.includes(lang)) throw new RangeError(`Meliora Statement: unknown language "${lang}" (use "he" or "en")`);
    const data = normalize(input);
    const t = TEXT[lang];
    const orgText = str(data.org[lang]).trim() || str(data.org[other(lang)]).trim() || `[${t.missing.org}]`;
    const body = render(data, lang, {...options, comment: false, level: 1});
    const comment = render(data, lang, {comment: true}).split('\n')[0];
    return [
      '<!doctype html>',
      comment,
      `<html lang="${lang}" dir="${DIR[lang]}">`,
      '<head>',
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      `<title>${esc(t.pageTitle(orgText))}</title>`,
      `<meta name="description" content="${esc(t.description(orgText))}">`,
      '</head>',
      '<body>',
      '<main>',
      body.trimEnd(),
      '</main>',
      '</body>',
      '</html>',
      '',
    ].join('\n');
  }

  return {version: VERSION, LANGS, DIR, STANDARDS, STATUSES, CHECKS, FEATURES, defaults, normalize, validate, render, page, formatDate};
});

// Never runs: it only lists the names, so that Node can offer them to `import {render} from 'meliora-statement'`.
0 && (module.exports = {version, LANGS, DIR, STANDARDS, STATUSES, CHECKS, FEATURES, defaults, normalize, validate, render, page, formatDate});
