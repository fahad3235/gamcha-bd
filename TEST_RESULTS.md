# Test Results — Gamcha BD (run #629, 2026-12-14)

Run locally on 2026-12-14 before publishing. No repairs needed.

## Unit tests — `node tests/run-tests.js`

**35/35 passed.** Covers: data shape (6 facts, 7 styles, 4 presets, 8 quiz questions, all bilingual with sources), GI fact date, Bengali digits, style search (empty/stripes/GI/বাংলা name/nonsense), collection validation (valid, empty place, future date), design validation (valid, no name, bad colour, bad size, bad type; all presets valid), colour blending, weaver's spec in EN and BN, quiz scoring (perfect/zero), and import parsing (valid, wrong app, garbage, bad design rejected, best-score clamped).

## Headless-Chrome smoke — `node tests/smoke.mjs`

**38/38 passed** (19 checks × 1280px and 390px, raw CDP against Playwright `chromium_headless_shell`, `file://` URL): title, 6 tabs, 6 fact cards, GI date visible, no horizontal overflow, 7 regional styles, search "stripes" narrows to 1, pattern-lab canvas + 4 presets + spec line, design save, empty-place log rejection, log add, 8 quiz questions (24 options), quiz score 1/8 after one correct answer, বাংলা toggle, Bengali digits in score, **0 page errors, 0 network requests**.
