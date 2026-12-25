/* Code lab: Python and SQL run in a background worker with Pyodide, so an endless loop can be stopped.
   The Pyodide 0.27.7 files sit in py/, because claude.ai pages can't fetch data files from other sites or hold
   archives. Python's library, NumPy and SQLite are kept there as plain files (see tests/unpack_python.py), and REPACK puts
   each back into the uncompressed zip that Pyodide expects, in memory, when it asks for one. */
const PYODIDE = new URL('py/', document.baseURI).href;
const REPACK = `
const real=self.fetch.bind(self),T=new Uint32Array(256).map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0;});
const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=T[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;};
const got=async u=>{const r=await real(u);if(!r.ok)throw new Error('could not load '+u);return r;};
const repack=async(base,key)=>{const {text,wasm}=await(await got(base+key+'.json')).json(),enc=new TextEncoder();
  const files=Object.entries(text).map(([n,t])=>[n,enc.encode(t)]).concat(await Promise.all(Object.entries(wasm).map(async([n,f])=>[n,new Uint8Array(await(await got(base+f)).arrayBuffer())])));
  const out=[],dir=[];let at=0,size=0;
  for(const [n,b] of files){const name=enc.encode(n),h=new DataView(new ArrayBuffer(30)),d=new DataView(new ArrayBuffer(46)),c=crc(b);
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,0x5821,true);h.setUint32(14,c,true);h.setUint32(18,b.length,true);h.setUint32(22,b.length,true);h.setUint16(26,name.length,true);
    d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint16(14,0x5821,true);d.setUint32(16,c,true);d.setUint32(20,b.length,true);d.setUint32(24,b.length,true);d.setUint16(28,name.length,true);d.setUint32(42,at,true);
    out.push(h,name,b);dir.push(d,name);at+=30+name.length+b.length;size+=46+name.length;}
  const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,at,true);
  return new Response(new Blob([...out,...dir,e]),{headers:{'content-type':'application/octet-stream'}});};
self.fetch=(u,o)=>{const m=String(u&&u.url||u).match(/^(.*\\/)(?:python_(stdlib)\\.zip|(numpy|sqlite3)-[^\\/]*\\.whl)$/);return m?repack(m[1],m[2]||m[3]):real(u,o);};
`;
const HARNESS = `
import json, io, sys, traceback, contextlib
def _same(a, b, tol):
    if isinstance(b, bool) or b is None or isinstance(b, str): return type(a) is type(b) and a == b
    if isinstance(b, (int, float)):
        try: return not isinstance(a, (bool, str)) and abs(float(a) - b) <= tol
        except Exception: return False
    if isinstance(b, list):
        try: return not isinstance(a, (str, dict)) and len(a) == len(b) and all(_same(x, y, tol) for x, y in zip(a, b))
        except Exception: return False
    if isinstance(b, dict): return isinstance(a, dict) and set(a) == set(b) and all(_same(a[k], b[k], tol) for k in b)
    return a == b
def _err():
    t, e, tb = sys.exc_info(); ln = [f.lineno for f in traceback.extract_tb(tb) if f.filename == '<you>']
    if isinstance(e, SyntaxError): ln = [e.lineno]
    return f"{t.__name__}: {e}" + (f" (line {ln[-1]})" if ln and ln[-1] else "")
def _run(src, tests):
    out, env = io.StringIO(), {"__name__": "__main__"}; res = []
    with contextlib.redirect_stdout(out):
        try: exec(compile(src, '<you>', 'exec'), env)
        except BaseException: return json.dumps({"out": out.getvalue()[-4000:], "error": _err(), "tests": []})
        for t in json.loads(tests):
            try:
                v = eval(t[0], env); res.append({"call": t[0], "ok": _same(v, t[1], t[2] if len(t) > 2 else 0), "got": repr(v)[:200], "want": t[1]})
            except BaseException: res.append({"call": t[0], "ok": False, "got": _err(), "want": t[1]})
    return json.dumps({"out": out.getvalue()[-4000:], "error": None, "tests": res})
def _sql(setup, src, want, ordered):
    import sqlite3
    def go(q):
        db = sqlite3.connect(':memory:'); db.executescript(setup); c = db.execute(q)
        return [d[0] for d in c.description or []], [list(r) for r in c.fetchall()]
    try: cols, rows = go(src)
    except Exception as e: return json.dumps({"error": str(e)})
    c2, r2 = go(want); n = lambda r: [round(x, 6) if isinstance(x, float) else x for x in r]
    a, b = [n(r) for r in rows], [n(r) for r in r2]
    if not ordered: a, b = sorted(a, key=repr), sorted(b, key=repr)
    f = lambda rs: [[float(x) if isinstance(x, int) else x for x in r] for r in rs]
    return json.dumps({"cols": cols, "rows": rows[:50], "ok": f(a) == f(b), "want": {"cols": c2, "n": len(r2)}})
`;
const Py = {
  w: null, n: 0, ready: false,
  boot() {
    const src = `${REPACK}importScripts('${PYODIDE}pyodide.js');let py;const up=(async()=>{py=await loadPyodide({indexURL:'${PYODIDE}'});py.runPython(${JSON.stringify(HARNESS)});postMessage({ready:1});})();up.catch(e=>postMessage({dead:String(e)}));
      onmessage=async({data:d})=>{try{await up;let r;if(d.kind==='sql'){await py.loadPackage('sqlite3');r=py.globals.get('_sql')(d.setup,d.src,d.want,d.ordered);}else{await py.loadPackagesFromImports(d.src);postMessage({id:d.id,go:1});r=py.globals.get('_run')(d.src,d.tests);}postMessage({id:d.id,r});}catch(e){postMessage({id:d.id,r:JSON.stringify({error:String(e).slice(-400),tests:[]})});}};`;
    this.w = new Worker(URL.createObjectURL(new Blob([src], {type: 'text/javascript'}))); this.ready = false; this.w.addEventListener('message', e => { if (e.data.ready) this.ready = true; });
  },
  kill() { this.w?.terminate(); this.w = null; this.ready = false; },
  run(job) {
    if (!this.w) this.boot(); const id = ++this.n, w = this.w;
    return new Promise((res, rej) => { let t = setTimeout(() => { this.kill(); rej('Python didn\'t start. Check your connection, then run it again.'); }, 180000);
      const on = ({data: d}) => { if (d.dead) { this.kill(); clearTimeout(t); rej('Python couldn\'t be loaded here.'); return; } if (d.id !== id) return; if (d.go) { clearTimeout(t); t = setTimeout(() => { this.kill(); rej('Stopped after 10 seconds. Look for a loop that never ends.'); }, 10000); return; } clearTimeout(t); w.removeEventListener('message', on); res(JSON.parse(d.r)); };
      w.addEventListener('message', on); w.onerror = () => { this.kill(); clearTimeout(t); rej('Python couldn\'t be loaded here.'); }; w.postMessage({...job, id}); });
  }
};
const LANG = {python: 'Python', sql: 'SQL', cpp: 'C++'}, codeDone = id => (S.items[id]?.ok || 0) > 0;
const codeTile = c => `<a class="tile" href="#code-${c.id}"><b>${esc(c.title)}</b><span>${LANG[c.lang]} · ${TIER[c.tier]}${codeDone(c.id) ? ' · <em class="okt">Done</em>' : ''}</span></a>`;
function codeListView() {
  $('#main').innerHTML = `<section class="band"><h1>Code lab</h1><p class="lead">Write it, run it, pass the tests. Python and SQL run right here. Start with Python: nearly every quant role uses it.</p>${['python', 'sql', 'cpp'].map(k => { const a = CODE.filter(c => c.lang === k); return `<h2>${LANG[k]} <small>${a.filter(c => codeDone(c.id)).length} of ${a.length} done</small></h2>${k === 'cpp' ? '<p class="note">For developer roles. C++ can\'t be compiled inside this page, so short tasks ask what the code prints and longer ones are reviewed by the tutor.</p>' : ''}<div class="cards">${a.map(codeTile).join('')}</div>`; }).join('')}</section>`;
}
/* CodeMirror when it has loaded, a plain text box when it hasn't. */
function editor(host, value, lang, onChange) {
  host.innerHTML = '<textarea id="src" spellcheck="false" autocapitalize="off" aria-label="Your code"></textarea>'; const t = $('textarea', host); t.value = value;
  if (window.CodeMirror) { const cm = CodeMirror.fromTextArea(t, {mode: {python: 'python', sql: 'text/x-sql', cpp: 'text/x-c++src'}[lang], lineNumbers: true, indentUnit: 4, viewportMargin: Infinity, matchBrackets: true, extraKeys: {Tab: c => c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection('    '), 'Shift-Tab': c => c.indentSelection('subtract'), 'Ctrl-Enter': () => $('#runb')?.click(), 'Cmd-Enter': () => $('#runb')?.click(), Esc: c => c.getInputField().blur()}}); cm.on('change', () => onChange?.(cm.getValue())); return {get: () => cm.getValue(), set: v => cm.setValue(v)}; }
  t.className = 'raw'; t.oninput = () => onChange?.(t.value); return {get: () => t.value, set: v => { t.value = v; onChange?.(v); }};
}
const tableOf = (cols, rows) => `<div class="scroll"><table><thead><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x === null ? '<i>NULL</i>' : esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function codeView(id) {
  const c = C[id], same = CODE.filter(x => x.lang === c.lang), nx = same[same.indexOf(c) + 1], pred = c.mode === 'predict'; let tries = 0, helped = false, solved = false;
  $('#main').innerHTML = `<section class="lab"><div class="brief"><p class="crumb"><a href="#code">Code lab</a> / ${LANG[c.lang]}</p><h1>${esc(c.title)}</h1><p><span class="tier t${c.tier}">${TIER[c.tier]}</span> <a href="#lesson-${c.lesson}">Lesson: ${esc(L[c.lesson].title)}</a></p>${mdo(c.prompt)}
     ${c.lang === 'sql' ? '<details><summary>Tables you can use</summary><p><b>trades</b> id, desk, ticker, qty, price<br><b>limits</b> ticker, max_value<br><b>daily</b> desk, day, pnl</p></details>' : ''}<div class="hints"></div><div class="row"><button class="btn line" id="hint" ${c.hint ? '' : 'hidden'}>Hint</button><button class="btn line" id="sol" ${pred ? 'hidden' : ''}>Show solution</button><button class="btn line" id="ask">Ask the tutor</button></div></div>
     <div class="edpane"><div class="tab">${pred ? 'Read this code' : LANG[c.lang]}</div><div id="ed"></div><div class="row">${pred ? '<label class="ans"><span class="sr">What does it print?</span><input id="pa" placeholder="What does it print?" autocomplete="off"></label><button class="btn" id="runb">Check</button>' : c.lang === 'cpp' ? '<button class="btn" id="runb">Get a review</button><button class="btn line" id="copy">Copy code</button><a class="btn line" href="https://godbolt.org/" target="_blank" rel="noopener">Open Compiler Explorer</a>' : '<button class="btn" id="runb">Run</button><button class="btn line" id="reset">Start again</button><span class="note">Ctrl or Cmd + Enter runs it</span>'}</div></div><div class="outpane"><h2>Output</h2><div class="out" id="out" role="status"><p class="note">${pred ? 'Type what you think it prints, then check.' : c.lang === 'cpp' ? 'Your review appears here.' : 'Press Run to see what your code does and which tests pass.'}</p></div></div></section>`;
  const ed = editor($('#ed'), pred ? c.starter : S.code[id]?.v ?? c.starter, c.lang, pred ? null : v => { S.code[id] = {v, t: now()}; save(); }), out = $('#out');
  const win = extra => { if (!solved) { solved = true; record(c, helped ? 0.6 : tries > 3 ? 0.6 : 1, 'code'); } out.insertAdjacentHTML('beforeend', `<div class="donebar"><strong>All correct.</strong> ${extra || ''} ${nx ? `<a class="btn" href="#code-${nx.id}">Next: ${esc(nx.title)}</a>` : '<a class="btn" href="#code">Back to the lab</a>'}</div>`); };
  $('#hint').onclick = () => { helped = true; $('.hints').innerHTML = '<div class="hintbox">' + mdo(c.hint) + '</div>'; };
  $('#sol').onclick = () => { helped = true; $('.hints').innerHTML = '<div class="hintbox"><pre><code>' + esc(c.solution) + '</code></pre><p>Read it, close it, then write your own from memory.</p></div>'; };
  $('#ask').onclick = () => openTutor({...c, q: c.prompt, ex: c.solution || c.explain, code: ed.get()}, 'I\'m stuck on this. Give me a nudge, not the answer.');
  if ($('#reset')) $('#reset').onclick = () => { ed.set(c.starter); out.innerHTML = ''; }; if ($('#copy')) $('#copy').onclick = e => navigator.clipboard.writeText(ed.get()).then(() => e.target.textContent = 'Copied', () => {});
  $('#runb').onclick = async e => {
    const b = e.target; if (b.disabled) return;
    if (pred) { const v = $('#pa').value.trim(); if (!v) return; tries++; if (v === c.answer) { out.innerHTML = '<div class="fb good">' + mdo(c.explain) + '</div>'; win(); } else if (tries < 2) out.innerHTML = '<div class="fb bad">Not quite. Walk through it one line at a time and try once more.</div>'; else { if (!solved) { solved = true; record(c, 0, 'code'); } out.innerHTML = `<div class="fb bad"><p><strong>It prints ${esc(c.answer)}.</strong></p>${mdo(c.explain)}</div>`; b.disabled = true; } return; }
    b.disabled = true; const lab = b.textContent; b.textContent = c.lang === 'cpp' ? 'Reviewing' : Py.ready ? 'Running' : 'Starting Python';
    try {
      if (c.lang === 'cpp') { const r = await AI.json(`You are a strict but kind C++ reviewer for a trading firm. Task given to a student:\n${own(c.prompt)}\n\nA correct reference solution:\n${c.solution}\n\nThe student's code:\n${ed.get()}\n\nTrace the student's code by hand on a small example. Reply with JSON only: {"correct": true or false, "review": "under 130 words: what's right, the most important bug or risk with the line it's on, then one thing to improve. Use backticks for code."}`); out.innerHTML = `<div class="fb ${r.correct ? 'good' : 'bad'}"><p class="note">Claude read this code. It hasn't been compiled.</p>${md(r.review)}</div>`; if (r.correct) win(); else tries++; }
      else if (c.lang === 'sql') { const r = await Py.run({kind: 'sql', setup: SQL_SETUP, src: ed.get(), want: c.solution, ordered: !!c.ordered}); if (r.error) { tries++; out.innerHTML = `<div class="fb bad"><p><strong>SQL error.</strong> ${esc(r.error)}</p></div>`; } else { out.innerHTML = tableOf(r.cols, r.rows) + (r.ok ? '' : `<div class="fb bad">Not the right result yet. Expected ${plural(r.want.n, 'row')} with the columns ${esc(r.want.cols.join(', '))}${c.ordered ? ', in the order asked for' : ''}.</div>`); r.ok ? win() : tries++; } }
      else { const r = await Py.run({kind: 'py', src: ed.get(), tests: JSON.stringify(c.tests)}); const pass = !r.error && r.tests.every(t => t.ok); if (!pass) tries++;
        out.innerHTML = (r.out ? `<h3>Printed</h3><pre><code>${esc(r.out)}</code></pre>` : '') + (r.error ? `<div class="fb bad"><strong>${esc(r.error)}</strong></div>` : '') + (r.tests.length ? '<ul class="tests">' + r.tests.map(t => `<li class="${t.ok ? 'ok' : 'no'}"><b>${t.ok ? 'Pass' : 'Fail'}</b><code>${esc(t.call)}</code>${t.ok ? '' : `<span>gave <code>${esc(t.got)}</code>, wanted <code>${esc(JSON.stringify(t.want).replace('null', 'None').replace('true', 'True').replace('false', 'False'))}</code></span>`}</li>`).join('') + '</ul>' : ''); if (pass) win(); }
    } catch (x) { out.innerHTML = `<div class="fb bad">${esc(typeof x === 'string' ? x : AI.sample ? AI.why(x) : AI.why(x))}</div>`; }
    b.disabled = false; b.textContent = lab;
  };
}
