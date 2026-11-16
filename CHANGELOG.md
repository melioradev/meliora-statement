# Changelog

## 0.1.0 — 2026-11-15

First version: project #2 in `PROJECT-IDEAS.md` (melioradev/meliora-landing).

- One-page generator for the accessibility statement Israeli websites publish under regulation 35 (IS 5568, WCAG 2.0 / 2.1 / 2.2 AA), in Hebrew and English. The form is in English at `/` and in Hebrew at `/he/`.
- Fields: organization and website; the accessibility coordinator's name, phone, email, postal address and reply time; standard; conformance status; how the site was checked; last audit date and auditor; accessibility features; known limitations; last updated; an optional section on the Meliora Accessibility menu; an optional credit line (off by default).
- Live preview in either language, with missing details highlighted. Copy the HTML, or download a complete page per language with no styles or scripts.
- Validation before copying or downloading, with errors in text next to each field and focus on the first.
- Answers saved in the browser, with "Start over".
- A small credit at the bottom right of the generator, as in Meliora WhatsApp: "By Meliora" ("פיתוח Meliora" in Hebrew), linked to melioranovotech.com. On the Hebrew page, "Meliora" is marked as English for screen readers.
- `window.MelioraStatementConfig` for embedding: mount point, form language, defaults, storage, file name. `src/meliora-statement.js` also works in Node (`render`, `page`, `validate`).
- Wording based on the hand-written statements on melioranovotech.com. **All statement wording is a draft that has not been reviewed by legal counsel**; the generator and every generated statement say so. The license's new condition 3 (generated statements need no credit) also needs counsel's review.
- Works under a strict Content-Security-Policy. Tests: engine, axe (both languages, light and dark, and the downloaded pages), keyboard, RTL, validation, copy, download, storage, config, and 320 px at 200% text.
