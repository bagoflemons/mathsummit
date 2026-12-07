# Math Summit

An interactive, self-paced course covering the second half of WCPSS **Math 6 Plus** (Units 7–12) and all of **Math 7 Plus** (Units 1–12), built to prepare for an exam on Feb 15, 2027.

- 18 unit overview videos (WCPSS), 74 lessons (teaching cards → a guided "try one" → an 8-question quiz), 18 unit "boss climbs", 2 cumulative practice exams
- Lessons unlock in order; questions are generated fresh each time, so extra practice never runs out
- Progress is saved in the browser on the device being used. Use **Settings → Backup code** to move progress between devices.

## Files
- `index.html` — the built app (this is what GitHub Pages serves)
- `src/` — source: `core.js` (helpers), `figs.js` (SVG figures), `c6a/c6b.js` (Math 6 Plus content), `c7a/c7b/c7c.js` (Math 7 Plus content), `app.js` (UI), `shell.html` (page + styles)
- `build.py` — rebuilds `index.html` from `src/`
- `test/run.js` — checks every question generator; `test/sample.js` prints one sample question per generator

Rebuild after editing: `python3 build.py && node test/run.js`
