// Test fixture: an embedded generator in Hebrew, mounted on a custom element, prefilled, without a saved draft.
window.MelioraStatementConfig = {
  mount: '.generator',
  lang: 'he',
  storage: false,
  filename: 'hatsharat negishut',
  defaults: {
    langs: ['he'],
    org: {he: 'חברה לדוגמה בע"מ'},
    email: 'access@example.co.il',
    status: 'full',
  },
};
