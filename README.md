# buatkode · Kanvas Pemrograman (Programming Canvas)

An interactive version of the *Kanvas Pemecahan Masalah Pemrograman* (v1.0) for Algoritma dan Pemrograman (BBK1AAB4). Students plan a solution before they write Python: understand the problem, list the input, process and output, write pseudocode and a flowchart, write the code by hand, trace it, then test and reflect. Same look as [buatkode · Programming Plans](https://muhammadazani.github.io/programming-plans/). Bahasa Indonesia by default, English with `?lang=en` or the EN/ID switch.

## What students can do

- Fill in all five sections of the paper canvas, plus their details and the problem text.
- Build a flowchart step by step, or generate it from their pseudocode (IF/ELSE and WHILE/FOR blocks become decisions with the right "No" and jump arrows). Download it as SVG.
- Write the code in an editor with line numbers and Python highlighting, next to their pseudocode and a consistency check (is every variable from section 2 used in the pseudocode and the code? is there an `input()` and a `print()`?).
- Trace in an editable table (add variable columns and rows, pull variable names from section 2); the page compares the expected and traced output.
- See a filled-in worked example ("Lihat contoh terisi").
- Work is saved automatically in the browser. **Simpan file** downloads a `.json` they can open again; **Cetak / PDF** prints in the layout of the paper canvas, for handing in.

Nothing is sent to a server and no code is run in the browser.

## Run it locally

```bash
python3 -m http.server 8766
```

Then open <http://localhost:8766/>.

## Publish on GitHub Pages

1. Create a repository (e.g. `programming-canvas`) and push this folder to its `main` branch.
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**.
3. The site appears at `https://<user>.github.io/programming-canvas/`.

## Files

| Path | What it is |
|---|---|
| `index.html` | The page |
| `assets/css/site.css` | The buatkode base styles (copied from Programming Plans; keep them in sync) |
| `assets/css/canvas.css` | Canvas styles, including the print layout |
| `assets/js/i18n.js` | All interface text, in Indonesian and English |
| `assets/js/example.js` | The worked example (average of three exam scores) |
| `assets/js/canvas.js` | State, autosave, editors, flowchart, trace table, checks, file save/open, print view |

## Licence

Code: MIT ([LICENSE](LICENSE)). Text and the worked example's prose: CC BY-SA 4.0 ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)).
