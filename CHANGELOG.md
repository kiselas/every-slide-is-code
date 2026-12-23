# Changelog

Versions follow [Semantic Versioning](https://semver.org). A deck carries its own copy of the runtime, so an update never changes a finished deck; refresh one with `node scripts/sync-runtime.mjs my-deck.html`.

## 1.1.0 (unreleased)

### Added
- **Three titles to choose from.** `scripts/styles.mjs` shows the deck's title in three of ten styles, then creates the starter deck in the chosen one, with Latin or Cyrillic fonts.
- **Four example decks**: a departure board (in Russian), a Swiss poster, a blueprint, a magazine. A gallery page for all of them.
- **Recipes**: table, heatmap, histogram, slopegraph, small multiples, Gantt, a chart in real time, sequence diagram, swimlanes, drawings to scale; layouts for a quote, before / after, photos and a team.
- **Cyrillic**: font pairs checked against Google Fonts, and a `missing-glyph` warning when a webfont lacks the letters of the text.
- **Code slides** (`runtime/code.js`): magic move, line focus, diffs, a terminal, a file tree.
- **Sketch plugin** (`runtime/sketch.js`): hand-drawn SVG and path morphs.
- **Story tooling**: `SCRIPT.md`, `scripts/plan.mjs` with a storyline lint, an animatic and a skeleton.
- **Palette generator** `scripts/palette.mjs`, `analyze` for a reference deck, narrated `mp4 --voice --timings`.
- Live annotation in the talk (pen, highlighter, laser, eraser); presenter view with notes by click and the notes of the next slide.
- More transitions: flash, whip, glitch, dither, and shape morphs.
- Claude Code plugin manifest: `/plugin marketplace add kiselas/every-slide-is-code`.

### Changed
- `check` measures contrast on the rendered pixels, so text over photos, gradients and canvas is checked too. It also reads the background of table rows.
- `check` compares single glyphs, reports clipped letters, and leaves numbers out of the word count.
- Rendering runs in parallel; `--draft` and `--workers` for quick previews.
- The starter deck no longer has an agenda slide.
- `H` is the highlighter; help is on `?`.

### Fixed
- Letters with descenders were cut after a `mask` build.
- Text written by slide code could stay invisible in exports when its font file had not been requested yet.
- A build could stop a fraction of a pixel before its end.

## 1.0.1 (2026-09-25)
- `check --timeline` counts the findings in the middle of animations.

## 1.0.0 (2026-09-25)
- First release: the runtime, the reference, the starter deck, the Tare demo, PDF, PPTX, PNG, GIF and MP4 export, the linter.
