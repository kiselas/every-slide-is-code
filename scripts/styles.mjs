#!/usr/bin/env node
// Choose the look before building: the same title in three styles, then a starter deck in the one that was picked.
//   node scripts/styles.mjs --list
//   node scripts/styles.mjs --preview titles.html --title "Costs flattened after the switch" --lede "..." --kicker "..." --foot "..." --pick board,poster,ledger
//   node scripts/styles.mjs --new my-deck.html --style board [--lang ru]
// The language is read from the text (Cyrillic or Latin) unless --lang is given: it decides the fonts. 04-slide-design.md, "Choose the look first".
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const F = (query, display, text) => ({ query, display, text });

// Every style is a set of tokens for the template's :root plus a few rules. "&" is the slide.
// A style may only restyle what the template has: .kicker h1 h2 .lede .foot .list .big .chart .node .card.
// runtime/test/styles.check.mjs lints each one on every template slide, in Latin and in Cyrillic.
export const STYLES = {
  board: { name: 'Departure board', fits: 'schedules, logistics, operations, anything that runs late', example: 'examples/board',
    latin: F('JetBrains+Mono:wght@700&family=Golos+Text:wght@400;500;700', "'JetBrains Mono', Consolas, monospace", "'Golos Text', Arial, sans-serif"),
    vars: { bg: '#121314', ink: '#f5f2e9', muted: '#a6a49c', line: '#383a3c', accent: '#ffc51f', 'accent-soft': '#5c4a10', 'on-accent': '#121314', panel: '#222426', letterbox: '#000' },
    css: `& .kicker { display: inline-block; background: var(--accent); color: #121314; padding: 14px 18px; letter-spacing: 0; text-transform: none; font: 700 26px/1 var(--text); }
& h1 { font: 700 138px/1.24 var(--display); letter-spacing: 0; text-transform: uppercase; width: round(down, 1620px, 1ch);
  background: linear-gradient(transparent calc(50% - 2px), var(--bg) calc(50% - 2px) calc(50% + 2px), transparent calc(50% + 2px)) 0 0 / 100% 1lh, linear-gradient(transparent calc(100% - 10px), var(--bg) calc(100% - 10px)) 0 0 / 100% 1lh, repeating-linear-gradient(90deg, var(--panel) 0 calc(1ch - 6px), var(--bg) calc(1ch - 6px) 1ch); }
& h2 { font: 700 76px/1.08 var(--text); letter-spacing: -.02em; }
& .big { font-family: var(--display); font-weight: 700; } & .list li b, & .card span { font-family: var(--text); font-weight: 700; } & .card { border-radius: 8px; }` },

  poster: { name: 'Swiss poster', fits: 'campaigns, public decisions, one number that must stick', example: 'examples/poster',
    latin: F('Archivo:wdth,wght@75..125,400..900', "'Archivo', 'Helvetica Neue', Arial, sans-serif", "'Archivo', 'Helvetica Neue', Arial, sans-serif"),
    cyrillic: F('Golos+Text:wght@400..900', "'Golos Text', Arial, sans-serif", "'Golos Text', Arial, sans-serif"),
    vars: { bg: '#f3f1eb', ink: '#111111', muted: '#5f5d58', line: '#cfccc4', accent: '#d21c25', 'accent-soft': '#f6c9c8', panel: '#f3f1eb', progress: '#111111' },
    css: `& .kicker { color: var(--ink); letter-spacing: 0; text-transform: none; font: 600 26px/1 var(--text); }
& h1 { font: 900 176px/.9 var(--display); letter-spacing: -.045em; max-width: 1240px; } & h2 { font: 800 82px/1 var(--display); letter-spacing: -.035em; }
& .lede { font-weight: 500; color: var(--ink); max-width: 900px; } & .big { font-weight: 900; } & .list li b, & .card span { font-weight: 800; } & .card { border-radius: 0; }
&:has(h1)::before { content: ''; position: absolute; left: 1370px; top: 240px; width: 600px; height: 600px; border: 150px solid var(--accent); border-radius: 50%; }` },

  blueprint: { name: 'Blueprint', fits: 'architecture, hardware, engineering proposals', example: 'examples/blueprint',
    latin: F('Saira+Semi+Condensed:wght@500;600&family=B612+Mono:wght@400;700', "'Saira Semi Condensed', 'Arial Narrow', Arial, sans-serif", "'B612 Mono', Consolas, monospace"),
    cyrillic: F('Sofia+Sans+Semi+Condensed:wght@500;600&family=JetBrains+Mono:wght@400;600', "'Sofia Sans Semi Condensed', 'Arial Narrow', Arial, sans-serif", "'JetBrains Mono', Consolas, monospace"),
    vars: { bg: '#17324d', ink: '#eef5fa', muted: '#a3c0d6', line: '#4f7191', accent: '#ffb52e', 'accent-soft': '#6b5a2c', 'on-accent': '#17324d', panel: '#17324d', letterbox: '#0d1f31' },
    css: `& { background: repeating-linear-gradient(0deg, transparent 0 29px, rgba(163,192,214,.10) 29px 30px), repeating-linear-gradient(90deg, transparent 0 29px, rgba(163,192,214,.10) 29px 30px), var(--bg); }
&::before { content: ''; position: absolute; inset: 48px; border: 3px solid var(--ink); }
& .kicker { letter-spacing: .02em; text-transform: none; font-weight: 400; } & h1 { font: 600 150px/.98 var(--display); letter-spacing: -.015em; } & h2 { font: 600 84px/1.04 var(--display); }
& .lede { font-size: 32px; line-height: 1.5; color: var(--ink); } & .list li { font-size: 34px; } & .list li b, & .card span, & .big { font-weight: 600; } & .card { border-radius: 0; } & .node text { font-size: 26px; }` },

  magazine: { name: 'Magazine', fits: 'stories about people and places, fundraising, brand', example: 'examples/magazine',
    latin: F('Bodoni+Moda:ital,opsz,wght@0,6..96,500..700;1,6..96,500..700&family=Hanken+Grotesk:wght@400;500;600', "'Bodoni Moda', Didot, 'Times New Roman', serif", "'Hanken Grotesk', 'Helvetica Neue', Arial, sans-serif"),
    cyrillic: F('Playfair+Display:ital,wght@0,500..700;1,500..700&family=Golos+Text:wght@400;500;600', "'Playfair Display', 'Times New Roman', serif", "'Golos Text', Arial, sans-serif"),
    vars: { bg: '#f7f5f0', ink: '#15181a', muted: '#62645f', line: '#d5d2c9', accent: '#1f6a70', 'accent-soft': '#cfe2e1', panel: '#ffffff', progress: 'transparent' },
    css: `& .kicker { text-transform: none; letter-spacing: 0; font: 500 26px/1 var(--text); }
& h1 { font: 600 150px/1 var(--display); font-optical-sizing: none; font-variation-settings: 'opsz' 26; letter-spacing: -.03em; } & h2 { font: 600 84px/1.08 var(--display); font-optical-sizing: none; font-variation-settings: 'opsz' 26; }
& .big { font-weight: 600; font-style: italic; font-variant-numeric: lining-nums; } & .card { border-radius: 0; } &:has(h1) h1, &:has(h1) .lede { max-width: 1010px; }
&:has(h1)::before { content: ''; position: absolute; left: 1240px; top: 0; right: 0; bottom: 0; background: linear-gradient(172deg, transparent 72%, #2c4a55 72.2%), linear-gradient(187deg, transparent 60%, #5d7a84 60.2%), linear-gradient(176deg, transparent 52%, #93a6aa 52.2%), radial-gradient(circle at 62% 40%, #fff3d6 0 5%, rgba(255,226,178,.65) 9%, transparent 34%), linear-gradient(#6f8da3, #e9c9a4 46%, #d9b48f); }`,
    wide: `& h1 { font-size: 132px; line-height: 1.06; } & h2 { font-size: 74px; line-height: 1.14; } & .big { font-size: 320px; margin-bottom: 70px; }` },

  receipt: { name: 'Receipt', fits: 'food, retail, unit economics, waste', example: 'examples/demo',
    latin: F('Big+Shoulders+Display:wght@800;900&family=IBM+Plex+Mono:wght@400;500;600', "'Big Shoulders Display', Impact, 'Arial Narrow', sans-serif", "'IBM Plex Mono', Consolas, monospace"),
    cyrillic: F('Sofia+Sans+Extra+Condensed:wght@800;900&family=IBM+Plex+Mono:wght@400;500;600', "'Sofia Sans Extra Condensed', Impact, 'Arial Narrow', sans-serif", "'IBM Plex Mono', Consolas, monospace"),
    vars: { bg: '#f2eee5', ink: '#1c1b18', muted: '#6a6458', line: '#cbc3b2', accent: '#dd4428', 'accent-text': '#ba2100', 'accent-soft': '#f7cfc2', panel: '#fbf9f3', 'on-accent': '#1c1b18' },
    css: `& h1 { font: 900 236px/.84 var(--display); text-transform: uppercase; letter-spacing: -.01em; } & h2 { font: 800 104px/.96 var(--display); text-transform: uppercase; letter-spacing: 0; }
& .lede { font-size: 32px; } & .list li { font-size: 34px; } & .list li b, & .card span { font-weight: 800; } & .big { font-weight: 900; } & .card { border-radius: 0; } & .node text { font-size: 27px; }
&::before { content: ''; position: absolute; left: 150px; right: 150px; top: 76px; border-top: 4px dashed var(--ink); }
&:has(h1)::after { content: ''; position: absolute; right: 150px; bottom: 84px; width: 300px; height: 96px; background: repeating-linear-gradient(90deg, var(--ink) 0 4px, transparent 4px 9px, var(--ink) 9px 18px, transparent 18px 22px, var(--ink) 22px 25px, transparent 25px 34px); }` },

  editorial: { name: 'Editorial', fits: 'strategy, essays, reports that people read alone', example: 'template',
    latin: F('Instrument+Serif&family=Instrument+Sans:wght@400;500;600', "'Instrument Serif', Georgia, serif", "'Instrument Sans', system-ui, sans-serif"),
    cyrillic: F('Prata&family=Golos+Text:wght@400;500;600', "'Prata', Georgia, serif", "'Golos Text', Arial, sans-serif"),
    vars: { bg: '#f4f2ee', ink: '#16161a', muted: '#6a665e', line: '#d8d3c9', accent: '#2b4fe0', 'accent-soft': '#dde3fb', panel: '#ffffff' },
    css: `& h1 { line-height: .98; } &:has(h1)::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 26px; background: var(--accent); }`,
    wide: `& h1 { font-size: 132px; line-height: 1.1; } & h2 { font-size: 70px; line-height: 1.16; } & .big { font-size: 300px; }` },

  notebook: { name: 'Lab notebook', fits: 'research, experiments, a design still in progress', example: 'examples/sketch',
    latin: F('Kalam:wght@400;700&family=Work+Sans:wght@400;500;600', "'Kalam', 'Segoe Print', cursive", "'Work Sans', Arial, sans-serif"),
    cyrillic: F('Caveat:wght@500;700&family=Golos+Text:wght@400;500;600', "'Caveat', 'Segoe Print', cursive", "'Golos Text', Arial, sans-serif"),
    vars: { bg: '#fbf9f1', ink: '#1f2a44', muted: '#59627a', line: '#c9c3b0', accent: '#d03a27', 'accent-text': '#b93021', 'accent-soft': '#fbe28a', panel: '#ffffff' },
    css: `& { background: linear-gradient(90deg, transparent 98px, rgba(208,58,39,.55) 98px 101px, transparent 101px), repeating-linear-gradient(0deg, transparent 0 39px, #dfe5ea 39px 40px), repeating-linear-gradient(90deg, transparent 0 39px, #dfe5ea 39px 40px), var(--bg); }
& .kicker { text-transform: none; letter-spacing: 0; font: 500 28px/1 var(--text); } & h1 { font: 700 150px/1.04 var(--display); letter-spacing: -.01em; } & h2 { font: 700 84px/1.12 var(--display); }
& .list li b, & .card span, & .big { font-weight: 700; } & .card { border-radius: 30px 44px 26px 50px; }` },

  stage: { name: 'Dark stage', fits: 'launches, conference talks in a dark room', example: 'examples/showcase',
    latin: F('Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;600', "'Space Grotesk', Arial, sans-serif", "'JetBrains Mono', Consolas, monospace"),
    cyrillic: F('Unbounded:wght@500;700&family=JetBrains+Mono:wght@400;600', "'Unbounded', Arial, sans-serif", "'JetBrains Mono', Consolas, monospace"),
    vars: { bg: '#15130f', ink: '#f1ece2', muted: '#aaa292', line: '#3b362d', accent: '#ff5a1f', 'accent-text': '#ff7a48', 'accent-soft': '#7a3014', 'on-accent': '#15130f', panel: '#24211b', letterbox: '#000' },
    css: `& { background: radial-gradient(circle at 88% 6%, #4a2a16 0, #15130f 46%); } & h1 { font: 700 156px/.98 var(--display); letter-spacing: -.045em; } & h2 { font: 700 78px/1.06 var(--display); letter-spacing: -.03em; }
& .lede { font-size: 33px; } & .big { font-weight: 700; } & .list li { font-size: 34px; } & .list li b, & .card span { font-weight: 700; } & .node text { font-size: 26px; }`,
    wide: `& h1 { font-size: 108px; line-height: 1.12; } & h2 { font-size: 56px; line-height: 1.24; } & .big { font-size: 280px; }` },

  ledger: { name: 'Ledger', fits: 'finance, board reviews, audits, budgets',
    latin: F('Newsreader:opsz,wght@6..72,400..600&family=Public+Sans:wght@400;500;600', "'Newsreader', Georgia, serif", "'Public Sans', Arial, sans-serif"),
    cyrillic: F('Source+Serif+4:opsz,wght@8..60,400..600&family=IBM+Plex+Sans:wght@400;500;600', "'Source Serif 4', Georgia, serif", "'IBM Plex Sans', Arial, sans-serif"),
    vars: { bg: '#fbfaf5', ink: '#1f2a44', muted: '#616a7c', line: '#ccd3cb', accent: '#0f7b5f', 'accent-soft': '#cfe9de', panel: '#ffffff' },
    css: `&::before { content: ''; position: absolute; left: 150px; right: 150px; top: 74px; height: 8px; border-top: 5px solid var(--ink); border-bottom: 2px solid var(--ink); }
&:has(h1)::after { content: ''; position: absolute; left: 1696px; width: 6px; top: 81px; bottom: 0; border: solid #d9a3a0; border-width: 0 2px; }
& .kicker { text-transform: none; letter-spacing: 0; font: 500 26px/1 var(--text); } & h1 { font: 500 156px/.98 var(--display); letter-spacing: -.03em; max-width: 1480px; } & h2 { font: 500 84px/1.04 var(--display); letter-spacing: -.02em; } & .card { border-radius: 0; }` },

  terminal: { name: 'Terminal', fits: 'developer tools, incidents, command-line products',
    latin: F('JetBrains+Mono:wght@400;500;700', "'JetBrains Mono', Consolas, monospace", "'JetBrains Mono', Consolas, monospace"),
    vars: { bg: '#0f1110', ink: '#d8f3dc', muted: '#85aa8b', line: '#2c3a30', accent: '#ffd166', 'accent-soft': '#5a4a1c', 'on-accent': '#0f1110', panel: '#18201b', letterbox: '#000' },
    css: `& .kicker { text-transform: none; letter-spacing: 0; font-weight: 500; font-size: 26px; } & .kicker::before { content: '~/ '; color: var(--muted); }
& h1 { font: 700 112px/1.14 var(--display); letter-spacing: -.045em; } & h1::before { content: '>'; position: absolute; margin-left: -.72em; color: var(--accent); } & h2 { font: 700 62px/1.18 var(--display); letter-spacing: -.035em; }
& .lede { font-size: 32px; line-height: 1.5; } & .big { font-weight: 700; font-size: 300px; } & .list li { font-size: 34px; } & .list li b, & .card span { font-weight: 700; font-size: 34px; } & .card { border-radius: 0; } & .node text { font-size: 26px; }` },
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const cyr = s => /[\u0400-\u04ff]/.test(s);
const LINK = /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/;
const LOCAL = { letterbox: '--dk-letterbox', progress: '--dk-progress' };
const link = fonts => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${[...new Set(fonts.flatMap(f => `family=${f.query}`.split('&')))].join('&')}&display=block">`;
const tokens = (s, f) => `${Object.entries({ ...s.vars, display: f.display, text: f.text }).map(([k, v]) => `${LOCAL[k] || `--${k}`}: ${v};`).join(' ')} --dk-mark: var(--accent-soft); --dk-card: var(--bg);${s.vars.progress ? '' : ' --dk-progress: var(--accent);'}`;
const rules = (s, scope, ru) => `${s.css}${ru && s.wide ? `\n${s.wide}` : ''}`.replace(/&/g, scope);
const fontsOf = (s, ru) => (ru && s.cyrillic) || s.latin;
const get = id => { if (!Object.hasOwn(STYLES, id)) throw new Error(`no style "${id}"; one of: ${Object.keys(STYLES).join(', ')}`); return STYLES[id]; };
// the template with other fonts, another language and more CSS after its own
const template = (fonts, ru, css) => fs.readFileSync(path.join(root, 'template/deck.html'), 'utf8').replace(/\r\n/g, '\n')
  .replace(LINK, () => link(fonts)).replace('<html lang="en">', `<html lang="${ru ? 'ru' : 'en'}">`).replace('</style>\n</head>', () => `\n${css}\n</style>\n</head>`);

export function newDeck(id, ru) {
  const s = get(id), f = fontsOf(s, ru);
  return template([f], ru, `/* ── Style: ${s.name} (scripts/styles.mjs). These tokens override the ones above; rename and edit them freely. */
:root { ${tokens(s, f)} }
.slide { isolation: isolate; } .slide::before, .slide::after { z-index: -1; }
${rules(s, '.slide', ru)}`);
}

export function preview(ids, t, ru) {
  const list = ids.map(id => [id, get(id)]);
  const css = list.map(([id, s]) => {
    const me = `[data-style="${id}"]`;
    return `/* ${s.name} */\n${me} { ${tokens(s, fontsOf(s, ru))} background: var(--bg); color: var(--ink); font-family: var(--text); isolation: isolate; } ${me}::before, ${me}::after { z-index: -1; }\n${rules(s, me, ru)}`;
  }).join('\n');
  const slides = list.map(([id, s], i) => `  <section class="slide" id="${id}" data-style="${id}" data-title="${i + 1}. ${s.name}">
    ${t.kicker ? `<p class="kicker" data-anim="fade">${esc(t.kicker)}</p>` : ''}
    <h1 data-fit="3" data-anim="mask">${esc(t.title)}</h1>
    ${t.lede ? `<p class="lede" style="margin-top:56px" data-anim="rise" data-delay=".5">${esc(t.lede)}</p>` : ''}
    ${t.foot ? `<p class="foot" data-anim="fade" data-delay=".9">${esc(t.foot)}</p>` : ''}
    <aside class="notes"><p>${i + 1}. ${s.name}: ${s.fits}. To start the deck in it: node scripts/styles.mjs --new deck.html --style ${id}</p></aside>
  </section>`).join('\n\n');
  return template(list.map(([, s]) => fontsOf(s, ru)), ru, css).replace('<title>Deck title</title>', () => `<title>${esc(t.title)}: ${list.length} styles</title>`)
    .replace(/(<div class="deck"[^>]*>)[\s\S]*?\n<\/div>\n\n(<script id="deck-kit-js">)/, (_, a, b) => `${a.replace(/ data-chrome="[^"]*"/, '')}\n\n${slides}\n\n</div>\n\n${b}`)
    .replace(/<script>\n\/\/ ── Slide code\.[\s\S]*?<\/script>\n/, '');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf(`--${k}`); return i < 0 || a[i + 1] == null || a[i + 1].startsWith('--') ? d : a[i + 1]; };
  try {
    if (a.includes('--list') || !a.length) {
      for (const [id, s] of Object.entries(STYLES)) console.log(`${id.padEnd(10)} ${s.name.padEnd(16)} ${s.fits}${s.example ? `  (${s.example})` : ''}`);
    } else if (a.includes('--preview')) {
      const out = opt('preview'), title = opt('title'), ids = (opt('pick') || '').split(',').filter(Boolean);
      if (!out || !title || !ids.length) throw new Error('usage: styles.mjs --preview titles.html --title "..." --pick a,b,c [--lede "..." --kicker "..." --foot "..." --lang ru]');
      const ru = opt('lang') ? opt('lang') === 'ru' : cyr(title);
      fs.writeFileSync(out, preview(ids, { title, lede: opt('lede'), kicker: opt('kicker'), foot: opt('foot') }, ru));
      console.log(`titles: ${out}\n${ids.map((id, i) => `  ${i + 1}. ${STYLES[id].name} (${id}): ${STYLES[id].fits}`).join('\n')}\nto see them side by side: node export/deck.mjs sheet ${out} titles.png --cols ${Math.min(3, ids.length)}`);
    } else if (a.includes('--new')) {
      const out = opt('new'), id = opt('style');
      if (!out || !id) throw new Error('usage: styles.mjs --new my-deck.html --style board [--lang ru]');
      if (fs.existsSync(out)) throw new Error(`${out} already exists`);
      fs.writeFileSync(out, newDeck(id, opt('lang') === 'ru'));
      console.log(`deck: ${out} (the starter deck in the ${STYLES[id].name} style)`);
    } else throw new Error('one of --list, --preview, --new');
  } catch (e) { console.error(e.message); process.exit(1); }
}
