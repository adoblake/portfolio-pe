/* Guard the 2DAY entry points: Home opens the 2DAY project page, and that page
   launches the live app (never the old embedded demo). */
const fs = require('node:fs');
const assert = require('node:assert/strict');

const url = 'https://adoblake.github.io/2DAY-APP/';
const home = fs.readFileSync('index.html', 'utf8');
const page = fs.readFileSync('2day.html', 'utf8');
const translations = fs.readFileSync('i18n.js', 'utf8');
const legacy = fs.readFileSync('assets/2day/latest/index.html', 'utf8');

assert.match(home, /<a class="work-tile" href="2day\.html">/, 'Home must open the 2DAY project page');
assert.match(page, /<a href="https:\/\/adoblake\.github\.io\/2DAY-APP\/" rel="noopener noreferrer" target="_blank" data-i18n="Try live 2DAY app">/,
  '2DAY page must launch the live app');
assert.match(page, /<a class="next-link" href="bucketlist\.html">/, '2DAY page must lead to the next project');
for (const source of [home, page]) {
  assert.ok(!source.includes('assets/2day/latest/index.html'), 'Outdated embedded 2DAY link still wired');
}
assert.ok(legacy.includes('<meta http-equiv="refresh" content="0; url=' + url), 'Old demo path must redirect');
assert.ok(legacy.includes('window.location.replace'), 'JavaScript redirect fallback missing');
assert.ok(legacy.includes('<a href="' + url), 'No-JS fallback link missing');
assert.ok(translations.includes("'[data-i18n-aria-label]'"), 'Language selector does not localize aria labels');
const l = translations.match(/const launchLabels = (\{.*?\});\n  for \(const language/);
assert.ok(l, '2DAY translations missing');
const labels = JSON.parse(l[1]);
for (const lang of ['es','fr','zh','ja']) {
  assert.ok(labels[lang]?.['Try live 2DAY app'], lang + ': missing live-app text');
}
console.log('PASS: Home → 2DAY page → live app, next-project link, old-link redirect, translated launch label.');
