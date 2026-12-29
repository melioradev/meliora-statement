# Changelog

## 0.1.0 — 2026-12-29

First public version.

- One-page generator for the accessibility statement that Israeli websites publish under regulation 35E (35ה), with Israeli Standard IS 5568 and WCAG 2.0, 2.1 or 2.2 at level AA. Statements in Hebrew and English; the form is in English at `/` and in Hebrew at `/he/`.
- Fields: organization and website; the accessibility coordinator's name, phone, email, postal address and reply time; standard; conformance status; how the site was checked; last audit date and auditor; accessibility features; known limitations; last updated; an optional section on the Meliora Accessibility menu; an optional line saying how the statement was made (off by default).
- Live preview in either language, with missing details highlighted. Copy the HTML, or download a complete page per language with no styles or scripts.
- Checks before copying or downloading, with errors in text next to each field and focus on the first.
- Answers saved only in the browser, with "Start over".
- Use it from npm, from a CDN or by copying the files. `window.MelioraStatementConfig` sets the mount point, form language, defaults, storage and file name.
- `render`, `page` and `validate` also work in Node, with `import` or `require`.
- A small "Made by Meliora" credit under the generator ("פיתוח Meliora" in Hebrew), linked to melioranovotech.com.
- **All statement wording is a draft that has not been reviewed by legal counsel**; the generator and every generated statement say so. The wording of the license's condition 3 (generated statements need no credit) has not been reviewed by counsel either.
- Works under a strict Content-Security-Policy. Tested with axe in both languages, light and dark; keyboard-only use; right-to-left layout; and 320 px at 200% text.
