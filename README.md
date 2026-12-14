# Gamcha BD — গামছা

An offline, bilingual (English / বাংলা) guide to the Bangladeshi **gamcha** — the thin, checked cotton cloth of Bengal — with an interactive check-pattern designer that weaves warp × weft bands on canvas the way a loom does.

**Live site:** https://fahad3235.github.io/gamcha-bd/
**Repository:** https://github.com/fahad3235/gamcha-bd

Muse Project Factory Ω run #629 (2026-12-14, 10:00 slot).

## Problem

The gamcha is everywhere in Bangladesh and almost nowhere documented for a general reader: which regions weave which checks, why the pattern is woven rather than printed, and what its new GI recognition means. Gamcha BD puts verified facts, regional styles and a hands-on pattern lab in one page that works fully offline.

## Features

1. **Guide** — 6 verified facts with sources (Sirajganj GI certificate of 30 April 2025, typical 150×75 cm size labelled as typical, plain weave, ~90 minutes per thaan, the four famous trade hubs, Chaitra–Jaishtha peak season), a 4-step "how it is made", and everyday uses.
2. **Regional styles** — 7 searchable styles: Sirajganj, Kushtia half-inch multi-colour checks, Kumarkhali dobi stripes, Barishal jhuri, Jhalakathi green large checks, Sylhet Manipuri, and hill-district thick gamchas.
3. **Pattern lab** — design your own check: warp/ground/accent colours, check size, checks vs dobi stripes, border band, fringe ends, 4 presets (lal-shada, shobuj-lal, nil-shada, Kumarkhali dobi), randomiser, a weaver's spec line, and named designs saved in the browser. The canvas blends warp and weft colours where bands cross, like real yarn-dyed weaving.
4. **My collection** — log gamchas you own (place required, no future dates), stored locally.
5. **Quiz** — 8 bilingual questions with instant feedback and a persistent best score.
6. **Data** — validated JSON export/import and typed-DELETE erase.

English/বাংলা toggle is persisted, Bengali digits are used in বাংলা mode, layout is verified at 1280px and 390px, and the page makes **zero network requests**.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend. State lives in `localStorage`.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/gamcha-bd.git
cd gamcha-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Development

Edit `index.html`, `css/style.css`, `js/app.js` directly and reload. Pure logic (search, validation, colour blending, spec text, quiz scoring, import parsing) is exported from `js/app.js` for Node tests.

## Environment

No environment variables, no secrets, no API keys.

## Testing

```bash
node tests/run-tests.js   # 35 unit tests
node tests/smoke.mjs      # 38 headless-Chrome checks @1280 + @390 (needs Playwright chromium_headless_shell in ~/.cache/ms-playwright)
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

Static site — GitHub Pages from the `main` branch root. Any static host works.

## Limitations

- Facts are a curated snapshot from the sources below; the GI registration year is reported as 2024 in some lists while the certificate was handed over on 30 April 2025 — the app says both.
- Sizes are typical values, not a weaving standard; regional variation is real.
- The pattern lab is a colour-band simulation, not a loom draft (no thread counts or reed plans).
- Collection/designs are per-browser (`localStorage`); use JSON export to move them.

## Sources

- The Daily Star, "The Story of Gamccha" — regional styles, trade hubs, 90-minute thaan, peak season.
- Voice7 News / UNB / Financial Express GI reporting, 2025 — Sirajganj gamcha & lungi among 24 new GI products (total 55, later 64).
- General handloom references — plain weave, yarn-dyed checks, typical dimensions.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md). MIT-style personal project; content facts remain their sources'.
