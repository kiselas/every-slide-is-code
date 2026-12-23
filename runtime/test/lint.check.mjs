// The linter must catch text that is cut or that runs into other text, and must stay quiet on the shipped decks' layouts.
// Builds a small deck with one known defect per slide, runs `deck.mjs check` on it, and compares the findings.
// Usage: npm run test:lint   (needs Chrome; CHROME_PATH for another binary)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const note = '<aside class="notes"><p>Note.</p></aside>';
const slides = {
  'cut-inset':     ['clipped-text', '<h2 style="clip-path:inset(-40% -8% 0 -8%)">Happy pygmy</h2>'],
  'dollar-touch':  ['touches', '<div style="font-size:120px;line-height:.9">RAISING</div><div style="font-size:380px;line-height:.8;margin-top:-24px">$4M</div>'],
  'mask-at-rest':  [null, '<h2 data-anim="mask">Happy pygmy</h2>'],
  'mask-two-line': [null, '<h2 data-anim="mask">Happy pygmy<br>by 14 October</h2>'],
  'dollar-clear':  [null, '<div style="font-size:120px;line-height:.9">RAISING</div><div style="font-size:380px;line-height:.8;margin-top:90px">$4M</div>'],
  'photo-bad':     ['low-contrast', '<h2 style="background:linear-gradient(90deg,#fff,#eee);color:#ddd;padding:20px">Pale on pale</h2>'],
  'grid-fine':     [null, '<h2 style="background:repeating-linear-gradient(0deg,#111 0 2px,#fff 2px 60px);padding:20px">Dark on grid</h2>'],
  'no-cyrillic':   ['missing-glyph', '<h2 style="font-family:\'Latin Only\',Arial,sans-serif">Привет</h2>'],
  'has-latin':     [null, '<h2 style="font-family:\'Latin Only\',Arial,sans-serif">Hello</h2>'],
  'row-dark':      ['low-contrast', '<table><tr style="background:#111"><td>Dark row</td></tr></table>'],
  'tight-title':   [null, '<h2>Two lines of one title,<br>gypsy lights below</h2>'],
};
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>lint fixture</title>
<style id="deck-kit-css">\n${read('runtime/deck.css')}\n</style>
<style>@font-face{font-family:'Latin Only';src:local('Arial'),local('Liberation Sans');unicode-range:U+0000-00FF}.slide{background:#fff;color:#111;font:700 150px/.92 Arial,"Liberation Sans",sans-serif;padding:120px 150px}.slide h2{margin:0;font:inherit}</style></head><body>
<div class="deck">${Object.entries(slides).map(([id, [, body]]) => `<section class="slide" id="${id}" data-title="${id}">${body}${note}</section>`).join('\n')}</div>
<script id="deck-kit-js">\n${read('runtime/deck.js').trim().replace(/<\/script/gi, '<\\/script')}\n</script></body></html>`;

const file = path.join(os.tmpdir(), `deck-kit-lint-${process.pid}.html`);
fs.writeFileSync(file, html);
const r = spawnSync(process.execPath, [path.join(root, 'export/deck.mjs'), 'check', file, '--workers', '1'], { encoding: 'utf8' });
fs.rmSync(file, { force: true });
const lines = r.stdout.split('\n').filter(l => /^(ERR|warn) /.test(l));
let failed = 0;
const need = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'}  ${what}`); if (!ok) failed++; };
need(new RegExp(`^check: ${Object.keys(slides).length} rest frames`, 'm').test(r.stdout), 'the fixture was checked');
for (const [id, [kind]] of Object.entries(slides)) {
  const own = lines.filter(l => l.includes(id));
  need(kind ? own.length === 1 && own[0].includes(kind) : own.length === 0, `${id}: ${kind ? `reports ${kind}` : 'no findings'}`);
}
if (failed) { console.error(`\n${r.stdout}\n${r.stderr}`); process.exit(1); }
