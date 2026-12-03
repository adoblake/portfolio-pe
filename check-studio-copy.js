/* Validate the studio copy translations and the shared button/style wiring on every page. */
const fs = require('node:fs');
const assert = require('node:assert/strict');
const pages = fs.readdirSync('.').filter(name => name.endsWith('.html')).sort();
const sources = pages.map(name => [name, fs.readFileSync(name, 'utf8')]);
const i18n = fs.readFileSync('i18n.js', 'utf8');
const css = fs.readFileSync('studio-polish.css', 'utf8');

const match = i18n.match(/const studioPacks = (\{.*?\});\n  for \(const language/);
assert.ok(match, 'Missing localized studio copy bundle');
const packs = JSON.parse(match[1]);
const languages = ['es', 'fr', 'zh', 'ja'];
assert.deepEqual(Object.keys(packs).sort(), languages.slice().sort());
const englishKeys = Object.keys(packs.es);
assert.ok(englishKeys.length >= 8, 'Expected the studio and engineering narratives');
for (const language of languages) {
  const keys = Object.keys(packs[language]);
  assert.deepEqual(keys.sort(), englishKeys.slice().sort(), 'Inconsistent translation keys: ' + language);
  for (const english of englishKeys) {
    assert.ok(packs[language][english].trim(), 'Empty translation: ' + language + ' ' + english);
    assert.ok(sources.some(([, source]) => source.includes('data-i18n="' + english + '"')),
      'Translation key is not on any page: ' + english);
  }
}
for (const [page, source] of sources) {
  assert.equal((source.match(/href="studio-polish\.css(?:\?v=[0-9a-f]+)?"/g)||[]).length, 1, page + ' should load studio CSS once');
  assert.equal((source.match(/href="simple\.css(?:\?v=[0-9a-f]+)?"/g)||[]).length, 1, page + ' should load simple.css once');
  assert.ok(source.includes('Design Engineer · UI · Front-end'), page + ' missing creative branding');
}
for (const token of ['.button.button-ghost', '.button.button-dark', '.contact-card .button.button-outline-paper']) {
  assert.ok(css.includes(token), 'Missing action CSS: ' + token);
}
assert.equal((css.match(/\{/g) || []).length, (css.match(/\}/g) || []).length, 'CSS braces mismatch');
console.log(`PASS: five languages, studio buttons, and shared styles on ${pages.length} pages.`);
