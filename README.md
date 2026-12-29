<div align="center">

# deck-kit

**Every slide is code.** A kit an AI agent follows to build presentations as code:<br>
pitch decks, product launches, proposals and talks with animated charts, diagrams and cinematic transitions,<br>
in one HTML file, with a presenter view and PDF / PPTX exports.

<img src="examples/demo/teaser.gif" width="720" alt="Teaser of the demo deck: a scale read-out tares to zero, the camera feeds down a receipt, bars and lines build, the receipt is torn off, a device morphs into a diagram, a zoom dives into a printed prep ticket">

<sub>No templates, no images: the whole deck is one HTML file that computes every frame.<br>
<b><a href="https://kiselas.github.io/every-slide-is-code/">▶ Open it live in your browser</a></b> · source: <a href="examples/demo/deck.html">examples/demo/deck.html</a> · storyline: <a href="examples/demo/SCRIPT.md">examples/demo/SCRIPT.md</a></sub>

[![License: MIT](https://img.shields.io/badge/license-MIT-black)](LICENSE)
[![Agent Skill: Claude · Codex · ChatGPT](https://img.shields.io/badge/Agent_Skill-Claude_·_Codex_·_ChatGPT-d97757)](SKILL.md)
![HTML · SVG · PDF · PPTX](https://img.shields.io/badge/HTML_·_SVG_·_PDF_·_PPTX-1d3557)

</div>

[Changelog](CHANGELOG.md) · [Гайд на русском](https://kisel-it.ru/guides/presentation-with-ai)

## Why

Ask a model for a presentation and you get the same deck every time: a dark gradient, three icon cards, bullet lists, topic titles like "Market", charts from a library with a legend nobody reads, and a fade between every slide. Or you get a .pptx that looks like 2012.

deck-kit is a set of rules and recipes that closes those gaps, plus a small runtime. The architectural idea: **the deck is a pure function of `(slide, step, t)`**. Everything follows from it:

- **one source, every format.** The HTML deck animates; its rest frames become a vector PDF and a PPTX with speaker notes; its timeline becomes a GIF or MP4;
- **exact jumps.** `#7.2`, the overview, presenter view and the clicker land on a precise state with no replay;
- **checks a machine can run.** Every rest frame, and frames sampled through the animations, are linted for text that is cut, escapes its box or runs into other text, tiny text, contrast and the safe area, with and without webfonts, and laid out on a contact sheet for review;
- **cheap to run.** A slide that has finished animating stops rendering; a still slide costs almost nothing, even on battery;
- **edits in one line.** Change an easing, a colour or a number, re-export, and get the same deck with one difference.

## What the demo shows

Tare is a seed pitch for a fictional product, a scale that weighs kitchen food waste. 15 slides, built strictly by this kit. The style comes from the subject: thermal receipt paper, red for waste, green for saved, and nothing else in colour.

<table>
<tr>
<td width="33%"><img src="examples/demo/stills/01-0.jpg" alt="Title slide with a scale read-out"><br><b>A motif, not a template</b><br><sub>The scale tares a full pan to 0.000. <a href="04-slide-design.md">04</a> · <a href="09-typography.md">09</a></sub></td>
<td width="33%"><img src="examples/demo/stills/02-1.jpg" alt="Unit chart, ten of a hundred squares in red"><br><b>One in ten, literally</b><br><sub>A unit chart builds in a wave, then ten kilos go red. <a href="07-charts.md">07</a></sub></td>
<td width="33%"><img src="examples/demo/stills/04-1.jpg" alt="Two index lines with a shaded gap"><br><b>The gap is the point</b><br><sub>Lines draw, the gap fills, the click names it. <a href="07-charts.md">07</a> · <a href="05-motion.md">05</a></sub></td>
</tr>
<tr>
<td><img src="examples/demo/stills/05-3.jpg" alt="Blueprint drawing of the device with callouts"><br><b>Drawn like a blueprint</b><br><sub>Line art draws itself; badges match callouts. <a href="08-diagrams.md">08</a></sub></td>
<td><img src="examples/demo/stills/07-1.jpg" alt="A printed prep ticket with struck quantities"><br><b>Zoom into the ticket</b><br><sub>It prints, then strikes yesterday and counts today. <a href="06-transitions.md">06</a></sub></td>
<td><img src="examples/demo/stills/08-3.jpg" alt="Waterfall chart from 1,000 to 590 kg"><br><b>One cause per click</b><br><sub>A waterfall that argues step by step. <a href="07-charts.md">07</a> · <a href="03-story.md">03</a></sub></td>
</tr>
<tr>
<td><img src="examples/demo/stills/09-1.jpg" alt="Big number and a donut with 15x in the centre"><br><b>The number, then the return</b><br><sub>Count-up, donut, the ROI lands in the hole. <a href="07-charts.md">07</a></sub></td>
<td><img src="examples/demo/stills/12-1.jpg" alt="2x2 matrix with Tare in the top-right corner"><br><b>Categories, not companies</b><br><sub>Dots in a stagger, ours lands last. <a href="08-diagrams.md">08</a></sub></td>
<td><img src="examples/demo/stills/13-4.jpg" alt="Quarterly roadmap to 1,000 kitchens"><br><b>A plan that runs</b><br><sub>The line reaches one milestone per click. <a href="08-diagrams.md">08</a></sub></td>
</tr>
</table>

Transitions carry meaning: the **camera** feeds down the receipt inside a chapter, the receipt is **torn off** between chapters, the device **morphs** into a diagram node, and a **zoom** dives from that node into the printed ticket.

See it live at [kiselas.github.io/every-slide-is-code](https://kiselas.github.io/every-slide-is-code/) (the starter deck is at [/template.html](https://kiselas.github.io/every-slide-is-code/template.html)), or open [`examples/demo/deck.html`](examples/demo/deck.html) locally in Chrome. Click or press → to advance; move the mouse for the control bar (slide title, step dots, a scrubber to jump anywhere); **O** or **Esc** for all slides, **P** for presenter view, **?** for shortcuts.

## More decks

Eight examples, eight looks; every company and number in them is invented. **[▶ Open the gallery](https://kiselas.github.io/every-slide-is-code/examples/)**, or open any `examples/*/deck.html` in Chrome.

<table>
<tr>
<td width="33%"><a href="https://kiselas.github.io/every-slide-is-code/examples/board/deck.html"><img src="examples/board/preview.jpg" alt="A split-flap board with the title in Russian"></a><br><b>Departure board, in Russian</b><br><sub>Split flaps, a histogram, a heatmap, Gantt bars that move. <a href="07-charts.md">07</a></sub></td>
<td width="33%"><a href="https://kiselas.github.io/every-slide-is-code/examples/poster/deck.html"><img src="examples/poster/preview.jpg" alt="A white slide with a huge red 30 road sign"></a><br><b>Swiss poster</b><br><sub>Stopping distances in real time, a slopegraph, small multiples. <a href="07-charts.md">07</a></sub></td>
<td width="33%"><a href="https://kiselas.github.io/every-slide-is-code/examples/blueprint/deck.html"><img src="examples/blueprint/preview.jpg" alt="A parcel locker drawn as a blueprint with dimensions"></a><br><b>Blueprint</b><br><sub>A sequence diagram, swimlanes, a packet drawn to scale. <a href="08-diagrams.md">08</a></sub></td>
</tr>
<tr>
<td width="33%"><a href="https://kiselas.github.io/every-slide-is-code/examples/magazine/deck.html"><img src="examples/magazine/preview.jpg" alt="A dawn over foggy ridges with a large serif title"></a><br><b>Magazine</b><br><sub>Full photos, a quote, a team without portraits. The photos are shaders. <a href="04-slide-design.md">04</a></sub></td>
<td width="33%"><a href="https://kiselas.github.io/every-slide-is-code/examples/showcase/deck.html"><img src="examples/showcase/preview.jpg" alt="Dark slide with three signal lines, their peaks marked at different times"></a><br><b>Product launch</b><br><sub>Dark stage, kinetic type, flash, whip, glitch and dither transitions. <a href="06-transitions.md">06</a> · <a href="10-stage.md">10</a></sub></td>
<td width="33%"><a href="https://kiselas.github.io/every-slide-is-code/examples/code/deck.html"><img src="examples/code/preview.jpg" alt="Code diff with the added lines highlighted and explained"></a><br><b>Technical talk</b><br><sub>Code morphs between states, line focus, diffs, a file tree, a terminal. <a href="14-code-slides.md">14</a></sub></td>
</tr>
<tr>
<td width="33%"><a href="https://kiselas.github.io/every-slide-is-code/examples/sketch/deck.html"><img src="examples/sketch/preview.jpg" alt="Hand-drawn architecture diagram with the bottleneck circled in red"></a><br><b>Hand-drawn</b><br><sub>Sketched SVG, shapes that morph into other shapes. <a href="15-sketch-and-morph.md">15</a></sub></td>
<td width="33%"><a href="https://kiselas.github.io/every-slide-is-code/examples/demo/deck.html"><img src="examples/demo/preview.jpg" alt="Title slide of the Tare pitch with a scale read-out"></a><br><b>Seed pitch</b><br><sub>The demo from the section above. <a href="03-story.md">03</a> · <a href="07-charts.md">07</a></sub></td>
<td width="33%"><a href="https://kiselas.github.io/every-slide-is-code/template/deck.html"><img src="examples/template.jpg" alt="Starter deck slide with one highlighted bar"></a><br><b>The starter deck</b><br><sub>Nine plain slides to begin from, in any of ten styles. <a href="04-slide-design.md">04</a></sub></td>
</tr>
</table>

## Quick start

deck-kit is a skill in the open [Agent Skills](https://agentskills.io) format: a folder with a `SKILL.md`. The same skill works in Claude and in ChatGPT; only the install location differs.

| Where | How |
|---|---|
| **Claude Code**, as a plugin | `/plugin install deck-kit --marketplace kiselas/every-slide-is-code` |
| **Claude Code**, as a folder | `git clone https://github.com/kiselas/every-slide-is-code ~/.claude/skills/deck-kit` |
| **Codex** (CLI, IDE, app) | `git clone https://github.com/kiselas/every-slide-is-code ~/.agents/skills/deck-kit` |
| **ChatGPT** | download [deck-kit.zip](https://github.com/kiselas/every-slide-is-code/releases/latest/download/deck-kit.zip), then Plugins → Skills → Create → Upload from computer |
| **Claude.ai / Claude Desktop** | the same [deck-kit.zip](https://github.com/kiselas/every-slide-is-code/releases/latest/download/deck-kit.zip), then Customize → Skills → Upload |

For one project, clone into `.claude/skills/deck-kit` or `.agents/skills/deck-kit` inside the repository. The agent picks the skill up when the task is a presentation. To call it explicitly: `/deck-kit` in Claude Code (`/deck-kit:deck-kit` for the plugin), `$deck-kit` in Codex, `@deck-kit` in ChatGPT. Try:

```
Seed pitch for a service that turns hospital discharge notes into a plan the patient understands.
10 slides, 6 minutes, illustrative numbers. Show me the title in three styles and let me pick.
Then show all the titles, then the plan with charts and transitions, then build it,
run check and the contact sheet, and fix what you see.
```

Exports and checks need Node and Chrome, so they run where the agent has a terminal (Claude Code, Codex). In ChatGPT and Claude.ai the skill plans and writes the deck; run the export commands below yourself.

**Without skill support.** Copy the folder to `docs/deck-kit/` and add to `CLAUDE.md` or `AGENTS.md`:

```
Before building any presentation, read docs/deck-kit/00-agent-brief.md, then the files relevant to the task,
and start from docs/deck-kit/template/deck.html.
```

In a plain chat, attach `00-agent-brief.md`, `01-runtime.md` and `template/deck.html`.

## Export and check

```bash
cd export && npm install
node deck.mjs check ../my-deck.html                 # lint every rest frame
node deck.mjs check ../my-deck.html --timeline --no-webfonts   # mid-animation, fallback fonts
node deck.mjs perf  ../my-deck.html                 # frame cost per slide and transition
node deck.mjs sheet ../my-deck.html sheet.png       # contact sheet for review
node deck.mjs pdf   ../my-deck.html deck.pdf        # vector, selectable text
node deck.mjs pptx  ../my-deck.html deck.pptx       # one image per slide + speaker notes
node deck.mjs gif   ../my-deck.html teaser.gif --hold 1.2 --to 30
node deck.mjs mp4   ../my-deck.html talk.mp4 --timings t.json --voice voice.wav   # narrated video
node deck.mjs analyze reference.pdf --out ref/      # palette, text sizes and density of a deck you like
node deck.mjs bundle ../my-deck.html offline.html   # fonts and CDN scripts inlined
```

Needs Node 18+ and Google Chrome; MP4 also needs ffmpeg. PDF and PPTX are deliberately static: PDF viewers do not play animation outside Acrobat, so every build's final state is designed to read on its own. PPTX slides are images, so their text cannot be edited in PowerPoint; edit the HTML and export again. Details in [12-export-qa.md](12-export-qa.md).

Three more tools need only Node, no Chrome:

```bash
node scripts/styles.mjs --preview titles.html --title "Every third flight leaves late" --pick board,poster,ledger   # one title, three looks
node scripts/plan.mjs SCRIPT.md --check --animatic   # lint the storyline and time it before any slide exists
node scripts/palette.mjs --accent "#dd4428"          # a palette with roles and measured contrast from one colour
```

## Contents

| File | About |
|---|---|
| [00-agent-brief.md](00-agent-brief.md) | Condensed rules for the agent. The main file |
| [01-runtime.md](01-runtime.md) | Architecture, markup and JS reference, modes, gotchas |
| [02-prompting.md](02-prompting.md) | How to brief a deck, templates, phrases for iteration |
| [03-story.md](03-story.md) | Action titles, structures (pitch, SCQA, keynote), evidence |
| [04-slide-design.md](04-slide-design.md) | Choosing the look, grid, palettes with roles, density, layouts |
| [05-motion.md](05-motion.md) | What motion is for, easing, timing, builds |
| [06-transitions.md](06-transitions.md) | Transitions as meaning, catalogue, camera world, morph |
| [07-charts.md](07-charts.md) | Choosing a chart, honest charts, animated recipes |
| [08-diagrams.md](08-diagrams.md) | Flows, loops, architecture, timelines, blueprints |
| [09-typography.md](09-typography.md) | Pairings, sizes, kinetic type that earns its place |
| [10-stage.md](10-stage.md) | A world behind the slides: grain, parallax, marks between slides |
| [11-presenting.md](11-presenting.md) | Keys, presenter view, drawing on slides, the room, what to send |
| [12-export-qa.md](12-export-qa.md) | Formats, check, contact sheet, transition strips, checklist |
| [13-performance.md](13-performance.md) | What the runtime optimises, rules for deck code, measuring |
| [14-code-slides.md](14-code-slides.md) | Code on slides: morphs, line focus, diffs, terminal, file tree |
| [15-sketch-and-morph.md](15-sketch-and-morph.md) | Hand-drawn SVG and path morphs |
| [runtime/](runtime/) | `deck.js` and `deck.css`, inlined into every deck; optional `code` and `sketch` plugins |
| [template/deck.html](template/deck.html) | Starter deck: builds, count, bars, line, flow, morph |
| [export/](export/) | Exporter and linter (Node + Playwright) |
| [template/SCRIPT.md](template/SCRIPT.md) | Storyline template for long decks |
| [examples/](examples/) | Eight decks: the Tare pitch with its storyline, a launch, a code talk, a sketched talk, a departure board, a poster, a blueprint, a magazine |
| [scripts/](scripts/) | `sync-runtime.mjs` (new deck, refresh runtime), `plan.mjs` (storyline lint and timing), `palette.mjs` (palette from one colour), `styles.mjs` (one title in three styles, starter deck in ten), `pack-skill.sh` (zip for ChatGPT and Claude.ai; a `vX.Y.Z` tag builds it in CI) |
| [CHANGELOG.md](CHANGELOG.md) | What changed between versions |
| [sources.md](sources.md) | Sources and further reading |

## Contributing

Pull requests are welcome: new chart and diagram recipes, transitions, prompts that worked for you (with a contact sheet), fixes to the runtime. Before sending, run `npm install`, then `npm test`, `npm run test:lint`, `npm run test:styles` and `npm run test:browser`.

## Author

Made by the author of [Кисель в Айти](https://kisel-it.ru), a site in Russian with guides
and free practice on AI agents, code and automation.

## License

MIT
