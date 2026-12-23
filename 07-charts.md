# Charts

## Choose the chart from the question

| The slide says… | Chart |
|---|---|
| A is bigger than B | bars, sorted, one highlighted |
| It went up / down | line; area if volume matters |
| How the total splits | stacked bar or a donut with at most 4 parts; bars if parts must be compared |
| What got us from X to Y | waterfall |
| One in N | unit chart (a grid of squares) |
| How big the market is | nested circles (TAM/SAM/SOM), with the numbers written in |
| Where we sit | 2×2 matrix with labelled dots |
| Plan vs actual | bars or a line with a target marker; red only for misses |
| One number | big number and its comparison, not a chart |
| Where the values pile up | histogram |
| When, across two dimensions (day and hour) | heatmap with the number in every cell |
| The same thing in six places | small multiples: one panel each, one scale for all |
| Before and after, for several items | slopegraph |
| What runs when, and what waits | Gantt bars |
| Exact values that people will quote | a table, one row highlighted |
| Conversion through stages | funnel or bars with the drop-off annotated |

The title states the answer ("Team C closes tickets twice as fast"). The chart proves it. The highlight points at the proof.

## Honest charts

- Bars start at zero. Lines may start elsewhere; mark the axis.
- No 3D, no dual axes. Two series with different units are two charts, or both indexed to 100.
- Pies and donuts: 2–4 parts, sorted, starting at twelve o'clock.
- Label values on the marks rather than forcing a trip to the axis; keep axes and grids light (the `rule` colour, dashed).
- Annotate the point on the chart itself ("Switch in June", "16-point gap"), not in a legend.
- Colour: the series that matters gets the accent, everything else is ink or muted.
- Write the unit and the period on the chart; the source in the footer.

## Pattern: build in setup, animate in frame

```js
Deck.slide('bars', {
  steps: 1,
  setup(el, { svg, scaleBand, scaleLinear }) {
    const g = el.querySelector('svg'), data = [['A', 41], ['B', 47], ['C', 96], ['D', 38]];
    const x = scaleBand(data.map(d => d[0]), [0, 1620], { padding: .38 });
    const y = scaleLinear([0, 100], [480, 20]);
    el._bars = data.map(([k, v], i) => ({ i, v, win: k === 'C',
      rect: svg('rect', { x: x(k), width: x.bw, rx: 6, fill: 'var(--accent)' }, g),
      val:  svg('text', { x: x(k) + x.bw / 2, 'text-anchor': 'middle' }, g) }));
    el._y = y;
  },
  frame(el, st) {
    for (const b of el._bars) {
      const p = st.p(0, b.i * .08, 1, Deck.ease.outExpo);          // grow, staggered
      const h = (480 - el._y(b.v)) * p;
      b.rect.setAttribute('y', 480 - h); b.rect.setAttribute('height', h);
      b.val.setAttribute('y', 462 - h); b.val.textContent = Math.round(b.v * p);
      const fade = b.win ? 1 : Deck.lerp(1, .22, st.p(1, 0, .5));  // step 1: the others step back
      b.rect.style.opacity = fade;
    }
  },
});
```

`setup` creates the marks once with the scales. `frame` sets geometry from `st.p(...)`. The rest frame of step 0 is the full chart; step 1 adds the highlight.

## Recipes

**Bars growing.** As above. Horizontal bars (a ranking) grow along x: set `width`. Put the value label at the end of the bar and move it with the bar.

**Line drawing itself.** One path with `pathLength="1"`, then `path.style.strokeDasharray = `${p} 1``. A dot at the head: `Deck.pointAt(path, p)`. For several series or an area under the line, clip the whole group with a `<clipPath>` rect whose width grows with p; the area, the lines and the fill of a gap between two lines then reveal together (demo slides 4 and 10).

```js
const clip = svg('clipPath', { id: 'trend-clip' }, svg('defs', {}, g));
el._clip = svg('rect', { x: 0, y: 0, width: 0, height: 1080 }, clip);
svg('g', { 'clip-path': 'url(#trend-clip)' }, g);   // put the lines and the area in here
// frame: el._clip.setAttribute('width', 1400 * st.p(0, 0, 1.8, Deck.ease.inOutCubic));
```

**Donut.** One path per part; in `frame`, grow each part's end angle with its own delay: `arcPath(cx, cy, r0, r1, a0, lerp(a0, a1, p))`. Leave a small gap (0.012 rad) between parts. A number in the hole says what the donut means ("15× return").

**Waterfall.** The start and end totals grow from the baseline; each change is a floating bar that drops from the previous level, one per step, with a dashed connector at the level. The final total gets the "good" colour and the headline delta (demo slide 8).

**Unit chart.** A 10×10 grid of squares, one per unit. Step 0: squares appear in a diagonal wave (`delay = (row + col) * 0.028`). Step 1: the N that matter change colour with a seeded order (demo slide 2). Give each square `transformBox: 'fill-box', transformOrigin: 'center'` before scaling it.

**Nested circles (market size).** Three circles resting on one baseline, outer to inner, one per step, each labelled inside with the count and the value. The innermost one, the target, gets the accent.

**2×2 matrix.** A square with dashed midlines, axis labels at the ends ("Guesses waste → Weighs waste"), competitor dots in a stagger, your dot last with a pulse (`st.life`) and the accent.

**Big number.** `<div data-anim="count">$3,900</div>`: it counts up to the text in the markup, so the rest frame is exactly what you wrote. Use `tabular-nums` (the runtime sets it) so digits do not jitter.

**Plan vs actual.** Bars for actuals, a short horizontal tick for the plan on each bar; misses in the accent, hits in ink.

**Table.** A real `<table>`, so the PDF text stays selectable. Numbers are right-aligned with tabular figures, the unit is in the header, only horizontal rules, at most 5 rows by 4 columns. The row that proves the title gets the accent on a step; the others stay readable.

```html
<table class="t">
  <tr><th>Team</th><th class="n">Tickets a day</th><th class="n">Hours to close</th></tr>
  <tr><td>Mail</td><td class="n">41</td><td class="n">9.5</td></tr>
  <tr class="win"><td>Chat</td><td class="n">96</td><td class="n">4.1</td></tr>
</table>
```
```css
.t { border-collapse: collapse; width: 1300px; margin-top: 70px; font-size: 36px; }
.t th { font-weight: 500; font-size: 26px; color: var(--muted); text-align: left; padding: 0 24px 16px; border-bottom: 3px solid var(--ink); }
.t td { padding: 24px; border-bottom: 1px solid var(--line); } .t .n { text-align: right; font-variant-numeric: tabular-nums; }
```
```js
Deck.slide('table', { steps: 1, frame(el, st) {   // Deck.mix takes hex colours; for a variable or transparency let CSS mix
  el.querySelector('.win').style.background = `color-mix(in srgb, var(--accent-soft) ${100 * st.p(1, 0, .4)}%, transparent)`;
} });
```

**Heatmap.** Rows by columns, the number in every cell, and four or five flat tones instead of a smooth ramp: on a ramp there is always a middle tone on which neither dark nor light text reads. Cells appear along the diagonal; a step dims everything outside the block the title talks about (`examples/board`, slide 4).

```js
Deck.slide('heat', {
  steps: 1,
  setup(el, { svg, scaleBand }) {
    const g = el.querySelector('svg'), rows = ['Mon', 'Tue', 'Wed'], cols = ['6-9', '9-12', '12-15', '15-18', '18-21'];
    const V = [[9, 16, 24, 41, 55], [8, 14, 21, 44, 49], [11, 17, 23, 46, 53]];
    const TONE = ['#ece9e1', '#d5dbf5', '#a9b8f0', '#4f6be6', '#2440b8'], tone = v => Math.min(4, Math.floor(v / 12));
    const x = scaleBand(cols, [120, 1620], { padding: .04 }), y = scaleBand(rows, [50, 470], { padding: .06 });
    cols.forEach(c => svg('text', { x: x(c) + x.bw / 2, y: 30, 'text-anchor': 'middle', text: c }, g));
    rows.forEach(r => svg('text', { x: 0, y: y(r) + y.bw / 2 + 9, text: r }, g));
    el._cells = V.flatMap((row, r) => row.map((v, c) => {
      const o = svg('g', {}, g);
      svg('rect', { x: x(cols[c]), y: y(rows[r]), width: x.bw, height: y.bw, fill: TONE[tone(v)] }, o);
      svg('text', { x: x(cols[c]) + x.bw / 2, y: y(rows[r]) + y.bw / 2 + 11, 'text-anchor': 'middle', text: v, fill: tone(v) > 2 ? '#fff' : '#16161a', 'font-size': 32 }, o);
      return { o, r, c };
    }));
  },
  frame(el, st) {
    const dim = st.p(1, 0, .5);
    for (const { o, r, c } of el._cells) o.style.opacity = st.p(0, (r + c) * .05, .5) * (c > 2 ? 1 : Deck.lerp(1, .35, dim));
  },
});
```

**Histogram.** Bars touch (a 4 px gap at most), and the labels stand on the borders of the bins, not under the bars: `for (let i = 0; i <= bins; i++) label at i * W`. The step colours the bin that the title names (`examples/board`, slide 3).

**Slopegraph.** Two axes, one line per item, names and values at both ends, no grid. Lines that go the wrong way take the accent; the rest step back on the click. Up to about seven lines; if two end within 34 px of each other, move the labels apart (`examples/poster`, slide 5).

```js
Deck.slide('slope', {
  steps: 1,
  setup(el, { svg, scaleLinear }) {
    const g = el.querySelector('svg'), y = scaleLinear([0, 14], [460, 60]), X0 = 420, X1 = 1180;
    svg('text', { x: X0, y: 14, 'text-anchor': 'end', text: 'Before' }, g); svg('text', { x: X1, y: 14, text: 'After' }, g);
    el._l = [['Mill Street', 14, 5], ['Station Road', 9, 3], ['Market Street', 5, 8]].map(([name, a, b], i) => {
      const col = b > a ? 'var(--accent)' : 'var(--ink)', o = svg('g', {}, g);
      svg('text', { x: X0, y: y(a) + 9, 'text-anchor': 'end', text: `${name}  ${a}`, fill: col }, o);
      return { i, a, b, o, line: svg('line', { x1: X0 + 20, y1: y(a), stroke: col, 'stroke-width': 6 }, o), end: svg('text', { x: X1, y: y(b) + 9, text: `${b}  ${name}`, fill: col }, o) };
    });
    Object.assign(el, { _y: y, _x: [X0 + 20, X1 - 20] });
  },
  frame(el, st) {
    for (const r of el._l) {
      const p = st.p(0, .2 + r.i * .1, .9, Deck.ease.inOutCubic);
      r.line.setAttribute('x2', Deck.lerp(...el._x, p)); r.line.setAttribute('y2', Deck.lerp(el._y(r.a), el._y(r.b), p));
      r.end.style.opacity = Deck.seg(p, .85, 1); r.o.style.opacity = r.b > r.a ? 1 : Deck.lerp(1, .35, st.p(1, 0, .5));
    }
  },
});
```

**Small multiples.** One `<g transform>` per item with the same scales in all of them, the same dashed reference line, the first and last value written on the line. Axis labels only on the outer panels. All panels draw with an 80 ms stagger, so the eye reads them as one set (`examples/poster`, slide 6).

**Gantt.** One row per job, one time axis; the length is written inside the bar, or to its right when the bar is too short. For "before and after", keep the rows and let `lerp` move each bar from the old start and end to the new ones: the audience sees which jobs moved, and the end marker travels with the last one (`examples/board`, slides 5 and 6).

```js
const JOBS = [['Unload', 0, 8, 0, 8], ['Refuel', 8, 20, 5, 17], ['Clean', 20, 32, 8, 17], ['Board', 32, 50, 17, 33]];   // name, old start and end, new start and end
Deck.slide('gantt', {
  steps: 1,
  setup(el, { svg, scaleLinear }) {
    const g = el.querySelector('svg'), x = scaleLinear([0, 55], [240, 1620]);
    for (let m = 0; m <= 50; m += 10) { svg('line', { x1: x(m), x2: x(m), y1: 0, y2: 400, stroke: 'var(--line)', 'stroke-width': 2 }, g); svg('text', { x: x(m), y: 440, 'text-anchor': 'middle', text: m === 50 ? '50 min' : m }, g); }
    el._x = x;
    el._j = JOBS.map((j, i) => { svg('text', { x: 0, y: i * 96 + 60, text: j[0], fill: 'var(--ink)' }, g);
      return { j, i, bar: svg('rect', { y: i * 96 + 16, height: 66, rx: 6, fill: 'var(--accent)' }, g), len: svg('text', { y: i * 96 + 60, fill: 'var(--on-accent, #fff)' }, g) }; });
  },
  frame(el, st) {
    for (const { j, i, bar, len } of el._j) {
      const grow = st.p(0, i * .15, .6, Deck.ease.inOutCubic), m = st.p(1, i * .08, .9, Deck.ease.inOutCubic);
      const a = Deck.lerp(j[1], j[3], m), b = Deck.lerp(j[2], j[4], m);
      bar.setAttribute('x', el._x(a)); bar.setAttribute('width', (el._x(b) - el._x(a)) * grow);
      len.setAttribute('x', el._x(a) + 16); len.textContent = `${Math.round(b - a)} min`; len.style.opacity = Deck.seg(grow, .8, 1);
    }
  },
});
```

**A race in real time.** When the subject is time or distance, let the chart run at the real speed: position is a function of `st.since(0)`, the slide declares `active: seconds`, and the rest frame shows where everything stopped (`examples/poster`, slide 2).

## When to reach for a library

For a sankey, a treemap, a map projection or a force layout, load the d3 module you need from jsDelivr as a UMD `<script src>` (so `bundle` can inline it), compute the layout once in `setup`, and still animate in `frame`. Avoid library chart animations: they run on their own clock, cannot be jumped to a rest frame, and look like every other dashboard.
