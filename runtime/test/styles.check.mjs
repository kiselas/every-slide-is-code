// Every style of scripts/styles.mjs, on every slide of the template, in English and with Russian titles, must pass the linter without a finding.
// The chart and diagram recipes of 07-charts.md and 08-diagrams.md run here too, exactly as they are printed.
// Usage: npm run test:styles [-- board,poster]   (needs Chrome and the network for the fonts; four decks are checked at a time)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STYLES, newDeck, preview } from '../../scripts/styles.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'deck-kit-styles-'));
const only = process.argv[2]?.split(','), ids = Object.keys(STYLES).filter(id => !only || only.includes(id));
const RU = {
  'A title that<br>makes a claim': 'Расходы перестали<br>расти в июне', 'New customers stall in three places': 'Новые клиенты застревают в трёх местах',
  'Team C closes tickets twice as fast': 'Команда В закрывает заявки вдвое быстрее', 'Costs flattened after the switch': 'После перехода расходы перестали расти',
  'Three steps, one loop': 'Три шага, один цикл', 'Same object, new role': 'Тот же предмет, новая роль', 'Approve the pilot<br>by 14 October': 'Согласовать пилот<br>до 14 октября',
  'They type in data we already have': 'Вводят данные, которые у нас уже есть', 'Nobody tells them what comes next': 'Никто не говорит, что будет дальше',
};
const jobs = ids.flatMap(id => [[`${id}, English`, newDeck(id, false)], [`${id}, Russian`, Object.entries(RU).reduce((h, [a, b]) => {
  if (!h.includes(`>${a}<`) && !h.includes(`</b>${a}<`)) throw new Error(`the template no longer has "${a}": update RU in styles.check.mjs`);
  return h.replace(a, b);
}, newDeck(id, true))]]);
const say = { title: 'После июньского перехода расходы перестали расти', lede: 'Одна строка о том, почему это важно.', kicker: 'Итоги квартала', foot: 'Имя докладчика' };
jobs.push(['three titles, Russian', preview(ids.slice(0, 3), say, true)]);

if (!only) {
  const md = ['07-charts.md', '08-diagrams.md'].map(f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n')).join('\n');
  const code = lang => [...md.matchAll(new RegExp('```' + lang + '\\n([\\s\\S]*?)```', 'g'))].map(m => m[1]);
  const js = code('js').filter(b => b.includes('Deck.slide(')), names = js.map(b => b.match(/Deck\.slide\('(\w+)'/)[1]);
  const body = names.map(n => `<section class="slide" id="${n}"><h2>The ${n} recipe runs as printed</h2>${n === 'table' ? code('html')[0] : '<svg class="chart" width="1620" height="560" viewBox="0 0 1620 560" style="margin-top:80px; overflow:visible"></svg>'}<aside class="notes"><p>Recipe.</p></aside></section>`).join('\n');
  const html = newDeck('editorial', false).replace(/(<div class="deck"[^>]*>)[\s\S]*?\n<\/div>\n\n(<script id="deck-kit-js">)/, (_, a, b) => `${a}\n${body}\n</div>\n\n${b}`)
    .replace(/<script>\n\/\/ ── Slide code\.[\s\S]*?<\/script>\n/, () => `<script>\n${js.join('\n')}\n</script>\n`).replace('</style>\n</head>', () => `${code('css').join('\n')}\n</style>\n</head>`);
  jobs.push([`recipes: ${names.join(', ')}`, html]);
}
let failed = 0;
const check = async ([name, html], k) => {
  const f = path.join(dir, `${k}.html`); fs.writeFileSync(f, html);
  const out = await new Promise(done => { let s = ''; const p = spawn(process.execPath, [path.join(root, 'export/deck.mjs'), 'check', f, '--workers', '1']); p.stdout.on('data', d => { s += d; }); p.stderr.on('data', d => { s += d; }); p.on('close', () => done(s)); });
  const ok = /^check: \d+ rest frames, 0 errors, 0 warnings/m.test(out);
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${name}${ok ? '' : `\n${out.trim().split('\n').map(l => '      ' + l.slice(0, 220)).join('\n')}`}`);
};
const queue = jobs.map((j, k) => [j, k]);
await Promise.all(Array.from({ length: 4 }, async () => { for (let q; (q = queue.shift());) await check(...q); }));
fs.rmSync(dir, { recursive: true, force: true });
console.log(`${jobs.length} decks, ${failed} with findings`);
process.exitCode = failed ? 1 : 0;
