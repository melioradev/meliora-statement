/*! Meliora Statement 0.1.0 | MIT with visible attribution | https://github.com/melioradev/meliora-statement
    By Meliora (https://melioranovotech.com). The "By Meliora" credit, with its link, under the generator must stay.
    See LICENSE. */
// The generator: builds the form, the live preview and the copy / download controls inside one element.
// Needs src/meliora-statement.js first. Settings: window.MelioraStatementConfig (see README).
(() => {
  'use strict';
  const S = window.MelioraStatement;
  if (!S || !S.render) { console.error('Meliora Statement: load meliora-statement.js before meliora-statement-ui.js'); return; }

  const UI = {
    en: {
      notice: '<strong>Draft wording.</strong> The statement text has not yet been reviewed by a lawyer. Have it checked by legal counsel, and make sure every sentence is true for your website, before you publish it.',
      saved: 'Your answers are saved only in this browser, so you can come back and update the statement later.',
      required: '(required)',
      atLeastOne: 'Fill in at least one language. When one is empty, the other is used in both statements.',
      onePerLine: 'One per line.',
      ticked: 'Some are ticked already. Keep only what is true for your website.',
      lang: {he: 'Hebrew', en: 'English'},
      inLang: {he: 'In Hebrew', en: 'In English'},
      langs: 'Statement languages',
      orgTitle: 'Your organization',
      org: 'Organization name',
      site: 'Website address',
      siteHint: 'For example example.co.il',
      coordTitle: 'Accessibility coordinator',
      name: 'Coordinator’s name',
      phone: 'Phone',
      email: 'Email',
      address: 'Postal address',
      replyDays: 'Reply time in business days',
      replyHint: 'Leave empty to leave it out of the statement.',
      statusTitle: 'Standard and conformance',
      standard: 'Standard',
      standardOption: v => `IS 5568 level AA, with WCAG ${v} AA`,
      standardHint: 'IS 5568 is based on WCAG 2.0. Versions 2.1 and 2.2 add newer requirements.',
      status: 'Conformance status',
      statusOption: {full: 'Fully conforms', partial: 'Partially conforms', none: 'Does not conform yet'},
      checks: 'How the website was checked',
      check: {automated: 'Automated testing (for example axe or Lighthouse)', keyboard: 'Keyboard-only use', screenReader: 'With a screen reader'},
      auditDate: 'Date of the last accessibility audit',
      auditHint: 'Leave empty if there hasn’t been one yet.',
      auditor: 'Audited by',
      featuresTitle: 'Accessibility features',
      features: 'What the website does',
      feature: {
        keyboard: 'Works with the keyboard alone, with visible focus',
        screenReaders: 'Screen reader support: headings, landmarks, alt text, labels',
        zoom: 'Zoom to 200% and narrow screens without losing content',
        contrast: 'AA color contrast; color is never the only cue',
        motion: 'Respects reduced motion; moving content can be paused; nothing flashes',
        forms: 'Forms: visible labels, required fields marked in text, errors in text',
        media: 'Videos have captions and audio has a transcript',
        noMedia: 'No video or audio at the moment',
        language: 'Each page declares its language',
      },
      more: 'Other features',
      limitsTitle: 'Known limitations',
      exceptions: 'Parts of the website that are not accessible',
      exceptionsHint: 'One per line, with what visitors can do instead. Required unless the website fully conforms.',
      publishTitle: 'Publishing',
      updated: 'Last updated',
      menu: 'The website uses the Meliora Accessibility menu (adds a section about the menu and its keyboard shortcuts)',
      credit: 'Add a line at the end saying the statement was made with Meliora Statement',
      outputTitle: 'Your statement',
      previewLang: 'Preview language',
      preview: 'Statement preview',
      noLangs: 'Choose at least one statement language to see the preview.',
      copy: l => `Copy the ${UI.en.lang[l]} HTML`,
      download: l => `Download the ${UI.en.lang[l]} page`,
      show: l => `Show the ${UI.en.lang[l]} HTML`,
      code: l => `${UI.en.lang[l]} statement HTML`,
      copied: l => `The ${UI.en.lang[l]} HTML was copied.`,
      selected: 'The HTML is selected: press Ctrl+C (⌘C on a Mac) to copy it.',
      downloaded: file => `Downloaded ${file}.`,
      fix: n => (n === 1 ? 'Fix 1 field before you copy or download the statement.' : `Fix ${n} fields before you copy or download the statement.`),
      clear: 'Start over',
      confirmClear: 'Clear every answer and start over?',
      cleared: 'The form was cleared.',
      error: {
        required: 'Fill in this field.',
        org: 'Enter the organization name in at least one language.',
        name: 'Enter the coordinator’s name in at least one language.',
        email: 'Enter an email address, such as access@example.co.il.',
        phone: 'Enter a phone number with at least 7 digits, such as 03-123-4567, or a star number, such as *1234.',
        url: 'Enter a website address, such as example.co.il.',
        date: 'Enter a full date.',
        number: 'Enter a whole number of days from 1 to 90.',
        langs: 'Choose at least one language.',
        exceptions: 'List at least one part that is not accessible, or choose “Fully conforms”.',
      },
      madeBy: 'By {name}',
    },
    he: {
      notice: '<strong>נוסח טיוטה.</strong> נוסח ההצהרה טרם נבדק על ידי עורך דין. לפני הפרסום, יש לבדוק אותו עם יועץ משפטי ולוודא שכל משפט בו נכון לגבי האתר שלכם.',
      saved: 'התשובות נשמרות רק בדפדפן הזה, כדי שתוכלו לחזור ולעדכן את ההצהרה בהמשך.',
      required: '(חובה)',
      atLeastOne: 'יש למלא לפחות שפה אחת. כששדה אחד ריק, השני ישמש בשתי ההצהרות.',
      onePerLine: 'פריט אחד בכל שורה.',
      ticked: 'חלק מהאפשרויות כבר מסומנות. השאירו רק מה שנכון לגבי האתר שלכם.',
      lang: {he: 'עברית', en: 'אנגלית'},
      inLang: {he: 'בעברית', en: 'באנגלית'},
      langs: 'שפות ההצהרה',
      orgTitle: 'הארגון',
      org: 'שם הארגון',
      site: 'כתובת האתר',
      siteHint: 'לדוגמה example.co.il',
      coordTitle: 'רכז הנגישות',
      name: 'שם רכז הנגישות',
      phone: 'טלפון',
      email: 'דוא"ל',
      address: 'כתובת למשלוח דואר',
      replyDays: 'זמן מענה בימי עסקים',
      replyHint: 'השאירו ריק כדי לא לציין זמן מענה.',
      statusTitle: 'תקן ומצב התאמה',
      standard: 'תקן',
      standardOption: v => `ת"י 5568 ברמה AA, עם WCAG ${v} ברמה AA`,
      standardHint: 'ת"י 5568 מבוסס על WCAG 2.0. גרסאות 2.1 ו-2.2 מוסיפות דרישות חדשות יותר.',
      status: 'מצב ההתאמה',
      statusOption: {full: 'עומד בדרישות התקן', partial: 'עומד בדרישות התקן באופן חלקי', none: 'עדיין אינו עומד בדרישות התקן'},
      checks: 'איך נבדק האתר',
      check: {automated: 'בדיקות אוטומטיות (למשל axe או Lighthouse)', keyboard: 'שימוש במקלדת בלבד', screenReader: 'בדיקה עם קורא מסך'},
      auditDate: 'תאריך ביקורת הנגישות האחרונה',
      auditHint: 'השאירו ריק אם עדיין לא נערכה ביקורת.',
      auditor: 'הביקורת נערכה על ידי',
      featuresTitle: 'התאמות נגישות',
      features: 'מה קיים באתר',
      feature: {
        keyboard: 'שימוש במקלדת בלבד, עם מיקוד גלוי',
        screenReaders: 'תמיכה בקוראי מסך: כותרות, אזורים, טקסט חלופי, תוויות',
        zoom: 'הגדלה עד 200% ומסכים צרים בלי לאבד תוכן',
        contrast: 'ניגודיות ברמה AA; צבע אינו האמצעי היחיד להעברת מידע',
        motion: 'כיבוד הפחתת תנועה; אפשר לעצור תוכן נע; אין הבהובים',
        forms: 'טפסים: תוויות גלויות, שדות חובה מסומנים בטקסט, שגיאות בטקסט',
        media: 'לסרטונים יש כתוביות ולשמע יש תמליל',
        noMedia: 'כרגע אין באתר וידאו או שמע',
        language: 'כל עמוד מצהיר על שפתו',
      },
      more: 'התאמות נוספות',
      limitsTitle: 'מגבלות ידועות',
      exceptions: 'חלקים באתר שאינם נגישים',
      exceptionsHint: 'פריט אחד בכל שורה, ומה אפשר לעשות במקום. חובה, אלא אם האתר עומד בדרישות התקן במלואן.',
      publishTitle: 'פרסום',
      updated: 'עודכן לאחרונה',
      menu: 'באתר מותקן תפריט הנגישות של Meliora Accessibility (מוסיף חלק על התפריט וקיצורי המקלדת שלו)',
      credit: 'הוספת שורה בסוף ההצהרה שמציינת שנוצרה באמצעות Meliora Statement',
      outputTitle: 'ההצהרה שלכם',
      previewLang: 'שפת התצוגה המקדימה',
      preview: 'תצוגה מקדימה של ההצהרה',
      noLangs: 'בחרו לפחות שפה אחת להצהרה כדי לראות תצוגה מקדימה.',
      copy: l => `העתקת קוד ה-HTML ב${UI.he.lang[l]}`,
      download: l => `הורדת העמוד ב${UI.he.lang[l]}`,
      show: l => `הצגת קוד ה-HTML ב${UI.he.lang[l]}`,
      code: l => `קוד ה-HTML של ההצהרה ב${UI.he.lang[l]}`,
      copied: l => `קוד ה-HTML ב${UI.he.lang[l]} הועתק.`,
      selected: 'הקוד מסומן: הקישו Ctrl+C (או ⌘C במק) כדי להעתיק.',
      downloaded: file => `הקובץ ${file} הורד.`,
      fix: n => (n === 1 ? 'יש לתקן שדה אחד לפני העתקה או הורדה של ההצהרה.' : `יש לתקן ${n} שדות לפני העתקה או הורדה של ההצהרה.`),
      clear: 'התחלה מחדש',
      confirmClear: 'למחוק את כל התשובות ולהתחיל מחדש?',
      cleared: 'הטופס נוקה.',
      error: {
        required: 'יש למלא שדה זה.',
        org: 'יש להזין את שם הארגון לפחות בשפה אחת.',
        name: 'יש להזין את שם רכז הנגישות לפחות בשפה אחת.',
        email: 'יש להזין כתובת דוא"ל, למשל access@example.co.il.',
        phone: 'יש להזין מספר טלפון עם 7 ספרות לפחות, למשל 03-123-4567, או מספר כוכבית, למשל \u200e*1234.',
        url: 'יש להזין כתובת אתר, למשל example.co.il.',
        date: 'יש להזין תאריך מלא.',
        number: 'יש להזין מספר שלם של ימים, מ-1 עד 90.',
        langs: 'יש לבחור לפחות שפה אחת.',
        exceptions: 'יש לפרט לפחות חלק אחד שאינו נגיש, או לבחור "עומד בדרישות התקן".',
      },
      madeBy: 'פיתוח {name}',
    },
  };

  const PAIRS = ['org', 'name', 'address', 'auditor', 'more', 'exceptions'];
  const SCALARS = ['site', 'phone', 'email', 'replyDays', 'standard', 'auditDate', 'updated'];
  const GROUPS = ['langs', 'checks', 'features'];
  const BOOLS = ['menu', 'credit'];
  let uid = 0;

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === false || value === null || value === undefined) continue;
      if (key === 'html') node.innerHTML = value;
      else if (key === 'text') node.textContent = value;
      else if (key === 'className') node.className = value;
      else node.setAttribute(key, value === true ? '' : value);
    }
    for (const child of children.flat()) if (child !== null && child !== undefined && child !== false) node.append(child);
    return node;
  }

  function mount(options = {}) {
    const config = {...(window.MelioraStatementConfig || {}), ...options};
    const root = typeof config.mount === 'string' || !config.mount ? document.querySelector(config.mount || '#meliora-statement') : config.mount;
    if (!root) return null;
    if (root.__melioraStatement) return root.__melioraStatement;
    const pageLang = (config.lang || document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
    const ui = pageLang === 'he' ? 'he' : 'en';
    const t = UI[ui];
    const order = ui === 'he' ? ['he', 'en'] : ['en', 'he'];
    const storageKey = config.storageKey || 'meliora.statement';
    const useStorage = config.storage !== false;
    const filename = String(config.filename || 'accessibility-statement').replace(/[^\p{L}\p{N}_.-]+/gu, '-');
    const id = suffix => `ms${uid}-${suffix}`;
    uid += 1;

    /* ---------- form ---------- */

    const hint = (key, text) => el('p', {className: 'ms-hint', id: id(`${key}-hint`), text});
    const errorSlot = key => el('p', {className: 'ms-error', id: id(`${key}-error`), hidden: true});
    const req = () => el('span', {className: 'ms-req', text: ` ${t.required}`});

    function field(key, label, input, {required, hintText} = {}) {
      input.id = id(key);
      input.name = key;
      const described = [hintText ? id(`${key}-hint`) : null].filter(Boolean).join(' ');
      if (described) input.setAttribute('aria-describedby', described);
      if (required) input.setAttribute('aria-required', 'true');
      return el('div', {className: 'ms-field', 'data-field': key},
        el('label', {for: id(key)}, label, required ? req() : null),
        hintText ? hint(key, hintText) : null,
        errorSlot(key),
        input);
    }
    const text = (attrs = {}) => el('input', {type: 'text', autocomplete: 'off', spellcheck: 'true', ...attrs});

    // A value given in both languages: a fieldset with one input per statement language.
    function pair(key, legend, {required, area, hintText} = {}) {
      const hintId = hintText ? id(`${key}-hint`) : null;
      return el('fieldset', {className: 'ms-pair', 'data-field': key},
        el('legend', {}, legend, required ? req() : null),
        hintText ? hint(key, hintText) : null,
        errorSlot(key),
        order.map(l => {
          const name = `${key}.${l}`;
          const input = area ? el('textarea', {rows: 3}) : text();
          input.id = id(name);
          input.name = name;
          input.lang = l;
          input.dir = S.DIR[l];
          const describedBy = [hintId, id(`${name}-error`)].filter(Boolean);
          input.setAttribute('aria-describedby', describedBy.join(' '));
          return el('div', {className: 'ms-field', 'data-lang': l, 'data-field': name},
            el('label', {for: id(name)}, t.inLang[l]),
            errorSlot(name),
            input);
        }));
    }
    function checks(key, legend, values, labels, {required, hintText} = {}) {
      return el('fieldset', {className: 'ms-checks', 'data-field': key, 'aria-describedby': hintText ? id(`${key}-hint`) : null},
        el('legend', {}, legend, required ? req() : null),
        hintText ? hint(key, hintText) : null,
        errorSlot(key),
        values.map(v => el('label', {}, el('input', {type: 'checkbox', name: key, value: v}), ' ', labels[v])));
    }
    const section = (key, title, ...children) => el('section', {className: 'ms-section', 'aria-labelledby': id(`${key}-title`)},
      el('h2', {id: id(`${key}-title`), text: title}), ...children);

    const form = el('form', {className: 'ms-form', novalidate: true},
      el('p', {className: 'ms-notice', html: t.notice}),
      el('p', {className: 'ms-saved', text: t.saved, hidden: !useStorage}),
      checks('langs', t.langs, order, t.lang, {required: true}),
      section('org', t.orgTitle,
        pair('org', t.org, {required: true, hintText: t.atLeastOne}),
        field('site', t.site, el('input', {type: 'url', autocomplete: 'url', inputmode: 'url', dir: 'ltr', spellcheck: 'false'}), {hintText: t.siteHint})),
      section('coord', t.coordTitle,
        pair('name', t.name, {required: true, hintText: t.atLeastOne}),
        field('phone', t.phone, el('input', {type: 'tel', autocomplete: 'tel', dir: 'ltr'}), {required: true}),
        field('email', t.email, el('input', {type: 'email', autocomplete: 'email', dir: 'ltr', spellcheck: 'false'}), {required: true}),
        pair('address', t.address, {hintText: t.atLeastOne}),
        field('replyDays', t.replyDays, text({inputmode: 'numeric', dir: 'ltr', size: 4}), {hintText: t.replyHint})),
      section('status', t.statusTitle,
        field('standard', t.standard, el('select', {}, Object.entries(S.STANDARDS).map(([value, v]) => el('option', {value, text: t.standardOption(v)}))), {hintText: t.standardHint}),
        el('fieldset', {className: 'ms-radios', 'data-field': 'status'},
          el('legend', {text: t.status}),
          S.STATUSES.map(v => el('label', {}, el('input', {type: 'radio', name: 'status', value: v}), ' ', t.statusOption[v]))),
        checks('checks', t.checks, S.CHECKS, t.check, {hintText: t.ticked}),
        field('auditDate', t.auditDate, el('input', {type: 'date'}), {hintText: t.auditHint}),
        pair('auditor', t.auditor)),
      section('features', t.featuresTitle,
        checks('features', t.features, S.FEATURES, t.feature, {hintText: t.ticked}),
        pair('more', t.more, {area: true, hintText: t.onePerLine})),
      section('limits', t.limitsTitle,
        pair('exceptions', t.exceptions, {area: true, hintText: t.exceptionsHint})),
      section('publish', t.publishTitle,
        field('updated', t.updated, el('input', {type: 'date'}), {required: true}),
        el('div', {className: 'ms-checks ms-options'},
          el('label', {}, el('input', {type: 'checkbox', name: 'menu', id: id('menu')}), ' ', t.menu),
          el('label', {}, el('input', {type: 'checkbox', name: 'credit', id: id('credit')}), ' ', t.credit)),
        el('button', {type: 'button', className: 'ms-secondary', 'data-action': 'clear', text: t.clear})));

    // Every field's own error slot is part of its description.
    for (const input of form.querySelectorAll('input, select, textarea')) {
      if (!input.id || input.type === 'checkbox' || input.type === 'radio' || input.name.includes('.')) continue;
      const ids = [input.getAttribute('aria-describedby'), id(`${input.name}-error`)].filter(Boolean);
      input.setAttribute('aria-describedby', ids.join(' '));
    }

    /* ---------- output ---------- */

    const previewRadios = el('fieldset', {className: 'ms-radios ms-inline'},
      el('legend', {text: t.previewLang}),
      order.map(l => el('label', {'data-lang': l}, el('input', {type: 'radio', name: id('preview-lang'), value: l}), ' ', t.lang[l])));
    const preview = el('div', {className: 'ms-preview', role: 'region', 'aria-label': t.preview, tabindex: '0'});
    const empty = el('p', {className: 'ms-empty', text: t.noLangs, hidden: true});
    const copyBtn = el('button', {type: 'button', className: 'ms-primary', 'data-action': 'copy'});
    const downloadBtn = el('button', {type: 'button', className: 'ms-primary', 'data-action': 'download'});
    const status = el('p', {className: 'ms-status', role: 'status'});
    const codeSummary = el('summary');
    const code = el('code');
    const codePre = el('pre', {role: 'region', tabindex: '0'}, code);
    const details = el('details', {className: 'ms-code'}, codeSummary, codePre);
    const actions = el('div', {className: 'ms-actions'}, copyBtn, downloadBtn);
    const output = el('section', {className: 'ms-output', 'aria-labelledby': id('output-title')},
      el('h2', {id: id('output-title'), text: t.outputTitle}),
      previewRadios, empty, preview, actions, status, details);

    // The "By Meliora" credit, as in Meliora WhatsApp. The license requires it to stay visible.
    const [before, after] = t.madeBy.split('{name}');
    const credit = el('p', {className: 'ms-credit'},
      before, el('a', {href: 'https://melioranovotech.com', text: 'Meliora', lang: ui === 'en' ? false : 'en', dir: ui === 'en' ? false : 'ltr'}), after);

    root.classList.add('meliora-statement');
    root.lang = ui;
    root.dir = S.DIR[ui];
    root.replaceChildren(el('div', {className: 'ms-layout'}, form, output), credit);

    /* ---------- state ---------- */

    const els = name => [...form.elements].filter(e => e.name === name);
    const one = name => els(name)[0];
    let previewLang = null;
    const attempted = new Set();

    function read() {
      const data = S.defaults();
      for (const key of PAIRS) data[key] = {he: one(`${key}.he`).value, en: one(`${key}.en`).value};
      for (const key of SCALARS) data[key] = one(key).value;
      for (const key of GROUPS) data[key] = els(key).filter(e => e.checked).map(e => e.value);
      for (const key of BOOLS) data[key] = one(key).checked;
      data.status = (els('status').find(e => e.checked) || {}).value || 'partial';
      return S.normalize(data);
    }
    function write(input) {
      const data = S.normalize(input);
      for (const key of PAIRS) for (const l of S.LANGS) one(`${key}.${l}`).value = data[key][l];
      for (const key of SCALARS) one(key).value = data[key];
      for (const key of GROUPS) for (const e of els(key)) e.checked = data[key].includes(e.value);
      for (const key of BOOLS) one(key).checked = data[key];
      for (const e of els('status')) e.checked = e.value === data.status;
    }
    function start() {
      const base = S.normalize({...S.defaults(), ...(config.defaults || {})});
      if (!useStorage) return base;
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (saved && typeof saved === 'object') return S.normalize({...base, ...saved});
      } catch { /* storage blocked or invalid: start fresh */ }
      return base;
    }
    function save(data) {
      if (!useStorage) return;
      try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch { /* storage blocked: the form still works */ }
    }

    /* ---------- errors ---------- */

    function errorsFor(data) {
      const seen = new Map();
      for (const l of attempted) if (data.langs.includes(l)) for (const e of S.validate(data, l)) seen.set(e.field, e);
      if (attempted.size && !data.langs.length) seen.set('langs', {field: 'langs', code: 'langs'});
      // A half-typed date reads as empty. It must not pass for "no audit yet".
      if (attempted.size) for (const field of ['auditDate', 'updated']) if (one(field).validity.badInput) seen.set(field, {field, code: 'date'});
      return [...seen.values()];
    }
    function message(error) {
      if (error.field === 'org' || error.field === 'name') return t.error[error.field];
      if (error.field.startsWith('exceptions.')) return t.error.exceptions;
      return t.error[error.code] || t.error.required;
    }
    // The control that gets focus and aria-invalid for an error.
    function target(field, data) {
      if (field === 'org' || field === 'name') return one(`${field}.${order.find(l => data.langs.includes(l)) || order[0]}`);
      if (field === 'langs') return els('langs')[0];
      return one(field);
    }
    function showErrors(data) {
      const errors = errorsFor(data);
      for (const slot of form.querySelectorAll('.ms-error')) { slot.hidden = true; slot.textContent = ''; }
      for (const input of form.querySelectorAll('[aria-invalid]')) input.removeAttribute('aria-invalid');
      for (const error of errors) {
        const slot = form.querySelector(`#${CSS.escape(id(`${error.field}-error`))}`);
        if (slot) { slot.textContent = message(error); slot.hidden = false; }
        const input = target(error.field, data);
        if (input) {
          input.setAttribute('aria-invalid', 'true');
          // Pair-level errors sit in the fieldset; make sure the focused input is described by them.
          if (error.field === 'org' || error.field === 'name' || error.field === 'langs') {
            const ids = (input.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
            if (!ids.includes(id(`${error.field}-error`))) input.setAttribute('aria-describedby', [...ids, id(`${error.field}-error`)].join(' '));
          }
        }
      }
      return errors;
    }

    /* ---------- updating ---------- */

    function update({persist = true} = {}) {
      const data = read();
      for (const node of root.querySelectorAll('[data-lang]')) node.hidden = !data.langs.includes(node.dataset.lang);
      if (!data.langs.includes(previewLang)) previewLang = order.find(l => data.langs.includes(l)) || null;
      for (const radio of previewRadios.querySelectorAll('input')) radio.checked = radio.value === previewLang;
      previewRadios.hidden = data.langs.length < 2;
      empty.hidden = !!previewLang;
      preview.hidden = actions.hidden = details.hidden = !previewLang;
      if (previewLang) {
        preview.lang = previewLang;
        preview.dir = S.DIR[previewLang];
        preview.innerHTML = S.render(data, previewLang, {level: 3, mark: true, comment: false});
        copyBtn.textContent = t.copy(previewLang);
        downloadBtn.textContent = t.download(previewLang);
        codeSummary.textContent = t.show(previewLang);
        codePre.setAttribute('aria-label', t.code(previewLang));
        code.textContent = S.render(data, previewLang);
      }
      showErrors(data);
      if (persist) save(data);
      return data;
    }

    // Validates the statement in the previewed language; on errors, says how many and focuses the first one.
    function ready() {
      attempted.add(previewLang);
      const data = update({persist: false});
      const errors = errorsFor(data).filter(e => e.code === 'date' || S.validate(data, previewLang).some(v => v.field === e.field));
      if (!errors.length) return data;
      status.textContent = t.fix(errors.length);
      const inputs = errors.map(e => target(e.field, data)).filter(Boolean);
      const first = [...form.elements].find(input => inputs.includes(input));
      if (first) first.focus();
      return null;
    }

    async function copy() {
      const data = ready();
      if (!data) return;
      const html = S.render(data, previewLang);
      try {
        await navigator.clipboard.writeText(html);
        status.textContent = t.copied(previewLang);
      } catch {
        details.open = true;
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        codePre.focus();
        status.textContent = t.selected;
      }
    }
    function download() {
      const data = ready();
      if (!data) return;
      const file = `${filename}-${previewLang}.html`;
      const url = URL.createObjectURL(new Blob([S.page(data, previewLang)], {type: 'text/html;charset=utf-8'}));
      const link = el('a', {href: url, download: file, hidden: true});
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = t.downloaded(file);
    }
    function clear() {
      // eslint-disable-next-line no-alert
      if (!window.confirm(t.confirmClear)) return;
      try { localStorage.removeItem(storageKey); } catch { /* ignore */ }
      attempted.clear();
      write(S.normalize({...S.defaults(), ...(config.defaults || {})}));
      update({persist: false});
      status.textContent = t.cleared;
      form.querySelector('input, select, textarea').focus();
    }

    form.addEventListener('input', () => { status.textContent = ''; update(); });
    form.addEventListener('change', () => update());
    form.addEventListener('submit', event => event.preventDefault());
    previewRadios.addEventListener('change', event => { previewLang = event.target.value; update({persist: false}); });
    copyBtn.addEventListener('click', copy);
    downloadBtn.addEventListener('click', download);
    form.querySelector('[data-action="clear"]').addEventListener('click', clear);

    write(start());
    update({persist: false});

    const api = {
      get: read,
      set(data) { write({...read(), ...data}); return update(); },
      validate: lang => S.validate(read(), lang),
      html: (lang = previewLang) => S.render(read(), lang),
      page: (lang = previewLang) => S.page(read(), lang),
      preview(lang) { if (read().langs.includes(lang)) { previewLang = lang; update({persist: false}); } },
      root,
    };
    root.__melioraStatement = api;
    return api;
  }

  S.mount = mount;
  const auto = () => { if ((window.MelioraStatementConfig || {}).mount !== false) mount(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto, {once: true});
  else auto();
})();
