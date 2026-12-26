# Road 2 Quant

An interactive career path that takes a student from the basics to interview-ready for quant risk, trading, research and developer roles. Narrated lessons, original interview-style problems, a Python and SQL code lab, a daily trainer, endless drills, a dated study plan, mock and model interviews, take-home tasks, a firm guide, an application tracker and live job listings.

The main route follows the order of topics in Xinfeng Zhou's *A Practical Guide to Quantitative Finance Interviews*. The text, problems and figures here are original, and the course has no connection with that book's author.

It's a plain website with no build step and no server. Open it through GitHub Pages, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

- `content/` holds the lessons, problems, coding tasks and career information. `deep-1.js` to `deep-13.js` are the written lessons (1 to 7 follow the book, 8 to 13 cover statistics, risk, programming, trading and applications); the format is described at the top of `js/deep.js`. `book.js` sets the order. `outputs.js` holds what each listing prints, made by `tests/outputs.py`.
- `js/` and `css/` hold the app. `plot.js` draws the interactive figures and `graphs-1.js` to `graphs-7.js` define them.
- `fonts/` holds Tinos, a free typeface with the same proportions as Times New Roman, under the SIL Open Font Licence.
- `py/` holds Pyodide 0.27.7, NumPy and SQLite, unpacked by `tests/unpack_python.py`. They keep their own open-source licences.
- `tests/` checks the written lessons (`deep.py`, `deep-lint.cjs`), every figure at every setting (`graphs.cjs`), the numeric answers (`verify.py`), the drills (`variants.py`), the code in lessons (`snippets.py`) and the coding tasks.

Progress stays in your own browser. Nothing you write is sent anywhere unless you copy a request into your own Claude chat. The live listings page reads firms' public job boards on Greenhouse.

Programme dates, interview stages and pay change. Check each one on the firm's own site.
